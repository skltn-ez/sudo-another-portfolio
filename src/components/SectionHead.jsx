import { sections } from '../data.js'

/** The number is the key that jumps here (see useKeyboardNav). */
export default function SectionHead({ id, note }) {
  return (
    <header className="section-head">
      <h2>
        <span className="num" aria-hidden="true">
          {sections.indexOf(id) + 1}
        </span>
        {id}
      </h2>
      {note && <p className="section-note">{note}</p>}
    </header>
  )
}
