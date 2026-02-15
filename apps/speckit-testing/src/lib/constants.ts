// T010 - App Constants
export const SITE_NAME = 'PodStream';
export const SITE_URL = 'https://podstream.dev';
export const SITE_DESCRIPTION = 'Modern conversations about web development, tech trends, and the future of the internet.';

export const SOCIAL_LINKS = [
  { platform: 'twitter', url: 'https://twitter.com/podstream', label: 'Twitter' },
  { platform: 'github', url: 'https://github.com/podstream', label: 'GitHub' },
  { platform: 'linkedin', url: 'https://linkedin.com/company/podstream', label: 'LinkedIn' },
  { platform: 'spotify', url: 'https://open.spotify.com/show/podstream', label: 'Spotify' },
];

export const NAVIGATION_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Episodes', href: '/episodes' },
  { label: 'FAQ', href: '/faq' },
];

export const BREAKPOINTS = {
  xs: 320,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
};

export const COLORS = {
  primary: '#a855f7',
  'primary-dark': '#7e22ce',
  'primary-light': '#d8b4fe',
  secondary: '#6b7280',
  success: '#10b981',
  error: '#ef4444',
  warning: '#f59e0b',
};

export const ANIMATION = {
  fast: '150ms',
  normal: '300ms',
  slow: '500ms',
};
