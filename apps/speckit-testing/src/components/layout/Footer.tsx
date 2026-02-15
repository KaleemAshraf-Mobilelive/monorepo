import Link from 'next/link';
import { SITE_NAME, SOCIAL_LINKS } from '@/lib/constants';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-100 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold text-primary-400 mb-2">{SITE_NAME}</h3>
            <p className="text-gray-400">Modern conversations about web development and tech trends.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-primary-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/episodes" className="text-gray-400 hover:text-primary-400 transition-colors">
                  Episodes
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-gray-400 hover:text-primary-400 transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.platform}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-primary-400 transition-colors"
                  aria-label={`Visit our ${link.label} page`}
                >
                  <span className="text-2xl">
                    {link.platform === 'twitter' && '𝕏'}
                    {link.platform === 'github' && '⚙️'}
                    {link.platform === 'linkedin' && 'in'}
                    {link.platform === 'spotify' && '♪'}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom divider */}
        <div className="border-t border-gray-800 pt-8">
          <p className="text-center text-gray-400">
            © {currentYear} {SITE_NAME}. All rights reserved. | Made with ❤️ by web developers, for web developers.
          </p>
        </div>
      </div>
    </footer>
  );
}
