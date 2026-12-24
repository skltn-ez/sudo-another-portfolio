export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span className="footer-mono">
          © {new Date().getFullYear()} Mandip Gautam. Built with React and Vite.
        </span>
        <div className="footer-right">
          <span className="footer-hint">keys: j, k or 1–5 to move, / for the terminal</span>
          <a className="footer-top" href="#top">
            back to top
          </a>
        </div>
      </div>
    </footer>
  )
}
