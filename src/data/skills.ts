export type SkillGroup = { heading: string; tasks: string[] };
export type SkillPage = {
  kind: 'skill';
  path: string;
  title: string;
  description: string;
  eyebrow: string;
  intro: string;
  practice: string;
  scope: string[];
  groups: SkillGroup[];
  tools: string[];
  related: { label: string; href: string }[];
};

export const skillPages: SkillPage[] = [
  {
    kind: 'skill', path: '/skills/meta-ads/', title: 'Meta Ads Management',
    description: 'Meta Ads campaign setup and creative support for Facebook, Instagram and WhatsApp focused advertising.',
    eyebrow: 'Primary skill / Meta Ads',
    intro: 'I work with Meta advertising to put business offers in front of relevant audiences and turn interest into enquiries.',
    practice: 'My Meta Ads work includes campaign setup, audience selection, image and video ad preparation, lead generation and campaign monitoring for real business activity.',
    scope: ['Facebook and Instagram campaign setup', 'Lead generation and WhatsApp focused campaigns', 'Audience, location, objective, budget and schedule configuration', 'Image and video creative preparation', 'Campaign monitoring and adjustment'],
    groups: [
      { heading: 'Campaign planning and setup', tasks: [
        'Start with the business offer, customer type and action the campaign should encourage.',
        'Choose a suitable campaign objective for awareness, messages or lead generation.',
        'Organize campaigns and ad sets around the intended audience and creative approach.',
        'Prepare campaign settings, placements, start dates, schedules and budgets.',
        'Set up Facebook and Instagram advertising through Meta Business Suite and Ads Manager.',
        'Prepare campaigns that direct interested people toward WhatsApp conversations where that fits the enquiry process.'
      ]},
      { heading: 'Audience selection', tasks: [
        'Choose geographic locations relevant to the business and its service area.',
        'Configure audience details such as age range, demographics and interests.',
        'Match the audience definition to the product, offer and intended customer.',
        'Keep campaign audiences and creative messages aligned with each other.',
        'Review the selected audience settings before a campaign is published.'
      ]},
      { heading: 'Ad creative preparation', tasks: [
        'Prepare promotional images for Facebook and Instagram placements.',
        'Edit or assemble short video creatives for paid social campaigns.',
        'Adapt the main message, visual and call to action to the campaign objective.',
        'Upload and organize image and video assets in the campaign workflow.',
        'Create alternative creative approaches that can be compared during campaign testing.'
      ]},
      { heading: 'Lead and message workflows', tasks: [
        'Set up lead generation campaigns that invite potential customers to enquire.',
        'Support campaigns that bring people into a WhatsApp focused enquiry flow.',
        'Connect campaign enquiries with customer conversations and follow-up work.',
        'Organize incoming leads so the business can understand the request and respond.',
        'Coordinate ad enquiries with product details, customer questions and order discussions.'
      ]},
      { heading: 'Monitoring and improvement', tasks: [
        'Check campaign activity while advertisements are running.',
        'Review available lead and response information with the business team.',
        'Compare creative approaches and audience settings during testing.',
        'Adjust campaign settings and creative direction based on observed activity.',
        'Use actual account reporting when describing results or deciding what to change.'
      ]},
    ],
    tools: ['Meta Ads Manager', 'Meta Business Suite', 'Facebook', 'Instagram', 'WhatsApp Business', 'Canva', 'CapCut'],
    related: [{ label: 'Performance marketing', href: '/skills/performance-marketing/' }, { label: 'Digital marketing', href: '/skills/digital-marketing/' }, { label: 'Creative production', href: '/skills/creative-production/' }],
  },
  {
    kind: 'skill', path: '/skills/performance-marketing/', title: 'Performance Marketing',
    description: 'Paid campaign execution support across Meta Ads and Google Ads, from creative preparation to campaign review.',
    eyebrow: 'Primary skill / Performance marketing',
    intro: 'I bring campaign structure, audience choices, useful creative and lead handling together around a clear business goal.',
    practice: 'My performance marketing work centers on Meta Ads campaign activity and creative preparation, with support for Google Ads execution and YouTube, Snapchat and X advertising workflows.',
    scope: ['Campaign objective and structure', 'Audience and placement configuration', 'Paid social image and video creative', 'Lead generation and enquiry workflows', 'Campaign review and iterative improvements'],
    groups: [
      { heading: 'Campaign objectives and planning', tasks: [
        'Clarify whether a campaign is meant to introduce an offer, start a conversation or collect enquiries.',
        'Match the campaign objective to the next step a potential customer can take.',
        'Plan campaign structure, audiences, placements, creative and timing as connected parts.',
        'Prepare a launch checklist so key settings and creative assets are ready together.',
        'Support Meta Ads and Google Ads activity in line with the business campaign plan.'
      ]},
      { heading: 'Creative and audience testing', tasks: [
        'Prepare image-based and video-based advertisement variations.',
        'Try different messages and visual directions for the same offer.',
        'Compare audience choices such as location, demographic and interest settings.',
        'Keep each creative relevant to the audience and campaign objective.',
        'Use available campaign observations to guide the next iteration.'
      ]},
      { heading: 'Lead generation and response', tasks: [
        'Create pathways from an advertisement to a form, message or business conversation.',
        'Support campaigns that generate Facebook and Instagram enquiries.',
        'Coordinate WhatsApp focused advertising with the business response workflow.',
        'Organize lead details for customer follow-up and sales discussion.',
        'Connect marketing activity with product questions, order requirements and customer care.'
      ]},
      { heading: 'Campaign review', tasks: [
        'Review the campaign activity available in the advertising platform.',
        'Look for useful differences between creative approaches and audience settings.',
        'Identify when an ad or message needs a clearer image, offer or call to action.',
        'Make practical adjustments to creative and campaign configuration.',
        'Keep performance summaries tied to recorded campaign information.'
      ]},
    ],
    tools: ['Meta Ads Manager', 'Google Ads', 'YouTube Ads workflows', 'Canva', 'CapCut', 'Google Sheets'],
    related: [{ label: 'Meta Ads management', href: '/skills/meta-ads/' }, { label: 'Digital marketing', href: '/skills/digital-marketing/' }, { label: 'Creative production', href: '/skills/creative-production/' }],
  },
  {
    kind: 'skill', path: '/skills/digital-marketing/', title: 'Digital Marketing',
    description: 'Digital marketing, social media management, business listings, local visibility, publishing and customer engagement.',
    eyebrow: 'Primary skill / Digital marketing',
    intro: 'I help businesses show up consistently online through useful content, paid campaigns, profile management and responsive customer communication.',
    practice: 'My work includes managing business social profiles, publishing content, supporting paid advertising, maintaining online listings and handling customer interactions across digital channels.',
    scope: ['Social media profile setup and upkeep', 'Content planning, captions and publishing', 'Business listings and online brand visibility', 'Audience engagement and enquiry response', 'Organic social and paid campaign support'],
    groups: [
      { heading: 'Social media management', tasks: [
        'Create and configure business profiles on relevant social platforms.',
        'Keep profile descriptions, contact details, profile images and business information current.',
        'Publish posts, reels, short videos and product focused updates.',
        'Organize content for Instagram, Facebook and YouTube workflows.',
        'Maintain a recognizable business identity across multiple social channels.'
      ]},
      { heading: 'Content planning and publishing', tasks: [
        'Turn a product, service or business update into a clear content idea.',
        'Write captions, descriptions and promotional copy for social posts.',
        'Prepare the image, video, caption and destination before publishing.',
        'Adapt content format to the platform and intended audience.',
        'Coordinate regular publishing with the business calendar and available material.'
      ]},
      { heading: 'Business visibility and listings', tasks: [
        'Create and update business listings on relevant online directories.',
        'Support Google Business Profile setup and local visibility tasks.',
        'Keep names, contact information, website links and descriptions consistent.',
        'Organize product and business details for marketplace and directory profiles.',
        'Improve the completeness and clarity of online business information.'
      ]},
      { heading: 'Community and customer engagement', tasks: [
        'Monitor comments, messages and incoming customer questions.',
        'Reply clearly to common product and business enquiries.',
        'Share relevant product details and images during a customer conversation.',
        'Route specific requirements to the right person or workflow.',
        'Connect online conversations with lead management and order follow-up.'
      ]},
      { heading: 'Campaign coordination', tasks: [
        'Prepare social content that supports an advertising campaign.',
        'Coordinate organic posts with Meta Ads and Google Ads activity.',
        'Use image and video content to explain a product or promote an offer.',
        'Support YouTube content planning and channel publishing workflows.',
        'Review engagement and enquiry information to guide upcoming content.'
      ]},
    ],
    tools: ['Instagram', 'Facebook', 'YouTube', 'WhatsApp Business', 'Google Business Profile', 'Canva', 'Meta Ads Manager'],
    related: [{ label: 'Meta Ads management', href: '/skills/meta-ads/' }, { label: 'Performance marketing', href: '/skills/performance-marketing/' }, { label: 'Super Fabrication experience', href: '/experience/' }],
  },
  {
    kind: 'skill', path: '/skills/ai-tools/', title: 'AI Tools Specialist and Generative AI',
    description: 'AI-assisted marketing content, image editing, video workflows, prompt design and practical development support.',
    eyebrow: 'Supporting specialty / AI tools',
    intro: 'I use AI tools to develop campaign assets, speed up creative work and explore practical solutions to business and technical tasks.',
    practice: 'My AI work includes content creation, image generation and enhancement, text and video workflows, prompt engineering, code assistance and open-source experiments.',
    scope: ['AI-assisted marketing and business content', 'Image generation, cleanup and product visual enhancement', 'Video, audio and text-to-speech workflows', 'Prompt design for creative and technical tasks', 'AI-assisted scripting, website work and tool exploration'],
    groups: [
      { heading: 'AI-assisted marketing content', tasks: [
        'Develop content ideas for product promotion and business visibility.',
        'Draft and refine captions, scripts, descriptions and marketing copy.',
        'Use AI to explore multiple creative directions for a campaign brief.',
        'Turn a product feature or customer question into an informative content outline.',
        'Adapt AI-assisted copy for social posts, promotional videos and business material.'
      ]},
      { heading: 'AI images and visual editing', tasks: [
        'Write image prompts with a clear subject, composition, style and context.',
        'Generate promotional images, campaign graphics and visual concepts.',
        'Remove unwanted objects or backgrounds from existing images.',
        'Clean up industrial product images by reducing visible dirt and rust.',
        'Preserve product shape, dimensions, material texture and recognizable details during edits.'
      ]},
      { heading: 'Video and audio workflows', tasks: [
        'Explore text-to-video and image-to-video content workflows.',
        'Prepare narration and voiceover ideas for short business videos.',
        'Use text-to-speech and AI voice tools for suitable content tasks.',
        'Combine AI generated material with edited video, captions and overlays.',
        'Run scripts for repetitive media processing and editing tasks.'
      ]},
      { heading: 'AI for technical work', tasks: [
        'Use coding assistants to translate a feature request into implementation steps.',
        'Ask AI tools to explain scripts, error messages and unfamiliar code.',
        'Draft and refine Python or JavaScript utilities for a specific workflow.',
        'Use AI assistance while creating page structure, website copy and interface behavior.',
        'Review generated output against the original requirement and correct details.'
      ]},
      { heading: 'Model and tool exploration', tasks: [
        'Run image processing and open-source experiments in Google Colab.',
        'Explore image upscaling, visual enhancement and image-to-3D workflows.',
        'Test audio and video processing tools against practical creative needs.',
        'Learn new AI interfaces by trying them on a defined task.',
        'Bring useful AI capabilities into a repeatable creative or business workflow.'
      ]},
    ],
    tools: ['ChatGPT', 'Gemini', 'Claude', 'Midjourney', 'Stable Diffusion', 'Runway ML', 'Google Colab'],
    related: [{ label: 'Prompt engineering', href: '/skills/prompt-engineering/' }, { label: 'Creative production', href: '/skills/creative-production/' }, { label: 'AI experiments', href: '/projects/ai-experiments/' }],
  },
  {
    kind: 'skill', path: '/skills/creative-production/', title: 'Graphic Design and Video Editing',
    description: 'Marketing graphics, product visuals, social posts, reels, short-form video and business promotional content.',
    eyebrow: 'Creative skill / Design and video',
    intro: 'I create visual material that helps a business present its products, offers and expertise clearly across digital channels.',
    practice: 'My creative work spans social posts, ad creatives, product imagery, promotional videos, reels, shorts, brochures and business documents.',
    scope: ['Social media and advertising graphics', 'Product image cleanup and enhancement', 'Reels, shorts and business video editing', 'Captions, transitions, overlays and storytelling', 'Brochures, catalogs, presentations and branded documents'],
    groups: [
      { heading: 'Social and advertising graphics', tasks: [
        'Create image based social posts for product and business updates.',
        'Prepare ad creatives with a clear offer, product image and message.',
        'Design promotional banners, posters and campaign graphics.',
        'Produce informational text posts, business profile images and cover artwork.',
        'Adapt creative dimensions and layout to social placements.'
      ]},
      { heading: 'Product images and visual cleanup', tasks: [
        'Improve product photos for use in a catalogue, listing or campaign.',
        'Remove distracting backgrounds and unwanted visual objects.',
        'Reduce visible dirt, rust or blemishes in industrial product images.',
        'Improve framing, lighting and image clarity while keeping the product recognizable.',
        'Protect mechanical details, dimensions and realistic material textures during edits.'
      ]},
      { heading: 'Short-form video and reels', tasks: [
        'Edit reels, shorts and short promotional videos for social channels.',
        'Trim source clips and arrange them into a clear sequence.',
        'Add captions, text overlays, transitions and visual effects.',
        'Prepare voice and music layers to support the intended story.',
        'Adapt a video edit for business branding, product explanation or campaign use.'
      ]},
      { heading: 'Long-form and business video', tasks: [
        'Edit business explainer content and YouTube videos.',
        'Combine clips, images, titles, voice and supporting visuals.',
        'Organize the edit around the information a viewer needs to understand.',
        'Use AI voice or recorded narration as part of an appropriate editing workflow.',
        'Prepare final video files for the intended publishing channel.'
      ]},
      { heading: 'Documents and presentation assets', tasks: [
        'Prepare brochures and product catalogues for business use.',
        'Lay out a resume, portfolio graphic or company presentation.',
        'Modify existing documents by updating content, images and formatting.',
        'Export finished material in practical file formats such as PDF or common image formats.',
        'Keep visual hierarchy, spacing and readability consistent across a set of assets.'
      ]},
    ],
    tools: ['Canva', 'CapCut PC and mobile', 'Alight Motion', 'VN', 'InShot', 'AI image tools'],
    related: [{ label: 'Meta Ads management', href: '/skills/meta-ads/' }, { label: 'AI tools', href: '/skills/ai-tools/' }, { label: 'Product image enhancement', href: '/projects/product-image-enhancement/' }],
  },
  {
    kind: 'skill', path: '/skills/prompt-engineering/', title: 'Prompt Engineering',
    description: 'Clear, structured prompts for marketing writing, visual creation, video, documents, research and AI-assisted coding.',
    eyebrow: 'AI skill / Prompt engineering',
    intro: 'I shape prompts around the task, audience, desired output and details that need to remain consistent.',
    practice: 'Prompt design is part of my work with image generation, marketing content, video workflows, business documents and AI-assisted development.',
    scope: ['Define the audience and intended result', 'Describe style, format and subject constraints', 'Plan reusable prompting steps for multi-part tasks', 'Refine generated output against the brief', 'Create visual prompts for product and campaign assets'],
    groups: [
      { heading: 'Brief and context', tasks: ['State the task and business context clearly.', 'Identify who will read, view or use the result.', 'Include relevant product facts, tone and channel.', 'Separate essential requirements from optional creative direction.'] },
      { heading: 'Output structure', tasks: ['Ask for the required format such as a caption, script, plan, checklist or document.', 'Specify length, language, headings and practical next steps.', 'Request multiple options when comparing campaign or visual directions.', 'Use examples to clarify a desired style or level of detail.'] },
      { heading: 'Image and video prompts', tasks: ['Describe the subject, setting, framing, lighting and visual mood.', 'Specify brand colors and layout needs for promotional assets.', 'State which product details, dimensions and textures must remain intact.', 'Describe scene sequence and on-screen text for video concepts.'] },
      { heading: 'Iteration and quality', tasks: ['Inspect generated material and identify what needs adjustment.', 'Make targeted changes to composition, tone, detail or format.', 'Check names, product facts and other required details.', 'Reuse the improved prompt structure for related creative work.'] },
    ],
    tools: ['ChatGPT', 'Gemini', 'Claude', 'Image generation workflows', 'Video generation workflows'],
    related: [{ label: 'AI tools', href: '/skills/ai-tools/' }, { label: 'Creative production', href: '/skills/creative-production/' }],
  },
  {
    kind: 'skill', path: '/skills/google-apps-script/', title: 'Google Sheets and Apps Script',
    description: 'Spreadsheet automation, business data systems, lead management, reporting and Apps Script workflows.',
    eyebrow: 'Business systems / Google Workspace',
    intro: 'I turn Google Sheets into structured tools for leads, customers, orders, stock and day-to-day business coordination.',
    practice: 'My work includes maintaining business records, building CRM and ERP style sheets, automating repetitive data tasks and organizing operational reports.',
    scope: ['Organize business data in Google Sheets', 'Automate repetitive spreadsheet updates', 'Build custom menus, buttons and triggers', 'Create operational reports and dashboards', 'Connect leads and external data to spreadsheet workflows'],
    groups: [
      { heading: 'Spreadsheet structure and data entry', tasks: ['Create tables for customer, lead and product information.', 'Organize columns, labels and data entry fields for routine use.', 'Structure records for production, orders, dispatch and stock.', 'Standardize common values so records remain easier to scan.', 'Update day-to-day business information and maintain current records.'] },
      { heading: 'Apps Script automation', tasks: ['Automate repeat data entry and processing steps.', 'Create custom functions, menu options and buttons for spreadsheet tasks.', 'Use triggers for routine or event based actions.', 'Build duplicate detection and data cleanup workflows.', 'Connect related spreadsheet processes through small scripts.'] },
      { heading: 'Reporting and business insights', tasks: ['Prepare summary reports from operational records.', 'Create charts and dashboards for leads, orders or business activity.', 'Organize sales, product and enquiry information for review.', 'Present spreadsheet data in a format that helps a team see current work.', 'Use reports to support routine follow-up and decision making.'] },
      { heading: 'Lead and platform workflows', tasks: ['Collect lead information from a browser or available platform workflow.', 'Transfer enquiry details into a spreadsheet based lead system.', 'Organize contact and requirement fields for follow-up.', 'Connect lead records with customer and order tracking.', 'Prepare structured records for later reporting.'] },
    ],
    tools: ['Google Sheets', 'Google Apps Script', 'Google Drive', 'Google Forms', 'JavaScript'],
    related: [{ label: 'CRM and ERP solutions', href: '/skills/crm-erp/' }, { label: 'Business automation', href: '/skills/business-automation/' }, { label: 'Sheets CRM project', href: '/projects/google-sheets-crm-erp/' }],
  },
  {
    kind: 'skill', path: '/skills/crm-erp/', title: 'CRM and ERP Solutions',
    description: 'Google Sheets based customer, lead, production, order, dispatch and inventory management systems.',
    eyebrow: 'Business systems / CRM and ERP',
    intro: 'I design spreadsheet led systems around the real information and handoffs a small business manages every day.',
    practice: 'At Super Fabrication I have worked with custom Google Sheets CRM and ERP style workflows for business leads, production information, orders, stock and dispatch.',
    scope: ['Customer and lead records', 'Production, order and dispatch tracking', 'Stock and inventory information', 'Automated data entry and reporting', 'Business dashboards and workflow views'],
    groups: [
      { heading: 'Customer and lead management', tasks: ['Keep customer and business contact details organized.', 'Record incoming enquiries and customer requirements.', 'Track follow-up needs and conversation status.', 'Connect enquiry records with the product or order being discussed.', 'Arrange lead information so open opportunities are easy to find.'] },
      { heading: 'Production and orders', tasks: ['Organize production related records and updates.', 'Record order details in a structured workflow.', 'Track product dimensions, quantities and order requirements.', 'Keep order changes and progress information accessible.', 'Coordinate customer and internal order details within one process.'] },
      { heading: 'Stock and dispatch', tasks: ['Maintain stock information alongside product and order records.', 'Record dispatch details and shipment coordination.', 'Organize packing and transport information for a delivery.', 'Keep order, stock and dispatch information connected.', 'Make current delivery status and operational next steps easier to review.'] },
      { heading: 'System design and upkeep', tasks: ['Map how the business currently records and passes along information.', 'Choose sheet layouts that match how people enter and review data.', 'Use validation and consistent labels to keep records usable.', 'Add formulas, scripts and summary views where they reduce manual work.', 'Update records as day-to-day operations change.'] },
    ],
    tools: ['Google Sheets', 'Google Apps Script', 'Google Drive', 'WhatsApp Business'],
    related: [{ label: 'Google Sheets and Apps Script', href: '/skills/google-apps-script/' }, { label: 'Business operations', href: '/skills/business-operations/' }, { label: 'CRM project', href: '/projects/google-sheets-crm-erp/' }],
  },
  {
    kind: 'skill', path: '/skills/business-automation/', title: 'Business Process Automation',
    description: 'Small automation tools for spreadsheet updates, lead handling, logistics tracking and recurring browser workflows.',
    eyebrow: 'Automation / Business processes',
    intro: 'I look for repeated manual steps in a business process and build a focused utility or data workflow to make them simpler.',
    practice: 'My automation work includes spreadsheet workflows, browser scripts, lead processing and logistics tracking support.',
    scope: ['Map repetitive process steps', 'Automate spreadsheet data handling', 'Simplify browser based operational tasks', 'Connect lead and order workflows', 'Prepare clear records for everyday work'],
    groups: [
      { heading: 'Workflow mapping', tasks: ['Break a recurring task into the steps people actually follow.', 'Identify where information is entered, checked, copied or handed off.', 'Choose which steps can be made more consistent with a small tool.', 'Keep the existing business goal and user workflow clear while improving the process.'] },
      { heading: 'Data movement and cleanup', tasks: ['Collect useful information from an accessible page or work record.', 'Organize the data into clear fields for a spreadsheet workflow.', 'Remove duplicate or repeated entries when handling structured records.', 'Prepare repeatable updates for lead, customer, order and stock information.'] },
      { heading: 'Browser and logistics utilities', tasks: ['Add helpers for repetitive browser based business tasks.', 'Process multiple tracking references within a focused workflow.', 'Display available details in a clearer working view.', 'Support a handoff from browser activity into operational records.'] },
      { heading: 'Practical handoff', tasks: ['Keep input and output information understandable to the people using it.', 'Make it clear what information the tool needs before it runs.', 'Review records and results within the normal business process.', 'Refine the workflow when the underlying process or information changes.'] },
    ],
    tools: ['Google Sheets', 'Google Apps Script', 'JavaScript', 'Python', 'Tampermonkey'],
    related: [{ label: 'Browser automation', href: '/skills/browser-automation/' }, { label: 'Google Apps Script', href: '/skills/google-apps-script/' }, { label: 'Business automation work', href: '/projects/business-automation/' }],
  },
  {
    kind: 'skill', path: '/skills/browser-automation/', title: 'Browser Automation',
    description: 'JavaScript and Tampermonkey helpers for lead information, page workflows and logistics tracking.',
    eyebrow: 'Automation / Browser utilities',
    intro: 'I build small browser helpers that make repetitive page tasks and information handling easier to work through.',
    practice: 'My browser automation work uses JavaScript, Chrome developer tools and Tampermonkey userscripts for logistics and lead workflows.',
    scope: ['Create browser userscripts', 'Add useful controls to a working page', 'Organize accessible page information', 'Process logistics tracking references', 'Prepare structured data for spreadsheet use'],
    groups: [
      { heading: 'Browser and console scripting', tasks: ['Write JavaScript for small page level helpers.', 'Use browser developer tools to inspect a page during a specific task.', 'Add a focused control or view to reduce repeated page actions.', 'Run scripts in a browser workflow with a clear input and result.'] },
      { heading: 'Information collection and organization', tasks: ['Gather information visibly available in the working page.', 'Organize business and enquiry details into a structured output.', 'Prepare data that can be copied or transferred into Google Sheets.', 'Keep contact and lead records grouped by useful business fields.'] },
      { heading: 'Logistics and tracking', tasks: ['Process multiple tracking references in one work session.', 'Review shipment information returned for available references.', 'Present tracking details in a clearer console or browser view.', 'Support the next step of dispatch updates and customer communication.'] },
      { heading: 'Practical utility design', tasks: ['Build a helper for a specific repeated task instead of adding unrelated features.', 'Make the script behavior and resulting information easy to understand.', 'Update the utility when the page workflow changes.', 'Use browser tools as part of a broader record keeping or lead workflow.'] },
    ],
    tools: ['JavaScript', 'Chrome developer tools', 'Tampermonkey', 'Google Sheets'],
    related: [{ label: 'Business process automation', href: '/skills/business-automation/' }, { label: 'VRL tracking automation', href: '/projects/vrl-logistics-automation/' }, { label: 'IndiaMART lead automation', href: '/projects/indiamart-lead-automation/' }],
  },
  {
    kind: 'skill', path: '/skills/programming-automation/', title: 'Python and JavaScript Automation',
    description: 'Practical scripts for business tasks, browser workflows, file handling and image, audio or video processing.',
    eyebrow: 'Technical skill / Scripting',
    intro: 'I use lightweight scripts and AI assisted coding to adapt software workflows to a particular practical task.',
    practice: 'My scripts and experiments include browser page utilities, spreadsheet workflows, file conversion, image processing and video editing tasks.',
    scope: ['Python and JavaScript scripts', 'Browser and console automation', 'File conversion and formatting', 'Media processing workflows', 'AI assisted script understanding and refinement'],
    groups: [
      { heading: 'Python task automation', tasks: ['Run Python scripts for repetitive file and data tasks.', 'Process and convert files for a required output format.', 'Use Google Colab notebooks to run scripts and manage working files.', 'Install dependencies and execute open-source Python projects.'] },
      { heading: 'JavaScript tools', tasks: ['Create page level helpers for browser tasks.', 'Build Tampermonkey userscripts for repeatable actions.', 'Organize available website information for a business workflow.', 'Connect JavaScript utilities to a spreadsheet based process where appropriate.'] },
      { heading: 'Image, video and audio tasks', tasks: ['Run image upscaling and enhancement workflows.', 'Use scripts to remove silent sections from video.', 'Automate repetitive video editing and processing steps.', 'Explore text to speech and audio generation workflows.'] },
      { heading: 'Development workflow', tasks: ['Use AI assistance to understand unfamiliar code.', 'Adjust scripts to fit an input, output or local process.', 'Install project dependencies and resolve setup steps.', 'Run a script against the intended task and refine its output.'] },
    ],
    tools: ['Python', 'JavaScript', 'Google Colab', 'Node.js', 'npm', 'Tampermonkey'],
    related: [{ label: 'Browser automation', href: '/skills/browser-automation/' }, { label: 'Google Apps Script', href: '/skills/google-apps-script/' }, { label: 'AI experiments', href: '/projects/ai-experiments/' }],
  },
  {
    kind: 'skill', path: '/skills/web-development/', title: 'Web Development',
    description: 'AI assisted websites and landing pages with frontend structure, responsive styling and practical content.',
    eyebrow: 'Technical skill / Web development',
    intro: 'I turn a website brief into a clear page structure, usable interface and responsive web experience.',
    practice: 'My work includes personal portfolio websites, demo websites and landing pages created through frontend coding and AI assisted development workflows.',
    scope: ['Plan site pages and information structure', 'Build layouts using HTML and CSS', 'Add interactions with JavaScript', 'Create responsive pages and landing screens', 'Run Node.js based local development workflows'],
    groups: [
      { heading: 'Page and content structure', tasks: ['Translate a brief into site pages and navigation.', 'Organize headings, sections and calls to action around the visitor journey.', 'Write and refine page content for an intended audience.', 'Connect related pages with meaningful internal links.'] },
      { heading: 'Frontend implementation', tasks: ['Create semantic page structures with HTML.', 'Use CSS for layout, type, color and responsive behavior.', 'Add JavaScript interactions for navigation and other page controls.', 'Reuse components and structured content to keep related pages consistent.'] },
      { heading: 'Responsive website work', tasks: ['Adapt layouts to mobile, tablet and desktop widths.', 'Keep images and text within the visible content area.', 'Make navigation, buttons and content comfortable to use on touch screens.', 'Review how the page behaves at different browser sizes.'] },
      { heading: 'Build and iteration', tasks: ['Work with local Node.js and npm development workflows.', 'Use AI coding tools to draft, explain and revise implementation.', 'Debug local setup and visible interface issues.', 'Refine copy, layout and interactions against the original brief.'] },
    ],
    tools: ['HTML', 'CSS', 'JavaScript', 'Astro', 'Node.js', 'npm', 'AI coding assistants'],
    related: [{ label: 'AI tools', href: '/skills/ai-tools/' }, { label: 'Technology stack', href: '/technology/' }, { label: 'Website work', href: '/projects/web-development/' }],
  },
  {
    kind: 'skill', path: '/skills/ecommerce/', title: 'E-commerce Operations',
    description: 'Seller side marketplace workflows covering product information, catalogue listings, orders, packaging and dispatch.',
    eyebrow: 'Business skill / E-commerce',
    intro: 'I understand practical seller workflows from preparing a product listing through order processing and delivery coordination.',
    practice: 'My e-commerce work includes marketplace seller dashboards, product details, order handling, packaging, shipment booking and dispatch coordination.',
    scope: ['Product listings and catalogue information', 'Seller dashboard and order workflows', 'Packing and shipment preparation', 'Marketplace dispatch and delivery coordination', 'Product and inventory record upkeep'],
    groups: [
      { heading: 'Product listings and catalogues', tasks: ['Organize product titles, descriptions and relevant specifications.', 'Prepare images and product details for online listings.', 'Keep size, dimension, variation and quantity information clear.', 'Update product information when catalogue details change.'] },
      { heading: 'Order handling', tasks: ['Review incoming marketplace orders and required product details.', 'Organize order quantities, customer details and processing steps.', 'Coordinate order preparation with available stock and production information.', 'Maintain order information in a clear spreadsheet or seller workflow.'] },
      { heading: 'Packing and dispatch', tasks: ['Prepare goods for packaging and dispatch.', 'Arrange shipping and pickup through available marketplace or transport workflows.', 'Share shipment status and delivery information with customers.', 'Coordinate dispatch details with the order record.'] },
      { heading: 'Seller operations', tasks: ['Work with seller dashboards for daily account tasks.', 'Organize product, order, packaging and shipment information.', 'Coordinate fulfilment steps from order confirmation to dispatch.', 'Keep business information and product records consistent across channels.'] },
    ],
    tools: ['Amazon', 'Flipkart', 'Meesho', 'Google Sheets'],
    related: [{ label: 'Business operations', href: '/skills/business-operations/' }, { label: 'Digital marketing', href: '/skills/digital-marketing/' }, { label: 'Experience', href: '/experience/' }],
  },
  {
    kind: 'skill', path: '/skills/business-operations/', title: 'Business Operations and Customer Handling',
    description: 'Customer communication, B2B product enquiries, order coordination, dispatch, logistics and export paperwork.',
    eyebrow: 'Business skill / Operations',
    intro: 'Hands on business operations give me a clear view of how digital marketing, leads and systems connect to customer orders.',
    practice: 'My experience includes Indian and international customer communication, product enquiries, order confirmation, production updates, dispatch and export agency paperwork.',
    scope: ['Customer enquiries and product explanations', 'Lead follow-up and order confirmation', 'Production, shipment and dispatch coordination', 'Domestic transport workflows', 'Commercial invoice and packing list preparation'],
    groups: [
      { heading: 'Customer communication and sales support', tasks: ['Respond to enquiries through WhatsApp and phone calls.', 'Understand a customer’s product, size and quantity requirements.', 'Explain product specifications, dimensions and available variations.', 'Share relevant product images and information during a discussion.', 'Follow up with potential customers and support order confirmation.'] },
      { heading: 'Order and production coordination', tasks: ['Capture the details needed to prepare a customer order.', 'Coordinate customer requests with product and production information.', 'Keep order quantities, sizes and specifications clear.', 'Organize order and production updates for internal use.', 'Share relevant progress and next steps with the customer.'] },
      { heading: 'Dispatch and transportation', tasks: ['Coordinate dispatch based on customer delivery requirements.', 'Work with local transport providers and third party logistics services.', 'Prepare shipment details such as dimensions, quantity and weight.', 'Share dispatch and transport information with customers.', 'Keep shipment communication connected to the order record.'] },
      { heading: 'Export paperwork coordination', tasks: ['Complete product and shipment details in agency provided documents.', 'Prepare commercial invoice and packing list information.', 'Organize descriptions, quantities, dimensions and package weights.', 'Coordinate required paperwork with export agencies.', 'Maintain clear shipment details for the agency and customer workflow.'] },
    ],
    tools: ['WhatsApp Business', 'Phone', 'Google Sheets', 'IndiaMART', 'TradeIndia', 'Transport booking workflows'],
    related: [{ label: 'CRM and ERP solutions', href: '/skills/crm-erp/' }, { label: 'E-commerce operations', href: '/skills/ecommerce/' }, { label: 'Professional experience', href: '/experience/' }],
  },
];
