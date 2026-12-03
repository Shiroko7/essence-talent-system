import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkBreaks from 'remark-breaks';
import { ExternalLink } from 'lucide-react';
import { featureHeading, slugify } from '../../utils/classHeadings';

/* Minimal hast shapes: enough for the two plugins below. */
type HastText = { type: 'text'; value: string };
type HastElement = { type: 'element'; tagName: string; properties: Record<string, unknown>; children: HastNode[] };
type HastNode = HastText | HastElement | { type: string; children?: HastNode[] };
type HastRoot = { type: 'root'; children: HastNode[] };

const isElement = (n: HastNode): n is HastElement => n.type === 'element';
const textOf = (n: HastNode): string => (n.type === 'text' ? (n as HastText).value : 'children' in n && n.children ? n.children.map(textOf).join('') : '');
const headingLevel = (n: HastNode) => (isElement(n) && /^h[1-6]$/.test(n.tagName) ? Number(n.tagName[1]) : 0);

/**
 * Wraps each heading and everything under it in a <section>, gives headings stable ids,
 * and turns "Level N: Feature" headings into a level badge and a name.
 */
const rehypeClassSections = () => (tree: HastRoot) => {
  const used = new Map<string, number>();
  const root: HastElement = { type: 'element', tagName: 'div', properties: {}, children: [] };
  const stack: { level: number; node: HastElement }[] = [];
  for (const child of tree.children) {
    const level = headingLevel(child);
    if (!level) {
      (stack.length ? stack[stack.length - 1].node : root).children.push(child);
      continue;
    }
    const heading = child as HastElement;
    const text = textOf(heading).trim();
    const base = slugify(text) || 'section';
    const count = used.get(base) ?? 0;
    used.set(base, count + 1);
    heading.properties = { ...heading.properties, id: count ? `${base}-${count + 1}` : base };

    // A body-level "# Part" heading: shown as an h2 (the page title is the h1) but still wraps the ## sections under it.
    if (level === 1) {
      heading.tagName = 'h2';
      heading.properties.className = ['class-part'];
    }

    const feature = featureHeading(text);
    if (feature) {
      heading.properties.dataFeature = 'true';
      heading.children = [
        { type: 'element', tagName: 'span', properties: { className: ['class-level-badge'], ariaLabel: `Level ${feature.level}` }, children: [{ type: 'text', value: String(feature.level) }] },
        { type: 'element', tagName: 'span', properties: {}, children: [{ type: 'text', value: feature.name }] }
      ];
    }

    while (stack.length && stack[stack.length - 1].level >= level) stack.pop();
    const section: HastElement = {
      type: 'element',
      tagName: 'section',
      properties: { className: [`class-section`, `class-section-${level}`, ...(feature ? ['class-feature'] : [])] },
      children: [heading]
    };
    (stack.length ? stack[stack.length - 1].node : root).children.push(section);
    stack.push({ level, node: section });
  }
  tree.children = root.children;
};

const ClassMarkdown: React.FC<{ content: string; className?: string }> = ({ content, className = '' }) => (
  <div className={`class-doc font-body text-[17px] leading-relaxed text-parchment/90 ${className}`}>
    <ReactMarkdown
      remarkPlugins={[remarkGfm, remarkBreaks]}
      rehypePlugins={[rehypeClassSections]}
      components={{
        p: ({ children }) => <p className="my-3">{children}</p>,
        strong: ({ children }) => <strong className="font-semibold text-ivory">{children}</strong>,
        em: ({ children }) => <em className="italic text-parchment">{children}</em>,
        ul: ({ children }) => <ul className="list-disc pl-6 my-3 space-y-1 marker:text-gold-dim">{children}</ul>,
        ol: ({ children }) => <ol className="list-decimal pl-6 my-3 space-y-1 marker:text-gold-dim">{children}</ol>,
        hr: () => <hr className="my-8 border-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />,
        blockquote: ({ children }) => <blockquote className="my-4 border-l-2 border-gold/40 bg-gold/5 px-4 py-1 text-parchment/85">{children}</blockquote>,
        table: ({ children }) => (
          <div className="class-table my-5 overflow-x-auto rounded-md border border-gold-subtle bg-obsidian/60">
            <table className="w-full border-collapse text-sm">{children}</table>
          </div>
        ),
        thead: ({ children }) => <thead className="bg-charcoal/80 border-b border-gold/25">{children}</thead>,
        tbody: ({ children }) => <tbody className="divide-y divide-ash/30">{children}</tbody>,
        tr: ({ children }) => <tr className="even:bg-white/[0.02] hover:bg-gold/[0.04] transition-colors">{children}</tr>,
        th: ({ children, style }) => <th style={style} className="px-3 py-2 text-left font-display text-[11px] uppercase tracking-wider text-gold whitespace-nowrap">{children}</th>,
        td: ({ children, style }) => <td style={style} className="px-3 py-1.5 align-top text-parchment/90">{children}</td>,
        a: ({ href, children }) => {
          const external = !!href && /^https?:/.test(href);
          return (
            <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="text-gold underline decoration-gold/30 underline-offset-2 hover:text-gold-bright hover:decoration-gold-bright">
              {children}
              {external && <ExternalLink size={11} className="inline ml-0.5 -mt-0.5 opacity-60" />}
            </a>
          );
        },
        code: ({ children }) => <code className="rounded border border-ash/40 bg-charcoal/80 px-1.5 py-0.5 font-mono text-xs text-gold">{children}</code>
      }}
    >
      {content}
    </ReactMarkdown>
  </div>
);

export default ClassMarkdown;
