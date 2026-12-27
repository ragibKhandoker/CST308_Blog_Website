// Loads the .md files from src/content and prepares them for the pages.
import introductionRaw from '../content/homepage-introduction.md?raw'
import articleOneRaw from '../content/article-1.md?raw'
import articleTwoRaw from '../content/article-2.md?raw'
import aboutResearchRaw from '../content/about-research.md?raw'
import methodologyRaw from '../content/methodology.md?raw'
import findingsRaw from '../content/findings.md?raw'
import authorDescriptionRaw from '../content/author-description.md?raw'
import { parseDetails, parseSections, splitDetails } from './text.js'

const list = (value = '') => value.split(',').map((item) => item.trim()).filter(Boolean)

function makeArticle(raw, file, slug) {
  const [block, body] = splitDetails(raw)
  const details = parseDetails(block)
  const sections = parseSections(body)
  const words = sections.reduce((sum, s) => sum + s.words, 0)
  return {
    ...details,
    file,
    slug,
    themes: list(details.themes),
    references: list(details.references),
    sections,
    words,
    readingTime: words > 0 ? `${Math.max(1, Math.round(words / 200))} min read` : 'In progress',
  }
}

export const articles = [
  makeArticle(articleOneRaw, 'article-1.md', 'social-media-and-religious-tolerance'),
  makeArticle(articleTwoRaw, 'article-2.md', 'interfaith-relationships-and-religious-freedom'),
]
const single = (raw) => parseSections(raw)[0] ?? { id: 'text', title: '', notes: [], text: '', words: 0 }
export const introduction = single(introductionRaw)
export const authorDescription = single(authorDescriptionRaw)
export const aboutResearch = parseSections(aboutResearchRaw)
export const methodology = parseSections(methodologyRaw)
export const findings = parseSections(findingsRaw)
