import {
  Atom,
  BookOpen,
  Compass,
  Gamepad2,
  Globe,
  Layers,
  Library,
  Music,
  Palette,
  Terminal,
  Wrench,
} from 'lucide-react';
import type { CategoryKey } from '../types/site';

interface CategoryIconProps {
  category: CategoryKey;
  className?: string;
}

export function CategoryIcon({ category, className = 'h-4 w-4' }: CategoryIconProps) {
  switch (category) {
    case 'games':
      return <Gamepad2 className={className} aria-hidden="true" />;
    case 'design':
      return <Palette className={className} aria-hidden="true" />;
    case 'tools':
      return <Wrench className={className} aria-hidden="true" />;
    case 'learn':
      return <BookOpen className={className} aria-hidden="true" />;
    case 'fun':
      return <Compass className={className} aria-hidden="true" />;
    case 'media':
      return <Music className={className} aria-hidden="true" />;
    case 'dev':
      return <Terminal className={className} aria-hidden="true" />;
    case 'read':
      return <Library className={className} aria-hidden="true" />;
    case 'maps':
      return <Globe className={className} aria-hidden="true" />;
    case 'science':
      return <Atom className={className} aria-hidden="true" />;
    case 'all':
    default:
      return <Layers className={className} aria-hidden="true" />;
  }
}
