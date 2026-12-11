#!/usr/bin/env python3
"""Static publication integrity checks. Run after tools/build_pages.py."""
from __future__ import annotations
import json, re, sys
from html.parser import HTMLParser
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent
errors=[]
def load(path):
    try: return json.loads((ROOT/path).read_text(encoding="utf-8"))
    except Exception as exc:
        errors.append(f"{path}: invalid/unreadable JSON ({exc})"); return None
class Audit(HTMLParser):
    def __init__(self,path):
        super().__init__(convert_charrefs=True); self.path=path; self.ids=set(); self.lang=False; self.title=False; self.viewport=False; self.site_main=False; self.missing_alt=0; self.links=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=="html" and a.get("lang"): self.lang=True
        if tag=="main" and "site-main" in a.get("class", "").split(): self.site_main=True
        if tag=="title": self.title=True
        if tag=="meta" and a.get("name","").lower()=="viewport": self.viewport=True
        if "id" in a:
            if a["id"] in self.ids: errors.append(f"{self.path}: duplicate id {a['id']!r}")
            self.ids.add(a["id"])
        if tag=="img" and "alt" not in a: self.missing_alt+=1
        attr="src" if tag=="script" else "href"
        value=a.get(attr) if tag in ("a","script","link") else None
        if value and not re.match(r"^(?:[a-z]+:|#|//)",value,re.I):
            self.links.append(value.split("?",1)[0].split("#",1)[0])
m=load("agent-discovery.json"); inv=load("data/site-inventory.json"); eco=load("data/ecosystem.json"); ver=load("data/versions.json")
if all(x is not None for x in (m,inv,eco,ver)):
    pages={x.get("path") for x in inv.get("pages",[])}; tools={x.get("path") for x in inv.get("tools",[])}
    slugs={x.get("slug") for x in m.get("source_repositories",[])}
    checks=[
      (len(pages)==len(inv.get("pages",[])),"site page paths are unique"),
      (tools<=pages,"all tool routes are published pages"),
      (slugs==set(ver),"manifest repositories reconcile with version projection"),
      (m.get("reconciliation",{}).get("repository_inventory_matches_versions") is True,"manifest repository/version reconciliation is true"),
      (m.get("reconciliation",{}).get("page_count")==len(pages),"manifest page count matches inventory"),
      (m.get("reconciliation",{}).get("tool_count")==len(tools),"manifest tool count matches inventory"),
      (eco.get("reconciliation",{}).get("repository_inventory_matches_versions") is True,"repository inventory/version projection reconciles")]
    for ok,label in checks:
        if not ok: errors.append(label)
    for key,target in m.get("discovery",{}).items():
        if not target or not (ROOT/target.lstrip("/")).is_file(): errors.append(f"manifest endpoint missing: {key} -> {target}")
    manifest_repos = {item.get("slug"): item for item in m.get("source_repositories", [])}
    catalog_repos = {item.get("slug"): item for item in eco.get("repositories", [])}
    version_slugs = set(ver)
    checks.extend([
      (set(manifest_repos) == version_slugs, "manifest repository membership matches version projection"),
      (set(catalog_repos) == version_slugs, "repository catalogue membership matches version projection"),
      (m.get("pages") == inv.get("pages"), "manifest pages match canonical site inventory"),
      (m.get("reconciliation", {}).get("repository_versions_match_version_projection") is True, "manifest repository versions match version projection"),
      (m.get("reconciliation", {}).get("repository_heads_match_version_projection") is True, "manifest repository heads match version projection"),
      (m.get("reconciliation", {}).get("repository_pushed_dates_match_version_projection") is True, "manifest repository pushed dates match version projection"),
      (m.get("reconciliation", {}).get("repository_snapshots_match_version_projection") is True, "manifest repository snapshots reconcile with version projection"),
    ])
    for ok, label in checks[-7:]:
        if not ok: errors.append(label)
    for slug in sorted(version_slugs & set(manifest_repos) & set(ver)):
        snapshot = manifest_repos[slug]
        projection = ver[slug]
        for field in ("version", "head", "pushed"):
            if snapshot.get(field) != projection.get(field):
                errors.append("agent-discovery.json: " + slug + " " + field + " differs from data/versions.json")
    manifest_tools = {item.get("path"): item for item in m.get("tools", [])}
    inventory_tools = {item.get("path"): item for item in inv.get("tools", [])}
    if set(manifest_tools) != set(inventory_tools):
        errors.append("manifest tool destinations do not match site inventory")
    else:
        for path, tool in inventory_tools.items():
            for field in ("title", "description"):
                if manifest_tools[path].get(field) != tool.get(field):
                    errors.append("agent-discovery.json: tool " + path + " " + field + " differs from site inventory")
    for slug, item in catalog_repos.items():
        if slug not in manifest_repos: continue
        for field in ("title", "authority", "group", "summary", "url"):
            if manifest_repos[slug].get(field) != item.get(field):
                errors.append("agent-discovery.json: repository " + slug + " " + field + " differs from ecosystem inventory")
    for page in pages:
        path=ROOT/page
        if not path.is_file(): errors.append(f"published page missing: {page}"); continue
        a=Audit(page)
        try: a.feed(path.read_text(encoding="utf-8"))
        except Exception as exc: errors.append(f"{page}: HTML parse failed ({exc})"); continue
        if not a.lang: errors.append(f"{page}: html lang missing")
        html=path.read_text(encoding="utf-8")
        if not a.site_main: errors.append(f"{page}: shared site-main wrapper missing")
        if not a.title: errors.append(f"{page}: title missing")
        if not a.viewport: errors.append(f"{page}: viewport metadata missing")
        if a.missing_alt: errors.append(f"{page}: {a.missing_alt} image(s) missing alt")
        for target in a.links:
            if target and not (ROOT/target.lstrip("/")).exists(): errors.append(f"{page}: local target missing: {target}")
