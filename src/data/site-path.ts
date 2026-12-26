export const withBase = (path: string) => {
  const base = import.meta.env.BASE_URL || '/';
  return `${base}${path.replace(/^\/+/, '')}`;
};

export const canonicalUrl = (path: string, origin = import.meta.env.SITE || 'https://sadamjoban.github.io') =>
  new URL(withBase(path), origin).toString();
