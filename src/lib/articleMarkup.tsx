import { Link, useLocation } from 'react-router'
import type { ReactNode } from 'react'
import { PHOTO_CAPTION, PHOTO_CAPTION_ID } from '@/data/offerCopy'
import { isIndonesianPath } from '@/data/languagePairs'

function emphasis(text: string, key: string | number): ReactNode {
  if (!text.includes('**')) return <span key={key}>{text}</span>
  return <span key={key}>{text.split(/(\*\*[^*]+\*\*)/g).map((piece, index) => /^\*\*[^*]+\*\*$/.test(piece) ? <strong key={index}>{piece.slice(2, -2)}</strong> : piece)}</span>
}

function inline(text: string): ReactNode[] {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g)
  return parts.map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (!match) return emphasis(part, index)
    const [, label, href] = match
    if (href.startsWith('http')) {
      return <a key={index} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
    }
    return <Link key={index} to={href}>{label}</Link>
  })
}

export function ArticleBody({ markdown }: { markdown: string }) {
  const { pathname } = useLocation()
  const photoCaption = isIndonesianPath(pathname) || pathname === '/resources/harga-personal-trainer-ke-rumah-jakarta' ? PHOTO_CAPTION_ID : PHOTO_CAPTION
  const blocks = markdown.trim().split(/\n{2,}/)
  return (
    <div className="article-prose">
      {blocks.map((block, index) => {
        const lines = block.split('\n')
        const image = block.trim().match(/^!\[([^\]]+)\]\((\/images\/[^)\s]+\.webp)\)$/)
        if (image) {
          const [, alt, src] = image
          return (
            <figure key={index} className="article-figure">
              <img src={src} srcSet={`${src.replace('.webp', '-640.webp')} 640w, ${src} 1440w`} sizes="(max-width: 760px) 92vw, 720px" alt={alt} width="1440" height="960" loading="lazy" decoding="async" />
              <figcaption className="small muted">{photoCaption}</figcaption>
            </figure>
          )
        }
        if (lines[0].startsWith('## ')) return <h2 key={index}>{lines[0].slice(3)}</h2>
        if (lines[0].startsWith('### ')) return <h3 key={index}>{lines[0].slice(4)}</h3>
        if (lines.length >= 2 && lines[0].trim().startsWith('|') && /^\|[\s:-]+(?:\|[\s:-]+)*\|?$/.test(lines[1].trim())) {
          const parseRow = (row: string) => row.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((cell) => cell.trim())
          const headers = parseRow(lines[0])
          const bodyRows = lines.slice(2).filter((line) => line.trim().startsWith('|')).map(parseRow)
          return (
            <div key={index} className="table-scroll" tabIndex={0} style={{ overflowX: 'auto', margin: '1.25rem 0' }}>
              <table className="comparison-table" style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.95rem' }}>
                <thead>
                  <tr>
                    {headers.map((header, hi) => (
                      <th key={hi} style={{ textAlign: 'left', padding: '0.7rem 0.85rem', borderBottom: '2px solid currentColor' }}>{inline(header)}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bodyRows.map((cells, ri) => (
                    <tr key={ri}>
                      {cells.map((cell, ci) => (
                        <td key={ci} style={{ padding: '0.65rem 0.85rem', borderBottom: '1px solid rgba(0,0,0,0.12)', verticalAlign: 'top' }}>{inline(cell)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        }
        if (lines.every((line) => line.startsWith('- '))) {
          return <ul key={index}>{lines.map((line) => <li key={line}>{inline(line.slice(2))}</li>)}</ul>
        }
        if (lines.every((line) => /^\d+\.\s/.test(line))) {
          return <ol key={index}>{lines.map((line) => <li key={line}>{inline(line.replace(/^\d+\.\s/, ''))}</li>)}</ol>
        }
        return <p key={index}>{inline(block.replace(/\n/g, ' '))}</p>
      })}
    </div>
  )
}

