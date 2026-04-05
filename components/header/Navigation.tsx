import Link from "next/link";

export default function Navigation() {
  return (
    <nav role="navigation" className="nav-menu w-nav-menu">
      <div className="nav-link-box">
        <Link href="/" aria-current="page" className="nav-link w-nav-link w--current">Home</Link>
      </div>
      <div className="nav-link-box">
        <Link href="/about" className="nav-link w-nav-link">About</Link>
      </div>
      <div className="nav-link-box">
        <div data-delay="0" data-hover="false" className="nav-dropdown w-dropdown">
          <div className="nav-dropdown-toggle w-dropdown-toggle">
            <div className="nav-link">Pages</div>
            <div className="nav-dropdown-icon w-icon-dropdown-toggle"></div>
          </div>
          <nav className="nav-submenu-list w-dropdown-list">
            <div className="nav-submenu-wrap">
              <div className="nav-submenu-main">
                <div className="nav-submenu-flex">
                  <div className="nav-submenu-item"><Link href="/" className="submenu-link w-inline-block w--current"><div className="submenu-dot"></div><div className="submenu-text">Home 1</div></Link></div>
                  <div className="nav-submenu-item"><Link href="/home-2" className="submenu-link w-inline-block"><div className="submenu-dot"></div><div className="submenu-text">Home 2</div></Link></div>
                  <div className="nav-submenu-item"><Link href="/about" className="submenu-link w-inline-block"><div className="submenu-dot"></div><div className="submenu-text">About</div></Link></div>
                  <div className="nav-submenu-item"><Link href="/services" className="submenu-link w-inline-block"><div className="submenu-dot"></div><div className="submenu-text">Service</div></Link></div>
                  <div className="nav-submenu-item"><Link href="/services/stress-management" className="submenu-link w-inline-block"><div className="submenu-dot"></div><div className="submenu-text">Service details</div></Link></div>
                  <div className="nav-submenu-item"><Link href="/blog" className="submenu-link w-inline-block"><div className="submenu-dot"></div><div className="submenu-text">Blog</div></Link></div>
                  <div className="nav-submenu-item"><Link href="/blogs/building-healthier-relationships-through-counselling" className="submenu-link w-inline-block"><div className="submenu-dot"></div><div className="submenu-text">Blog details</div></Link></div>
                </div>
                <div id="w-node-_8215b9b3-03a3-f400-4110-ecaf0d72e673-0d72e637" className="nav-submenu-flex">
                  <div className="nav-submenu-item"><Link href="/faq" className="submenu-link w-inline-block"><div className="submenu-dot"></div><div className="submenu-text">Faq</div></Link></div>
                  <div className="nav-submenu-item"><Link href="/contact" className="submenu-link w-inline-block"><div className="submenu-dot"></div><div className="submenu-text">Contact</div></Link></div>
                  <div className="nav-submenu-item"><Link href="/team" className="submenu-link w-inline-block"><div className="submenu-dot"></div><div className="submenu-text">Team</div></Link></div>
                  <div className="nav-submenu-item"><Link href="/teams/dr-emily-carter" className="submenu-link w-inline-block"><div className="submenu-dot"></div><div className="submenu-text">Team details</div></Link></div>
                  <div className="nav-submenu-item"><Link href="/case-studies" className="submenu-link w-inline-block"><div className="submenu-dot"></div><div className="submenu-text">Case studies</div></Link></div>
                  <div className="nav-submenu-item"><Link href="/case-studies/anxiety-awareness-program" className="submenu-link w-inline-block"><div className="submenu-dot"></div><div className="submenu-text">Case studies details</div></Link></div>
                  <div className="nav-submenu-item"><Link href="/404" className="submenu-link w-inline-block"><div className="submenu-dot"></div><div className="submenu-text">Error 404</div></Link></div>
                </div>
              </div>
            </div>
          </nav>
        </div>
      </div>
      <div className="nav-link-box">
        <Link href="/services" className="nav-link w-nav-link">Services</Link>
      </div>
      <div className="nav-link-box">
        <Link href="/blog" className="nav-link w-nav-link">Blog</Link>
      </div>
    </nav>
  );
}
