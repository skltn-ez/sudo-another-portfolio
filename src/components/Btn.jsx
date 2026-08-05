/**
 * Terminal-style button: `[ label ]`.
 * Renders an <a> when `href` is given, otherwise a <button>.
 * The brackets are decorative and hidden from screen readers.
 */
export default function Btn({ href, variant, className, onClick, children, ...rest }) {
  const classes = ['btn', variant === 'primary' ? 'btn-primary' : null, className]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      <span className="btn-bracket" aria-hidden="true">
        [
      </span>
      {children}
      <span className="btn-bracket" aria-hidden="true">
        ]
      </span>
    </>
  )

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    )
  }

  return (
    <button type="button" className={classes} onClick={onClick} {...rest}>
      {content}
    </button>
  )
}
