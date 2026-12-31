import type { GuideBlock, GuideSection } from "./guide.ts";

export function GuideSections({ sections, idPrefix }: { sections: GuideSection[]; idPrefix: string }) {
  return (
    <>
      {sections.map(section => (
        <section key={section.id} id={`${idPrefix}${section.id}`} className="cf-guide-section">
          <h3>{section.title}</h3>
          {section.blocks.map((block, index) => <GuideBlockView key={`${section.id}-${index}`} block={block} />)}
        </section>
      ))}
    </>
  );
}

function GuideBlockView({ block }: { block: GuideBlock }) {
  if (block.kind === "p") {
    return (
      <p>
        {block.text}
        {block.source && <> <a href={block.source.href} target="_blank" rel="noreferrer">{block.source.label} ↗</a></>}
      </p>
    );
  }
  if (block.kind === "formula") {
    return (
      <div className="cf-formula">
        {block.lines.map(line => <div key={line}>{line}</div>)}
        {block.note && <small>{block.note}</small>}
      </div>
    );
  }
  if (block.kind === "list") {
    return block.ordered ? (
      <ol>{block.items.map((item, index) => <li key={index}>{item}</li>)}</ol>
    ) : (
      <ul>{block.items.map((item, index) => <li key={index}>{item}</li>)}</ul>
    );
  }
  return (
    <div className="cf-table-wrap">
      <table className="cf-guide-table">
        <caption>{block.caption}</caption>
        <thead>
          <tr>{block.headers.map(header => <th key={header} scope="col">{header}</th>)}</tr>
        </thead>
        <tbody>
          {block.rows.map(row => (
            <tr key={row.join("|")}>
              {row.map((cell, index) => index === 0
                ? <th key={index} scope="row">{cell}</th>
                : <td key={index}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
