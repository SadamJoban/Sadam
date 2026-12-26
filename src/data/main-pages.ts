export type ContentSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  links?: { label: string; href: string }[];
};

export type MainPage = {
  kind: 'editorial' | 'resume' | 'skillsIndex' | 'projectsIndex' | 'presenceIndex' | 'profilesIndex' | 'insightsIndex' | 'directory' | 'faq';
  path: string;
  title: string;
  description: string;
  eyebrow: string;
  intro: string;
  sections?: ContentSection[];
};

export const mainPages: MainPage[] = [
  {
    kind: 'editorial', path: '/about/', title: 'About Sadamhusen Joban',
    description: 'Meet Sadamhusen Joban, MR. CAPITAL: a digital marketer focused on Meta Ads, performance marketing, creative production and practical AI.',
    eyebrow: 'About', intro: 'I bring paid social, practical creative and real business operations together to help brands grow online.',
    sections: [
      { heading: 'Digital marketing and performance', paragraphs: ['I am Sadamhusen Joban, known professionally as MR. CAPITAL. My main focus is digital marketing and performance marketing, with hands-on work in Meta Ads for Facebook, Instagram and WhatsApp focused campaigns.', 'I connect campaign goals with audience settings, image and video creatives, lead generation and responsive follow-up so marketing activity fits the way a business serves customers.'] },
      { heading: 'Creative work and AI', paragraphs: ['I create and publish social content, edit short videos, develop promotional visuals and use AI tools to move from a creative brief to useful marketing assets. I also explore AI assisted writing, image enhancement, video workflows and development tools.'] },
      { heading: 'Marketing connected to operations', paragraphs: ['At Super Fabrication, my work also includes customer enquiries, product information, orders, stock and dispatch. That experience helps me understand what happens after a lead arrives and where clear communication and organized systems support the customer journey.'] },
      { heading: 'My working style', bullets: ['Start with the audience, offer and action a campaign should encourage.', 'Pair creative content with clear targeting and a useful follow-up path.', 'Keep customer and operational information organized.', 'Use AI, spreadsheets and automation to support repeatable business work.'] },
    ],
  },
  {
    kind: 'editorial', path: '/profile/', title: 'Professional Profile',
    description: 'Professional profile for Sadamhusen Joban, focused on Meta Ads, digital marketing, performance campaigns and AI-assisted creative work.',
    eyebrow: 'Professional profile', intro: 'Digital marketer and performance marketing professional working with Meta Ads, creative production and AI tools.',
    sections: [
      { heading: 'Professional focus', paragraphs: ['Meta Ads Specialist · Digital Marketing · Performance Marketing · AI Specialist.', 'I work with paid social campaign setup, audience selection, lead generation, ad creative and customer enquiry handling across Facebook, Instagram and WhatsApp focused workflows.'] },
      { heading: 'Marketing capabilities', bullets: ['Meta Ads campaign setup, objectives, audiences, budgets and schedules.', 'Image and video creative preparation for paid campaigns.', 'Lead generation, WhatsApp enquiries and customer follow-up.', 'Organic publishing and profile management across Instagram, Facebook and YouTube.', 'Business listings, online brand information and customer engagement.'] },
      { heading: 'Creative and technical strengths', bullets: ['AI assisted content, prompt writing and visual creation.', 'Short form video editing for reels, shorts and business content.', 'Google Sheets automation, CRM workflows and lead organization.', 'Customer communication, product information, order handling and dispatch coordination.', 'AI assisted website work, browser tools and practical workflow automation.'] },
    ],
  },
  {
    kind: 'editorial', path: '/journey/', title: 'My Journey',
    description: 'The education and work milestones behind Sadamhusen Joban’s digital marketing and technology journey.',
    eyebrow: 'Journey', intro: 'From computer training and school milestones to hands on digital marketing and business systems work.',
    sections: [
      { heading: 'Learning and work milestones', bullets: ['2022 — Completed the CCC computer course with 78 / 100 marks and an A+ grade.', 'March 2023 — Passed the Gujarat Board SSC examination with 525 / 600 marks and a percentile rank of 98.01.', 'October 2025 — Sat the NIOS Senior Secondary examination; the certificate is dated January 2026.', 'November 2025 — Began my digital marketing and business operations role at Super Fabrication.', 'Ongoing — Building my practice in Meta Ads, performance marketing, AI creative and business automation.'] },
      { heading: 'Academic results', paragraphs: ['My Gujarat SSC result is 87.50% marks with a percentile rank of 98.01. My NIOS result is a pass; 62.17% is the six-subject calculation and 65.80% is the separate best-five calculation.'] },
    ],
  },
  {
    kind: 'editorial', path: '/experience/', title: 'Experience',
    description: 'Sadamhusen Joban’s professional experience in digital marketing, Meta Ads support, creative production, CRM and business operations.',
    eyebrow: 'Experience', intro: 'Digital marketing and business operations, connected to the day to day work of serving customers.',
    sections: [
      { heading: 'Super Fabrication', paragraphs: ['Digital Marketing, AI Content, CRM and Online Business Operations · Gondal, Gujarat · November 2025 – Present.', 'I support the company’s digital presence and customer journey through campaign activity, social content, lead organization and practical business systems.'] },
      { heading: 'Digital marketing and content', bullets: ['Publish company content across Instagram, Facebook and YouTube.', 'Shoot and edit videos for business marketing and brand communication.', 'Create AI assisted images and campaign visuals.', 'Support Meta Ads and Google Ads campaign execution.', 'Manage online business listings and customer engagement.'] },
      { heading: 'Leads, CRM and customer operations', bullets: ['Maintain Google Sheets CRM workflows for production, orders, dispatch and stock.', 'Organize leads, customer details and incoming product enquiries.', 'Respond to customer messages, comments and product questions.', 'Communicate with domestic and international customers.', 'Coordinate order information, production details and dispatch updates.'] },
    ],
  },
  {
    kind: 'editorial', path: '/education/', title: 'Education',
    description: 'Education and computer training completed by Sadamhusen Joban, including Gujarat Board, NIOS and CCC records.',
    eyebrow: 'Education', intro: 'My school education and computer course, with examination results recorded accurately.',
    sections: [
      { heading: 'Academic record', paragraphs: ['My education includes Gujarat Board Secondary School Certificate, NIOS Senior Secondary School Certificate and the Certificate Course on Computer Concept.'] },
      { heading: 'Academic results', bullets: ['Gujarat SSC: 525 / 600 marks, 87.50% calculated, A2 grade and percentile rank 98.01.', 'NIOS Senior Secondary: 373 / 600 across six subjects, 62.17% calculated and a pass result.', 'NIOS best five: 329 / 500, 65.80% calculated.', 'CCC: 78 / 100 and A+ grade.'] },
    ],
  },
  {
    kind: 'editorial', path: '/certifications/', title: 'Certifications',
    description: 'Sadamhusen Joban’s Certificate Course on Computer Concept (CCC), completed in 2022 with an A+ grade.',
    eyebrow: 'Certification', intro: 'My computer fundamentals and office productivity qualification.',
    sections: [
      { heading: 'CCC — Certificate Course on Computer Concept', paragraphs: ['Jadeshwar Institute Information Technology Pvt. Ltd. · R.J. Education, Gondal · completed 16 April 2022.', 'The course covered computer fundamentals, Windows, office applications, spreadsheets, presentations, internet use and English typing.'] },
    ],
  },
  {
    kind: 'resume', path: '/resume/', title: 'Resume',
    description: 'A concise, printable professional resume for Sadamhusen Joban, with a PDF-ready print layout.',
    eyebrow: 'Resume', intro: 'A focused summary of experience, practical skills and education.',
  },
  {
    kind: 'skillsIndex', path: '/skills/', title: 'Skills',
    description: 'Detailed digital marketing, Meta Ads, performance marketing, AI, creative, automation and business operations skills.',
    eyebrow: 'Capabilities', intro: 'Explore the practical tasks, platforms and workflows I can support across digital marketing and business technology.',
  },
  {
    kind: 'editorial', path: '/tools/', title: 'Tools and Platforms',
    description: 'Marketing, creative, AI and business tools Sadam Joban uses across campaigns and day to day work.',
    eyebrow: 'Tools', intro: 'The platforms and applications I work with across marketing, content, automation and business operations.',
    sections: [
      { heading: 'Marketing, creative and business tools', paragraphs: ['My working toolkit includes Meta Ads Manager, Google Ads, Instagram, Facebook, YouTube, WhatsApp Business, Google Sheets, Apps Script, Canva and video editing applications. I also use AI tools for content development, research and practical workflows.'] },
    ],
  },
  {
    kind: 'editorial', path: '/technology/', title: 'Technology',
    description: 'Sadam Joban’s marketing, creative, scripting, AI and business technology toolkit.',
    eyebrow: 'Technology', intro: 'The platforms and technologies I use across digital marketing, AI creative and business workflows.',
    sections: [
      { heading: 'Marketing and creative stack', bullets: ['Meta Ads Manager, Meta Business Suite, Google Ads and Google Business Profile.', 'Instagram, Facebook, YouTube, WhatsApp Business and online business directories.', 'Canva, CapCut, Alight Motion, VN and InShot for marketing assets and video editing.', 'ChatGPT, Gemini, Claude, Midjourney, Stable Diffusion and Runway ML for AI assisted content.'] },
      { heading: 'Automation and business systems', bullets: ['Google Sheets and Apps Script for business data, CRM workflows and reporting.', 'JavaScript and Tampermonkey for browser utilities, lead handling and logistics tracking.', 'Python and Google Colab for automation and media processing.', 'Google Drive, Docs and spreadsheet workflows for business information.'] },
      { heading: 'Web and technical exploration', bullets: ['HTML, CSS, JavaScript, Node.js and AI coding assistants for website work.', 'Open source image, audio and video projects.', 'Firebase and Google authentication through a student information application.', 'Unity and 2D game development.'] },
    ],
  },
  {
    kind: 'presenceIndex', path: '/digital-presence/', title: 'Digital Presence',
    description: 'A directory of Sadamhusen Joban’s social, professional, freelance, creator and developer profiles.',
    eyebrow: 'Digital presence', intro: 'Find my professional, social, creative and technology profiles in one place.',
  },
  {
    kind: 'profilesIndex', path: '/digital-presence/profiles/', title: 'All Online Profiles',
    description: 'Search Sadam Joban’s professional, freelance, social media, creator and technology profiles.',
    eyebrow: 'Profile directory', intro: 'Search by platform or browse profiles by the kind of work and community.',
  },
  {
    kind: 'editorial', path: '/digital-presence/social/', title: 'Social Profiles',
    description: 'Social media profiles for Sadamhusen Joban across Instagram, Facebook, Threads, X, Reddit and Pinterest.',
    eyebrow: 'Digital presence / social', intro: 'Connect with me across social and community platforms.',
  },
  {
    kind: 'editorial', path: '/digital-presence/publishing/', title: 'Publishing and Portfolio Profiles',
    description: 'Sadam Joban’s writing, publishing and design portfolio profiles on Behance, Dribbble, Quora and Medium.',
    eyebrow: 'Digital presence / publishing', intro: 'Read my writing and browse my creative profiles.',
  },
  {
    kind: 'editorial', path: '/digital-presence/business/', title: 'Business and Marketplace Profiles',
    description: 'Business and marketplace platforms used for enquiries, product listings and e-commerce operations.',
    eyebrow: 'Digital presence / business', intro: 'The business platforms I use for customer enquiries, product discovery and seller operations.',
    sections: [
      { heading: 'Business and marketplace work', bullets: ['IndiaMART and TradeIndia for industrial enquiries and lead handling.', 'Amazon, Flipkart and Meesho for seller side product and order workflows.', 'Etsy and Gumroad for digital product and marketplace exploration.', 'Google Business Profile and directory listings for local business visibility.'] },
      { heading: 'How these platforms fit my work', paragraphs: ['I organize product information, customer enquiries and lead details so online interest can move into clear customer conversations and order workflows.'] },
    ],
  },
  {
    kind: 'editorial', path: '/digital-presence/technology/', title: 'Developer and Technology Profiles',
    description: 'Sadam Joban’s developer, design and technology profiles on GitHub, GitLab, Hugging Face, Figma and more.',
    eyebrow: 'Digital presence / technology', intro: 'Find my software, design, learning and AI community profiles.',
  },
  {
    kind: 'editorial', path: '/digital-presence/freelancing/', title: 'Freelancing Platforms',
    description: 'Sadam Joban’s freelance profiles on Fiverr, Upwork, Freelancer, Contra, PeoplePerHour and other marketplaces.',
    eyebrow: 'Digital presence / freelance', intro: 'Find my profiles on freelance work platforms.',
  },
  {
    kind: 'editorial', path: '/contact/', title: 'Contact',
    description: 'Contact Sadamhusen Joban about Meta Ads, digital marketing, creative work or a professional opportunity.',
    eyebrow: 'Contact', intro: 'For project enquiries, collaboration and professional conversations.',
    sections: [
      { heading: 'Direct contact', paragraphs: ['Email is the best way to share a digital marketing brief, a campaign question or a professional opportunity. Phone contact is also available for a direct conversation.'] },
      { heading: 'Profiles and resume', paragraphs: ['Browse my professional and freelance profiles in the digital presence directory, or open the current resume.'] },
    ],
  },
  {
    kind: 'projectsIndex', path: '/projects/', title: 'Projects and Practical Work',
    description: 'Practical digital marketing, business automation, CRM, AI creative and website projects by Sadam Joban.',
    eyebrow: 'Selected work', intro: 'Campaigns, creative work and practical systems built around real business needs.',
  },
  {
    kind: 'insightsIndex', path: '/insights/', title: 'Insights',
    description: 'Practical articles by Sadam Joban on digital workflows, spreadsheet systems and AI assisted web development.',
    eyebrow: 'Insights', intro: 'Practical notes on digital work, automation and creating useful systems.',
  },
  {
    kind: 'faq', path: '/faq/', title: 'Frequently Asked Questions',
    description: 'Answers about Sadamhusen Joban’s professional background, projects, education and public profiles.',
    eyebrow: 'FAQ', intro: 'Clear answers to common questions about the work documented on this site.',
  },
  {
    kind: 'directory', path: '/directory/', title: 'Professional Brand Directory',
    description: 'A navigable index of Sadam Joban’s professional profile, digital marketing skills, projects and online profiles.',
    eyebrow: 'Site directory', intro: 'Browse every section of my professional website.',
  },
];

