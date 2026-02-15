interface ImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallback?: string;
}

export default function Image({ src, alt, fallback = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="300" height="300"%3E%3Crect fill="%23e5e7eb" width="300" height="300"/%3E%3C/svg%3E', ...props }: ImageProps) {
  return (
    <img
      src={src || fallback}
      alt={alt}
      loading="lazy"
      {...props}
    />
  );
}
