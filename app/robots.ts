import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: 'https://anandmohod17.github.io/Anand-Mohod-portfolio/sitemap.xml',
  };
}
