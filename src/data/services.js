// Full content for every service page (/services/<slug>/), plus the short
// card copy used on the home page, the services hub, the footer and the form.
// Each page targets its own search intent so pages never compete with each
// other: keep `seo.primary` unique per service.
//
// Claims stay within what the studio actually offers (see packages.js and the
// process in content.js). Don't add results, client names or numbers here
// unless they are real.

export const SERVICE_LIST = [
  {
    slug: 'brand-identity-strategy',
    title: 'Brand Identity & Strategy',
    shortName: 'Brand Identity',
    art: 1,
    short: 'Positioning, naming and visual systems.',
    seo: {
      title: 'Branding Agency for Brand Identity & Strategy',
      description:
        'Brand identity design and brand strategy from Bhramastra Creative’s: positioning, naming, logo and a visual system delivered as a brand guide your team can use.',
      primary: 'branding agency',
      secondary: ['brand identity design', 'brand strategy', 'logo design'],
    },
    hero: {
      h1: 'Brand identity & strategy',
      lead: 'A branding agency that starts with what you stand for, then builds the name, logo and visual system that make it obvious at a glance.',
    },
    intro: [
      'Most brands don’t have a design problem. They have a clarity problem that shows up as design: a logo that says nothing, colours that change from post to post, and a pitch that sounds like every competitor.',
      'Our brand identity work fixes the clarity first. We define who you serve, why you’re different and how you should sound, then turn that into a visual system your team can apply without calling a designer every time.',
    ],
    meaning: {
      heading: 'What brand identity and strategy actually means',
      text: [
        'Brand strategy is the thinking: your audience, your position in the market, your promise and your personality. Brand identity is how that thinking looks and sounds: the logo, colour palette, typography, imagery style and tone of voice.',
        'One without the other fails. Strategy with no identity stays in a slide deck. Identity with no strategy is decoration. We deliver both as one connected system.',
      ],
    },
    problems: {
      heading: 'Problems a clear brand identity solves',
      items: [
        'Customers can’t tell you apart from the competitor down the road.',
        'Every new post, flyer or ad looks different from the last one.',
        'You’re competing on price because nothing else feels distinctive.',
        'The logo was made in a hurry and no longer fits the business.',
        'New team members and freelancers don’t know how the brand should look or sound.',
      ],
    },
    included: {
      heading: 'What’s included in our branding service',
      items: [
        { title: 'Brand discovery', text: 'A working session and research into your market, audience and competitors to find the position only you can own.' },
        { title: 'Positioning & messaging', text: 'Your positioning statement, value proposition, key messages and the one line people should remember.' },
        { title: 'Naming support', text: 'For new brands and sub-brands: name directions checked for meaning, tone and how they read in your market.' },
        { title: 'Logo design', text: 'A primary logo with secondary versions and a standalone mark, built to work from a favicon to a hoarding.' },
        { title: 'Visual system', text: 'Colour palette, type pairing, graphic elements, imagery direction and social templates that keep everything consistent.' },
        { title: 'Brand guide', text: 'A practical guide that shows your team exactly how to use the identity, with do’s, don’ts and real examples.' },
      ],
    },
    benefits: {
      heading: 'What a strong brand identity does for you',
      items: [
        'Recognition at a single glance, on every platform',
        'Pricing confidence, because you no longer look interchangeable',
        'Faster marketing, because every piece starts from the same system',
        'A consistent voice whoever writes the copy',
        'An identity built to scale as you add products and channels',
      ],
    },
    process: {
      heading: 'How we build your brand',
      steps: [
        { title: 'Discover', text: 'We study your business, customers and competitors and agree on what the brand must achieve.' },
        { title: 'Define', text: 'Positioning, personality and messaging are written down and signed off before any design starts.' },
        { title: 'Design', text: 'We explore identity directions, refine the chosen one and test it on real touchpoints.' },
        { title: 'Deliver', text: 'Final files, templates and the brand guide are handed over, with a walkthrough for your team.' },
      ],
    },
    why: {
      heading: 'Why choose Bhramastra Creative’s as your branding agency',
      items: [
        { title: 'Strategy before style', text: 'Every design decision traces back to a positioning choice you’ve approved, so nothing is arbitrary.' },
        { title: 'Built for marketing', text: 'We also run social, ads and content, so the identity is designed for how it will actually be used.' },
        { title: 'Usable, not precious', text: 'Templates and a clear guide mean your team can produce on-brand work without us.' },
      ],
    },
    examples: {
      heading: 'What you receive',
      text: 'A typical brand identity project ends with these deliverables in your hands:',
      items: ['Brand strategy document', 'Logo suite in every format you need', 'Colour and typography system', 'Social media templates', 'Brand guide (PDF)'],
    },
    faqs: [
      { q: 'How long does a brand identity project take?', a: 'It depends on scope. A brand refresh is quicker than a new brand with naming. We agree a timeline in the strategy brief before work starts, and you see your first creative for approval early in the project.' },
      { q: 'Can you refresh our existing logo instead of replacing it?', a: 'Yes. If your current logo has recognition worth keeping, we refine it and build the wider visual system around it. Our Launch package includes a brand refresh and style guide.' },
      { q: 'Do we own the final brand files?', a: 'Yes. You receive the final logo files, templates and brand guide for your business to use.' },
      { q: 'Do you only design, or do you also help launch the brand?', a: 'We can do both. Because we also run social media, ads, video and websites, we can roll the new identity out across every channel.' },
    ],
    cta: {
      heading: 'Ready for a brand people remember?',
      text: 'Tell us where your brand is today and where you want it to go. We’ll come back with a clear first step.',
    },
    related: ['social-media-marketing', 'website-design-development', 'video-production-reels'],
  },

  {
    slug: 'social-media-marketing',
    title: 'Social Media Management',
    shortName: 'Social Media',
    art: 2,
    short: 'Daily content and community that grows.',
    seo: {
      title: 'Social Media Marketing Agency in India',
      description:
        'Bhramastra Creative’s is a social media marketing agency in India. Content calendars, daily posting, reels, community management and monthly growth reports.',
      primary: 'social media marketing agency',
      secondary: ['social media agency', 'social media management', 'Instagram marketing'],
    },
    hero: {
      h1: 'Social media marketing agency',
      lead: 'Planned content, consistent posting and real conversations with your audience on Instagram, LinkedIn and YouTube, run by one team that reports every month.',
    },
    intro: [
      'Posting when you remember isn’t a strategy. Followers notice the gaps, the algorithm rewards consistency, and a feed with no plan rarely turns attention into enquiries.',
      'As a social media agency, we take the whole job off your plate: the strategy, the content calendar, the design and video, the daily posting and the replies. You approve the plan; we make it happen and show you what it achieved.',
    ],
    meaning: {
      heading: 'What social media marketing really involves',
      text: [
        'Social media marketing is using platforms like Instagram, LinkedIn and YouTube to build an audience that trusts you and acts on what you post. It combines strategy, content creation, publishing, community management and measurement.',
        'Management is the day-to-day part: keeping the calendar full, posting at the right times and answering comments and messages. Marketing is the reason behind it: every post should move someone closer to choosing you.',
      ],
    },
    problems: {
      heading: 'Problems a social media agency solves',
      items: [
        'Your accounts go quiet for weeks whenever the team gets busy.',
        'Posts get likes from friends but no enquiries from customers.',
        'You know you need reels but have no time to script, shoot or edit them.',
        'Comments and DMs go unanswered, and potential customers move on.',
        'You can’t tell which posts are working or why.',
      ],
    },
    included: {
      heading: 'What’s included in our social media management',
      items: [
        { title: 'Social media strategy', text: 'Audience, content pillars, platform priorities and goals agreed before anything is posted.' },
        { title: 'Monthly content calendar', text: 'A full month of posts, reels and stories planned ahead and shared with you for approval.' },
        { title: 'Content creation', text: 'Post design, captions, carousels and short-form video produced in-house to match your brand.' },
        { title: 'Publishing', text: 'Posting at the times your audience is most active, on every platform in the plan.' },
        { title: 'Community management', text: 'Replies to comments and messages so conversations turn into relationships and leads.' },
        { title: 'Monthly growth reports', text: 'Clear reports on reach, engagement and growth, with what we’ll change next month.' },
      ],
    },
    benefits: {
      heading: 'What you get from working with a social media agency',
      items: [
        'A feed that stays active and on-brand every week',
        'Content built for each platform, not copied across all of them',
        'More conversations with the people you actually want to reach',
        'Hours back every week for running your business',
        'Monthly numbers that show what’s working',
      ],
    },
    process: {
      heading: 'How our social media marketing works',
      steps: [
        { title: 'Audit', text: 'We review your current accounts, competitors and audience to find the gaps and the opportunities.' },
        { title: 'Plan', text: 'A strategy and monthly content calendar are shared with you for approval.' },
        { title: 'Create & post', text: 'Our team designs, writes, films and publishes, and manages the community day to day.' },
        { title: 'Report & refine', text: 'Every month we report results and shift effort toward the content that performs.' },
      ],
    },
    why: {
      heading: 'Why brands choose us as their social media marketing agency',
      items: [
        { title: 'Content made in-house', text: 'Design, copy and video are produced by our own team, so quality and turnaround stay consistent.' },
        { title: 'Video-first', text: 'Reels and short-form video are part of the plan, not an expensive extra.' },
        { title: 'Connected to paid media', text: 'When a post works, we can put ad spend behind it, because performance marketing is under the same roof.' },
      ],
    },
    examples: {
      heading: 'Our work in social',
      text: 'Content we produced for TheChessNook reached more than 40,000 views. Each month on a social media retainer typically includes:',
      items: ['Monthly content calendar', 'Designed posts and carousels', 'Reels (from 8 a month on our Growth package)', 'Community management', 'Monthly growth report'],
    },
    faqs: [
      { q: 'Which social media platforms do you manage?', a: 'We focus on Instagram, LinkedIn and YouTube, and recommend the platforms that suit your audience in your strategy.' },
      { q: 'How many posts will we get each month?', a: 'It depends on your package. Launch includes 12 social media posts; Growth includes 8 reels and 20 posts. Custom plans are available.' },
      { q: 'Do we approve content before it goes live?', a: 'Yes. You receive the content calendar in advance and approve it before anything is published.' },
      { q: 'Do you run paid social ads too?', a: 'Yes. Meta ads management is included in our Growth package, and we also offer performance marketing as a separate service.' },
      { q: 'How soon can you start?', a: 'Within 24 hours of signing up you receive an onboarding form and meet your project manager. The kick-off call is on day 3 and your first creative is delivered for approval on day 7.' },
    ],
    cta: {
      heading: 'Let’s make your feed work harder',
      text: 'Share your accounts and goals. We’ll show you what we’d change first.',
    },
    related: ['video-production-reels', 'performance-marketing', 'brand-identity-strategy'],
  },

  {
    slug: 'performance-marketing',
    title: 'Performance Marketing',
    shortName: 'Performance Ads',
    art: 3,
    short: 'Meta and Google Ads that pay back.',
    seo: {
      title: 'Performance Marketing Agency: Meta & Google Ads',
      description:
        'Performance marketing from Bhramastra Creative’s: Meta ads and Google ads planned, built and optimised every week around your return on ad spend.',
      primary: 'performance marketing agency',
      secondary: ['Google ads management', 'Meta ads agency', 'paid advertising'],
    },
    hero: {
      h1: 'Performance marketing',
      lead: 'Meta and Google ads planned around one number, your return on spend, and optimised every week so budget keeps moving to what works.',
    },
    intro: [
      'Boosting posts and hoping for the best is the most expensive way to advertise. Without clear goals, tracking and constant testing, ad budgets disappear into clicks that never become customers.',
      'Our performance marketing team builds campaigns the other way round. We start with the result you need, set up tracking to measure it, then test creative, audiences and offers until the numbers make sense.',
    ],
    meaning: {
      heading: 'What performance marketing means',
      text: [
        'Performance marketing is paid advertising where every rupee is tied to a measurable action: a lead, a sale, a booking or a sign-up. Instead of paying for exposure and guessing at the effect, you track exactly what each campaign returns.',
        'For most brands that means Meta ads (Facebook and Instagram) for reaching people by interest and behaviour, and Google ads for catching people at the moment they search for what you sell.',
      ],
    },
    problems: {
      heading: 'Problems performance marketing solves',
      items: [
        'You’re spending on ads but can’t say what you’re getting back.',
        'Leads come in, but they’re the wrong people or never convert.',
        'Campaigns were set up once and never touched again.',
        'Your ad creative looks tired and costs keep rising.',
        'You don’t know whether Meta or Google deserves more of your budget.',
      ],
    },
    included: {
      heading: 'What’s included in our ads management',
      items: [
        { title: 'Campaign strategy', text: 'Goals, budget split, audiences and offers planned around the action that matters to your business.' },
        { title: 'Tracking setup', text: 'Conversion tracking so every campaign is judged on results, not on clicks.' },
        { title: 'Meta ads', text: 'Facebook and Instagram campaigns across prospecting and retargeting, with creative made for the feed.' },
        { title: 'Google ads', text: 'Search and other Google campaigns built around the keywords your customers actually use.' },
        { title: 'Ad creative', text: 'Static, carousel and video ads produced in-house and refreshed before performance drops.' },
        { title: 'Weekly optimisation', text: 'Budgets, bids, audiences and creative reviewed every week, with clear reporting on return on spend.' },
      ],
    },
    benefits: {
      heading: 'Why performance marketing pays off',
      items: [
        'Every campaign measured against a real business result',
        'Budget moved weekly toward what’s working',
        'Creative and media handled by one team',
        'Fewer wasted clicks from the wrong audience',
        'Clear reporting you can act on',
      ],
    },
    process: {
      heading: 'How we run performance campaigns',
      steps: [
        { title: 'Audit', text: 'We review your past campaigns, tracking, website and competitors to find quick wins and leaks.' },
        { title: 'Build', text: 'Tracking, audiences, campaigns and the first round of creative are set up and approved.' },
        { title: 'Launch & test', text: 'Campaigns go live with several creative and audience variations to learn fast.' },
        { title: 'Optimise weekly', text: 'Each week we cut what isn’t working and scale what is, then report the results.' },
      ],
    },
    why: {
      heading: 'Why choose us as your performance marketing agency',
      items: [
        { title: 'One number, one focus', text: 'Campaigns are built and judged on return on spend, not vanity metrics.' },
        { title: 'Creative under the same roof', text: 'We produce the ads ourselves, so we can test new creative as soon as the data asks for it.' },
        { title: 'Weekly attention', text: 'Your account gets reviewed every week, with optimisation calls on our Growth package.' },
      ],
    },
    examples: {
      heading: 'What you receive',
      text: 'A performance marketing engagement typically includes:',
      items: ['Campaign strategy and media plan', 'Conversion tracking setup', 'Ad creative in several formats', 'Weekly optimisation', 'Monthly performance report'],
    },
    faqs: [
      { q: 'How much should we spend on ads?', a: 'It depends on your goals, market and margins. We recommend a starting budget in your strategy and adjust it as results come in. Ad spend is paid directly to the platforms and is separate from our management fee.' },
      { q: 'Meta ads or Google ads: which is better?', a: 'They do different jobs. Google ads catch people already searching for what you sell; Meta ads create demand among people who match your ideal customer. Most brands benefit from both, weighted to their goals.' },
      { q: 'How quickly will we see results?', a: 'Campaigns start collecting data as soon as they launch, and we optimise weekly from there. We can’t promise a specific result on a specific date, but we report honestly on what each week shows.' },
      { q: 'Which package includes ads management?', a: 'Meta and Google ads management is included from our Growth package upwards, along with weekly optimisation calls.' },
    ],
    cta: {
      heading: 'Make every rupee of ad spend accountable',
      text: 'Tell us your goals and current spend. We’ll show you where the budget is leaking.',
    },
    related: ['social-media-marketing', 'seo-growth-marketing', 'website-design-development'],
  },

  {
    slug: 'video-production-reels',
    title: 'Video, Reels & Content',
    shortName: 'Video & Reels',
    art: 4,
    short: 'Reels, video ads and brand films.',
    seo: {
      title: 'Video Production & Reels Agency',
      description:
        'Video production and Instagram reels from Bhramastra Creative’s: scripting, shooting and editing for reels, video ads and brand films made for the platform they live on.',
      primary: 'video production agency',
      secondary: ['reels production', 'video content creation', 'brand film'],
    },
    hero: {
      h1: 'Video, reels & content',
      lead: 'Scroll-stopping video, scripted, shot and edited for the feed: reels, video ads and brand films made by one in-house team.',
    },
    intro: [
      'Video is where attention lives on every major platform, and it’s also the hardest content to make well and often. Most brands either post nothing or post clips nobody finishes.',
      'We handle video end to end. We find the idea, write the script, shoot it and edit it for the platform it will live on, so the first second earns the second.',
    ],
    meaning: {
      heading: 'What video and content production covers',
      text: [
        'Video content production is everything from a 15-second reel to a full brand film. It covers concept, scripting, filming, editing, sound, captions and versions for each platform.',
        'Short-form video such as reels builds reach and familiarity. Video ads turn attention into action. Brand films tell the bigger story of who you are. A good content plan uses each where it works best.',
      ],
    },
    problems: {
      heading: 'Problems our video production solves',
      items: [
        'You know you should post reels but never have time to make them.',
        'Videos get views in the first second, then people scroll away.',
        'Your ads use the same tired footage month after month.',
        'Footage from shoots sits unused because nobody edits it.',
        'Your brand has a story, but nothing shows it properly.',
      ],
    },
    included: {
      heading: 'What’s included in our video and reels service',
      items: [
        { title: 'Concepts & hooks', text: 'Ideas built around the first three seconds, matched to your audience and goals.' },
        { title: 'Scripting', text: 'Scripts and shot lists that keep every second purposeful.' },
        { title: 'Shooting', text: 'Production shoots planned and run by our team. Video shoots are included in our Dominate package.' },
        { title: 'Editing', text: 'Pacing, captions, sound and motion graphics edited for how people watch on each platform.' },
        { title: 'Reels & short-form', text: 'Vertical video for Instagram, YouTube Shorts and other short-form placements.' },
        { title: 'Ads & brand films', text: 'Video ads cut for performance campaigns, and longer films that tell your story.' },
      ],
    },
    benefits: {
      heading: 'What great video does for your brand',
      items: [
        'More reach, because platforms push video',
        'People who feel they know you before they enquire',
        'Fresh creative for ads that keeps costs in check',
        'One shoot turned into many pieces of content',
        'A consistent look and voice across every clip',
      ],
    },
    process: {
      heading: 'How we produce your video content',
      steps: [
        { title: 'Concept', text: 'We agree the goal, the audience and the idea, then write scripts for your approval.' },
        { title: 'Plan', text: 'Shot lists, locations and schedules are prepared so shoot days run smoothly.' },
        { title: 'Shoot', text: 'We capture everything needed for the main video and the cut-downs.' },
        { title: 'Edit & deliver', text: 'Edits for each platform are delivered for review, refined and handed over ready to post.' },
      ],
    },
    why: {
      heading: 'Why choose us for video production',
      items: [
        { title: 'Made for the feed', text: 'Every edit is built for the platform it will live on, from the hook to the captions.' },
        { title: 'Script to screen in-house', text: 'Ideas, scripts, shoots and edits stay with one team, so nothing gets lost between agencies.' },
        { title: 'Connected to results', text: 'Our social and performance teams use the videos, so we see what works and make more of it.' },
      ],
    },
    examples: {
      heading: 'Our video work',
      text: 'Short-form content we produced for TheChessNook reached more than 40,000 views. A typical video engagement delivers:',
      items: ['Scripts and shot lists', 'Edited reels in vertical format', 'Video ad cut-downs', 'Captioned versions for silent viewing', 'Raw selects for future use'],
    },
    faqs: [
      { q: 'Do you shoot the videos or just edit them?', a: 'Both. We can work with footage you already have, or plan and run production shoots. Shoots are included in our Dominate package and can be quoted separately.' },
      { q: 'How many reels do we get?', a: 'Our Growth package includes 8 reels a month. We also offer a 10-reel content pack, and custom volumes can be quoted.' },
      { q: 'Can one shoot give us content for the whole month?', a: 'Usually, yes. We plan shoots so one day produces a main video plus several reels and cut-downs.' },
      { q: 'Do we approve scripts before filming?', a: 'Always. Scripts and concepts are shared for approval before any production starts.' },
    ],
    cta: {
      heading: 'Let’s make something people watch to the end',
      text: 'Tell us what you want your videos to achieve. We’ll come back with ideas.',
    },
    related: ['social-media-marketing', 'performance-marketing', 'brand-identity-strategy'],
  },

  {
    slug: 'website-design-development',
    title: 'Website Design & Development',
    shortName: 'Website',
    art: 5,
    short: 'Fast websites built to win enquiries.',
    seo: {
      title: 'Website Design & Development Company',
      description:
        'Website design and development from Bhramastra Creative’s: fast, mobile-first websites and landing pages designed to turn visitors into enquiries.',
      primary: 'website design and development company',
      secondary: ['website design', 'landing page design', 'web development'],
    },
    hero: {
      h1: 'Website design & development',
      lead: 'Fast, premium websites and landing pages, designed around one goal: turning the visitors you worked hard to attract into enquiries.',
    },
    intro: [
      'Your website is where every other channel sends people. If it’s slow, confusing or looks out of date, the money you spend on ads, social and SEO leaks out at the last step.',
      'We design and develop websites that load fast, read clearly on a phone and guide visitors to act. Strategy, copy, design and build are handled together, so the site works as one piece.',
    ],
    meaning: {
      heading: 'What website design and development includes',
      text: [
        'Website design decides what visitors see and do: the structure, the content, the layout and the path to an enquiry. Development turns that design into a fast, secure, working site.',
        'A landing page is a single focused page for one campaign or offer. A website is the full home of your brand. Many businesses need both: a strong site, plus landing pages for their ads.',
      ],
    },
    problems: {
      heading: 'Problems a new website solves',
      items: [
        'Visitors arrive from ads and leave without doing anything.',
        'The site is slow, especially on mobile data.',
        'It looks dated next to your competitors.',
        'You can’t update it without paying a developer every time.',
        'It doesn’t explain clearly what you do or why someone should choose you.',
      ],
    },
    included: {
      heading: 'What’s included in our web design service',
      items: [
        { title: 'Site strategy & structure', text: 'Pages, sitemap and user journeys planned around what visitors need and what you want them to do.' },
        { title: 'Conversion copywriting', text: 'Clear, benefit-led copy for every page, written to be scanned on a phone.' },
        { title: 'UI design', text: 'A premium design in your brand identity, with layouts designed for mobile first.' },
        { title: 'Development', text: 'A fast, responsive build with clean code, accessible markup and on-page SEO foundations.' },
        { title: 'Landing pages', text: 'Focused campaign pages for ads and launches, built to convert a single offer.' },
        { title: 'Launch & handover', text: 'Testing across devices, analytics setup, launch and a walkthrough of how to manage your site.' },
      ],
    },
    benefits: {
      heading: 'What a high-performing website gives you',
      items: [
        'More enquiries from the traffic you already get',
        'Fast loading on mobile data',
        'A design that matches the quality of your work',
        'Search-friendly foundations from day one',
        'A site your team can keep up to date',
      ],
    },
    process: {
      heading: 'How we design and build your website',
      steps: [
        { title: 'Plan', text: 'We agree goals, pages and user journeys, and gather the content and brand assets.' },
        { title: 'Design', text: 'Key pages are designed for mobile and desktop and refined with your feedback.' },
        { title: 'Build', text: 'The site is developed, filled with content and tested for speed on real devices.' },
        { title: 'Launch', text: 'We launch, set up analytics, and show your team how to manage it.' },
      ],
    },
    why: {
      heading: 'Why choose us as your website design company',
      items: [
        { title: 'Designed to convert', text: 'Layouts and copy are built around one goal per page, not decoration.' },
        { title: 'Speed as a feature', text: 'Performance is planned from the first wireframe, because slow pages lose customers.' },
        { title: 'Marketing-ready', text: 'We also run ads, SEO and social, so your site is built for the traffic it will receive.' },
      ],
    },
    examples: {
      heading: 'What you receive',
      text: 'A website project typically delivers:',
      items: ['Sitemap and page plan', 'Copy for every page', 'Mobile and desktop designs', 'A fast, responsive website', 'Analytics setup and handover walkthrough'],
    },
    faqs: [
      { q: 'How long does a website take?', a: 'A single landing page is much quicker than a multi-page website. We agree the scope and timeline in the plan before design starts.' },
      { q: 'Will our website work on mobile?', a: 'Yes. We design mobile-first and test on phones, tablets and desktops before launch.' },
      { q: 'Do you write the website content?', a: 'Yes. Conversion copywriting is part of the service, using your input on products, services and customers.' },
      { q: 'Is SEO included?', a: 'Every site we build includes on-page SEO foundations: page titles, meta descriptions, headings, fast loading and clean markup. Ongoing SEO is available as a separate service.' },
      { q: 'Which package includes a website?', a: 'Our Launch package includes one landing page. Larger websites are quoted based on the pages and features you need.' },
    ],
    cta: {
      heading: 'Turn your website into your best salesperson',
      text: 'Tell us about your business and your current site. We’ll show you what we’d improve first.',
    },
    related: ['seo-growth-marketing', 'performance-marketing', 'brand-identity-strategy'],
  },

  {
    slug: 'seo-growth-marketing',
    title: 'SEO & Growth Marketing',
    shortName: 'SEO & Growth',
    art: 6,
    short: 'Search visibility that keeps compounding.',
    seo: {
      title: 'SEO Agency in India: SEO & Growth Marketing',
      description:
        'SEO and growth marketing from Bhramastra Creative’s: technical SEO, keyword strategy, content and funnels that build search visibility over time.',
      primary: 'SEO agency in India',
      secondary: ['SEO services', 'growth marketing', 'search engine optimisation'],
    },
    hero: {
      h1: 'SEO & growth marketing',
      lead: 'Search visibility, content and funnels that keep bringing in customers long after a campaign ends.',
    },
    intro: [
      'Paid ads stop the moment you stop paying. Search traffic is different: the work you put in keeps paying back, month after month, as long as it’s done properly.',
      'Our SEO services cover the technical health of your site, the keywords your customers actually search, the content that answers them and the funnels that turn visitors into leads.',
    ],
    meaning: {
      heading: 'What SEO and growth marketing mean',
      text: [
        'Search engine optimisation (SEO) is improving your website so it appears for the searches your customers make on Google. It covers technical health, on-page content, local visibility and authority.',
        'Growth marketing connects that traffic to revenue. It means building funnels, such as lead magnets, landing pages and email follow-ups, and improving each step based on data.',
      ],
    },
    problems: {
      heading: 'Problems our SEO services solve',
      items: [
        'Customers search for what you sell and find your competitors instead.',
        'Your site has technical issues you don’t know about.',
        'You publish blog posts that nobody finds.',
        'All your leads come from paid ads, so costs keep rising.',
        'Visitors arrive but there’s no clear path to becoming a lead.',
      ],
    },
    included: {
      heading: 'What’s included in our SEO and growth service',
      items: [
        { title: 'Technical SEO audit', text: 'Site speed, indexing, structure, mobile usability and errors checked and fixed in priority order.' },
        { title: 'Keyword strategy', text: 'Research into what your customers search, mapped to the pages that should rank for each intent.' },
        { title: 'On-page optimisation', text: 'Titles, descriptions, headings, content and internal links improved across your key pages.' },
        { title: 'Content planning', text: 'Articles and pages planned around real search demand and written to genuinely help readers.' },
        { title: 'Local visibility', text: 'Business profile and local signals improved so nearby customers find you.' },
        { title: 'Funnel building', text: 'Landing pages, lead magnets and follow-ups that turn search traffic into enquiries.' },
      ],
    },
    benefits: {
      heading: 'Why SEO is worth the investment',
      items: [
        'Traffic that keeps coming without paying per click',
        'Visibility at the moment customers are searching',
        'Lower reliance on rising ad costs',
        'A faster, healthier website for every visitor',
        'Funnels that turn visits into measurable leads',
      ],
    },
    process: {
      heading: 'How our SEO process works',
      steps: [
        { title: 'Audit', text: 'We review your site’s technical health, content, competitors and current search visibility.' },
        { title: 'Strategy', text: 'A keyword map and priority plan show what we’ll fix, write and build, in order.' },
        { title: 'Optimise & create', text: 'Technical fixes, on-page improvements and new content are rolled out month by month.' },
        { title: 'Measure & grow', text: 'We track visibility, traffic and leads, and put more effort behind what’s working.' },
      ],
    },
    why: {
      heading: 'Why choose us as your SEO agency',
      items: [
        { title: 'Honest expectations', text: 'No one can guarantee Google rankings. We follow search engine best practice and report transparently on progress.' },
        { title: 'Built for the long term', text: 'We avoid shortcuts that risk penalties, and build visibility that compounds.' },
        { title: 'SEO connected to sales', text: 'Funnels and landing pages make sure new traffic turns into enquiries, not just numbers.' },
      ],
    },
    examples: {
      heading: 'What you receive',
      text: 'An SEO and growth engagement typically includes:',
      items: ['Technical SEO audit', 'Keyword map for your key pages', 'Monthly on-page and content work', 'Funnel and landing page setup', 'Monthly visibility and traffic report'],
    },
    faqs: [
      { q: 'How long does SEO take to work?', a: 'SEO builds over months, not days. Technical fixes can help sooner, while content and authority take longer. We report monthly so you can see progress along the way.' },
      { q: 'Can you guarantee first-page rankings?', a: 'No, and you should be cautious of anyone who does. Google decides rankings. We follow best practice and focus on the work that improves your chances.' },
      { q: 'Do you write the content?', a: 'Yes. We plan and write content based on keyword research and your expertise, and you review it before it’s published.' },
      { q: 'Which package includes SEO?', a: 'SEO and funnel building are included in our Dominate package, and SEO can also be scoped as a standalone service.' },
    ],
    cta: {
      heading: 'Build traffic that keeps working for you',
      text: 'Tell us about your website and goals. We’ll start with a clear picture of where you stand.',
    },
    related: ['website-design-development', 'performance-marketing', 'social-media-marketing'],
  },
];

export const servicePath = (slug) => `/services/${slug}/`;
export const getService = (slug) => SERVICE_LIST.find((s) => s.slug === slug);
