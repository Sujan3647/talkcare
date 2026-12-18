import Link from "next/link";
import AccountLink from "./AccountLink";

export default function HeaderButtons() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
      <AccountLink />
      <Link href="/appointment" className="tc-book-btn" style={{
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
      <style>{`.tc-book-btn:hover { background-color: #234E52 !important; }`}</style>
    </div>
  );
}
