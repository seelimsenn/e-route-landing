import Image from 'next/image';

export function ProductPhone({
  src,
  alt,
  priority = false,
  className = '',
}: {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={`product-phone ${className}`}>
      <div className="phone-screen">
        <Image
          src={src}
          alt={alt}
          width={1080}
          height={2424}
          priority={priority}
          sizes="(max-width: 600px) 64vw, 340px"
        />
      </div>
    </div>
  );
}