export const faqItems = [
  { q: 'What does Sadam Joban specialize in?', a: 'Sadam focuses on digital marketing, performance marketing and Meta Ads, followed by AI assisted content and creative work.' },
  { q: 'What Meta Ads work can Sadam support?', a: 'Campaign setup, audience and location settings, image and video creatives, lead generation, WhatsApp focused campaigns and campaign monitoring.' },
  { q: 'Which social platforms does Sadam work with?', a: 'Instagram, Facebook, YouTube and WhatsApp Business for social publishing, business communication and marketing workflows.' },
  { q: 'What creative work does Sadam do?', a: 'He prepares social posts, ad creatives, product images, reels, shorts, business videos and promotional content with Canva, CapCut and AI tools.' },
  { q: 'How does AI fit into Sadam’s work?', a: 'AI tools support marketing copy, visual concepts, product image editing, video workflows, prompt writing and practical development tasks.' },
  { q: 'What business systems does Sadam work with?', a: 'Google Sheets CRM workflows for leads, production, orders, stock and dispatch, supported by Apps Script and browser utilities.' },
  { q: 'Can I download Sadam’s resume?', a: 'Yes. Use the resume page to download the PDF or print the current resume.' },
  { q: 'How can I contact Sadam?', a: 'Use the email and phone links on the contact page to ask about a project, marketing campaign or professional opportunity.' },
];
