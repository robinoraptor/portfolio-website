import { load } from 'js-yaml'

// Splits a content file into its YAML block (`data`) and the text below it:
// `body` as written (without <!-- comments -->) and `paragraphs`, the same text as
// a list with one entry per blank-line-separated block.
export function parse(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)([\s\S]*)$/)
  const data = match ? (load(match[1]) ?? {}) : {}
  const body = (match ? match[2] : raw).replace(/<!--[\s\S]*?-->/g, '').trim()
  const paragraphs = body
    ? body.split(/\r?\n\s*\r?\n/).map((paragraph) => paragraph.replace(/\s*\r?\n\s*/g, ' ').trim())
    : []
  return { data, body, paragraphs }
}
