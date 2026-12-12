/**
 * Renders text where *words in asterisks* get the accent gradient. With `split`, every word is
 * masked and rises into place in sequence — on mount inside `.split-now`, or when an
 * enclosing `.reveal` scrolls into view.
 */
export function Headline({ text, split }: { text: string; split?: boolean }) {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean)
  if (!split) {
    return (
      <>
        {parts.map((p, i) =>
          p.startsWith('*') && p.endsWith('*') ? (
            <span key={i} className="text-gradient">{p.slice(1, -1)}</span>
          ) : (
            <span key={i}>{p}</span>
          ),
        )}
      </>
    )
  }
  let w = 0
  const out: React.ReactNode[] = []
  parts.forEach((p, i) => {
    const em = p.startsWith('*') && p.endsWith('*')
    const words = (em ? p.slice(1, -1) : p).split(/(\s+)/)
    words.forEach((word, j) => {
      if (!word) return
      if (/^\s+$/.test(word)) {
        out.push(' ')
        return
      }
      out.push(
        <span key={`${i}-${j}`} className="sw">
          <span className={em ? 'sw-i text-gradient' : 'sw-i'} style={{ ['--i' as string]: w++ }}>{word}</span>
        </span>,
      )
    })
  })
  return <span aria-label={text.replace(/\*/g, '')}><span aria-hidden>{out}</span></span>
}
