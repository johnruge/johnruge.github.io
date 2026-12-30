import Nav from "@/components/Nav";
import SiteLink from "@/components/SiteLink";
import { projects } from "@/lib/site";

export default function Projects() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav showHome />
      <main className="site-main">
        <section className="space-y-4">
          <h1 className="page-title">things I have built</h1>
        </section>

        <section className="section">
          <div className="divide-y divide-line">
            {projects.map((project) => (
              <article
                key={project.name}
                className="entry py-6 first:pt-0 last:pb-0"
              >
                <div className="entry-date flex flex-wrap gap-x-5 gap-y-1 sm:flex-col">
                  {project.links
                    ? project.links.map((link) => (
                        <div key={link.href}>
                          <SiteLink href={link.href}>{link.label}</SiteLink>
                        </div>
                      ))
                    : "course project"}
                </div>
                <div className="min-w-0 space-y-1">
                  <h2 className="entry-title">{project.name}</h2>
                  <p className="entry-meta">{project.stack}</p>
                  <div className="space-y-3">
                    {project.description.map((paragraph) => (
                      <p key={paragraph} className="entry-copy">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
