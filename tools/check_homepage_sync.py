#!/usr/bin/env python3
"""Fail when the checked-in homepage body drifts from the canonical page source."""
from __future__ import annotations
import ast
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
generator = (ROOT / "tools/build_pages.py").read_text(encoding="utf-8")
published = (ROOT / "index.html").read_text(encoding="utf-8")

tree = ast.parse(generator, filename="tools/build_pages.py")
assignment = next(
    node for node in tree.body
    if isinstance(node, ast.Assign)
    and any(isinstance(target, ast.Name) and target.id == "PAGES" for target in node.targets)
)
pages = ast.literal_eval(assignment.value)
source_body = pages["index.html"][0].strip("\n")
match = re.search(
    r'<main id="main-content" class="site-main">\s*(.*?)\s*</main>',
    published,
    flags=re.DOTALL,
)
if match is None:
    print("HOMEPAGE SYNC FAILED: generated main content wrapper not found")
    sys.exit(1)

published_body = match.group(1).strip("\n")
if published_body != source_body:
    print("HOMEPAGE SYNC FAILED: checked-in index.html differs from PAGES['index.html'] in tools/build_pages.py")
    sys.exit(1)

if "js/procedure-explorer.js" not in generator or "js/procedure-explorer.js" not in published:
    print("HOMEPAGE SYNC FAILED: canonical or published 2D Procedure Explorer reference is missing")
    sys.exit(1)
if "js/procedure-canvas-home.js" in generator or "js/procedure-canvas-home.js" in published:
    print("HOMEPAGE SYNC FAILED: superseded homepage 3D renderer is still referenced")
    sys.exit(1)
if "<title>Home — Agentic Operating Procedure</title>" not in published:
    print("HOMEPAGE SYNC FAILED: published page title is stale")
    sys.exit(1)
if "guided procedure journeys, interactive decision paths, knowledge and governance" not in published:
    print("HOMEPAGE SYNC FAILED: published homepage description is stale")
    sys.exit(1)
if "js/circuit-home.js" in published:
    print("HOMEPAGE SYNC FAILED: superseded homepage renderer is still referenced")
    sys.exit(1)
if "data-circuit-home" in published:
    print("HOMEPAGE SYNC FAILED: superseded organisation map remains in the published homepage")
    sys.exit(1)

print("HOMEPAGE SYNC PASSED: checked-in index.html matches the canonical homepage body")
