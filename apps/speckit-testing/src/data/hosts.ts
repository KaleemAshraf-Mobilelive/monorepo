// T007 - Podcast Hosts
import { Host } from '@/types';

export const hosts: Host[] = [
  {
    id: 'host-001',
    name: 'Sarah Chen',
    bio: 'Full-stack developer and open source enthusiast with 10 years of experience building scalable web applications.',
    photo_url: 'https://via.placeholder.com/200x200?text=Sarah+Chen',
    social_links: [
      { platform: 'twitter', url: 'https://twitter.com' },
      { platform: 'github', url: 'https://github.com' },
      { platform: 'linkedin', url: 'https://linkedin.com' },
    ],
  },
  {
    id: 'host-002',
    name: 'Marcus Johnson',
    bio: 'DevOps engineer and cloud architect passionate about building reliable systems at scale.',
    photo_url: 'https://via.placeholder.com/200x200?text=Marcus+Johnson',
    social_links: [
      { platform: 'twitter', url: 'https://twitter.com' },
      { platform: 'github', url: 'https://github.com' },
    ],
  },
  {
    id: 'host-003',
    name: 'Elena Rodriguez',
    bio: 'UX/UI designer with a passion for accessibility and inclusive design practices.',
    photo_url: 'https://via.placeholder.com/200x200?text=Elena+Rodriguez',
    social_links: [
      { platform: 'twitter', url: 'https://twitter.com' },
      { platform: 'dribbble', url: 'https://dribbble.com' },
    ],
  },
];
