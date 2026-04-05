import Link from "next/link";

export default function Logo() {
  return (
    <div className="logo-wrap">
      <Link href="/" aria-current="page" className="logo-block w-nav-brand w--current">
        <img loading="lazy" src="/talkcarelogo.svg" alt="Talkcare Logo" className="logo"/>
      </Link>
    </div>
  );
}
