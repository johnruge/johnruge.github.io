export default function ScrollBox({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="flex min-h-0 scroll-mt-28 flex-col border border-line sm:scroll-mt-20"
    >
      <h2
        id={`${id}-title`}
        className="label shrink-0 border-b border-line bg-wash px-4 py-2.5"
      >
        {id}
      </h2>
      <div
        data-scroller
        tabIndex={0}
        role="group"
        aria-labelledby={`${id}-title`}
        className="min-h-0 divide-y divide-line overscroll-contain outline-offset-[-2px] fit:flex-1 fit:overflow-y-auto"
      >
        {children}
      </div>
    </section>
  );
}
