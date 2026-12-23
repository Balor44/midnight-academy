import Link from "next/link";

const projects = [
  { number: "01", title: "Counter", concept: "Public ledger state & circuits", status: "read", href: "/projects/counter" },
  { number: "02", title: "PIN Door", concept: "Witnesses & private state", status: "read", href: "/projects/pin-door" },
  { number: "03", title: "Sealed Prediction", concept: "Commitments", status: "read", href: "/projects/sealed-prediction" },
  { number: "04", title: "Pseudonymous Board", concept: "Identity without revealing who you are", status: "read", href: "/projects/pseudonymous-board" },
  { number: "05", title: "Over-18 Check", concept: "Selective disclosure with a trusted issuer", status: "read", href: "/projects/over-18-check" },
  { number: "06", title: "Todo App", concept: "CRUD & storage", status: "read", href: "/projects/todo" },
  { number: "07", title: "Private Voting", concept: "Private votes, verification", status: "read", href: "/projects/voting" },
  { number: "08", title: "Messaging", concept: "Encrypted communication", status: "read", href: "/projects/messaging" },
  { number: "09", title: "Identity", concept: "Selective disclosure", status: "read", href: "/projects/identity" },
];

export default function Projects() {
  return (
    <main className="academy-pattern px-8 md:px-24 py-16 max-w-3xl">
      <h1 className="font-display text-4xl mb-4">Mini Projects</h1>
      <p className="text-[var(--color-muted)] mb-12">
        Each project introduces exactly one new idea, building on the fundamentals from the Curriculum.
      </p>

      <ul className="flex flex-col">
        {projects.map((p) => {
          const row = (
           <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-5">
              <div className="flex items-center gap-4 sm:gap-6">
                <span className="font-mono text-[var(--color-accent)]">{p.number}</span>
                <div>
                  <div className="text-lg">{p.title}</div>
                  <div className="text-[var(--color-muted)] text-sm">{p.concept}</div>
                </div>
              </div>
              <span
                className={
                  p.status === "ready"
                    ? "font-mono text-xs uppercase text-[var(--color-verified)]"
                    : "font-mono text-xs uppercase text-[var(--color-muted)]"
                }
              >
                {p.status}
              </span>
            </div>
          );
          return (
            <li key={p.number} className="border-b border-[var(--color-surface)]">
              {p.href ? (
                <Link href={p.href} className="block hover:opacity-70 transition">
                  {row}
                </Link>
              ) : (
                row
              )}
            </li>
          );
        })}
      </ul>
    </main>
  );
}

