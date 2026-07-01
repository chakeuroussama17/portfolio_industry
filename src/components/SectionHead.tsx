interface Props {
  index: string;
  title: string;
  /** id applied to the heading so a section can aria-labelledby it */
  headingId?: string;
}

/** FIG-style numbered section header with a dashed dimension rule. */
export function SectionHead({ index, title, headingId }: Props) {
  return (
    <div className="section-head">
      <span className="index">{index}</span>
      <h2 id={headingId}>{title}</h2>
      <span className="rule" aria-hidden="true" />
    </div>
  );
}
