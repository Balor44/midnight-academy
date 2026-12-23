import Link from "next/link";


export default function PinDoor() {
  return (
    <main className="academy-pattern px-8 md:px-24 py-16 max-w-2xl">
      <Link href="/projects" className="font-mono text-sm text-[var(--color-muted)] hover:text-[var(--color-text)]">
        ← back to projects
      </Link>

      <p className="font-mono text-sm text-[var(--color-accent)] uppercase tracking-widest mt-8 mb-2">
        Project 02
      </p>

      <h1 className="font-display text-4xl mb-10">PIN Door</h1>

      <p className="text-[var(--color-muted)] mb-8">
        A counter that only counts entries from someone who knows a secret PIN. The network sees that the door was opened, never the PIN.
      </p>

      <p className="text-[var(--color-muted)] mb-6">
        <strong className="text-[var(--color-text)]">New idea:</strong> witnesses and <span className="redact" tabIndex={0}>private</span> state. <strong className="text-[var(--color-text)]">Before you start:</strong> Modules 06, 07 and 10.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">The contract</h2>

      <pre className="font-mono text-xs bg-[var(--color-surface)] p-4 rounded-md overflow-x-auto mb-6 leading-relaxed"><code>{`pragma language_version 0.28;

import CompactStandardLibrary;

export ledger entries: Counter;
export ledger pinHash: Bytes<32>;

witness pin(): Bytes<32>;

constructor(initialPin: Bytes<32>) {
  pinHash = disclose(persistentHash<Bytes<32>>(initialPin));
}

export circuit enter(): [] {
  const supplied = pin();
  assert(persistentHash<Bytes<32>>(supplied) == pinHash, "Wrong PIN");
  entries.increment(1);
}`}</code></pre>

      <p className="text-[var(--color-muted)] mb-6">
        Only the <strong className="text-[var(--color-text)]">hash</strong> of the PIN is public. The check runs on the user&apos;s device, and the proof covers it.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">The witness</h2>

      <pre className="font-mono text-xs bg-[var(--color-surface)] p-4 rounded-md overflow-x-auto mb-6 leading-relaxed"><code>{`type PinPrivateState = { readonly pin: Uint8Array };

const witnesses = {
  pin: ({ privateState }: WitnessContext<Ledger, PinPrivateState>):
    [PinPrivateState, Uint8Array] => [privateState, privateState.pin],
};`}</code></pre>

      <h2 className="font-display text-2xl mt-12 mb-4">Tests</h2>

      <ol className="list-decimal pl-6 mb-6 space-y-2 text-[var(--color-muted)]"><li><strong className="text-[var(--color-text)]">Right PIN:</strong> deploy with a PIN, call <code className="font-mono text-sm text-[var(--color-text)]">{"enter"}</code>, and <code className="font-mono text-sm text-[var(--color-text)]">{"entries"}</code> becomes <code className="font-mono text-sm text-[var(--color-text)]">{"1"}</code>.</li><li><strong className="text-[var(--color-text)]">Wrong PIN:</strong> construct private state with a different PIN. The call must fail with <code className="font-mono text-sm text-[var(--color-text)]">{"Wrong PIN"}</code>, and it should fail fast, before any proving.</li><li><strong className="text-[var(--color-text)]">Privacy check:</strong> read the full ledger. The PIN itself must appear nowhere, only its hash.</li></ol>

      <h2 className="font-display text-2xl mt-12 mb-4">Think about it</h2>

      <p className="text-[var(--color-muted)] mb-6">
        Your PIN is a 32-byte value. A hash of a <strong className="text-[var(--color-text)]">guessable</strong> secret (like a 4-digit number) can be brute-forced from the public hash in seconds. Try deploying with a 4-digit PIN padded to 32 bytes, then write a script that guesses it from <code className="font-mono text-sm text-[var(--color-text)]">{"pinHash"}</code>. This is exactly why Module 08 exists.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">What you learned</h2>

      <p className="text-[var(--color-muted)] mb-6">
        A witness supplies private data to a circuit. The rule (<code className="font-mono text-sm text-[var(--color-text)]">{"assert"}</code>) is enforced by the proof, and the secret never leaves the device. You also learned the limit: a public hash of a low-entropy secret is not safe.
      </p>

      <div className="mt-16 pt-8 border-t border-[var(--color-surface)]">
        <Link href="/projects/sealed-prediction" className="font-mono text-sm text-[var(--color-accent)]">
          Next project: Sealed Prediction →
        </Link>
      </div>
    </main>
  );
}
