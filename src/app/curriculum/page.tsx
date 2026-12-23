const modules = [
  { number: "01", title: "What is Midnight?", status: "read", href: "/curriculum/what-is-midnight" },
  { number: "02", title: "Blockchain Basics", status: "read", href: "/curriculum/blockchain-basics" },
  { number: "03", title: "Development Environment", status: "read", href: "/curriculum/development-environment" },
  { number: "04", title: "Your First Project", status: "read", href: "/curriculum/your-first-project" },
  { number: "05", title: "Folder Structure", status: "read", href: "/curriculum/folder-structure" },
  { number: "06", title: "Compact in Depth", status: "read", href: "/curriculum/compact-in-depth" },
  { number: "07", title: "Private State and Witnesses", status: "read", href: "/curriculum/private-state-witnesses" },
  { number: "08", title: "Commitments: Hiding a Value", status: "read", href: "/curriculum/commitments" },
  { number: "09", title: "NIGHT, DUST and Fees", status: "read", href: "/curriculum/night-dust-fees" },
  { number: "10", title: "Testing Your Contracts", status: "read", href: "/curriculum/testing-contracts" },
  { number: "11", title: "The Proof Server and Debugging", status: "read", href: "/curriculum/proof-server-debugging" },
  { number: "12", title: "Wallets and the SDK", status: "read", href: "/curriculum/wallets-and-sdk" },
  { number: "13", title: "Networks and Deployment", status: "read", href: "/curriculum/networks-and-deployment" },
  { number: "14", title: "Shielded vs Unshielded Tokens", status: "read", href: "/curriculum/shielded-vs-unshielded" },
  { number: "15", title: "Your First Full-Stack DApp", status: "read", href: "/curriculum/full-stack-dapps" },
  { number: "16", title: "DUST Sponsorship", status: "read", href: "/curriculum/dust-sponsorship" },
];

export default function Curriculum() {
  return (
    <main className="academy-pattern px-8 md:px-24 py-16 max-w-3xl">
      <h1 className="font-display text-4xl mb-4">Curriculum</h1>
      <p className="text-[var(--color-muted)] mb-12">
        Follow these in order. Each one builds on the last.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
        <div className="border border-[var(--color-surface)] rounded-lg p-5"><p className="font-mono text-sm text-[var(--color-verified)]">Beginner · 01–05</p><p className="text-sm text-[var(--color-muted)] mt-2">Outcome: environment running, first project built.</p></div>
        <div className="border border-[var(--color-surface)] rounded-lg p-5"><p className="font-mono text-sm text-[var(--color-verified)]">Builder · 06–13</p><p className="text-sm text-[var(--color-muted)] mt-2">Outcome: private state, commitments, testing and deployment.</p></div>
        <div className="border border-[var(--color-surface)] rounded-lg p-5"><p className="font-mono text-sm text-[var(--color-verified)]">Advanced · 14–16</p><p className="text-sm text-[var(--color-muted)] mt-2">Outcome: full-stack confidential dApp, ready to demo.</p></div>
      </div>
      <ul className="flex flex-col">
        {modules.map((m) => {
          const row = (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-5">
              <div className="flex items-center gap-4 sm:gap-6">
                <span className="font-mono text-[var(--color-accent)]">
                  {m.number}
                </span>
                <span className="text-lg">{m.title}</span>
              </div>
              <span
                className={
                  m.status === "ready"
                    ? "font-mono text-xs uppercase text-[var(--color-verified)]"
                    : "font-mono text-xs uppercase text-[var(--color-muted)]"
                }
              >
                {m.status}
              </span>
            </div>
          );

          return (
            <li key={m.number} className="border-b border-[var(--color-surface)]">
              {m.href ? (
                <a href={m.href} className="block hover:opacity-70 transition">
                  {row}
                </a>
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
