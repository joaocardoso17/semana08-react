function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="React em componentes, início">
        <span className="brand-mark" aria-hidden="true">
          R
        </span>
        <span>react<span className="brand-light">.em partes</span></span>
      </a>
      <span className="header-note">
        <span className="status-dot" aria-hidden="true" />
        aprendendo a construir
      </span>
    </header>
  )
}

export default Header
