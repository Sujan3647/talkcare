import Link from "next/link";

export default function Logo() {
  return (
    <div className="logo-wrap">
      <Link href="/" aria-current="page" className="logo-block w-nav-brand w--current">
        <img loading="lazy" src="https://cdn.prod.website-files.com/691dbb31dcbaff7bc4d82933/691eb74237fc50a9995fa6e9_e090fa747fa586e1d8c451b05bb08e5c_logo.svg" alt="Logo light" className="logo"/>
      </Link>
    </div>
  );
}
