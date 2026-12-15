import type { MarkdownInstance } from 'astro';

type Fields = {
  title: string;
  summary: string;
  draft?: boolean;
  tags?: string[];
  status?: string;
  repository?: string;
};

function readingMinutes(markdown: string) {
  const body = markdown.replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/^\x60{3}.*$/gm, '');
  const segments = new Intl.Segmenter('en', { granularity:'word' }).segment(body);
  let words = 0;
  for (const part of segments) if (part.isWordLike) words++;
  return Math.max(1, Math.ceil(words / 200));
}

const modules = import.meta.glob<MarkdownInstance<Fields>>('./content/*/*.md', { eager: true });
export const entries = Object.entries(modules)
  .filter(([, item]) => !item.frontmatter.draft || import.meta.env.DEV || import.meta.env.MODE === 'review')
  .map(([path, item]) => {
    const [, , section, file] = path.split('/');
    const slug = file.replace(/\.md$/, '');
    const minutes = section === 'blog' ? readingMinutes(item.rawContent()) : undefined;
    return { ...item, section, slug, minutes, url: '/' + section + '/' + slug + '/' };
  });
export type Entry = (typeof entries)[number];
export const sections = ['profile', 'projects', 'blog'];
