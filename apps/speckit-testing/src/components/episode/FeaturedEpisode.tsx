import EpisodeCard from './EpisodeCard';
import { Episode } from '@/types';

interface FeaturedEpisodeProps {
  episodes: Episode[];
  limit?: number;
}

export default function FeaturedEpisode({ episodes, limit = 3 }: FeaturedEpisodeProps) {
  const featured = episodes.filter((ep) => ep.featured).slice(0, limit);

  return (
    <div className="space-y-4">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Featured Episodes</h2>
      <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`}>
        {featured.map((episode) => (
          <EpisodeCard key={episode.id} episode={episode} featured />
        ))}
      </div>
    </div>
  );
}
