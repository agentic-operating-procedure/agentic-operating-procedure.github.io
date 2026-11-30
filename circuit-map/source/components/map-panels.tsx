import { ArrowUpRight } from "lucide-react";
import { LIFECYCLE, isNodeVisible, type Chip, type FilterId } from "@/data/model";

export function DetailRail({
  node,
  mode,
  onSelect,
}: {
  node: Chip;
  mode: "preview" | "selected";
  onSelect: () => void;
}) {
  return (
    <section className="detail" id="map-detail" aria-live="polite" aria-atomic="true">
      <div className="detail-id">
        <p className="detail-kicker">
          <span>{node.ref}</span>
          <span>{node.net}</span>
        </p>
        <h2>{node.detailTitle}</h2>
        <p className="detail-domain">{node.domainLabel}</p>
      </div>
      <div className="detail-copy">
        <p className="mode-flag">{mode === "preview" ? "Preview" : "Selected"}</p>
        <p>{node.copy}</p>
        {mode === "preview" ? (
          <button type="button" className="text-action" onClick={onSelect}>
            Select this branch
          </button>
        ) : null}
      </div>
      <div className="detail-sources">
        <p className="detail-kicker">Sources</p>
        <ul className="netlist">
          {node.links.map((link, index) => (
            <li key={link.href + link.label}>
              <span className="net-pin">P{index + 1}</span>
              <a href={link.href} target="_blank" rel="noreferrer noopener">
                <span>{link.label}</span>
                <ArrowUpRight aria-hidden="true" />
              </a>
              <span className="kind">{link.kind}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function StackedPinout({
  nodes,
  selected,
  filter,
  onSelect,
}: {
  nodes: Chip[];
  selected: string;
  filter: FilterId;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="stack" aria-label="Operating model, stacked pinout">
      {nodes.map((node) => {
        const visible = isNodeVisible(node.id, filter);
        const open = selected === node.id;
        return (
          <article
            key={node.id}
            className={open ? "stack-card is-open" : "stack-card"}
            hidden={!visible}
          >
            <button
              type="button"
              className="stack-head"
              aria-expanded={open}
              onClick={() => onSelect(node.id)}
            >
              <span className="stack-glyph" aria-hidden="true">
                <svg viewBox="0 0 72 28">
                  <path d="M4 14 H28" />
                  <circle cx="28" cy="14" r="2.2" />
                  <rect x="36" y="4" width="32" height="20" />
                  <circle cx="42" cy="10" r="1.6" />
                </svg>
              </span>
              <span className="stack-id">
                <b>
                  {node.ref} · {node.index}
                </b>
                <small>{node.domainLabel}</small>
              </span>
              <span className="stack-name">
                <strong>{node.title}</strong>
                <small>{node.subtitle}</small>
              </span>
            </button>
            {open ? (
              <div className="stack-body">
                <p>{node.copy}</p>
                <ul className="netlist">
                  {node.links.map((link, index) => (
                    <li key={link.href + link.pin}>
                      <span className="net-pin">P{index + 1}</span>
                      <a href={link.href} target="_blank" rel="noreferrer noopener">
                        <span>{link.label}</span>
                        <ArrowUpRight aria-hidden="true" />
                      </a>
                      <span className="kind">{link.kind}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </article>
        );
      })}
    </div>
  );
}

export function LifecycleRail() {
  return (
    <section className="life" aria-label="Governed agent lifecycle">
      <div className="life-intro">
        <p className="eyebrow">Timing bus</p>
        <h2>A governed agent lifecycle</h2>
        <p>
          Each stage has a specification or service. Evidence returns for validation, re-certification and
          continuous improvement.
        </p>
      </div>
      <ol className="life-steps">
        {LIFECYCLE.map((step, index) => (
          <li key={step.step}>
            <a href={step.href} target="_blank" rel="noreferrer noopener">
              <span>
                {step.step} / {step.verb}
              </span>
              <strong>{step.title}</strong>
              <small>{step.detail}</small>
            </a>
            {index < LIFECYCLE.length - 1 ? <i className="life-trace" aria-hidden="true" /> : null}
          </li>
        ))}
      </ol>
    </section>
  );
}
