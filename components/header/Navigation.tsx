import Link from "next/link";

export default function Navigation() {
  const links = [
    { label: "Home", href: "/" },
    { label: "Experts", href: "/team" },
    { label: "Programs", href: "/services" },
    { label: "Resources", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <nav style={{ display: 'flex', gap: '36px', alignItems: 'center', whiteSpace: 'nowrap', flexShrink: 0 }}>
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          style={{
            color: '#1A202C',
            fontWeight: 500,
            fontSize: '0.95rem',
            textDecoration: 'none',
            position: 'relative',
            paddingBottom: '4px',
          }}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
