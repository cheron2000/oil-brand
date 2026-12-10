import Link from "next/link";
export default function NotFound(){return <section className="page-hero"><div className="container not-found"><div className="eyebrow">404 — PAGE NOT FOUND</div><h1>This page took<br/><em>a wrong turn.</em></h1><p>The page may have moved or no longer exists.</p><Link className="button button--dark" href="/">Back to home →</Link></div></section>}
