import { youtubeTimestamp } from './chapters'

/** A timestamp YouTube can read: 0:00, 04:05, 1:02:03. Not glued to other digits or colons, nor part of a link (?t=1:00). */
const TIME_RE = /(?<![\d:.=/])(\d{1,2}(?::\d{1,2}){1,2})(?![\d:])/
/** Looks like a timestamp but YouTube ignores it: 0.00, 1.25, 0,00. */
const DOTTED_RE = /^\W*\d{1,2}[.,]\d{2}(?![\d])/
/** Separators people put between the time and the title. */
const EDGE_RE = /^[\s\-–—|:·•.,)\]}>]+|[\s\-–—|:·•.,([{<]+$/g

export type LineIssue =
  | 'badFormat'
  | 'dotted'
  | 'noTitle'
  | 'duplicate'
  | 'outOfOrder'
  | 'tooShort'
  | 'pastEnd'

export interface CheckedChapter {
  line: number
  raw: string
  /** Time as written, null when the line only looked like a timestamp. */
  time: string | null
  seconds: number | null
  title: string
  /** Seconds until the next chapter, or until the end of the video when known. */
  length: number | null
  issues: LineIssue[]
}

export type RuleKey = 'enoughChapters' | 'startsAtZero' | 'inOrder' | 'longEnough' | 'formatOk'

export interface ChapterReport {
  chapters: CheckedChapter[]
  rules: Record<RuleKey, boolean>
  ok: boolean
}

/** Parses "m:ss", "mm:ss" or "h:mm:ss"; null when a part is out of range. */
export function parseTime(time: string): number | null {
  const parts = time.split(':')
  if (parts.slice(1).some((p) => p.length !== 2)) return null
  const [s, m, h = 0] = parts.map(Number).reverse()
  if (s > 59 || (parts.length === 3 && m > 59)) return null
  return h * 3600 + m * 60 + s
}

/**
 * Reads a video description the way YouTube does: every line with a timestamp is a chapter,
 * the rest of the line is its title. Then checks the rules YouTube needs to show chapters.
 */
export function checkChapters(description: string, durationSeconds: number | null): ChapterReport {
  const chapters: CheckedChapter[] = []

  description.split(/\r?\n/).forEach((raw, i) => {
    const line = raw.trim()
    if (!line) return
    const match = line.match(TIME_RE)
    if (match) {
      const seconds = parseTime(match[1])
      const title = (line.slice(0, match.index) + ' ' + line.slice(match.index! + match[0].length))
        .replace(/[([{]\s*[)\]}]/g, '')
        .replace(EDGE_RE, '')
        .trim()
      chapters.push({ line: i + 1, raw: line, time: match[1], seconds, title, length: null, issues: [] })
      if (seconds == null) chapters.at(-1)!.issues.push('badFormat')
      if (!title) chapters.at(-1)!.issues.push('noTitle')
    } else if (DOTTED_RE.test(line)) {
      const title = line.replace(DOTTED_RE, '').replace(EDGE_RE, '').trim()
      chapters.push({ line: i + 1, raw: line, time: null, seconds: null, title, length: null, issues: ['dotted'] })
    }
  })

  const timed = chapters.filter((c) => c.seconds != null)
  const seen = new Set<number>()
  timed.forEach((c, i) => {
    const prev = timed[i - 1]
    if (seen.has(c.seconds!)) c.issues.push('duplicate')
    else if (prev && c.seconds! < prev.seconds!) c.issues.push('outOfOrder')
    seen.add(c.seconds!)

    const next = timed[i + 1]?.seconds ?? durationSeconds
    c.length = next != null ? next - c.seconds! : null
    if (c.length != null && c.length >= 0 && c.length < 10 && !c.issues.includes('duplicate')) c.issues.push('tooShort')
    if (durationSeconds != null && c.seconds! >= durationSeconds) c.issues.push('pastEnd')
  })

  const rules: Record<RuleKey, boolean> = {
    enoughChapters: timed.length >= 3,
    startsAtZero: timed[0]?.seconds === 0,
    inOrder: timed.length > 0 && timed.every((c) => !c.issues.includes('outOfOrder') && !c.issues.includes('duplicate')),
    longEnough: timed.length > 0 && timed.every((c) => !c.issues.includes('tooShort') && !c.issues.includes('pastEnd')),
    formatOk: chapters.every((c) => !c.issues.includes('badFormat') && !c.issues.includes('dotted')),
  }

  return { chapters, rules, ok: Object.values(rules).every(Boolean) }
}

/** Seconds as YouTube writes them, or a dash when unknown. */
export function formatLength(seconds: number | null): string {
  return seconds == null || seconds < 0 ? '—' : youtubeTimestamp(seconds)
}
