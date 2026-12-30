import Link from "next/link";

export default function NotFound() {
  return (
    <section className="phead tall"><div className="wrap">
      <h1>This page <em>doesn’t exist</em></h1><p>The link may be old.</p>
      <div className="row"><Link className="btn" href="/">Go to the home page</Link></div>
    </div></section>
  );
}
