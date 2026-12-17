import type { LucideIcon } from 'lucide-react';

// Yumuşak "kil" görünümlü ikon rozeti. Dosya/görsel yok: tamamen CSS (landing.css → .lp-soft).
export function SoftIcon({
  icon: Icon,
  tone = 'green',
  size = 'md',
  className = '',
}: {
  icon: LucideIcon;
  tone?: 'green' | 'ink' | 'orange';
  size?: 'md' | 'xl';
  className?: string;
}) {
  const toneClass = tone === 'green' ? '' : `lp-soft--${tone}`;
  const sizeClass = size === 'xl' ? 'lp-soft--xl' : '';
  return (
    <span className={`lp-soft ${toneClass} ${sizeClass} ${className}`.trim()} aria-hidden="true">
      <Icon strokeWidth={2.2} />
    </span>
  );
}
