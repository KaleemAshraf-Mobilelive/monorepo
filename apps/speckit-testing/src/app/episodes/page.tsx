import EpisodeCard from '@/components/episode/EpisodeCard';
import { episodes } from '@/data/episodes';

export default function EpisodesPage() {
  // Sort by date (newest first)
  const sortedEpisodes = [...episodes].sort(
    (a, b) => new Date(b.publish_date).getTime() - new Date(a.publish_date).getTime()
  );

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Header */}
      <section className="space-y-3">
        <h1 className="text-5xl font-bold text-gray-900">Episodes</h1>
        <p className="text-xl text-gray-600">
          Explore all {episodes.length} episodes of PodStream and find your next great listen.
        </p>
      </section>

      {/* Episodes Grid */}
      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedEpisodes.map((episode) => (
            <EpisodeCard key={episode.id} episode={episode} />
          ))}
        </div>
      </section>

      {/* Subscribe CTA */}
      <section className="bg-primary-50 rounded-lg p-8 md:p-12 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Never miss an episode</h2>
        <p className="text-lg text-gray-600 mb-6">
          Subscribe to PodStream and get new episodes delivered to your favorite podcast app weekly.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-primary-600 text-white font-medium py-3 px-6 rounded-lg hover:bg-primary-700 transition-colors min-h-[48px]">
            Subscribe on Spotify
          </button>
          <button className="bg-primary-600 text-white font-medium py-3 px-6 rounded-lg hover:bg-primary-700 transition-colors min-h-[48px]">
            Subscribe on Apple Podcasts
          </button>
        </div>
      </section>
    </div>
  );
}
