import { clsx } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className, hover = true }: CardProps) {
  return (
    <div
      className={clsx(
        'rounded-lg border border-gray-200 bg-white p-6',
        hover && 'transition-all duration-300 hover:shadow-lg hover:border-primary-200',
        className
      )}
    >
      {children}
    </div>
  );
}
