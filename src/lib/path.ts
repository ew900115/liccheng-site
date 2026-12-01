// Astro's BASE_URL has no trailing slash ("/liccheng-site" or "/").
// Normalize it once so asset paths are always joined correctly.
const rawBase = import.meta.env.BASE_URL || '/';
export const basePath = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

export const asset = (file: string) => `${basePath}${file.replace(/^\/+/, '')}`;
