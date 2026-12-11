import { useState } from 'react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="header" id="top">
      <div className="inner header-inner">

        <a className="logo" href="#top">
          <strong>HYUN HWA</strong>
          <span>Creative Portfolio</span>
        </a>

        <button
          aria-controls="menu"
          aria-expanded={menuOpen}
          className="menu-btn"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}>
          메뉴
        </button>

        <nav
          aria-label="주 메뉴"
          className={menuOpen ? 'nav open' : 'nav'}
          id="menu">
          <ul>
            <li><a href="#work" onClick={() => setMenuOpen(false)}>Work</a></li>
            <li><a href="#profile" onClick={() => setMenuOpen(false)}>Profile</a></li>
            <li><a href="#project" onClick={() => setMenuOpen(false)}>Project</a></li>
            <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
          </ul>
        </nav>

        <a className="header-btn" href="#contact">연락하기</a>

      </div>
    </header>
  );
}