import Link from "next/link";


export default function Commitments() {
  return (
    <main className="academy-pattern px-8 md:px-24 py-16 max-w-2xl">
      <Link href="/curriculum" className="font-mono text-sm text-[var(--color-muted)] hover:text-[var(--color-text)]">
        ← back to curriculum
      </Link>

      <p className="font-mono text-sm text-[var(--color-accent)] uppercase tracking-widest mt-8 mb-2">
        Module 08
      </p>

      <h1 className="font-display text-4xl mb-10">Commitments: Hiding a Value</h1>

      <p className="text-[var(--color-muted)] mb-8">
        Sometimes you need the chain to hold something without <span className="redact" tabIndex={0}>revealing</span> it, then reveal it later: a sealed bid, a prediction, a vote. A <strong className="text-[var(--color-text)]">commitment</strong> locks in a value now and lets you prove later what it was.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">Why not just hash it?</h2>

      <p className="text-[var(--color-muted)] mb-6">
        If the value is guessable (a bid, a number from 1 to 100), anyone can hash every guess and compare. A plain hash gives you no real secrecy. A commitment mixes in a second, secret ingredient, a <strong className="text-[var(--color-text)]">salt</strong>, so guessing the value isn&apos;t enough.
      </p>

      <p className="text-[var(--color-muted)] mb-6">
        In Compact that&apos;s <code className="font-mono text-sm text-[var(--color-text)]">{"persistentCommit"}</code>:
      </p>

      <pre className="font-mono text-xs bg-[var(--color-surface)] p-4 rounded-md overflow-x-auto mb-6 leading-relaxed"><code>{`persistentCommit<Uint<64>>(value, salt)`}</code></pre>

      <p className="text-[var(--color-muted)] mb-6">
        The compiler lets a commitment reach the ledger without <code className="font-mono text-sm text-[var(--color-text)]">{"disclose()"}</code>, because it treats a commitment as hiding its input. It does <strong className="text-[var(--color-text)]">not</strong> check that your salt is random and secret. That part is on you.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">Example: a sealed prediction</h2>

      <p className="text-[var(--color-muted)] mb-6">
        Commit now, reveal later. Nobody can see your prediction until you choose.
      </p>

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

      <p className="text-[var(--color-muted)] mb-6">
        What&apos;s happening:
      </p>

      <ul className="list-disc pl-6 mb-6 space-y-2 text-[var(--color-muted)]"><li>Your identity on-chain is a <strong className="text-[var(--color-text)]">hash</strong> of this contract&apos;s address and your secret key. It&apos;s stable, but it reveals neither your key nor a wallet address.</li><li><code className="font-mono text-sm text-[var(--color-text)]">{"commit"}</code> stores only the commitment. The prediction stays on your device.</li><li><code className="font-mono text-sm text-[var(--color-text)]">{"reveal"}</code> re-computes the commitment from what you claim. If it matches, the prediction becomes public. That <code className="font-mono text-sm text-[var(--color-text)]">{"disclose(prediction)"}</code> is the one deliberate leak.</li></ul>

      <h2 className="font-display text-2xl mt-12 mb-4">The salt rules</h2>

      <ul className="list-disc pl-6 mb-6 space-y-2 text-[var(--color-muted)]"><li><strong className="text-[var(--color-text)]">Keep it secret and random.</strong> It must be high-entropy. Generate it once and store it in private state (Module 07&apos;s pitfall #2).</li><li><strong className="text-[var(--color-text)]">Never reuse a salt for different values</strong> that you commit to. The same value and salt always give the same commitment, which lets observers link them.</li><li><strong className="text-[var(--color-text)]">Lose it, lose the reveal.</strong> If your device&apos;s private state is gone, you can&apos;t open the commitment. Think about backup.</li></ul>

      <h2 className="font-display text-2xl mt-12 mb-4">What an observer learns</h2>

      <ul className="list-disc pl-6 mb-6 space-y-2 text-[var(--color-muted)]"><li>After <code className="font-mono text-sm text-[var(--color-text)]">{"commit"}</code>: that <em>someone</em> (an opaque ID) committed to <em>something</em>. They can count commitments.</li><li>After <code className="font-mono text-sm text-[var(--color-text)]">{"reveal"}</code>: the value, tied to the same ID. That&apos;s the point of a reveal.</li><li>Always: which circuit each transaction called.</li></ul>

      <div className="mt-16 pt-8 border-t border-[var(--color-surface)]">
        <Link href="/curriculum/night-dust-fees" className="font-mono text-sm text-[var(--color-accent)]">
          Next: Module 09 — NIGHT, DUST and Fees →
        </Link>
      </div>
    </main>
  );
}
