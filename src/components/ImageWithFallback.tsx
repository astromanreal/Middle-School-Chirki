import {useState} from 'react';
import {Landmark} from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  objectPosition?: string;
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackTitle = 'Government Middle School Chirki',
  objectPosition = 'center',
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0F2744] via-[#17365D] to-[#234A7A] p-6 text-center text-[#FAF8F4] ${className}`}
      >
        <Landmark className="h-8 w-8 text-[#C88A1E] mb-3" strokeWidth={1.5} />
        <p className="font-serif text-base font-medium leading-snug max-w-[22ch]">{fallbackTitle}</p>
        <p className="mt-1 text-xs text-[#E3DBCD]">Chirki · Pirtand · Giridih</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      style={{objectPosition}}
      className={className}
    />
  );
}
