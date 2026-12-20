import { Fragment, type ReactNode } from 'react'
import { Callout, type CalloutProps } from '../Callout/Callout'
import { Tag } from '../Tag/Tag'
import { Typography } from '../Typography/Typography'
import styles from './ChapterContent.module.css'

export type RichText = string | (string | { foreign: string })[]

export type ChapterBlock =
  | { type: 'heading'; text: string }
  | { type: 'paragraph'; text: RichText }
  | { type: 'list'; items: RichText[]; ordered?: boolean }
  | { type: 'table'; caption: string; columns: string[]; rows: RichText[][] }
  | { type: 'callout'; tone?: CalloutProps['tone']; title: string; text: RichText }
  | { type: 'example'; foreign: string; translation: string; focus?: string; note?: RichText }

export interface ChapterSource {
  label: string
  url?: string
}

export interface ChapterContentProps {
  objective: RichText
  blocks: ChapterBlock[]
  sources?: ChapterSource[]
  inReview?: boolean
  lang?: string
}

export function ChapterContent({ objective, blocks, sources = [], inReview, lang = 'tr' }: ChapterContentProps) {
  const text = (value: RichText): ReactNode =>
    (typeof value === 'string' ? [value] : value).map((part, index) =>
      typeof part === 'string' ? (
        <Fragment key={index}>{part}</Fragment>
      ) : (
        <span key={index} lang={lang} className={styles.foreign}>
          {part.foreign}
        </span>
      ),
    )

  const block = (item: ChapterBlock, index: number): ReactNode => {
    switch (item.type) {
      case 'heading':
        return (
          <Typography key={index} as="h2" variant="subtitle" className={styles.heading}>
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
      case 'example':
        return (
          <figure key={index} className={styles.example}>
            <span lang={lang} className={styles.exampleForeign}>
              {item.foreign}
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

  return (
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
      {blocks.map(block)}
      {sources.length > 0 && (
        <section className={styles.sources} aria-labelledby="chapter-sources">
          <Typography id="chapter-sources" as="h2" variant="label" uppercase>
            Fontes consultadas
          </Typography>
          <ul className={styles.list}>
            {sources.map((source) => (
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
        </section>
      )}
    </article>
  )
}
