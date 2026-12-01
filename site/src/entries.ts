type Entry = { frontmatter: {title: string; summary: string; draft?: boolean}; Content: any };
const modules = import.meta.glob<Entry>('./content/*/*.md', { eager: true });
export const entries = Object.entries(modules).filter(([, item]) => !item.frontmatter.draft || (import.meta.env.DEV || import.meta.env.MODE === 'review')).map(([path, item]) => {
  const [, , section, file] = path.split('/');
  const slug = file.replace(/\.md$/, '');
  return { ...item, section, slug, url: '/' + section + '/' + slug + '/' };
});
export const sections = ['profile', 'projects', 'blog'].filter(key => key === 'profile' || entries.some(e => e.section === key));
