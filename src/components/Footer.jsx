export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span className="footer-mono">
          © {new Date().getFullYear()} skltn — built with react + vite · zero frameworks were harmed
        </span>
        <div className="footer-right">
          <span className="footer-hint">[j/k] sections · [/] terminal</span>
          <a className="footer-top" href="#top">
            [ back to top ]
          </a>
        </div>
      </div>
    </footer>
  )
}
