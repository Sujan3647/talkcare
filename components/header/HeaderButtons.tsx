import Link from "next/link";

export default function HeaderButtons() {
  return (
    <div className="header-extra">
      <div className="header-btn-box">
        <div className="button-block">
          <Link href="/contact" className="button w-inline-block">
            <div className="button-text">Book a session</div>
            <div className="button-overlay"></div>
          </Link>
        </div>
      </div>
      <div className="menu-button bg-color w-nav-button">
        <div className="menu-icon w-icon-nav-menu"></div>
      </div>
    </div>
  );
}
