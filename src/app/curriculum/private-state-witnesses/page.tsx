import Link from "next/link";


export default function PrivateStateWitnesses() {
  return (
    <main className="academy-pattern px-8 md:px-24 py-16 max-w-2xl">
      <Link href="/curriculum" className="font-mono text-sm text-[var(--color-muted)] hover:text-[var(--color-text)]">
        ← back to curriculum
      </Link>

      <p className="font-mono text-sm text-[var(--color-accent)] uppercase tracking-widest mt-8 mb-2">
        Module 07
      </p>

      <h1 className="font-display text-4xl mb-10">Private State and Witnesses</h1>

      <p className="text-[var(--color-muted)] mb-8">
        This is the module where Midnight stops looking like other chains. A <strong className="text-[var(--color-text)]">witness</strong> hands your contract a secret from the user&apos;s own device. The network never sees it, only a proof that it satisfied the rules.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">The three places data can live</h2>

      <ul className="list-disc pl-6 mb-6 space-y-2 text-[var(--color-muted)]"><li><strong className="text-[var(--color-text)]">Public state (ledger):</strong> on-chain, readable by everyone.</li><li><strong className="text-[var(--color-text)]">Private state:</strong> kept on the user&apos;s device by your DApp. You define its shape in TypeScript.</li><li><strong className="text-[var(--color-text)]">Witness:</strong> a function that reads <span className="redact" tabIndex={0}>private</span> state and gives the circuit a value while it runs locally. The network verifies the proof and never sees the value.</li></ul>

      <p className="text-[var(--color-muted)] mb-6">
        One more rule: a witness value arrives untrusted. If your contract depends on something being true about it, the circuit must <code className="font-mono text-sm text-[var(--color-text)]">{"assert"}</code> it.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">Example: a private PIN</h2>

      <p className="text-[var(--color-muted)] mb-6">
        A contract where you must know a secret PIN to add an entry. The network learns that someone entered, never the PIN.
      </p>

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
        Only the <strong className="text-[var(--color-text)]">hash</strong> of the PIN is public. The hash runs locally inside the circuit, and the proof covers it.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">The TypeScript side</h2>

      <pre className="font-mono text-xs bg-[var(--color-surface)] p-4 rounded-md overflow-x-auto mb-6 leading-relaxed"><code>{`import type { WitnessContext } from '@midnight-ntwrk/compact-runtime';
import type { Ledger } from './managed/pin-door/contract/index.js';

type PinPrivateState = { readonly pin: Uint8Array };

const witnesses = {
  pin: ({ privateState }: WitnessContext<Ledger, PinPrivateState>):
    [PinPrivateState, Uint8Array] => [privateState, privateState.pin],
};`}</code></pre>

      <p className="text-[var(--color-muted)] mb-6">
        A witness returns two things: the (possibly updated) private state, and the value the circuit asked for. The keys of the <code className="font-mono text-sm text-[var(--color-text)]">{"witnesses"}</code> object must match your Compact witness names exactly.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">Three pitfalls</h2>

      <p className="text-[var(--color-muted)] mb-6">
        <strong className="text-[var(--color-text)]">1. A missing or misnamed witness.</strong> The <code className="font-mono text-sm text-[var(--color-text)]">{"Contract"}</code> constructor throws if any declared witness has no matching function. Check spelling first.
      </p>

      <p className="text-[var(--color-muted)] mb-6">
        <strong className="text-[var(--color-text)]">2. A witness that returns something new every call.</strong> Say you generate a random nonce inside the witness and commit to it. The next call generates a different one, and you can never open the commitment. If a value must stay the same, generate it once, store it in private state, and return the stored copy:
      </p>

      <pre className="font-mono text-xs bg-[var(--color-surface)] p-4 rounded-md overflow-x-auto mb-6 leading-relaxed"><code>{`get_nonce: ({ privateState }) => {
  const nonce = privateState.nonce ?? crypto.getRandomValues(new Uint8Array(32));
  return [{ ...privateState, nonce }, nonce];
},`}</code></pre>

      <p className="text-[var(--color-muted)] mb-6">
        <strong className="text-[var(--color-text)]">3. Failed asserts.</strong> The circuit runs locally before proving starts, so a wrong PIN throws <code className="font-mono text-sm text-[var(--color-text)]">{"failed assert: Wrong PIN"}</code> on your machine, instantly, without spending proving time. Catch it where you call the circuit and show the reason in your UI. A client that skipped the local check still couldn&apos;t produce a valid proof, because the same assert is inside the proof.
      </p>

      <div className="border-l-2 border-[var(--color-accent)] pl-4 my-6">
        <p className="font-mono text-sm text-[var(--color-accent)] mb-1">Snag: &quot;Version mismatch&quot; on import</p>
        <p className="text-[var(--color-muted)]">The generated code checks your <code className="font-mono text-sm text-[var(--color-text)]">{"@midnight-ntwrk/compact-runtime"}</code> version when you import it. Compiler and runtime must be a matching pair. Check the compatibility matrix in Midnight&apos;s docs: for the ledger 9 networks it lists Compact toolchain 0.36.1 with runtime 0.21.0 [VERIFY on the day you publish].</p>
      </div>

      <div className="mt-16 pt-8 border-t border-[var(--color-surface)]">
        <Link href="/curriculum/commitments" className="font-mono text-sm text-[var(--color-accent)]">
          Next: Module 08 — Commitments: Hiding a Value →
        </Link>
      </div>
    </main>
  );
}
