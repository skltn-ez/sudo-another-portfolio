export default function SectionHead({ num, title }) {
  return (
    <header className="section-head reveal">
      <span className="num">{num}.</span>
      <h2>{title}</h2>
      <span className="line" />
    </header>
  )
}
