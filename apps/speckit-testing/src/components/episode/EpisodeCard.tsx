import Link from 'next/link';
import Card from '@/components/common/Card';
import Image from '@/components/common/Image';
import { Episode } from '@/types';
import { formatDate, getDurationFormatted } from '@/lib/utils';

interface EpisodeCardProps {
  episode: Episode;
  featured?: boolean;
}

export default function EpisodeCard({ episode, featured = false }: EpisodeCardProps) {
  return (
    <Link href={`/episodes/${episode.id}`}>
      <Card className={featured ? 'h-full hover:shadow-xl' : 'h-full'}>
        {/* Artwork */}
        <div className="mb-4 aspect-square overflow-hidden rounded-lg bg-gray-200">
          <Image
            src={episode.artwork_url}
            alt={episode.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Content */}
        <div className="space-y-2">
          {/* Title */}
          <h3 className={`font-bold text-gray-900 line-clamp-2 ${featured ? 'text-lg' : 'text-base'}`}>
            {episode.title}
          </h3>

          {/* Meta */}
          <div className="text-sm text-gray-600 space-y-1">
            <p>{formatDate(episode.publish_date)}</p>
            <p>{getDurationFormatted(episode.duration_seconds)}</p>
          </div>

          {/* Description */}
          <p className="text-sm text-gray-700 line-clamp-2">{episode.description}</p>

          {/* CTA */}
          <div className="pt-4">
            <span className="inline-block text-primary-600 font-medium text-sm hover:text-primary-700">
              Listen Now →
            </span>
          </div>
        </div>
      </Card>
    </Link>
  );
}
