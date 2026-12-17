/**
 * Renders a headline where *words in asterisks* get a hand-drawn apricot underline.
 * With `split`, every word rises out of a mask in sequence (used for page titles).
 */
export function Headline({ text, split }: { text: string; split?: boolean }) {
  // Keep punctuation that follows a marked phrase with it, so a lone full stop never wraps onto its own line.
  const parts = text
    .replace(/\*([^*]+)\*([.,!?;:]+)/g, '*$1$2*')
    .split(/(\*[^*]+\*)/g)
    .filter(Boolean)
  let i = 0
  const words = (s: string) =>
    split
      ? s.split(/(\s+)/).map((w, k) =>
          /^\s+$/.test(w) || !w ? (
            <span key={k}>{w}</span>
          ) : (
            <span key={k} className="split-word">
              <span style={{ ['--i' as string]: i++ }}>{w}</span>
            </span>
          ),
        )
      : s
  return (
    <>
      {parts.map((p, k) =>
        p.startsWith('*') && p.endsWith('*') ? (
          <span key={k} className="mark">
            {words(p.slice(1, -1))}
            <svg className="mark-line" viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden>
              <path d="M3 9.5C46 4 98 3.2 197 7.5" />
            </svg>
          </span>
        ) : (
          <span key={k}>{words(p)}</span>
        ),
      )}
    </>
  )
}
