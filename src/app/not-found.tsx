import { ActionLink } from "@/components/common/ActionButton";

export default function NotFoundPage() {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-6 text-center"
    >
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-gold-400">
        404 • Uncharted Sector
      </p>
      <h1
        id="not-found-heading"
        className="mt-3 font-display text-4xl font-semibold text-ink-primary sm:text-5xl"
      >
        Coordinates Not Found
      </h1>
      <p className="mt-3 text-sm text-ink-secondary">
        The requested route does not exist in Project Odyssey. Return to the main universe shell.
      </p>
      <div className="mt-6">
        <ActionLink href="/" variant="primary">
          Return to Arrival
        </ActionLink>
      </div>
    </section>
  );
}
