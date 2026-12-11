export default function SectionHeading({ id, eyebrow, title, copy }) {
  return <div className="section-heading"><span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span><h2 id={id}>{title}</h2>{copy && <p>{copy}</p>}</div>;
}
