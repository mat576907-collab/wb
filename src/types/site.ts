export type CategoryKey =
  | 'all'
  | 'games'
  | 'design'
  | 'tools'
  | 'learn'
  | 'fun'
  | 'media'
  | 'dev'
  | 'read'
  | 'maps'
  | 'science';

export type PriceType = 'all' | 'free' | 'freemium' | 'open-source' | 'donation' | 'paid';

export type SortMode = 'alpha' | 'reverse' | 'newest';

export type ViewMode = 'grid' | 'list';

export interface SiteEntry {
  id: string;
  name: string;
  url: string;
  domain: string;
  description: string;
  category: Exclude<CategoryKey, 'all'>;
  tags: string[];
  price: Exclude<PriceType, 'all'>;
  featured: boolean;
  addedDate: string;
  coverUrl?: string;
  fallbackOg?: string;
}

export interface CategoryMeta {
  key: CategoryKey;
  label: string;
  description: string;
}

export interface CuratedCollection {
  id: string;
  title: string;
  subtitle: string;
  match: (site: SiteEntry) => boolean;
}
