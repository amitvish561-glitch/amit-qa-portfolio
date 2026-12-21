"use client";
import { useState } from "react";
import { Terminal, Play, Check, RotateCw, CircleDashed, X } from "lucide-react";
const tests = [
  [
    "Projects link target",
    () =>
      document.querySelector('a[href="#projects"]') &&
      document.querySelector("#projects"),
  ],
  [
    "Unique section IDs",
    () => {
      const ids = [...document.querySelectorAll("section")].map((s) => s.id);
      return (
        ids.length && ids.every(Boolean) && new Set(ids).size === ids.length
      );
    },
  ],
  [
    "Email link format",
    () =>
      /^mailto:[^@]+@[^@]+\.[a-z]+$/i.test(
        document.querySelector('a[href^="mailto:"]')?.getAttribute("href"),
      ),
  ],
  [
    "Mobile viewport tag",
    () =>
      document
        .querySelector('meta[name="viewport"]')
        ?.content.includes("width=device-width"),
  ],
];
export default function Demo() {
  const [results, set] = useState([]);
  const [busy, run] = useState(false);
  async function start() {
    run(true);
    set([]);
    for (const [, test] of tests) {
      await new Promise((resolve) => setTimeout(resolve, 290));
      const ok = Boolean(test());
      set((old) => [...old, ok]);
    }
    run(false);
  }
  return (
    <aside aria-label="Interactive portfolio checks">
      <div className="bar">
        <i />
        <i />
        <i />
        <code>portfolio.spec.js</code>
        <Terminal size={18} />
      </div>
      <div className="panel">
        <div className="cmd">
          <b>❯</b> Portfolio checks
          <span className="cursor" />
        </div>
        {tests.map(([name], i) => {
          const ok = results[i],
            Icon = ok === undefined ? CircleDashed : ok ? Check : X;
          return (
            <div className="test" key={name}>
              <Icon
                size={17}
                color={ok === undefined ? "#8690a8" : ok ? "#c2fc70" : "salmon"}
              />
              {name}
              <code>
                {ok === undefined
                  ? busy && i === results.length
                    ? "RUNNING"
                    : "READY"
                  : ok
                    ? "PASS"
                    : "FAIL"}
              </code>
            </div>
          );
        })}
        <div className="run">
          <span aria-live="polite">
            {busy
              ? "Running…"
              : results.length
                ? results.filter(Boolean).length + " / 4 passed"
                : "4 checks ready"}
          </span>
          <button disabled={busy} onClick={start}>
            {results.length ? (
              <RotateCw size={14} />
            ) : (
              <Play size={14} fill="currentColor" />
            )}
            {results.length ? "Run again" : "Run tests"}
          </button>
        </div>
      </div>
    </aside>
  );
}
