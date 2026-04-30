import Link from "next/link";

export default function HeaderButtons() {
  return (
    <div>
      <Link href="/contact" style={{
        display: 'inline-block',
        padding: '10px 28px',
        backgroundColor: '#2C7A7B',
        color: '#fff',
        fontSize: '0.95rem',
        fontWeight: 600,
        borderRadius: '50px',
        textDecoration: 'none',
        transition: 'background-color 0.2s ease'
      }}>
        Book Session
      </Link>
    </div>
  );
}
