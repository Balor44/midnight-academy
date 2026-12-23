import Link from "next/link";


export default function CompactInDepth() {
  return (
    <main className="academy-pattern px-8 md:px-24 py-16 max-w-2xl">
      <Link href="/curriculum" className="font-mono text-sm text-[var(--color-muted)] hover:text-[var(--color-text)]">
        ← back to curriculum
      </Link>

      <p className="font-mono text-sm text-[var(--color-accent)] uppercase tracking-widest mt-8 mb-2">
        Module 06
      </p>

      <h1 className="font-display text-4xl mb-10">Compact in Depth</h1>

      <p className="text-[var(--color-muted)] mb-8">
        Module 04 gave you a four-line contract. This module teaches you to read and write real Compact: what each keyword means, what the types are, and which parts run where.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">The three kinds of thing in a contract</h2>

      <p className="text-[var(--color-muted)] mb-6">
        Everything in a Compact file is one of three things:
      </p>

      <ul className="list-disc pl-6 mb-6 space-y-2 text-[var(--color-muted)]"><li><strong className="text-[var(--color-text)]"><code className="font-mono text-sm text-[var(--color-text)]">{"ledger"}</code></strong>: public state, stored on-chain. Anyone can read it.</li><li><strong className="text-[var(--color-text)]"><code className="font-mono text-sm text-[var(--color-text)]">{"circuit"}</code></strong>: a function that changes state. The compiler turns each exported circuit into a zero-knowledge circuit, so a transaction proves the rules were followed without showing <span className="redact" tabIndex={0}>private</span> inputs.</li><li><strong className="text-[var(--color-text)]"><code className="font-mono text-sm text-[var(--color-text)]">{"witness"}</code></strong>: a function with no body. You declare it in Compact and implement it in TypeScript. It supplies private data from the user&apos;s device. (Module 07.)</li></ul>

      <h2 className="font-display text-2xl mt-12 mb-4">A minimal contract</h2>

      <pre className="font-mono text-xs bg-[var(--color-surface)] p-4 rounded-md overflow-x-auto mb-6 leading-relaxed"><code>{`pragma language_version 0.28;

import CompactStandardLibrary;

export ledger round: Counter;

export circuit increment(): [] {
  round.increment(1);
}`}</code></pre>

      <ul className="list-disc pl-6 mb-6 space-y-2 text-[var(--color-muted)]"><li><code className="font-mono text-sm text-[var(--color-text)]">{"pragma language_version"}</code> pins the language version. Match it to your toolchain: run <code className="font-mono text-sm text-[var(--color-text)]">{"compact compile --version"}</code> and check the release notes.</li><li><code className="font-mono text-sm text-[var(--color-text)]">{"import CompactStandardLibrary;"}</code> brings in the built-in types and functions.</li><li><code className="font-mono text-sm text-[var(--color-text)]">{"export ledger round: Counter;"}</code> declares one public field. <code className="font-mono text-sm text-[var(--color-text)]">{"export"}</code> makes it readable from TypeScript.</li><li><code className="font-mono text-sm text-[var(--color-text)]">{"export circuit increment(): []"}</code> is callable from outside. The <code className="font-mono text-sm text-[var(--color-text)]">{"[]"}</code> return type means it returns nothing.</li></ul>

      <h2 className="font-display text-2xl mt-12 mb-4">Types you&apos;ll meet first</h2>

      <div className="overflow-x-auto mb-6"><table className="w-full text-left text-sm"><thead><tr><th className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)] py-2 pr-4 border-b border-[var(--color-surface)]">Type</th><th className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)] py-2 pr-4 border-b border-[var(--color-surface)]">What it is</th></tr></thead><tbody><tr><td className="py-2 pr-4 align-top text-[var(--color-muted)] border-b border-[var(--color-surface)]"><code className="font-mono text-sm text-[var(--color-text)]">{"Counter"}</code></td><td className="py-2 pr-4 align-top text-[var(--color-muted)] border-b border-[var(--color-surface)]">A public number you can only increment (or decrement).</td></tr><tr><td className="py-2 pr-4 align-top text-[var(--color-muted)] border-b border-[var(--color-surface)]"><code className="font-mono text-sm text-[var(--color-text)]">{"Uint<N>"}</code></td><td className="py-2 pr-4 align-top text-[var(--color-muted)] border-b border-[var(--color-surface)]">An unsigned integer, for example <code className="font-mono text-sm text-[var(--color-text)]">{"Uint<64>"}</code>.</td></tr><tr><td className="py-2 pr-4 align-top text-[var(--color-muted)] border-b border-[var(--color-surface)]"><code className="font-mono text-sm text-[var(--color-text)]">{"Bytes<N>"}</code></td><td className="py-2 pr-4 align-top text-[var(--color-muted)] border-b border-[var(--color-surface)]">A fixed-length byte string, for example <code className="font-mono text-sm text-[var(--color-text)]">{"Bytes<32>"}</code>. Hashes and keys use this.</td></tr><tr><td className="py-2 pr-4 align-top text-[var(--color-muted)] border-b border-[var(--color-surface)]"><code className="font-mono text-sm text-[var(--color-text)]">{"Opaque<\"string\">"}</code></td><td className="py-2 pr-4 align-top text-[var(--color-muted)] border-b border-[var(--color-surface)]">A string the circuit passes through without looking inside it. Module 04 used this.</td></tr><tr><td className="py-2 pr-4 align-top text-[var(--color-muted)] border-b border-[var(--color-surface)]"><code className="font-mono text-sm text-[var(--color-text)]">{"Map<K, V>"}</code></td><td className="py-2 pr-4 align-top text-[var(--color-muted)] border-b border-[var(--color-surface)]">A public key-value map with <code className="font-mono text-sm text-[var(--color-text)]">{"insert"}</code>, <code className="font-mono text-sm text-[var(--color-text)]">{"member"}</code> and <code className="font-mono text-sm text-[var(--color-text)]">{"lookup"}</code>.</td></tr><tr><td className="py-2 pr-4 align-top text-[var(--color-muted)] border-b border-[var(--color-surface)]"><code className="font-mono text-sm text-[var(--color-text)]">{"Vector<N, T>"}</code></td><td className="py-2 pr-4 align-top text-[var(--color-muted)] border-b border-[var(--color-surface)]">A fixed-length list of <code className="font-mono text-sm text-[var(--color-text)]">{"N"}</code> items of type <code className="font-mono text-sm text-[var(--color-text)]">{"T"}</code>.</td></tr></tbody></table></div>

      <h2 className="font-display text-2xl mt-12 mb-4">Sealed state and the constructor</h2>

      <p className="text-[var(--color-muted)] mb-6">
        A <code className="font-mono text-sm text-[var(--color-text)]">{"constructor"}</code> runs once, at deployment. Mark a field <code className="font-mono text-sm text-[var(--color-text)]">{"sealed"}</code> and only the constructor can set it, so it can never change afterwards:
      </p>

      <pre className="font-mono text-xs bg-[var(--color-surface)] p-4 rounded-md overflow-x-auto mb-6 leading-relaxed"><code>{`export sealed ledger minimumBid: Uint<64>;

constructor(minimum: Uint<64>) {
  minimumBid = disclose(minimum);
}`}</code></pre>

      <p className="text-[var(--color-muted)] mb-6">
        <code className="font-mono text-sm text-[var(--color-text)]">{"disclose()"}</code> is there because constructor arguments are private by default. Writing one to the ledger makes it public, and the compiler makes you say so on purpose. Module 04&apos;s guardrail applies everywhere.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">Rules you enforce with <code className="font-mono text-sm text-[var(--color-text)]">{"assert"}</code></h2>

      <pre className="font-mono text-xs bg-[var(--color-surface)] p-4 rounded-md overflow-x-auto mb-6 leading-relaxed"><code>{`assert(amount >= minimumBid, "Bid is below the minimum");`}</code></pre>

      <p className="text-[var(--color-muted)] mb-6">
        An <code className="font-mono text-sm text-[var(--color-text)]">{"assert"}</code> is part of the circuit. If it fails, no valid proof can exist, so the transaction can&apos;t happen. The message is what you&apos;ll see in a failed test (Module 10).
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">What TypeScript sees</h2>

      <p className="text-[var(--color-muted)] mb-6">
        When you compile, the <code className="font-mono text-sm text-[var(--color-text)]">{"contract/"}</code> folder from Module 05 holds a generated <code className="font-mono text-sm text-[var(--color-text)]">{"Contract"}</code> class. Three things to remember:
      </p>

      <ul className="list-disc pl-6 mb-6 space-y-2 text-[var(--color-muted)]"><li>Ledger state is <strong className="text-[var(--color-text)]">read-only</strong> from TypeScript. You change it only by calling circuits.</li><li>Circuits that touch the ledger (or call witnesses) show up under <code className="font-mono text-sm text-[var(--color-text)]">{"impureCircuits"}</code>.</li><li>Every witness you declare must be supplied when you construct the <code className="font-mono text-sm text-[var(--color-text)]">{"Contract"}</code>.</li></ul>

      <div className="border-l-2 border-[var(--color-accent)] pl-4 my-6">
        <p className="font-mono text-sm text-[var(--color-accent)] mb-1">Snag: &quot;potential witness-value disclosure must be declared but is not&quot;</p>
        <p className="text-[var(--color-muted)]">That&apos;s the compiler doing its job. It found private data reaching a public place. Either stop the value reaching the ledger, or, if publishing it is your intent, wrap it in <code className="font-mono text-sm text-[var(--color-text)]">{"disclose()"}</code>. Disclose the narrowest thing that works: a hash or a yes/no result, not the raw input.</p>
      </div>

      <div className="mt-16 pt-8 border-t border-[var(--color-surface)]">
        <Link href="/curriculum/private-state-witnesses" className="font-mono text-sm text-[var(--color-accent)]">
          Next: Module 07 — Private State and Witnesses →
        </Link>
      </div>
    </main>
  );
}
