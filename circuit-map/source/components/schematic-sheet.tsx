import { useEffect, useRef, type KeyboardEvent as ReactKeyboardEvent } from "react";
import {
  CIRCUITS,
  CPU,
  NEIGHBORS,
  SHEET,
  stubLines,
  type Chip,
  type FilterId,
  isNodeVisible,
} from "@/data/model";

type TraceMode = "hot" | "held" | "idle" | "dim";

type Props = {
  selected: string;
  preview: string | null;
  filter: FilterId;
  scale: number;
  reduced: boolean;
  onPreview: (id: string | null) => void;
  onSelect: (id: string) => void;
  onZoom: (delta: number) => void;
  onScale: (scale: number) => void;
};

function traceMode(id: string, selected: string, preview: string | null, filter: FilterId): TraceMode {
  if (!isNodeVisible(id, filter)) return "dim";
  if (preview === id) return "hot";
  if (selected === id && !preview) return "hot";
  if (selected === id) return "held";
  return "idle";
}

function packageMode(id: string, selected: string, preview: string | null, filter: FilterId) {
  const visible = isNodeVisible(id, filter);
  const hot = preview === id || (selected === id && !preview);
  const held = selected === id && preview !== null && preview !== id;
  return { visible, hot, held, previewing: preview === id && selected !== id };
}

