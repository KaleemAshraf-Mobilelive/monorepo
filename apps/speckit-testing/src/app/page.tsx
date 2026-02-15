import Button from '@/components/common/Button';
import FeaturedEpisode from '@/components/episode/FeaturedEpisode';
import { episodes } from '@/data/episodes';

export default function Home() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {/* Hero Section */}
      <section className="space-y-6 py-12 md:py-20">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900">
            PodStream
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-2xl">
            Modern conversations about web development, tech trends, and the future of the internet.
          </p>
        </div>

        <div className="pt-4">
          <Button size="lg" className="mr-4">
            Subscribe Now
          </Button>
          <Button variant="outline" size="lg">
            Learn More
          </Button>
        </div>
      </section>

      {/* Featured Episodes */}
      <section>
        <FeaturedEpisode episodes={episodes} limit={3} />
        <div className="pt-10">
          <Button variant="primary">
            Browse All Episodes →
          </Button>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 py-12 border-t border-gray-200">
        <div className="text-center">
          <p className="text-4xl font-bold text-primary-600">{episodes.length}</p>
          <p className="text-lg text-gray-600 mt-2">Episodes Released</p>
        </div>
        <div className="text-center">
          <p className="text-4xl font-bold text-primary-600">3</p>
          <p className="text-lg text-gray-600 mt-2">Hosts</p>
        </div>
        <div className="text-center">
          <p className="text-4xl font-bold text-primary-600">Weekly</p>
          <p className="text-lg text-gray-600 mt-2">New Episodes</p>
        </div>
      </section>
    </div>
  );
}
