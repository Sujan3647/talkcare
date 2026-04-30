import Link from "next/link";

export default function Logo() {
  return (
    <div style={{ flexShrink: 0 }}>
      <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
        <img src="/logo/caremelogo.png" alt="CareMe" style={{ height: '85px', width: 'auto', maxWidth: 'none', display: 'block', visibility: 'visible', opacity: 1 }} />
      </Link>
    </div>
  );
}
