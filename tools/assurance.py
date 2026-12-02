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
for token in ('data-procedure-canvas','data-procedure-scene','procedure-object-list','js/procedure-canvas-home.js'):
    if token not in home: errors.append(f"homepage Procedure Canvas integration missing: {token}")
if 'data-circuit-home' in home: errors.append("homepage still publishes the superseded circuit map")
if not (ROOT/"vendor/three/three.module.min.js").is_file(): errors.append("vendored Three.js module missing")
if not (ROOT/"vendor/three/LICENSE").is_file(): errors.append("vendored Three.js licence missing")
canvas_js=(ROOT/"js/procedure-canvas-home.js").read_text(encoding="utf-8")
if "../vendor/three/three.module.min.js" not in canvas_js: errors.append("homepage renderer does not use the locally vendored Three.js module")
if "cdn.jsdelivr.net" in canvas_js: errors.append("homepage renderer must not load Three.js from a public CDN")
if not (ROOT/"docs/THREEJS-PRODUCTION-DEPENDENCY.md").is_file(): errors.append("Three.js production dependency decision missing")
llms=ROOT/"llms.txt"
if not llms.is_file(): errors.append("llms.txt missing")
else:
    body=llms.read_text(encoding="utf-8")
    if r"\n" in body: errors.append("llms.txt contains literal backslash-n sequences")
    if not body.startswith("# Agentic Operating Procedure"): errors.append("llms.txt heading missing")
    for term in ("agent-discovery.json","aop-governance","aop-spec","Agent operating boundaries"):
        if term not in body: errors.append(f"llms.txt required reference missing: {term}")
if errors:
    print(f"ASSURANCE FAILED: {len(errors)} issue(s)")
    for e in errors: print("- "+e)
    sys.exit(1)
print("ASSURANCE PASSED: discovery data, inventory, page metadata, local targets and agent boundaries")
