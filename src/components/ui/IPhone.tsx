import Image from 'next/image';

// Gerçek uygulama ekran görüntüsünü iPhone kasası içinde gösterir: titanyum kenar, siyah çerçeve,
// Dynamic Island ve yan tuşlar. Ekran görüntüleri 1206×2622 (iPhone Pro) oranındadır.
export function IPhone({
  src,
  alt,
  sizes,
  priority = false,
  className = '',
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={`iphone ${className}`}>
      <span className="iphone-btn iphone-btn--action" aria-hidden="true" />
      <span className="iphone-btn iphone-btn--up" aria-hidden="true" />
      <span className="iphone-btn iphone-btn--down" aria-hidden="true" />
      <span className="iphone-btn iphone-btn--power" aria-hidden="true" />
      <div className="iphone-screen">
        <Image
          src={src}
          alt={alt}
          width={1206}
          height={2622}
          sizes={sizes}
          priority={priority}
          loading={priority ? undefined : 'eager'}
        />
        <span className="iphone-island" aria-hidden="true" />
      </div>
    </div>
  );
}
