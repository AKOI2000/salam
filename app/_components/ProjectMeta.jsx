function formatTimeline(timeline) {
  if (!timeline) return null;
  const trimmed = String(timeline).trim();
  if (!trimmed) return null;
  if (trimmed === "1") return "1 week";
  return /^\d+(\s*[-–]\s*\d+)?$/.test(trimmed) ? `${trimmed} weeks` : trimmed;
}

function ProjectMeta({ project = {}, indexLabel }) {
  const { metadata, excerpt, title } = project;

  if (!metadata) return null;

  const { client, role, timeline, tools = [], deliverables = [] } = metadata;

  const coreSpecs = [
    { num: "01", label: "Client", value: client },
    { num: "02", label: "Role", value: role },
    { num: "03", label: "Timeline", value: formatTimeline(timeline) },
  ].filter((item) => Boolean(item.value));

  const hasTags = tools?.length > 0 || deliverables?.length > 0;
  if (!coreSpecs.length && !hasTags) return null;

  return (
    <section
      id="case-content"
      className="cs-dossier"
      aria-label="Production specifications"
    >
      <div className="cs-dossier__inner">
        {/* Left: Editorial Film Slate & Brief Overview */}
        <div className="cs-dossier__left">
          <div className="cs-dossier__header">
            <span className="cs-dossier__eyebrow">
              <i aria-hidden="true" />
              Production Dossier {indexLabel ? `// ${indexLabel}` : ""}
            </span>
            <h2 className="cs-dossier__heading">
              {excerpt
                ? excerpt
                : `Motion direction and visual craft crafted for ${client || title}.`}
            </h2>
          </div>

          {deliverables?.length > 0 && (
            <div className="cs-dossier__deliverables">
              <span className="cs-dossier__sub-label">Deliverables</span>
              <div className="cs-dossier__chips">
                {deliverables.map((item) => (
                  <span
                    key={item}
                    className="cs-dossier__chip cs-dossier__chip--accent"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Structured Numbered Credits & Toolkit Stack */}
        <div className="cs-dossier__right">
          {coreSpecs.length > 0 && (
            <dl className="cs-dossier__specs">
              {coreSpecs.map((spec) => (
                <div key={spec.label} className="cs-dossier__spec-row">
                  <dt>
                    <span className="cs-dossier__num">{spec.num}</span>
                    <span>{spec.label}</span>
                  </dt>
                  <dd>{spec.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {tools?.length > 0 && (
            <div className="cs-dossier__tools">
              <span className="cs-dossier__sub-label">Software &amp; Stack</span>
              <div className="cs-dossier__chips">
                {tools.map((tool) => (
                  <span key={tool} className="cs-dossier__chip">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default ProjectMeta;
