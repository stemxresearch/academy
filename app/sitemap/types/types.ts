interface SitemapChild {
  path: string;
  title: string;
  description?: string;
}

interface SitemapSection {
  path: string;
  title: string;
  description: string;
  icon: any;
  children?: Record<string, SitemapChild>;
}

interface SitemapCardProps {
  title: string;
  description: string;
  icon: any;
  path: string;
  children?: Record<string, SitemapChild>;
}