import Link from "next/link";


export default function SealedPrediction() {
  return (
    <main className="academy-pattern px-8 md:px-24 py-16 max-w-2xl">
      <Link href="/projects" className="font-mono text-sm text-[var(--color-muted)] hover:text-[var(--color-text)]">
        ← back to projects
      </Link>

      <p className="font-mono text-sm text-[var(--color-accent)] uppercase tracking-widest mt-8 mb-2">
        Project 03
      </p>

      <h1 className="font-display text-4xl mb-10">Sealed Prediction</h1>

      <p className="text-[var(--color-muted)] mb-8">
        Commit to a prediction now, reveal it later, and prove you didn&apos;t change your answer. Nobody can see it in between.
      </p>

      <p className="text-[var(--color-muted)] mb-6">
        <strong className="text-[var(--color-text)]">New idea:</strong> commitments. <strong className="text-[var(--color-text)]">Before you start:</strong> Modules 07, 08 and 10.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">The contract</h2>

      <pre className="font-mono text-xs bg-[var(--color-surface)] p-4 rounded-md overflow-x-auto mb-6 leading-relaxed"><code>{`pragma language_version 0.28;

import CompactStandardLibrary;

export ledger commitments: Map<Bytes<32>, Bytes<32>>;
export ledger revealed: Map<Bytes<32>, Uint<64>>;

witness secretKey(): Bytes<32>;
witness salt(): Bytes<32>;

circuit idOf(key: Bytes<32>): Bytes<32> {
  return persistentHash<Vector<2, Bytes<32>>>([kernel.self().bytes, key]);
}

export circuit commit(prediction: Uint<64>): [] {
  const me = disclose(idOf(secretKey()));
  assert(!commitments.member(me), "Already committed");
  commitments.insert(me, persistentCommit<Uint<64>>(prediction, salt()));
}

export circuit reveal(prediction: Uint<64>): [] {
  const me = disclose(idOf(secretKey()));
  assert(commitments.member(me), "Nothing committed");
  assert(
    commitments.lookup(me) == persistentCommit<Uint<64>>(prediction, salt()),
    "Does not match your commitment"
  );
  revealed.insert(me, disclose(prediction));
}`}</code></pre>

      <h2 className="font-display text-2xl mt-12 mb-4">The witnesses (the part people get wrong)</h2>

      <p className="text-[var(--color-muted)] mb-6">
        The salt must be <strong className="text-[var(--color-text)]">random, secret, and the same every time you ask for it</strong>. Generate it once, store it in <span className="redact" tabIndex={0}>private</span> state, and return the stored copy:
      </p>

      <pre className="font-mono text-xs bg-[var(--color-surface)] p-4 rounded-md overflow-x-auto mb-6 leading-relaxed"><code>{`type PredictionState = { readonly key: Uint8Array; readonly salt?: Uint8Array };

const witnesses = {
  secretKey: ({ privateState }) => [privateState, privateState.key],
  salt: ({ privateState }) => {
    const salt = privateState.salt ?? crypto.getRandomValues(new Uint8Array(32));
    return [{ ...privateState, salt }, salt];
  },
};`}</code></pre>

      <p className="text-[var(--color-muted)] mb-6">
        If the salt changed between <code className="font-mono text-sm text-[var(--color-text)]">{"commit"}</code> and <code className="font-mono text-sm text-[var(--color-text)]">{"reveal"}</code>, you could never open your own commitment.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">Tests</h2>

      <ol className="list-decimal pl-6 mb-6 space-y-2 text-[var(--color-muted)]"><li><strong className="text-[var(--color-text)]">Commit:</strong> <code className="font-mono text-sm text-[var(--color-text)]">{"commitments"}</code> has one entry, <code className="font-mono text-sm text-[var(--color-text)]">{"revealed"}</code> is empty.</li><li><strong className="text-[var(--color-text)]">Double commit:</strong> a second <code className="font-mono text-sm text-[var(--color-text)]">{"commit"}</code> fails with <code className="font-mono text-sm text-[var(--color-text)]">{"Already committed"}</code>.</li><li><strong className="text-[var(--color-text)]">Cheating:</strong> commit <code className="font-mono text-sm text-[var(--color-text)]">{"50"}</code>, then try <code className="font-mono text-sm text-[var(--color-text)]">{"reveal(60)"}</code>. It must fail with <code className="font-mono text-sm text-[var(--color-text)]">{"Does not match your commitment"}</code>.</li><li><strong className="text-[var(--color-text)]">Honest reveal:</strong> <code className="font-mono text-sm text-[var(--color-text)]">{"reveal(50)"}</code> succeeds, and <code className="font-mono text-sm text-[var(--color-text)]">{"revealed"}</code> now holds <code className="font-mono text-sm text-[var(--color-text)]">{"50"}</code>.</li></ol>

      <h2 className="font-display text-2xl mt-12 mb-4">Make it yours</h2>

      <ul className="list-disc pl-6 mb-6 space-y-2 text-[var(--color-muted)]"><li>Add a deadline so reveals are only allowed after the commit window closes (see Midnight&apos;s security guide on enforcing deadlines).</li><li>Let many people commit to the same question and compare reveals.</li></ul>

      <h2 className="font-display text-2xl mt-12 mb-4">What you learned</h2>

      <p className="text-[var(--color-muted)] mb-6">
        A commitment lets the chain hold a value without revealing it, and a reveal proves it hasn&apos;t changed. The salt is the secret ingredient, and losing it loses the reveal.
      </p>

      <div className="mt-16 pt-8 border-t border-[var(--color-surface)]">
        <Link href="/projects/pseudonymous-board" className="font-mono text-sm text-[var(--color-accent)]">
          Next project: Pseudonymous Board →
        </Link>
      </div>
    </main>
  );
}