export function SchematicSheet({
  selected,
  preview,
  filter,
  scale,
  reduced,
  onPreview,
  onSelect,
  onZoom,
  onScale,
}: Props) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const onZoomRef = useRef(onZoom);
  const onScaleRef = useRef(onScale);
  const fitted = useRef(false);
  onZoomRef.current = onZoom;
  onScaleRef.current = onScale;

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const fit = () => {
      if (fitted.current || el.clientWidth < 40) return;
      if (window.matchMedia("(max-width: 800px)").matches) return;
      fitted.current = true;
      const next = Math.min(el.clientWidth / SHEET.w, el.clientHeight / SHEET.h, 1);
      onScaleRef.current(Math.max(0.6, Math.round(next * 10) / 10));
    };
    fit();
    const frame = requestAnimationFrame(fit);
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const onWheel = (event: WheelEvent) => {
      if (!(event.ctrlKey || event.metaKey)) return;
      if (!window.matchMedia("(min-width: 801px)").matches) return;
      event.preventDefault();
      onZoomRef.current(event.deltaY > 0 ? -0.1 : 0.1);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <div
      className="sheet-viewport"
      ref={viewportRef}
      data-zoomed={scale !== 1 ? "true" : "false"}
    >
      <div className="sheet-sizer" style={{ width: SHEET.w * scale, height: SHEET.h * scale }}>
        <div
          className="sheet-stage"
          style={{ width: SHEET.w, height: SHEET.h, transform: `scale(${scale})` }}
        >
          <SheetSvg
            selected={selected}
            preview={preview}
            filter={filter}
            reduced={reduced}
          />
          <PackageBody
            chip={CPU}
            selected={selected}
            preview={preview}
            filter={filter}
            onPreview={onPreview}
            onSelect={onSelect}
            cpu
          />
          {CIRCUITS.map((chip) => (
            <PackageBody
              key={chip.id}
              chip={chip}
              selected={selected}
              preview={preview}
              filter={filter}
              onPreview={onPreview}
              onSelect={onSelect}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function SheetSvg({
  selected,
  preview,
  filter,
  reduced,
}: {
  selected: string;
  preview: string | null;
  filter: FilterId;
  reduced: boolean;
}) {
  return (
    <svg
      className="sheet-svg"
      viewBox={`0 0 ${SHEET.w} ${SHEET.h}`}
      width={SHEET.w}
      height={SHEET.h}
      aria-hidden="true"
    >
      <defs>
        <pattern id="sheet-dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="0.6" cy="0.6" r="0.7" className="sheet-dot" />
        </pattern>
      </defs>
      <rect x="8" y="8" width={SHEET.w - 16} height={SHEET.h - 16} className="sheet-frame" />
      <rect x="12" y="12" width={SHEET.w - 24} height={SHEET.h - 24} fill="url(#sheet-dots)" />
      <text x="24" y="646" className="sheet-rev">
        AO-SCH-001 · REV 01 · VERIFIED NETS
      </text>
      {CIRCUITS.map((chip) => {
        const mode = traceMode(chip.id, selected, preview, filter);
        const stubs = stubLines(chip.box, chip.stubSide);
        return (
          <g key={chip.id} className={`trace trace-${mode}`}>
            {stubs.map((d) => (
              <path key={d} d={d} className="stub" />
            ))}
            {chip.route ? (
              <>
                <path id={`net-${chip.id}`} d={chip.route.d} className="bus" />
                {chip.route.joints.map((joint) => (
                  <circle key={`${joint.x}-${joint.y}`} cx={joint.x} cy={joint.y} r="3.1" className="joint" />
                ))}
                <circle cx={chip.route.from.x} cy={chip.route.from.y} r="3.2" className="joint" />
                <text x={chip.route.label.x} y={chip.route.label.y} className="net-label" textAnchor="middle">
                  {chip.net}
                </text>
                {!reduced && mode !== "dim"
                  ? [0, mode === "hot" ? 0.9 : 1.6].map((begin) => (
                      <circle key={begin} r={mode === "hot" ? 3.4 : 2.5} className="pulse">
                        <animateMotion
                          dur={mode === "hot" ? "1.7s" : "3.4s"}
                          begin={`${begin}s`}
                          repeatCount="indefinite"
                          calcMode="linear"
                        >
                          <mpath href={`#net-${chip.id}`} />
                        </animateMotion>
                      </circle>
                    ))
                  : null}
              </>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}

function PackageBody({
  chip,
  selected,
  preview,
  filter,
  onPreview,
  onSelect,
  cpu = false,
}: {
  chip: Chip;
  selected: string;
  preview: string | null;
  filter: FilterId;
  onPreview: (id: string | null) => void;
  onSelect: (id: string) => void;
  cpu?: boolean;
}) {
  const mode = packageMode(chip.id, selected, preview, filter);
  const wide = chip.links.length > 6;

  function onKeyDown(event: ReactKeyboardEvent<HTMLButtonElement>) {
    const next = NEIGHBORS[chip.id]?.[event.key];
    if (next) {
      event.preventDefault();
      if (!isNodeVisible(next, filter) && next !== "cpu") return;
      document.getElementById(`pkg-btn-${next}`)?.focus();
      return;
    }
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect(chip.id);
    }
  }

  return (
    <article
      className={[
        "pkg",
        cpu ? "pkg-cpu" : "",
        wide ? "pkg-wide" : "",
        mode.hot ? "is-hot" : "",
        mode.held ? "is-held" : "",
        mode.previewing ? "is-preview" : "",
        mode.visible ? "" : "is-dim",
      ]
        .filter(Boolean)
        .join(" ")}
      style={{
        left: chip.box.x,
        top: chip.box.y,
        width: chip.box.w,
        height: chip.box.h,
      }}
      data-node={chip.id}
      inert={mode.visible ? undefined : true}
      onMouseEnter={() => onPreview(chip.id)}
      onMouseLeave={() => onPreview(null)}
      onFocusCapture={() => onPreview(chip.id)}
      onBlurCapture={(event) => {
        const next = event.relatedTarget;
        if (!(next instanceof Node) || !event.currentTarget.contains(next)) onPreview(null);
      }}
    >
      <span className="pin1" aria-hidden="true" />
      <button
        id={`pkg-btn-${chip.id}`}
        type="button"
        className="pkg-select"
        aria-pressed={selected === chip.id}
        aria-keyshortcuts="ArrowUp ArrowDown ArrowLeft ArrowRight Enter"
        onClick={() => onSelect(chip.id)}
        onKeyDown={onKeyDown}
      >
        <span className="pkg-kicker">
          <span>{chip.ref}</span>
          <span>{chip.part}</span>
          <span>{chip.index}</span>
        </span>
        <strong>{chip.title}</strong>
        <small>{chip.subtitle}</small>
        <em>{chip.asset}</em>
      </button>
      <ul className={wide ? "pinout pinout-grid" : "pinout"}>
        {chip.links.map((link, index) => (
          <li key={link.href + link.pin}>
            <a
              href={link.href}
              target="_blank"
              rel="noreferrer noopener"
              onClick={() => onSelect(chip.id)}
            >
              <span>P{index + 1}</span>
              {link.pin}
            </a>
          </li>
        ))}
      </ul>
    </article>
  );
}
