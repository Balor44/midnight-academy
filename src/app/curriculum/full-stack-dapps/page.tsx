import Link from "next/link";


export default function FullStackDapps() {
  return (
    <main className="academy-pattern px-8 md:px-24 py-16 max-w-2xl">
      <Link href="/curriculum" className="font-mono text-sm text-[var(--color-muted)] hover:text-[var(--color-text)]">
        ← back to curriculum
      </Link>

      <p className="font-mono text-sm text-[var(--color-accent)] uppercase tracking-widest mt-8 mb-2">
        Module 15
      </p>

      <h1 className="font-display text-4xl mb-10">Your First Full-Stack DApp</h1>

      <p className="text-[var(--color-muted)] mb-8">
        So far everything ran in test scripts. This module puts a real interface in front of a contract.
      </p>

      {/* **Author note:** I'd write the hands-on steps from a build you've actually done, in the "written from a real deploy" style of Module 04. Below is the structure and the concepts. Fill in the steps once you've built it. */}

      <h2 className="font-display text-2xl mt-12 mb-4">The four layers</h2>

      <ol className="list-decimal pl-6 mb-6 space-y-2 text-[var(--color-muted)]"><li><strong className="text-[var(--color-text)]">Contract:</strong> your Compact file and its compiled output (Modules 06–08).</li><li><strong className="text-[var(--color-text)]">API layer:</strong> a TypeScript class that deploys the contract and calls its circuits. It wires up the providers (Module 12) and implements your witnesses (Module 07).</li><li><strong className="text-[var(--color-text)]">UI:</strong> a frontend (React is common) that calls the API layer.</li><li><strong className="text-[var(--color-text)]">Backend (optional):</strong> for off-chain data you don&apos;t want on the ledger.</li></ol>

      <p className="text-[var(--color-muted)] mb-6">
        A typical layout:
      </p>

      <pre className="font-mono text-xs bg-[var(--color-surface)] p-4 rounded-md overflow-x-auto mb-6 leading-relaxed"><code>{`my-dapp/
├── contracts/        # .compact source and managed/ output
├── src/
│   ├── api/          # deploy and interact, providers, types
│   └── ui/           # components and hooks
└── docker-compose.yml   # proof server`}</code></pre>

      <h2 className="font-display text-2xl mt-12 mb-4">Connecting the wallet</h2>

      <p className="text-[var(--color-muted)] mb-6">
        In the browser, your app doesn&apos;t hold keys. It asks the user&apos;s wallet to connect through the <strong className="text-[var(--color-text)]">DApp Connector API</strong>, then builds the Midnight.js providers from that connected wallet. From there your app can deploy, call circuits and read <span className="redact" tabIndex={0}>private</span> state. Midnight&apos;s docs have separate guides for a React connector, a Next.js connector, and a full browser DApp.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">Three things that trip people up</h2>

      <ul className="list-disc pl-6 mb-6 space-y-2 text-[var(--color-muted)]"><li><strong className="text-[var(--color-text)]">Private state lives in the browser.</strong> If the user clears their data or changes device, a secret salt or key can be lost. Plan for backup, or for how a user recovers.</li><li><strong className="text-[var(--color-text)]">Show real error messages.</strong> Catch the circuit&apos;s assert failure and show the reason, so &quot;Wrong PIN&quot; doesn&apos;t become a blank spinner.</li><li><strong className="text-[var(--color-text)]">Proving is slow.</strong> Expect many seconds per transaction. Show progress and don&apos;t let users double-click.</li></ul>

      <h2 className="font-display text-2xl mt-12 mb-4">Where state is read from</h2>

      <p className="text-[var(--color-muted)] mb-6">
        Public state comes from the indexer. Private state comes from your own storage. A good UI keeps the two clearly separate, and so does a good mental model.
      </p>

      <div className="mt-16 pt-8 border-t border-[var(--color-surface)]">
        <Link href="/curriculum/dust-sponsorship" className="font-mono text-sm text-[var(--color-accent)]">
          Next: Module 16 — DUST Sponsorship →
        </Link>
      </div>
    </main>
  );
}
