import Image from "next/image";
import Nav from "@/components/Nav";
import ScrollBox from "@/components/ScrollBox";
import SiteLink from "@/components/SiteLink";
import { contactLinks, experience, name, projects } from "@/lib/site";

export default function Home() {
  return (
    <div className="mx-auto flex min-h-dvh max-w-7xl flex-col px-6 tracking-tight sm:px-8 fit:h-dvh">
      <header className="sticky top-0 z-10 -mx-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 bg-background/80 px-6 py-4 backdrop-blur-xl sm:-mx-8 sm:px-8 sm:py-6">
        <h1 className="font-serif text-2xl leading-none tracking-[-0.04em] sm:text-3xl">
          {name}
        </h1>
        <Nav />
      </header>

      <main className="flex min-h-0 flex-1 flex-col gap-7 pt-2">
        <p className="max-w-4xl text-pretty text-base leading-7 text-copy">
          I’m a rising senior at{" "}
          <SiteLink href="https://www.uchicago.edu">UChicago</SiteLink> majoring
          in computer science, with experience in backend systems,
          infrastructure, and product engineering. Recently, I worked at HubSpot
          building data ingestion infrastructure.
        </p>

        <div className="grid min-h-0 flex-1 gap-8 lg:grid-cols-2 lg:gap-6">
          <ScrollBox id="projects">
            {projects.map((project) => (
              <article key={project.name} className="space-y-1.5 px-4 py-4 hover:bg-wash">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="entry-title">{project.name}</h3>
                  <p className="label flex shrink-0 gap-x-4">
                    {project.links
                      ? project.links.map((link) => (
                          <SiteLink key={link.href} href={link.href}>
                            {link.label}
                          </SiteLink>
                        ))
                      : "course project"}
                  </p>
                </div>
                <p className="text-sm leading-6 text-muted">{project.stack}</p>
                <p className="entry-copy">{project.description}</p>
              </article>
            ))}
          </ScrollBox>

          <ScrollBox id="experience">
            {experience.map((job) => (
              <article key={job.org} className="flex gap-4 px-4 py-4 hover:bg-wash">
                <Image
                  src={job.logo}
                  alt=""
                  width={44}
                  height={44}
                  className={`size-11 shrink-0 rounded-md object-contain ${job.tile ? "border border-line bg-white p-0.5" : ""}`}
                />
                <div className="min-w-0 flex-1 space-y-1.5">
                  {/* Two resume-style columns, or stacked lines on a phone. */}
                  <div className="flex flex-wrap items-baseline gap-x-4 text-sm leading-6 sm:grid sm:grid-cols-[minmax(0,1fr)_auto]">
                    <h3 className="entry-title w-full">
                      <SiteLink href={job.href}>{job.org}</SiteLink>
                    </h3>
                    <p className="order-2 font-mono text-xs text-copy sm:order-none sm:text-right">
                      {job.date}
                    </p>
                    <p className="order-1 w-full font-medium text-copy sm:order-none">
                      {job.role}
                    </p>
                    <p className="order-3 text-muted sm:order-none sm:text-right">
                      {job.place}
                    </p>
                  </div>
                  {job.summary ? (
                    <p className="entry-copy">{job.summary}</p>
                  ) : null}
                  {job.courses ? (
                    <ul className="entry-copy">
                      {job.courses.map((course) => (
                        <li key={course}>{course}</li>
                      ))}
                    </ul>
                  ) : null}
                  {job.paper ? (
                    <p className="entry-copy break-all">
                      <SiteLink href={job.paper}>{job.paper}</SiteLink>
                    </p>
                  ) : null}
                </div>
              </article>
            ))}
          </ScrollBox>
        </div>
      </main>

      <footer className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 py-5">
        <p className="text-sm leading-6 text-copy">
          Best way to reach me is email.
        </p>
        <p className="label flex gap-x-5">
          {contactLinks.map((link) => (
            <SiteLink key={link.href} href={link.href}>
              {link.label}
            </SiteLink>
          ))}
        </p>
      </footer>
    </div>
  );
}
