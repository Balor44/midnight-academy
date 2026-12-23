import Link from "next/link";


export default function Counter() {
  return (
    <main className="academy-pattern px-8 md:px-24 py-16 max-w-2xl">
      <Link href="/projects" className="font-mono text-sm text-[var(--color-muted)] hover:text-[var(--color-text)]">
        ← back to projects
      </Link>

      <p className="font-mono text-sm text-[var(--color-accent)] uppercase tracking-widest mt-8 mb-2">
        Project 01
      </p>

      <h1 className="font-display text-4xl mb-10">Counter</h1>

      <p className="text-[var(--color-muted)] mb-8">
        The smallest useful contract. One public number, one way to change it. You&apos;ll write it, compile it, test it, and read its state, which is the loop every later project repeats.
      </p>

      <p className="text-[var(--color-muted)] mb-6">
        <strong className="text-[var(--color-text)]">New idea:</strong> public ledger state and circuits. <strong className="text-[var(--color-text)]">Before you start:</strong> Modules 04 to 06.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">The contract</h2>

      <pre className="font-mono text-xs bg-[var(--color-surface)] p-4 rounded-md overflow-x-auto mb-6 leading-relaxed"><code>{`pragma language_version 0.28;

import CompactStandardLibrary;

export ledger round: Counter;

export circuit increment(): [] {
  round.increment(1);
}`}</code></pre>

      <p className="text-[var(--color-muted)] mb-6">
        <code className="font-mono text-sm text-[var(--color-text)]">{"round"}</code> is public: anyone can read it. <code className="font-mono text-sm text-[var(--color-text)]">{"increment"}</code> is the only way to change it. There are no <span className="redact" tabIndex={0}>private</span> inputs here, so there&apos;s nothing to <code className="font-mono text-sm text-[var(--color-text)]">{"disclose()"}</code>.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">Compile and test</h2>

      <pre className="font-mono text-xs bg-[var(--color-surface)] p-4 rounded-md overflow-x-auto mb-6 leading-relaxed"><code>{`compact compile contracts/counter.compact contracts/managed/counter`}</code></pre>

      <p className="text-[var(--color-muted)] mb-6">
        Write three tests, using the test setup from Module 10:
      </p>

      <ol className="list-decimal pl-6 mb-6 space-y-2 text-[var(--color-muted)]"><li><strong className="text-[var(--color-text)]">Deploy:</strong> read <code className="font-mono text-sm text-[var(--color-text)]">{"round"}</code> afterwards. It should be <code className="font-mono text-sm text-[var(--color-text)]">{"0"}</code>.</li><li><strong className="text-[var(--color-text)]">Call <code className="font-mono text-sm text-[var(--color-text)]">{"increment"}</code> once:</strong> <code className="font-mono text-sm text-[var(--color-text)]">{"round"}</code> should be <code className="font-mono text-sm text-[var(--color-text)]">{"1"}</code>.</li><li><strong className="text-[var(--color-text)]">Call it twice more:</strong> <code className="font-mono text-sm text-[var(--color-text)]">{"round"}</code> should be <code className="font-mono text-sm text-[var(--color-text)]">{"3"}</code>.</li></ol>

      <h2 className="font-display text-2xl mt-12 mb-4">Make it yours</h2>

      <ul className="list-disc pl-6 mb-6 space-y-2 text-[var(--color-muted)]"><li>Add a <code className="font-mono text-sm text-[var(--color-text)]">{"decrement"}</code> circuit. What should happen at zero? Add an <code className="font-mono text-sm text-[var(--color-text)]">{"assert"}</code> and test the failure message.</li><li>Add a constructor that takes a starting value.</li></ul>

      <h2 className="font-display text-2xl mt-12 mb-4">What you learned</h2>

      <p className="text-[var(--color-muted)] mb-6">
        State lives on-chain and is read-only from TypeScript. You change it only by calling circuits, and each call is a transaction that costs a fee in DUST.
      </p>

      <div className="mt-16 pt-8 border-t border-[var(--color-surface)]">
        <Link href="/projects/pin-door" className="font-mono text-sm text-[var(--color-accent)]">
          Next project: PIN Door →
        </Link>
      </div>
    </main>
  );
}