home=(ROOT/"index.html").read_text(encoding="utf-8")
for token in ('data-procedure-explorer','data-procedure-view','procedure-journey-steps','procedure-map','procedure-knowledge','js/procedure-explorer.js'):
    if token not in home: errors.append(f"homepage 2D Procedure Explorer integration missing: {token}")
for token in ('data-procedure-scene','js/procedure-canvas-home.js'):
    if token in home: errors.append(f"homepage still requires the superseded 3D renderer: {token}")
if 'data-circuit-home' in home: errors.append("homepage still publishes the superseded circuit map")
if not (ROOT/"js/procedure-explorer.js").is_file(): errors.append("2D Procedure Explorer module missing")
else:
    explorer_js=(ROOT/"js/procedure-explorer.js").read_text(encoding="utf-8")
    if "three.module.min.js" in explorer_js: errors.append("primary homepage explorer must not import Three.js")
    if "data-procedure-view" not in explorer_js or "procedure-journey-steps" not in explorer_js: errors.append("primary explorer views or guided journey are incomplete")
if not (ROOT/"vendor/three/three.module.min.js").is_file(): errors.append("vendored Three.js module missing for the standalone prototype")
if not (ROOT/"vendor/three/LICENSE").is_file(): errors.append("vendored Three.js licence missing")
if not (ROOT/"docs/THREEJS-PRODUCTION-DEPENDENCY.md").is_file(): errors.append("Three.js production dependency decision missing")
llms=ROOT/"llms.txt"
if not llms.is_file(): errors.append("llms.txt missing")
else:
    body=llms.read_text(encoding="utf-8")
    if r"\n" in body: errors.append("llms.txt contains literal backslash-n sequences")
    if not body.startswith("# Agentic Operating Procedure"): errors.append("llms.txt heading missing")
    for term in ("agent-discovery.json","aop-governance","aop-spec","Agent operating boundaries"):
        if term not in body: errors.append(f"llms.txt required reference missing: {term}")
    for repo in eco.get("repositories", []):
        if repo.get("slug") not in body or repo.get("url") not in body:
            errors.append("llms.txt missing repository discovery entry: " + str(repo.get("slug")))
    for page in inv.get("pages", []):
        if page.get("path") not in body:
            errors.append("llms.txt missing published page: " + str(page.get("path")))
    for tool in inv.get("tools", []):
        if tool.get("path") not in body:
            errors.append("llms.txt missing browser tool: " + str(tool.get("path")))
if errors:
    print(f"ASSURANCE FAILED: {len(errors)} issue(s)")
    for e in errors: print("- "+e)
    sys.exit(1)
print("ASSURANCE PASSED: discovery data, inventory, page metadata, local targets and agent boundaries")
