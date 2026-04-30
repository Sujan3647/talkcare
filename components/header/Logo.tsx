import Link from "next/link";

export default function Logo() {
  return (
    <div className="logo-wrap">
      <Link href="/" aria-current="page" className="logo-block w-nav-brand w--current" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
        <span className="logo-text" style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.02em', margin: 0 }}>CareMe</span>
      </Link>
    </div>
  );
}
