"use client";
import { useState } from "react";
export default function DiscloseWidget(){
 const [open,setOpen]=useState(false);
 return <div className="border border-[var(--color-surface)] rounded-lg p-6 bg-[var(--color-bg)]/80 max-w-xl">
  <p className="font-mono text-xs tracking-widest uppercase text-[var(--color-verified)] mb-4">Try it: selective disclosure</p>
  <div className="font-mono text-sm leading-8">
   <p><span className="text-[var(--color-muted)]">age_over_18:</span> <span className="text-[var(--color-verified)]">true</span></p>
   <p><span className="text-[var(--color-muted)]">exact_age:</span> {open?<span className="text-[var(--color-verified)]">disclosed by choice</span>:<span className="redact" tabIndex={0}>hidden value</span>}</p>
   <p><span className="text-[var(--color-muted)]">proof:</span> <span className="text-[var(--color-verified)]">verified ✓</span></p>
  </div>
  <button onClick={()=>setOpen(!open)} aria-pressed={open} className="mt-5 font-mono text-sm border border-[var(--color-verified)] text-[var(--color-verified)] px-4 py-2 rounded-md hover:bg-[var(--color-verified)] hover:text-[var(--color-bg)] transition">{open?"hide()":"disclose()"}</button>
  <p className="text-sm text-[var(--color-muted)] mt-4">Prove what matters. Reveal only what you choose.</p>
 </div>
}
