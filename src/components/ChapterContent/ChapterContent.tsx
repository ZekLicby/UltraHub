import { Fragment, type ReactNode } from 'react'
import * as Collapsible from '@radix-ui/react-collapsible'
import { ChevronDown } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import { Callout, type CalloutProps } from '../Callout/Callout'
import { ChapterOutline } from '../ChapterOutline/ChapterOutline'
import { Tag } from '../Tag/Tag'
import { Typography } from '../Typography/Typography'
import styles from './ChapterContent.module.css'

export type RichText = string | (string | { foreign: string; audio?: boolean })[]

export type ChapterBlock =
  | { type: 'heading'; text: string }
  | { type: 'paragraph'; text: RichText }
  | { type: 'list'; items: RichText[]; ordered?: boolean }
  | { type: 'table'; caption: string; columns: string[]; rows: RichText[][] }
  | { type: 'callout'; tone?: CalloutProps['tone']; title: string; text: RichText }
  | { type: 'example'; foreign: string; translation: string; focus?: string; note?: RichText }
  | { type: 'link'; label: string; to: string }

export type ChapterSourceRole = 'supports' | 'to-verify'

export interface ChapterSource {
  label: string
  url?: string
  role?: ChapterSourceRole
}

const SOURCE_GROUPS: { role: ChapterSourceRole; title: string }[] = [
  { role: 'supports', title: 'Embasa este capítulo' },
  { role: 'to-verify', title: 'Base do livro, a conferir na revisão' },
]

export interface ChapterContentProps {
  objective: RichText
  blocks: ChapterBlock[]
  sources?: ChapterSource[]
  inReview?: boolean
  lang?: string
  renderAudio?: (text: string) => ReactNode
  footer?: ReactNode
}

const richHasAudio = (value: RichText): boolean =>
  typeof value !== 'string' && value.some((part) => typeof part !== 'string' && part.audio)

const blockHasAudio = (item: ChapterBlock): boolean => {
  switch (item.type) {
    case 'example':
      return true
    case 'paragraph':
    case 'callout':
      return richHasAudio(item.text)
    case 'list':
      return item.items.some(richHasAudio)
    case 'table':
      return item.rows.some((row) => row.some(richHasAudio))
    default:
      return false
  }
}

export function ChapterContent({ objective, blocks, sources = [], inReview, lang = 'tr', renderAudio, footer }: ChapterContentProps) {
  const { pathname, search } = useLocation()
  const linkTarget = (to: string) => {
    const params = new URLSearchParams(search)
    params.set('from', pathname)
    return `${to}?${params.toString()}`
  }

  const text = (value: RichText): ReactNode =>
    (typeof value === 'string' ? [value] : value).map((part, index) =>
      typeof part === 'string' ? (
        <Fragment key={index}>{part}</Fragment>
      ) : (
        <Fragment key={index}>
          <span lang={lang} className={styles.foreign}>
            {part.foreign}
          </span>
          {part.audio && renderAudio && <> {renderAudio(part.foreign)}</>}
        </Fragment>
      ),
    )

  const block = (item: ChapterBlock, index: number): ReactNode => {
    switch (item.type) {
      case 'heading':
        return (
          <Typography key={index} as="h2" variant="subtitle" className={styles.heading} id={`chapter-section-${index}`} tabIndex={-1}>
            {item.text}
          </Typography>
        )
      case 'paragraph':
        return <Typography key={index}>{text(item.text)}</Typography>
      case 'list': {
        const List = item.ordered ? 'ol' : 'ul'
        return (
          <List key={index} className={styles.list}>
            {item.items.map((entry, entryIndex) => (
              <li key={entryIndex}>{text(entry)}</li>
            ))}
          </List>
        )
      }
      case 'table':
        return (
          <div key={index} className={styles.tableWrap} role="region" aria-label={item.caption} tabIndex={0}>
            <table className={styles.table}>
              <caption>{item.caption}</caption>
              <thead>
                <tr>
                  {item.columns.map((column) => (
                    <th key={column} scope="col">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {item.rows.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex}>{text(cell)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      case 'callout':
        return (
          <Callout key={index} tone={item.tone} title={item.title}>
            {text(item.text)}
          </Callout>
        )
      case 'link':
        return (
          <Typography key={index}>
            <Link to={linkTarget(item.to)}>{item.label}</Link>
          </Typography>
        )
      case 'example':
        return (
          <figure key={index} className={styles.example}>
            <span className={styles.exampleWord}>
              <span lang={lang} className={styles.exampleForeign}>
                {item.foreign}
              </span>
              {renderAudio && renderAudio(item.foreign)}
            </span>
            <figcaption className={styles.exampleDetails}>
              <span>{item.translation}</span>
              {item.focus && (
                <Tag size="sm" color="blue">
                  Foco: {item.focus}
                </Tag>
              )}
              {item.note && <span className={styles.exampleNote}>{text(item.note)}</span>}
            </figcaption>
          </figure>
        )
    }
  }

  const hasAudio = !!renderAudio && blocks.some((item) => blockHasAudio(item))
  const outline = blocks.flatMap((item, index) => (item.type === 'heading' ? [{ id: `chapter-section-${index}`, title: item.text }] : []))

  return (
    <div className={styles.layout}>
      <div className={styles.grid}>
        {outline.length > 1 && (
          <div className={styles.outline}>
            <ChapterOutline items={outline} />
          </div>
        )}
        <article className={styles.content}>
          {inReview && (
            <Tag size="sm" color="orange" className={styles.review}>
              Conteúdo em revisão
            </Tag>
          )}
          <section className={styles.objective} aria-labelledby="chapter-objective">
            <Typography id="chapter-objective" as="h2" variant="label" uppercase>
              Objetivo
            </Typography>
            <Typography>{text(objective)}</Typography>
          </section>
          {hasAudio && (
            <Callout tone="info" title="Áudio com voz sintética">
              Os botões de áudio usam a voz em turco do seu navegador e sistema. Ela é sintética, não é gravação de falante nativo, e a qualidade varia de um aparelho para outro.
            </Callout>
          )}
          {blocks.map(block)}
          {sources.length > 0 && (
            <Collapsible.Root className={styles.sources}>
              <Typography as="h2" variant="label" uppercase>
                <Collapsible.Trigger className={styles.sourcesTrigger}>
                  Referências ({sources.length})
                  <ChevronDown className={styles.sourcesChevron} size={16} aria-hidden="true" />
                </Collapsible.Trigger>
              </Typography>
              <Collapsible.Content className={styles.sourcesPanel}>
                {SOURCE_GROUPS.map((group) => {
                  const items = sources.filter((source) => (source.role ?? 'supports') === group.role)
                  if (items.length === 0) return null
                  return (
                    <div key={group.role} className={styles.sourcesGroup}>
                      <Typography as="h3" variant="caption" weight="bold">
                        {group.title}
                      </Typography>
                      <ul className={styles.list}>
                        {items.map((source) => (
                          <li key={source.label}>
                            {source.url ? (
                              <a href={source.url} target="_blank" rel="noopener noreferrer">
                                {source.label}
                              </a>
                            ) : (
                              source.label
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )
                })}
              </Collapsible.Content>
            </Collapsible.Root>
          )}
          {footer}
        </article>
      </div>
    </div>
  )
}
