/**
 * SEO / answer-engine helpers shared by the layout, calculator pages, and
 * build-time text endpoints (sitemap, robots, llms.txt).
 */

export const SITE_NAME = 'Free Engineering Tools';
export const DEFAULT_DESCRIPTION =
  'Free, browser-only engineering calculators for students, engineers, and makers. No sign-up, instant results.';
/** Last content review date — drives sitemap lastmod and schema dateModified. */
export const LAST_REVIEWED = '2026-12-15';

const TITLE_BUDGET = 60;

/**
 * Full <title> kept inside the ~60 character SERP budget. Prefers keeping the
 * brand, then drops the trailing " Calculator" word, then drops the brand.
 */
export function seoTitle(title: string, siteName = SITE_NAME): string {
  const full = `${title} — ${siteName}`;
  if (full.length <= TITLE_BUDGET) return full;
  const short = title.replace(/\s+Calculator$/i, '');
  const branded = `${short} — ${siteName}`;
  if (branded.length <= TITLE_BUDGET) return branded;
  if (short.length <= TITLE_BUDGET) return short;
  return full;
}

const DESC_TAIL = ' Free, instant, and runs entirely in your browser.';
const DESC_TAIL_SHORT = ' Free, no sign-up.';

/** Meta description kept in the 70–160 character band without adding claims. */
export function metaDescription(text: string | undefined): string {
  const clean = (text ?? '').trim();
  if (!clean) return DEFAULT_DESCRIPTION;
  if (clean.length >= 70) return clean.slice(0, 160).replace(/[\s,;:.—-]+$/, '');
  const withTail = clean + DESC_TAIL;
  if (withTail.length <= 160) return withTail;
  const withShort = clean + DESC_TAIL_SHORT;
  return withShort.length <= 160 ? withShort : clean;
}

export interface FaqItem { question: string; answer: string }

export interface ToolFaqInput {
  title: string;
  formulas: string[];
  inputs: { label: string; unit: string }[];
  outputs: { label: string; unit?: string }[];
  assumptions?: string;
  reference?: { title: string; url: string };
  example?: string;
}

/** Three question/answer pairs per calculator, generated from the registry. */
export function toolFaq(tool: ToolFaqInput): FaqItem[] {
  const topic = tool.title.replace(/\s+Calculator$/i, '');
  const faq: FaqItem[] = [];

  if (tool.formulas.length) {
    faq.push({
      question: `How does the ${topic} calculator work?`,
      answer: `${tool.title} uses ${tool.formulas.join('; ')}.${tool.example ? ` Worked example: ${tool.example}` : ''}`,
    });
  }
  if (tool.inputs.length && tool.outputs.length) {
    const inputs = tool.inputs.map(i => `${i.label}${i.unit ? ` (${i.unit})` : ''}`).join(', ');
    const outputs = tool.outputs.map(o => `${o.label}${o.unit ? ` (${o.unit})` : ''}`).join(', ');
    faq.push({
      question: `What inputs and results does the ${topic} calculator use?`,
      answer: `Enter ${inputs} and the calculator returns ${outputs}. Results update instantly as you type, and nothing is sent to a server.`,
    });
  }
  if (tool.assumptions) {
    faq.push({
      question: `What assumptions does the ${topic} calculator make?`,
      answer: `${tool.assumptions}${tool.reference ? ` Reference: ${tool.reference.title}.` : ''}`,
    });
  }
  return faq;
}

/** FAQPage node for JSON-LD. */
export function faqSchema(faq: FaqItem[]): Record<string, unknown> {
  return {
    '@type': 'FAQPage',
    mainEntity: faq.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}
