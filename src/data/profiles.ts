export type ProfileCategory = 'professional' | 'freelancing' | 'social' | 'technology' | 'publishing' | 'booking';
export type Profile = {
  platform: string;
  name: string;
  category: ProfileCategory;
  url: string;
  description: string;
};

export const profiles: Profile[] = [
  { platform: 'LinkedIn', name: 'Sadam Joban', category: 'professional', url: 'https://www.linkedin.com/in/sadam-joban/', description: 'Professional network profile.' },
  { platform: 'Wellfound', name: 'Sadam Joban', category: 'professional', url: 'https://wellfound.com/u/sadamjoban', description: 'Startup and professional profile.' },
  { platform: 'Fiverr', name: 'capital82382', category: 'freelancing', url: 'https://www.fiverr.com/sellers/capital82382', description: 'Freelance marketplace profile.' },
  { platform: 'Upwork', name: 'Sadam Joban', category: 'freelancing', url: 'https://www.upwork.com/freelancers/~016860617b5ba8b2f9?mp_source=share', description: 'Freelance marketplace profile.' },
  { platform: 'Freelancer', name: 'mrcapital82382', category: 'freelancing', url: 'https://www.freelancer.com/u/mrcapital82382?sb=t', description: 'Freelance marketplace profile.' },
  { platform: 'Contra', name: 'Sadam Joban', category: 'freelancing', url: 'https://contra.com/sadamjoban', description: 'Independent work profile.' },
  { platform: 'PeoplePerHour', name: 'sadamjoban', category: 'freelancing', url: 'https://pph.me/sadamjoban', description: 'Freelance marketplace profile.' },
  { platform: 'Guru', name: 'Sadam Joban', category: 'freelancing', url: 'https://www.guru.com/freelancers/sadam-joban', description: 'Freelance marketplace profile.' },
  { platform: 'Truelancer', name: 'sadamjoban', category: 'freelancing', url: 'https://www.truelancer.com/freelancer/sadamjoban', description: 'Freelance marketplace profile.' },
  { platform: 'Workana', name: 'Sadam Joban', category: 'freelancing', url: 'https://www.workana.com/freelancer/6add1ba71e0bf473014145b288968991', description: 'Freelance marketplace profile.' },
  { platform: 'Instagram', name: '@sadam.joban', category: 'social', url: 'https://www.instagram.com/sadam.joban', description: 'Social profile.' },
  { platform: 'Facebook', name: 'sadamjoban19', category: 'social', url: 'https://www.facebook.com/sadamjoban19', description: 'Social profile.' },
  { platform: 'Threads', name: '@sadam.joban', category: 'social', url: 'https://www.threads.com/@sadam.joban', description: 'Social profile.' },
  { platform: 'X', name: '@SadamJoban', category: 'social', url: 'https://x.com/SadamJoban', description: 'Social profile.' },
  { platform: 'Reddit', name: 'mr_capital_', category: 'social', url: 'https://www.reddit.com/user/mr_capital_/', description: 'Community profile.' },
  { platform: 'Pinterest', name: 'SadamJoban19', category: 'social', url: 'https://www.pinterest.com/SadamJoban19', description: 'Visual bookmarking profile.' },
  { platform: 'GitHub', name: 'SadamJoban', category: 'technology', url: 'https://github.com/SadamJoban', description: 'Code hosting profile.' },
  { platform: 'GitLab', name: 'sadamjoban', category: 'technology', url: 'https://gitlab.com/sadamjoban', description: 'Code hosting profile.' },
  { platform: 'Stack Overflow', name: 'Sadam Joban', category: 'technology', url: 'https://stackoverflow.com/users/28039685/sadam-joban', description: 'Developer community profile.' },
  { platform: 'HackerRank', name: 'SadamJoban', category: 'technology', url: 'https://www.hackerrank.com/profile/SadamJoban', description: 'Developer skills profile.' },
  { platform: 'HackerEarth', name: 'SadamJoban', category: 'technology', url: 'https://www.hackerearth.com/@SadamJoban/', description: 'Developer community profile.' },
  { platform: 'SPOJ', name: 'sadamjoban', category: 'technology', url: 'https://www.spoj.com/users/sadamjoban/', description: 'Programming community profile.' },
  { platform: 'Kaggle', name: 'capital82', category: 'technology', url: 'https://www.kaggle.com/capital82', description: 'Data science community profile.' },
  { platform: 'CodeChef', name: 'sadamjoban', category: 'technology', url: 'https://www.codechef.com/users/sadamjoban', description: 'Programming community profile.' },
  { platform: 'Google Developers', name: 'Sadam Joban', category: 'technology', url: 'https://me.developers.google.com/u/105019348255959688798', description: 'Developer community profile.' },
  { platform: 'Microsoft Learn', name: 'SadamJoban', category: 'technology', url: 'https://learn.microsoft.com/en-us/users/SadamJoban', description: 'Learning profile.' },
  { platform: 'Hugging Face', name: 'SadamJoban', category: 'technology', url: 'https://huggingface.co/SadamJoban', description: 'AI and machine learning community profile.' },
  { platform: 'Figma', name: '@sadamjoban', category: 'technology', url: 'https://www.figma.com/@sadamjoban', description: 'Design community profile.' },
  { platform: 'Behance', name: 'sadamjoban', category: 'publishing', url: 'https://www.behance.net/sadamjoban', description: 'Creative portfolio profile.' },
  { platform: 'Dribbble', name: 'sadam-joban', category: 'publishing', url: 'https://dribbble.com/sadam-joban', description: 'Design portfolio profile.' },
  { platform: 'Quora', name: 'Sadam Joban', category: 'publishing', url: 'https://www.quora.com/profile/Sadam-Joban-1', description: 'Writing and community profile.' },
  { platform: 'Medium', name: '@sadamjoban', category: 'publishing', url: 'https://medium.com/@sadamjoban', description: 'Publishing profile.' },
  { platform: 'Calendly', name: 'sadamjoban', category: 'booking', url: 'https://calendly.com/sadamjoban', description: 'Scheduling link.' },
];

export const profileCategories: { id: ProfileCategory; label: string; href: string; description: string }[] = [
  { id: 'professional', label: 'Professional networks', href: '/digital-presence/profiles/?category=professional', description: 'Professional network and startup profiles.' },
  { id: 'freelancing', label: 'Freelancing', href: '/digital-presence/freelancing/', description: 'Freelance marketplace profiles.' },
  { id: 'social', label: 'Social profiles', href: '/digital-presence/social/', description: 'Social and community accounts.' },
  { id: 'technology', label: 'Developer and technology', href: '/digital-presence/technology/', description: 'Code, AI, design and learning communities.' },
  { id: 'publishing', label: 'Publishing and portfolios', href: '/digital-presence/publishing/', description: 'Writing and creative portfolio profiles.' },
  { id: 'booking', label: 'Booking', href: '/digital-presence/profiles/?category=booking', description: 'A scheduling link.' },
];

export const categoryLabels: Record<ProfileCategory, string> = {
  professional: 'Professional networks', freelancing: 'Freelancing', social: 'Social profiles',
  technology: 'Developer and technology', publishing: 'Publishing and portfolios', booking: 'Booking',
};
