import Link from "next/link";

// Projects moved onto the home page; this keeps old links to /projects working.
// A static export has no server to redirect with, so the page does it.
export default function Projects() {
  return (
    <main className="p-8">
      <meta httpEquiv="refresh" content="0;url=/#projects" />
      <Link href="/#projects" className="site-link">
        Projects are on the home page
      </Link>
    </main>
  );
}
