import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Github } from "lucide-react";
import { SchematicSheet } from "@/components/schematic-sheet";
import { DetailRail, LifecycleRail, StackedPinout } from "@/components/map-panels";
import {
  FILTERS,
  NODES,
  ORG,
  SITE,
  getNode,
  isNodeVisible,
  type FilterId,
} from "@/data/model";

export const Route = createFileRoute("/")({ component: Home });

const SCALE_MIN = 0.6;
const SCALE_MAX = 1.6;

function Home() {
  const [selected, setSelected] = useState("enterprise");
  const [preview, setPreview] = useState<string | null>(null);
  const [filter, setFilter] = useState<FilterId>("all");
  const [scale, setScale] = useState(0.8);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (isNodeVisible(selected, filter)) return;
    const next = NODES.find((node) => node.id !== "cpu" && isNodeVisible(node.id, filter));
    if (next) setSelected(next.id);
  }, [filter, selected]);

  const shownId = preview && isNodeVisible(preview, filter) ? preview : selected;
  const shown = getNode(shownId);
  const mode = preview && preview !== selected && isNodeVisible(preview, filter) ? "preview" : "selected";

  function zoomBy(delta: number) {
    setScale((current) => {
      const next = Math.round((current + delta) * 10) / 10;
      return Math.min(SCALE_MAX, Math.max(SCALE_MIN, next));
    });
  }

  function applyFilter(next: FilterId) {
    setFilter(next);
    setPreview(null);
  }

  return (
    <main className="page">
      <header className="mast">
        <a className="mark" href="#system-map">
          <span className="mark-die" aria-hidden="true">
            AO
          </span>
          <span>
            <strong>Agentic Operations</strong>
            <small>AO-SCH-001 · Operating model</small>
          </span>
        </a>
        <nav className="mast-links" aria-label="Sources">
          <a href={`${SITE}/#system-map`} target="_blank" rel="noreferrer noopener">
            Org site
          </a>
          <a href={ORG} target="_blank" rel="noreferrer noopener">
            <Github aria-hidden="true" />
            GitHub
          </a>
        </nav>
      </header>

      <section className="intro" id="system-map">
        <p className="eyebrow">Interactive system map</p>
        <h1>Explore the operating model</h1>
        <p className="lede">
          Agentic Operations is the CPU. Six branch ICs hang off its buses. Hover or focus to preview a
          circuit. Select it to hold the branch. Filter domains or zoom the sheet; every pin opens its
          source.
        </p>
      </section>

      <div className="tools" aria-label="System map controls">
        <div className="filters" role="group" aria-label="Filter system map by domain">
          {FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={filter === item.id}
              className={filter === item.id ? "is-active" : undefined}
              onClick={() => applyFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="zoom" role="group" aria-label="System map zoom">
          <button type="button" onClick={() => zoomBy(-0.1)} aria-label="Zoom out" disabled={scale <= SCALE_MIN}>
            −
          </button>
          <span className="zoom-level">{Math.round(scale * 100)}%</span>
          <button type="button" onClick={() => zoomBy(0.1)} aria-label="Zoom in" disabled={scale >= SCALE_MAX}>
            +
          </button>
          <button
            type="button"
            onClick={() => setScale(1)}
            disabled={scale === 1}
          >
            Reset
          </button>
        </div>
      </div>
      <p className="hint">
        <span className="hint-keys">Arrow keys move between packages. Enter selects. Ctrl + scroll zooms. </span>
        A pulse is a signal on that bus. A junction dot is a bend, not a new domain. Open a pin for the guide,
        specification or repository.
      </p>

      <div className="only-desktop">
        <SchematicSheet
          selected={selected}
          preview={preview}
          filter={filter}
          scale={scale}
          reduced={reduced}
          onPreview={setPreview}
          onSelect={setSelected}
          onZoom={zoomBy}
          onScale={setScale}
        />
        <DetailRail node={shown} mode={mode} onSelect={() => preview && setSelected(preview)} />
      </div>

      <div className="only-mobile">
        <StackedPinout nodes={NODES} selected={selected} filter={filter} onSelect={setSelected} />
      </div>

      <p className="caption">
        <span className="caption-dot" aria-hidden="true" />A navigable system sheet. Select a circuit to
        read its role, or open a pin for the guide, specification or repository.
      </p>

      <LifecycleRail />

      <footer className="endnote">
        <span>AO / 01</span>
        <p>Build accountable operations around clear purpose, bounded authority and evidence that can be reviewed.</p>
        <a href={ORG} target="_blank" rel="noreferrer noopener">
          Explore the organization
        </a>
      </footer>
    </main>
  );
}
