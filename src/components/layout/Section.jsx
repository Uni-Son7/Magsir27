export default function Section({ id, className = "", children, ref }) {
  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={`${id}-title`}
      className={`relative isolate overflow-hidden px-6 py-24 sm:px-10 md:py-32 ${className}`}
    >
      {children}
    </section>
  );
}
