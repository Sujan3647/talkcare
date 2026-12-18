import Link from "next/link";

export default function Logo({ height = 44 }: { height?: number }) {
  return (
    <div style={{ flexShrink: 0 }}>
      <Link href="/" aria-label="TalkCare home" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
        <img
          src="/logo/talkcare-logo.png"
          alt="TalkCare"
          className="tc-logo-img"
          style={{ height: `${height}px`, width: 'auto', maxWidth: 'none', display: 'block' }}
        />
      </Link>
    </div>
  );
}
