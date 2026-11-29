export default {
  common: {
    nav: {
      tryFree: 'Try it free',
      homeLabel: 'ChapterGen home',
      mainLabel: 'Main navigation',
      mobileLabel: 'Mobile navigation',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      product: 'Product',
      tryFreeShort: 'Try free',
      tryFreeMobile: 'Generate chapters free',
      productMenu: {
        youtube: {
          title: 'YouTube chapter generator',
          description: 'Timestamps from any video file, before you publish.',
        },
        podcast: {
          title: 'Podcast chapter generator',
          description: 'Chapters from audio for YouTube, Spotify and show notes.',
        },
        transcript: {
          title: 'Video to text',
          description: 'Transcribe any video or audio file, with timestamps.',
        },
        subtitles: {
          title: 'Subtitle generator',
          description: 'SRT and VTT subtitles with readable lines.',
        },
      },
      useCases: 'Use cases',
      faq: 'FAQ',
      podcast: 'Podcasts',
      pricing: 'Pricing',
      login: 'Log in',
      dashboard: 'Dashboard',
      myChapters: 'My Chapters',
      buyCredits: 'Buy Credits',
      settings: 'Settings',
      billing: 'Billing',
      support: 'Support',
      accountMenu: 'Account menu',
      logout: 'Log out',
      credits: '{count} credits',
    },
    footer: {
      tagline: 'AI YouTube chapter generator for videos and podcasts. Upload the file, get timestamps in YouTube format.',
      productHeading: 'Product',
      youtubeChapters: 'YouTube Chapter Generator',
      chaptersChecker: 'Chapters Checker (free)',
      podcastChapters: 'Podcast Chapters',
      videoToText: 'Video to Text',
      subtitleGenerator: 'Subtitle Generator',
      guidesHeading: 'Guides',
      guideAddChapters: 'Add chapters to YouTube',
      guideChatgpt: 'ChatGPT and YouTube chapters',
      guideNotShowing: 'YouTube chapters not showing',
      companyHeading: 'Company',
      about: 'About',
      privacy: 'Privacy',
      terms: 'Terms',
      contact: 'Contact',
      languageHeading: 'Language',
      rights: 'All rights reserved.',
    },
    language: {
      label: 'Language',
      en: 'English',
      es: 'Español',
    },
  },
  home: {
    meta: {
      title: "AI YouTube Chapter Generator — Free Timestamps {'|'} ChapterGen",
      description:
        'Upload a video or audio file and get YouTube chapters with timestamps and SEO-ready titles, even before publishing. Try 2 videos free, no credit card.',
    },
    hero: {
      badge: 'Works on private and unpublished videos',
      title: 'AI YouTube Chapter Generator — Get Timestamps in Seconds',
      subtitle:
        "Upload a video or audio file and get clean, SEO-ready timestamps in YouTube's exact format. No public URL needed.",
    },
    audience: {
      label: 'Built for long-form creators',
      items: ['Tutorials', 'Podcasts', 'Interviews', 'Webinars & courses', 'Reviews & vlogs'],
    },
    showcase: {
      eyebrow: 'What you get',
      title: 'Chapters you can paste straight into YouTube',
      intro: 'Every chapter comes from the real audio, with a title that describes what is actually said.',
      bullets: [
        "Starts at 0:00 and follows YouTube's chapter rules",
        'Descriptive titles you can edit or refine with AI',
        'One click to copy into your description',
      ],
      preview: {
        fileName: 'episode-42-final.mp4',
        duration: '48:12',
        label: 'Example output',
        copy: 'Copy for YouTube',
        refine: 'Refine titles',
        activeIndex: 3,
        chapters: [
          { time: '0:00', title: 'Intro: why chapters matter' },
          { time: '1:42', title: 'Setting up the recording' },
          { time: '6:15', title: 'Editing the rough cut' },
          { time: '14:08', title: 'Color grading on a budget' },
          { time: '22:37', title: 'Exporting for YouTube' },
          { time: '31:50', title: 'Q&A and wrap-up' },
        ],
      },
    },
    howItWorks: {
      eyebrow: 'How it works',
      title: 'How to generate YouTube chapters with AI',
      intro:
        'No need to upload to YouTube first. ChapterGen works with drafts, private videos and plain audio files.',
      steps: [
        {
          title: 'Upload your file',
          description:
            'Drag in a video or audio file. Raw exports, drafts, private recordings and podcast audio all work.',
        },
        {
          title: 'AI finds the topics',
          description:
            'We transcribe the audio, detect where the topic changes and write a clear, descriptive title for each section.',
        },
        {
          title: 'Copy and paste',
          description:
            "Paste the list into your description in YouTube Studio. It's already in YouTube's required format, starting at 0:00.",
        },
      ],
    },
    why: {
      eyebrow: 'Why ChapterGen',
      title: "Better than YouTube's automatic chapters",
      intro:
        'YouTube\'s auto-chapters often cut mid-sentence, miss topic transitions and produce generic titles like "Section 1". ChapterGen follows what is actually said, and you can edit every chapter before the video goes live.',
      outro:
        "Tip: turn off automatic chapters in YouTube Studio (Advanced settings → Allow automatic chapters) so YouTube doesn't replace yours.",
      colYoutube: 'YouTube auto',
      colChaptergen: 'ChapterGen',
      yes: 'Yes',
      no: 'No',
      bullets: [
        {
          title: 'Unpublished videos',
          description: 'Your description is ready from minute one.',
        },
        {
          title: 'Private & unlisted',
          description: 'You never need a public URL.',
        },
        {
          title: 'Audio only',
          description: 'Podcasts, interviews and voice recordings.',
        },
        {
          title: 'Any language',
          description: 'Detected automatically, 90+ languages supported.',
        },
      ],
      rows: [
        { feature: 'Chapter titles', youtube: 'Generic', chaptergen: 'From your content' },
        { feature: 'Edit before publishing', youtube: 'no', chaptergen: 'yes' },
        { feature: 'Unpublished videos', youtube: 'no', chaptergen: 'yes' },
        { feature: 'Audio & podcasts', youtube: 'no', chaptergen: 'yes' },
        { feature: 'Your own keywords', youtube: 'no', chaptergen: 'yes' },
      ],
    },
    seoBenefits: {
      eyebrow: 'Why chapters',
      title: 'One of the most underused SEO levers on YouTube',
      intro: "Chapters aren't just convenient for viewers. They help your video get found and watched.",
      bullets: [
        {
          title: 'Key Moments in Google',
          description:
            'Videos with chapters can show clickable sections in Google results and take up more space on the page.',
        },
        {
          title: 'Higher engagement',
          description:
            'Large-scale analyses of YouTube videos show that videos with chapters get better like and comment ratios.',
        },
        {
          title: 'Better retention',
          description:
            'Viewers who can jump to what they need stay longer, rewatch and come back — signals the algorithm rewards.',
        },
        {
          title: 'Searchable metadata',
          description:
            'Every chapter title is text YouTube indexes, so descriptive titles help your video rank for more searches.',
        },
      ],
    },
    useCases: {
      eyebrow: 'Use cases',
      title: 'Built for every kind of long-form content',
      items: [
        {
          title: 'Tutorials & how-tos',
          description:
            'Let viewers jump straight to the step they need, and come back to your video as a reference.',
        },
        {
          title: 'Podcasts & interviews',
          description: 'One chapter per question or topic, from the audio file alone.',
          link: '/podcast-chapters',
          linkLabel: 'Podcast chapter generator →',
        },
        {
          title: 'Webinars & courses',
          description: 'Turn a two-hour recording into a lesson people can navigate.',
        },
        {
          title: 'Reviews & vlogs',
          description: 'Highlight each product or moment so nobody scrolls away.',
        },
      ],
    },
    pricing: {
      eyebrow: 'Pricing',
      title: 'Pay per video. No subscription.',
      plans: [
        {
          name: 'Starter',
          price: '$5',
          unit: '5 videos',
          features: ['$1.00 per video', 'Any length, up to 500 MB', 'Chapters, transcript and subtitles'],
          cta: 'Buy Starter',
        },
        {
          name: 'Creator',
          price: '$12',
          unit: '15 videos',
          badge: 'Most popular',
          features: ['$0.80 per video', 'Any length, up to 500 MB', 'Chapters, transcript and subtitles'],
          cta: 'Buy Creator',
          featured: true,
        },
        {
          name: 'Studio',
          price: '$35',
          unit: '60 videos',
          badge: 'Best value',
          features: ['$0.58 per video', 'Any length, up to 500 MB', 'Chapters, transcript and subtitles'],
          cta: 'Buy Studio',
        },
      ],
      trial: '2 videos free to try it · no credit card',
      trialCta: 'Start free',
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Questions, answered',
      aside: 'Something else?',
      contact: 'Email us',
      items: [
        {
          question: 'How do I add chapters to a YouTube video?',
          answer:
            'Copy the generated chapter list and paste it into your video description in YouTube Studio. YouTube automatically detects the format and turns it into clickable chapters on the progress bar.',
        },
        {
          question: "Why aren't my chapters showing up on YouTube?",
          answer:
            'YouTube has three strict rules: the first timestamp must be exactly 0:00, you need at least 3 chapters, and each chapter must be at least 10 seconds long. ChapterGen formats everything correctly by default, so this never happens with our output.',
        },
        {
          question: 'Can ChatGPT or Claude generate YouTube chapters from my video?',
          answer:
            "Not reliably. Chat assistants can't listen to a long video file: uploads are rejected or too large, and without a real transcript the timestamps they return are guesses. ChapterGen transcribes the audio first, so every timestamp matches what is actually said.",
        },
        {
          question: 'Do I need a YouTube URL to use this?',
          answer:
            "No — that's the whole point. You upload the video or audio file directly, so it works with unpublished, private, and unlisted videos.",
        },
        {
          question: 'Can I generate chapters from audio only?',
          answer:
            'Yes. MP3, WAV, M4A and other audio formats are fully supported. Perfect for podcasts.',
        },
        {
          question: 'What file formats and sizes are supported?',
          answer:
            'MP4, MOV, AVI, WebM, MKV, MP3, WAV, M4A, AAC, OGG, and FLAC — up to 500 MB per file.',
        },
        {
          question: 'Is it free?',
          answer:
            'You get 2 videos free (up to 20 minutes each) when you confirm your email. No password, no card. After that, buy a credit pack — Starter is $5 for 5 videos, Creator is $12 for 15. No subscription.',
        },
        {
          question: 'Can I edit the chapters before using them?',
          answer: 'Yes — every title and timestamp is editable before you copy the final result.',
        },
        {
          question: 'Does it work in languages other than English?',
          answer:
            'Yes. Our AI uses Whisper, which auto-detects language and works with 90+ languages.',
        },
      ],
    },
    finalCta: {
      title: 'Your next upload deserves chapters.',
      subtitle: 'Try it on 2 videos for free. No password, no card.',
      cta: 'Generate chapters',
    },
    schema: {
      softwareDescription:
        'AI YouTube chapter generator. Upload a video or audio file and get SEO-ready timestamps in YouTube format, even before the video is published.',
      howToName: 'How to Generate YouTube Chapters with AI',
    },
  },
  podcast: {
    meta: {
      title: "AI Podcast Chapter Generator — Free Timestamps {'|'} ChapterGen",
      description:
        'Upload your episode and get timestamped chapters for YouTube, Spotify and show notes. MP3, WAV, M4A, any length. Try 2 episodes free, no credit card.',
    },
    hero: {
      badge: 'Audio-first · Any length · Free',
      title: 'AI podcast chapter generator for your audio files',
      subtitle:
        'Drop in your episode file — MP3, WAV, M4A — and get clean chapters with descriptive titles in minutes. Built for interviews, solo shows, and episodes of any length.',
    },
    platforms: {
      title: 'One Episode, Chapters for Every Platform',
      intro: 'Generate once, use everywhere your podcast lives:',
      items: [
        {
          title: 'YouTube',
          description: 'Paste into your video description for clickable chapters.',
        },
        {
          title: 'Spotify',
          description: 'Spotify supports episode chapters — use the same timestamps.',
        },
        {
          title: 'Apple Podcasts',
          description: 'Add chapters via your hosting platform or publishing tools.',
        },
        {
          title: 'Show notes',
          description:
            'Your chapter list doubles as a ready-made episode outline for your website and newsletter.',
        },
      ],
    },
    showcase: {
      eyebrow: 'What you get',
      title: 'One chapter per topic, from the audio alone',
      intro: 'Upload the episode file and get a timestamped outline you can use on YouTube, Spotify and in your show notes.',
      bullets: [
        'Works with MP3, WAV, M4A and long episodes',
        "Titles that name the topic or the guest's insight",
        'Reuse the list as your show notes',
      ],
      preview: {
        fileName: 'ep-87-interview.mp3',
        duration: '1:12:40',
        label: 'Example output',
        copy: 'Copy chapters',
        refine: 'Refine titles',
        activeIndex: 2,
        chapters: [
          { time: '0:00', title: 'Cold open and guest intro' },
          { time: '4:35', title: 'How the company started' },
          { time: '18:20', title: 'The first 1,000 customers' },
          { time: '37:05', title: 'Hiring the first team' },
          { time: '52:48', title: 'Mistakes worth avoiding' },
          { time: '1:05:10', title: 'Rapid-fire questions' },
        ],
      },
    },
    useCases: {
      title: 'Made for How Podcasters Actually Work',
      items: [
        {
          title: 'Interviews',
          description:
            'One chapter per question or topic, so listeners can jump to the guest insight they came for.',
        },
        {
          title: 'Solo episodes',
          description: 'Turn your talking points into a navigable structure.',
        },
        {
          title: 'Panels & roundtables',
          description: 'Mark each speaker segment or discussion topic.',
        },
        {
          title: 'Long episodes',
          description: '2-hour, 3-hour episodes? No problem — long-form is exactly what chapters are for.',
        },
      ],
    },
    why: {
      title: 'Chapters Turn Listeners into Subscribers',
      description:
        'Podcast listeners increasingly sample before they commit. Chapters let a new listener jump straight to the segment that hooked them from a clip or recommendation — and a listener who finds value fast is a listener who subscribes. On YouTube specifically, chapters also make your episodes searchable and eligible for Key Moments in Google.',
    },
    faq: {
      title: 'Podcast Chapters — FAQ',
      items: [
        {
          question: 'Can I generate chapters from audio only, without video?',
          answer: "Yes — audio files are fully supported. That's what this page is for.",
        },
        {
          question: "What's the maximum episode length?",
          answer:
            'There is no duration limit — only a 500 MB file size cap. Long-form episodes are fully supported.',
        },
        {
          question: 'How do I add chapters to Spotify?',
          answer:
            'Spotify reads chapters embedded in your episode or added through Spotify for Creators. Generate your timestamps here, then add them in your hosting dashboard.',
        },
        {
          question: 'Do chapters work in Apple Podcasts?',
          answer:
            'Yes — Apple Podcasts supports chapters added through your podcast host or tools that embed chapter markers.',
        },
        {
          question: 'Can I use the chapters as show notes?',
          answer:
            'Absolutely — the timestamped outline works as the skeleton of your show notes. Just add links and a summary.',
        },
        {
          question: 'What audio formats do you support?',
          answer: 'MP3, WAV, M4A, AAC, OGG, FLAC, and OPUS — up to 500 MB per file.',
        },
      ],
    },
    crossLink: 'Also works with video → YouTube Chapter Generator',
  },
  tool: {
    uploader: {
      titleVideo: 'Drop your video or audio here',
      titleAudio: 'Drop your episode audio here',
      titleVideoCompact: 'Drop a video or audio, or click to browse',
      titleAudioCompact: 'Drop an audio file, or click to browse',
      hintVideo: 'MP4, MOV, WebM, MP3, WAV, M4A — up to 500 MB',
      hintAudio: 'MP3, WAV, M4A, AAC, OGG, FLAC — up to 500 MB',
      button: 'Generate chapters',
    },
    chapterTool: {
      filesDeleted: 'Files deleted after processing',
      noSignup: '2 free videos, no card needed',
      languages: '90+ languages',
      uploading: 'Uploading file and starting processing…',
      uploadProgress: 'Uploading file… {percent}%',
      uploadChunk: 'Part {current} of {total}',
      uploadRetry: 'Retrying part {current}…',
      uploadFailed: 'Could not upload the file. Please try again.',
      unknownError: 'Unknown error',
      tryAgain: 'Try again',
    },
    processing: {
      headingUploading: 'Uploading file…',
      headingExtracting: 'Extracting audio…',
      headingTranscribing: 'Transcribing audio…',
      headingGenerating: 'Generating chapters…',
      headingRegenerating: 'Refining chapters…',
      headingFallback: 'Processing…',
      subtitleUploading: 'Sending your file to the server',
      subtitleExtracting: 'Preparing audio for transcription',
      subtitleTranscribing: 'listening for topic shifts',
      subtitleGenerating: 'Analyzing transcript structure',
      subtitleRegenerating: 'Applying your refinements',
      stageUploaded: 'Uploaded',
      stageTranscribing: 'Transcribing',
      stageGenerating: 'Generating chapters',
    },
    result: {
      heading: 'Generated timestamps',
      chapters: 'no chapters | {count} chapter | {count} chapters',
      editHint: 'tap any field to edit',
      chapterTimeAria: 'Chapter {n} timestamp',
      chapterTitleAria: 'Chapter {n} title',
      copy: 'Copy',
      copied: 'Copied',
      refine: 'Refine',
      downloadChapters: 'Chapters',
      downloadTranscript: 'Transcript',
      downloadChaptersTitle: 'Download chapters',
      downloadTranscriptTitle: 'Download transcript',
      preview: 'Preview raw text',
    },
    refine: {
      title: 'Refine chapters',
      close: 'Close',
      whatToChange: 'What to change',
      titlesAndCuts: 'Titles and cuts',
      titlesOnly: 'Titles only',
      cutsOnly: 'Cuts only',
      granularity: 'Granularity',
      moreDetailed: 'More detailed',
      balanced: 'Balanced',
      moreGrouped: 'More grouped',
      contentType: 'Content type',
      ctAuto: 'Automatic',
      ctTutorial: 'Tutorial / how-to',
      ctPodcast: 'Podcast / interview',
      ctWebinar: 'Webinar / course',
      ctReview: 'Review / vlog',
      titleStyle: 'Title style',
      tsDescriptive: 'Descriptive',
      tsShort: 'Short (≤40 chars)',
      tsSeo: 'SEO / keywords',
      tsQuestion: 'Question format',
      chapterCount: 'Chapter count',
      automatic: 'Automatic',
      fixedCount: 'Fixed count',
      chaptersLabel: 'Chapters:',
      cancel: 'Cancel',
      submit: 'Refine',
    },
    job: {
      back: '← Back to generator',
      ready: 'Your chapters are ready',
      done: 'Done',
      wentWrong: 'Something went wrong',
      tryAgain: 'Try again',
      errorAudioTooLarge:
        'This file is too long to transcribe (over ~25 MB of audio even after compression). Try a shorter file or split it into parts.',
      errorFreeDuration:
        'Free videos are limited to 20 minutes. Buy credits to process longer files.',
      errorCredits:
        'This file needs more credits than you have left. Buy a pack to continue.',
    },
  },
  pricing: {
    meta: {
      title: 'Pricing — ChapterGen credit packs',
      description:
        'Try 2 videos free, then buy credits when you need more. No subscription. Starter $5 for 5 videos, Creator $12 for 15, Studio $35 for 60. Each video includes chapters, a transcript and subtitles.',
    },
    eyebrow: 'Pricing',
    title: 'Pay per video. No subscription.',
    subtitle: 'Credits never expire. Every video includes chapters, a transcript and subtitles.',
    trial: {
      title: 'Start with a free trial',
      details: '2 videos free · up to 20 minutes each · no credit card',
      cta: 'Start free',
    },
    mostPopular: 'Most popular',
    bestValue: 'Best value',
    save: 'Save {percent}%',
    oneTime: 'one-time',
    unit: '{n} videos · {price} per video',
    buy: 'Buy {name}',
    paidFeatures: [
      '{n} videos of any length, up to 500 MB',
      'Chapters, transcript and subtitles',
      'Unlimited AI title refinements',
      'Downloads: .txt, .docx, SRT, VTT, .zip',
      'Credits never expire',
    ],
    packs: {
      starter: { name: 'Starter' },
      creator: { name: 'Creator' },
      studio: { name: 'Studio' },
    },
    included: {
      title: 'Every video includes',
      chapters: {
        title: 'Chapters',
        description: 'YouTube-ready timestamps with descriptive titles, editable and checked against YouTube’s rules.',
      },
      transcript: {
        title: 'Transcript',
        description: 'The full text with timestamps, searchable and grouped by chapter. Download as .txt or .docx.',
      },
      subtitles: {
        title: 'Subtitles',
        description: 'SRT and VTT files with readable line lengths, ready for YouTube, Vimeo and video editors.',
      },
    },
    faq: {
      title: 'Pricing questions',
      items: [
        {
          question: 'What counts as one video?',
          answer: 'One uploaded file, of any length up to 500 MB. It uses one credit and gives you chapters, a transcript and subtitles.',
        },
        {
          question: 'Do credits expire?',
          answer: 'No. Buy once and use them whenever you want.',
        },
        {
          question: 'Is there a subscription?',
          answer: 'No. Each pack is a one-time payment, processed securely by Stripe.',
        },
        {
          question: 'What if a video fails?',
          answer: 'If processing fails, the credit goes back to your account automatically.',
        },
      ],
    },
    loadError: 'Could not load pricing.',
    checkoutError: 'Could not start checkout. Try again.',
  },
  paywall: {
    title: 'Keep generating chapters',
    lead: 'Buy once, use them anytime.',
    bulletChapters: 'Chapters ready to paste in YouTube',
    bulletTranscript: 'Full transcript (.txt, .docx)',
    bulletSubtitles: 'Subtitles (SRT, VTT)',
    bulletExpire: '1 credit = 1 video. Credits never expire',
    bulletSize: 'Files up to 500 MB, video or audio',
    oneTime: 'One-time payment. No subscription.',
    choose: 'Choose your pack',
    creditsLabel: '{count} credits',
    perCredit: '{price} each',
    savePercent: 'Save {percent}%',
    continue: 'Continue — {price}',
    summary: '{count} credits · {price} each · one-time',
    ssl: 'Encrypted SSL payment · Processed by Stripe',
    redirecting: 'Redirecting…',
    close: 'Close',
    loadError: 'Could not load packs.',
    checkoutError: 'Could not start checkout. Try again.',
    reasonLabel: {
      free_limit: 'Free limit reached',
      credits: 'Not enough credits',
      refine: 'Refine limit reached',
      free_duration: '20-minute free limit',
      buy: 'Buy credits',
      verify: 'Confirm your email',
    },
    reason: {
      free_limit: 'You already used your 2 free videos. Buy credits to keep generating chapters.',
      credits: 'You have no credits left. Load a pack to generate more chapters.',
      refine: 'Free videos include 2 refines. Buy credits for unlimited refine.',
      free_duration: 'Free videos are limited to 20 minutes. Credits remove that cap.',
      buy: 'Buy once, use them anytime.',
      verify: 'Confirm your email to start processing videos.',
    },
  },
  login: {
    metaTitle: 'Log in — ChapterGen',
    title: 'Log in',
    subtitle: 'Enter the email you used at checkout. We will send a sign-in link — no password.',
    email: 'Email',
    placeholder: "you{'@'}example.com",
    submit: 'Send link',
    sending: 'Sending…',
    sent: 'If there is an account for that email, we sent a sign-in link. Check your inbox.',
    sendError: 'Could not send the link. Try again.',
    invalidLink: 'That link is invalid or expired. Request a new one.',
  },
  dashboard: {
    metaTitle: 'Dashboard — ChapterGen',
    title: 'My Chapters',
    subtitle: 'Generate new chapters or open one you already made.',
    loading: 'Loading…',
    loadError: 'Could not load your account.',
    logout: 'Log out',
    credits: 'Credits remaining',
    creditsWord: 'credits',
    buyMore: 'Buy more credits',
    newChapters: 'New chapters',
    history: 'History',
    fileCountOne: '1 file',
    fileCount: '{count} files',
    noHistory: 'No chapters yet.',
    open: 'Open',
    chaptersCount: '{count} chapters',
    status: {
      pending: 'Pending',
      extracting: 'Extracting audio',
      transcribing: 'Transcribing',
      generating: 'Generating',
      regenerating: 'Refining',
      completed: 'Completed',
      failed: 'Failed',
    },
  },
  settings: {
    metaTitle: 'Settings — ChapterGen',
    title: 'Settings',
    subtitle: 'Your account details. Contact us if something needs to change.',
    email: 'Email',
    language: 'Language',
    credits: 'Credits',
    google: 'Google',
    googleConnected: 'Connected',
    googleNotConnected: 'Not connected',
    createdAt: 'Member since',
    lastLogin: 'Last login',
    never: 'Never',
  },
  billing: {
    metaTitle: 'Billing — ChapterGen',
    title: 'Billing',
    subtitle: 'Purchases on this account.',
    payments: 'Payments',
    noPayments: 'No purchases yet.',
  },
  support: {
    title: 'Support',
    lead: 'Answers to the usual questions. If yours is not here, write to us below.',
    metaTitle: 'Support — ChapterGen',
    search: 'Search the questions',
    noResults: 'No questions match that. Write to us below and we will help.',
    writeToUs: 'Write to us',
    groups: [
      {
        title: 'How it works',
        items: [
          {
            question: 'What do I get for each video?',
            answer:
              'Chapters ready to paste into YouTube, the full transcript with timestamps and subtitles as SRT and VTT. You can download everything as .docx or as one .zip.',
          },
          {
            question: 'Which files can I upload?',
            answer:
              'Video or audio: MP4, MOV, WebM, MKV, MP3, WAV, M4A, AAC, OGG and FLAC, up to 500 MB per file. If a video is bigger, upload only its audio as MP3 or M4A: it weighs much less and the result is the same.',
          },
          {
            question: 'How long does it take?',
            answer:
              'Usually a minute or two for a 10 to 20 minute video, a few more for long ones. You can close the page: we email you when it is ready.',
          },
          {
            question: 'Which languages does it support?',
            answer:
              'More than 90. By default the language is detected from the audio. If you know it, pick it under "Audio language" when you upload: it helps with short clips and videos with music.',
          },
        ],
      },
      {
        title: 'Credits and payments',
        items: [
          {
            question: 'What is a credit?',
            answer:
              'One credit processes one video, whatever its length. It includes chapters, transcript and subtitles. Credits come in packs, with a one-time payment and no subscription.',
          },
          {
            question: 'How does the free trial work?',
            answer: 'A new account gets 2 free videos of up to 20 minutes each, with no card needed.',
          },
          {
            question: 'Do credits expire?',
            answer: 'No. Use them whenever you want.',
          },
          {
            question: 'What happens if a video fails?',
            answer:
              'The credit goes back to your account automatically. The page of the video tells you what went wrong and how to fix it.',
          },
        ],
      },
      {
        title: 'Results',
        items: [
          {
            question: 'Can I edit the chapters?',
            answer:
              'Yes. Change the titles or times in the Chapters tab and they save as you type. You can also ask the AI to improve them: titles only, the cuts, or both. Free videos include 2 improvements and paid videos have no limit.',
          },
          {
            question: 'How do I add the chapters to YouTube?',
            answer:
              'Copy them from the Chapters tab and paste them into the video description in YouTube Studio. YouTube needs the first chapter at 0:00, at least 3 chapters and each one at least 10 seconds long; we check this for you.',
          },
          {
            question: 'How do I get the subtitles?',
            answer:
              'In the Subtitles tab, choose SRT or VTT, adjust characters per line if you want, and download. Both formats upload to YouTube and to most editors.',
          },
          {
            question: 'The transcript came out in the wrong language',
            answer:
              'On the page of the video, click "Wrong language?" next to the duration and pick the right one. It is free, once per video, within 24 hours of processing. To avoid it, set the audio language when you upload.',
          },
        ],
      },
      {
        title: 'Common problems',
        items: [
          {
            question: 'It says my file has no audio',
            answer:
              'The file has only images. This happens a lot with videos downloaded from YouTube: many downloaders save the picture and the sound separately. Download the audio (MP3 or M4A) and upload that. No credit is used.',
          },
          {
            question: 'It says no speech was detected',
            answer:
              'We could not hear anyone talking, for example in music or silent recordings. Check that the file has a voice track. The credit is returned.',
          },
          {
            question: 'I did not get the code or the email',
            answer:
              'Check spam and promotions. Codes expire after 10 minutes, so request a new one if it took long. Make sure the address is spelled right.',
          },
        ],
      },
      {
        title: 'Privacy',
        items: [
          {
            question: 'What happens to my files?',
            answer:
              'The uploaded file is deleted right after processing. The extracted audio is kept for 24 hours so you can transcribe it again in another language, then deleted. We keep the transcript and chapters so you can come back to them.',
          },
          {
            question: 'How do I delete my account?',
            answer: 'In Settings, use "Delete account and data". We delete your account, transcripts and chapters within 30 days.',
          },
        ],
      },
    ],
    contact: {
      title: 'Still need help?',
      lead: 'Write to us and we reply as soon as possible, usually the same day. The answer goes to {email}.',
      video: 'Which video is it about?',
      noVideo: 'Not about a video',
    },
    subject: 'Subject',
    subjectPlaceholder: 'How can we help?',
    message: 'Message',
    messagePlaceholder: 'Tell us what you need…',
    submit: 'Send message',
    sending: 'Sending…',
    sent: 'Thanks, we got your message. We will reply by email, usually the same day.',
    sendAnother: 'Send another message',
    sendError: 'Could not send the message. Try again.',
  },
  guides: {
    updated: 'Updated {date}',
    shortAnswer: 'Short answer',
    faqTitle: 'Questions',
    related: 'Related guide',
    chatgpt: {
      meta: {
        title: "Can ChatGPT make YouTube chapters from a video? {'|'} ChapterGen",
        description:
          'ChatGPT and Claude struggle with long video files and often return timestamps that do not match the video. Why it happens, what works, and how to get accurate chapters.',
      },
      eyebrow: 'Guide',
      title: 'Can ChatGPT make YouTube chapters from your video?',
      updatedDate: 'October 19, 2026',
      intro:
        'It is the first thing most creators try: upload the video to ChatGPT or Claude and ask for timestamps. I tried it too, with a long video I wanted to publish, and it is why ChapterGen exists. Here is what happens, why the timestamps come out wrong, and what works instead.',
      answer:
        'Not reliably, especially for long videos. Chat assistants write good titles from text, but they need a transcript with real timestamps first. Without one, the timestamps they return are often estimates that do not match the video. The fix is to transcribe the audio first and build the chapters from that transcript.',
      sections: [
        {
          heading: 'What happens when you upload a video to ChatGPT or Claude',
          paragraphs: [
            'Results depend on the assistant, the plan and the file, and they change over time. Short clips sometimes work. Long videos are where it breaks down, and long videos are exactly the ones that need chapters.',
          ],
          bullets: [
            'The upload fails or is rejected because the file is too large.',
            'The assistant cannot process the audio track, so it has nothing to base the chapters on.',
            'It answers anyway, with a tidy list of chapters whose timestamps look right but do not match what is said at that point.',
            'The list breaks YouTube rules: it does not start at 0:00, or has chapters shorter than 10 seconds, so YouTube ignores it.',
          ],
        },
        {
          heading: 'Why the timestamps come out wrong',
          paragraphs: [
            'A timestamp has to come from the audio: the exact second where a topic starts. A language model predicts text; it does not keep a clock of the recording. If it never received a transcript with timecodes, any timestamp it writes is an estimate.',
            'On a 10 minute video an estimate can be close. On a one hour interview small errors add up, and a chapter that says 23:10 may start at 26:40. Viewers who click it land in the wrong place, which is worse than having no chapters.',
          ],
        },
        {
          heading: 'What works: transcript first, chapters second',
          paragraphs: ['Accurate chapters always follow the same order, whether you do it by hand, with a chat assistant or with a tool:'],
          steps: [
            'Transcribe the audio with a speech recognition model that returns timestamps for every segment, such as Whisper.',
            'Group the transcript into sections where the topic changes.',
            'Write a short, descriptive title for each section.',
            'Check YouTube rules: first chapter at 0:00, at least three chapters, each one at least 10 seconds long.',
            'Paste the list into the video description in YouTube Studio.',
          ],
          after: [
            'This works with ChatGPT or Claude too, if you paste a transcript that already has timestamps and ask them to group it. The limits are how much text you can paste at once and checking every timestamp in the answer.',
          ],
        },
        {
          heading: 'How ChapterGen does it',
          paragraphs: [
            'ChapterGen runs those five steps from the file itself. It extracts the audio, transcribes it with Whisper so every timestamp comes from the real recording, finds where the topic changes and writes a title for each chapter. The list starts at 0:00 and follows YouTube rules, and you can edit every title before copying it.',
            'It works on drafts, private and unlisted videos and audio-only podcasts, because it never needs a YouTube link. Each video also gets the full transcript and SRT and VTT subtitles. You can try it on 2 videos for free.',
          ],
        },
        {
          heading: 'When a chat assistant is still the right tool',
          paragraphs: [
            'Chat assistants are great at the writing part. Once you have chapters with correct timestamps, ask ChatGPT or Claude to make the titles shorter, more searchable or match your tone. Keep the timestamps as they are and change only the words.',
          ],
        },
      ],
      cta: {
        title: 'Get chapters from the real audio',
        body: 'Upload a video or audio file and get YouTube chapters with accurate timestamps, plus the transcript and subtitles.',
        button: 'Try it free',
      },
      faq: [
        {
          question: 'Can Claude make YouTube chapters from a video?',
          answer:
            'Claude has the same limitation as ChatGPT: it builds good chapters from a transcript with timestamps, but it cannot reliably take a long video file and return timestamps that match it. Give it a timestamped transcript, or use a tool that transcribes the audio first.',
        },
        {
          question: 'What about Gemini or other assistants?',
          answer:
            'Some assistants can process certain video files, and they keep improving. The same check applies: open the video at a few of the timestamps before publishing. Errors show up most on long videos.',
        },
        {
          question: 'Can I use ChatGPT with a ChapterGen transcript?',
          answer:
            'Yes. Download the transcript with timestamps from ChapterGen and paste it into ChatGPT to rewrite titles, write a description or turn it into a blog post.',
        },
        {
          question: 'Does the video need to be on YouTube first?',
          answer:
            'No. ChapterGen works from the file, so you can have the chapters ready before you publish, or for private and unlisted videos.',
        },
      ],
    },
    addChapters: {
      meta: {
        title: "How to add chapters to a YouTube video {'|'} ChapterGen",
        description:
          "Add chapters to a YouTube video in YouTube Studio: the exact timestamp format, YouTube's rules, why chapters don't show, and how to generate them from your file.",
      },
      eyebrow: 'Guide',
      title: 'How to add chapters to a YouTube video',
      updatedDate: 'October 19, 2026',
      intro:
        'Chapters split a video into named sections on the progress bar, so viewers can jump to the part they care about. Adding them takes a list of timestamps in the description. Here is the exact format, the rules YouTube checks and what to do when they do not show up.',
      answer:
        'In YouTube Studio, open the video, paste a list of timestamps with titles into the description and save. The list has to start at 0:00, have at least three chapters in order, and each chapter has to be at least 10 seconds long. YouTube turns it into chapters on the progress bar.',
      tool: {
        text: 'Already have a list? Paste it in the free chapters checker to make sure YouTube will show it.',
        link: 'Check my chapters',
      },
      sections: [
        {
          heading: 'Step by step in YouTube Studio',
          steps: [
            'Sign in to YouTube Studio and open Content in the left menu.',
            'Click the video you want to add chapters to.',
            'In the description, add your list of timestamps, one chapter per line.',
            'Click Save. Chapters can take a few minutes to appear on the video.',
          ],
          after: [
            'You can add or change chapters at any time, before or after publishing. Editing the description is enough.',
          ],
        },
        {
          heading: 'The format YouTube needs',
          paragraphs: ['Each line starts with a timestamp followed by the title of the chapter:'],
          example: '0:00 Intro\n1:24 Why chapters matter\n4:10 Setting up the project\n9:45 Common mistakes\n14:30 Wrap-up',
          bullets: [
            'The first timestamp must be 0:00.',
            'At least three timestamps, in ascending order.',
            'Each chapter must be at least 10 seconds long.',
            'For videos longer than an hour, use hours too: 1:02:15.',
            'The list can go anywhere in the description, but one timestamp per line.',
          ],
        },
        {
          heading: 'Why your chapters are not showing',
          paragraphs: ['If you saved the description and there are no chapters, check these in order:'],
          bullets: [
            'The first timestamp is not 0:00, or there is a typo such as 0.00 or a missing colon.',
            'There are fewer than three timestamps, or one chapter is shorter than 10 seconds.',
            'The timestamps are not in ascending order.',
            'The channel has an active strike: YouTube turns chapters off while it lasts.',
            'YouTube considers the content not suitable for all viewers.',
            'The change is recent. Give it a few minutes and reload the video.',
          ],
        },
        {
          heading: 'Automatic chapters vs your own',
          paragraphs: [
            'YouTube can create chapters by itself. The option is called "Allow automatic chapters", it is on by default for new uploads, and you can turn it off per video under Show more, or for every upload in Settings, Upload defaults.',
            'Not every video gets automatic chapters, and the titles are often generic. Chapters you add to the description replace the automatic ones, so you decide where each section starts and what it is called.',
          ],
        },
        {
          heading: 'How to write chapter titles that help',
          bullets: [
            'Say what happens in the section: "Setting up the microphone" beats "Part 2".',
            'Use the words people search for. Chapter titles are text YouTube and Google can read.',
            'Keep them short, around 40 characters, so they fit on the progress bar.',
            'Aim for one chapter per real topic change, usually every few minutes.',
          ],
        },
        {
          heading: 'Generate the list from your video file',
          paragraphs: [
            'Writing chapters by hand means watching the whole video and noting every topic change. ChapterGen does it from the file: it transcribes the audio, finds where the topic changes and writes the list in the exact format above, ready to paste. It works before publishing and on private videos, and each video also gets the transcript and subtitles.',
          ],
        },
      ],
      cta: {
        title: 'Get your chapters ready to paste',
        body: 'Upload a video or audio file and get the timestamp list in YouTube format, starting at 0:00.',
        button: 'Try it free',
      },
      faq: [
        {
          question: 'Do chapters help a video rank?',
          answer:
            'Chapter titles are text in your description that YouTube and Google can read, and Google can show chapters as key moments in search results. Descriptive titles give the video more ways to be found.',
        },
        {
          question: 'Can I add chapters to a video that is already published?',
          answer: 'Yes. Edit the description in YouTube Studio, add the list and save. It works on any video, old or new.',
        },
        {
          question: 'Can I add chapters before publishing?',
          answer:
            'Yes. Add the list to the description of a draft, private or scheduled video. With ChapterGen you can generate it from the file before uploading to YouTube.',
        },
        {
          question: 'How many chapters should a video have?',
          answer:
            'YouTube asks for at least three and sets no maximum. One chapter per topic works best, which usually means one every few minutes. Too many short chapters are hard to use.',
        },
      ],
    },
    chaptersNotShowing: {
      meta: {
        title: "YouTube chapters not showing? 8 reasons and fixes {'|'} ChapterGen",
        description:
          'Your timestamps are in the description but YouTube shows no chapters. The 8 reasons it happens, from a missing 0:00 to channel strikes, and how to fix each one.',
      },
      eyebrow: 'Guide',
      title: 'YouTube chapters not showing? Here is why',
      updatedDate: 'November 29, 2026',
      intro:
        'You pasted the timestamps, saved, and the progress bar is still one long line. Almost every time the cause is a small detail in the list. Sometimes it is the channel or the type of video. These are the reasons, in the order worth checking them.',
      answer:
        'Usually the list breaks a YouTube rule: the first timestamp is not 0:00, there are fewer than three chapters, one is shorter than 10 seconds, the times are out of order or written with a dot (0.00). If the list is right, the cause is outside it: the change is too recent, the timestamps are in a comment instead of the description, the video is a Short, or the channel has an active strike.',
      tool: {
        text: 'Paste your description in the free chapters checker and it will tell you which rule fails and on which line.',
        link: 'Check my chapters',
      },
      sections: [
        {
          heading: '1. The first timestamp is not 0:00',
          paragraphs: [
            'YouTube only builds chapters when the list starts at the very beginning. A first chapter at 0:05 or 0:30 is enough for YouTube to ignore the whole list. 0:00, 00:00 and 0:00:00 all work.',
          ],
          example: '0:00 Intro\n1:24 Why chapters matter\n4:10 Setting up the project',
          after: ['If your video starts with a cold open, still call the first chapter 0:00 and give it a name like "Intro" or "Preview".'],
        },
        {
          heading: '2. Fewer than three chapters',
          paragraphs: [
            'Two timestamps are not enough. YouTube needs at least three, counting the one at 0:00. A short video with only two topics can still have three chapters: an intro, the two topics, or a closing section.',
          ],
        },
        {
          heading: '3. A chapter shorter than 10 seconds',
          paragraphs: [
            'Every chapter has to last at least 10 seconds, and that includes the last one: from its timestamp to the end of the video. A typo such as 1:20 followed by 1:25 creates a 5 second chapter and turns off every chapter in the video.',
          ],
        },
        {
          heading: '4. Timestamps out of order or badly written',
          bullets: [
            'The times have to go up: 0:00, 1:24, 4:10. One line out of place breaks the list.',
            'Use colons. 0.00, 1.24 or 4,10 look like times to people, but YouTube does not read them.',
            'Seconds always take two digits: 1:05, not 1:5.',
            'For videos longer than an hour, add the hours: 1:02:15.',
            'One timestamp per line. Two chapters on the same line count as one.',
          ],
        },
        {
          heading: '5. The timestamps are in a comment, not the description',
          paragraphs: [
            'Timestamps in a pinned comment become clickable links, but they never create chapters on the progress bar. Only the description counts. Copy the list into the description in YouTube Studio and save.',
          ],
        },
        {
          heading: '6. The change is too recent',
          paragraphs: [
            'Chapters can take a few minutes to appear after you save, and the app may keep showing the old version for a while. Reload the video, try a private window or another device before changing anything else.',
          ],
        },
        {
          heading: '7. The video is a Short or a live stream in progress',
          paragraphs: [
            'Shorts do not show chapters on the progress bar. For a live stream, add the list once the stream has ended and is saved as a regular video.',
          ],
        },
        {
          heading: '8. The channel or the video is not eligible',
          paragraphs: ['If the list passes every rule above and chapters still do not show, YouTube may have turned them off:'],
          bullets: [
            'The channel has an active Community Guidelines strike. Chapters come back when the strike expires.',
            'YouTube considers the video not suitable for all viewers.',
          ],
          after: ['In both cases there is nothing to change in the list itself.'],
        },
        {
          heading: 'What about automatic chapters?',
          paragraphs: [
            'YouTube can add chapters by itself when "Allow automatic chapters" is on, but not every video gets them. Turning that option off does not hide your own chapters: a valid list in the description always takes priority over the automatic ones.',
          ],
        },
        {
          heading: 'Skip the manual list',
          paragraphs: [
            'Most of these problems come from writing the timestamps by hand. ChapterGen generates the list from your video or audio file: it transcribes the audio, finds where each topic starts and writes the chapters in YouTube format, starting at 0:00 and with every chapter longer than 10 seconds.',
          ],
        },
      ],
      cta: {
        title: 'Chapters that pass every rule',
        body: 'Upload a video or audio file and get a timestamp list that starts at 0:00 and is ready to paste.',
        button: 'Try it free',
      },
      faq: [
        {
          question: 'Why did my chapters disappear after editing the description?',
          answer:
            'The edit probably broke a rule: a deleted line left fewer than three chapters, a new line went out of order, or a chapter became shorter than 10 seconds. Paste the description in the chapters checker to find the line.',
        },
        {
          question: 'Do chapters work on mobile?',
          answer: 'Yes. Chapters show in the YouTube app on Android and iPhone as well as on the web, from the same list in the description.',
        },
        {
          question: 'Do I need to turn off automatic chapters to use my own?',
          answer: 'No. Chapters in the description replace the automatic ones. The setting only matters when the description has no valid list.',
        },
        {
          question: 'Can the title of a chapter be empty?',
          answer: 'Always give every chapter a title. A timestamp with no text next to it is useless for viewers and makes the list harder to read.',
        },
      ],
    },
  },
  checker: {
    meta: {
      title: "YouTube Chapters Checker: why aren't my chapters showing? {'|'} ChapterGen",
      description:
        'Free YouTube chapters checker. Paste your video description and see if YouTube will show the chapters: 0:00 start, at least 3 chapters, 10 second minimum, order and format.',
    },
    eyebrow: 'Free tool',
    title: 'YouTube Chapters Checker',
    intro:
      'Paste your video description and check whether YouTube will turn the timestamps into chapters. It checks every rule YouTube applies and points to the exact line that breaks it. Nothing is uploaded: the check runs in your browser.',
    tool: {
      descriptionLabel: 'Video description',
      placeholder: '0:00 Intro\n1:24 Why chapters matter\n4:10 Setting up the project\n...',
      durationLabel: 'Video length (optional)',
      durationHint: 'To check the last chapter, e.g. 12:40',
      durationInvalid: 'Write it as m:ss or h:mm:ss',
      exampleButton: 'Try an example',
      clear: 'Clear',
      example:
        'In this video I set up a home studio on a small budget.\n\n0:05 Intro\n1:20 Choosing a microphone\n1:25 Mic stands and arms\n4.10 Lighting on a budget\n7:45 Acoustic panels\n6:30 Final setup tour\n\nGear list in the pinned comment.',
    },
    result: {
      none: 'No timestamps found. Each chapter needs its own line starting with a time like 0:00 or 1:24.',
      ok: 'YouTube will show these chapters.',
      problems: 'YouTube will not show these chapters: {count} rule fails. | YouTube will not show these chapters: {count} rules fail.',
      time: 'Time',
      chapterTitle: 'Title',
      length: 'Length',
      issue: 'Check',
      fine: 'OK',
      stillMissing: 'Still no chapters on the video?',
      stillMissingLink: 'Other reasons chapters do not show',
    },
    rules: {
      startsAtZero: {
        label: 'Starts at 0:00',
        fix: 'Change the first timestamp to 0:00.',
        explain: 'The first chapter has to start at the very beginning: 0:00, 00:00 or 0:00:00.',
      },
      enoughChapters: {
        label: 'At least 3 chapters',
        fix: 'Add chapters until there are at least three, counting 0:00.',
        explain: 'Two timestamps are not enough. YouTube needs three or more.',
      },
      inOrder: {
        label: 'Times in ascending order',
        fix: 'Sort the lines from earliest to latest and remove repeated times.',
        explain: 'Each timestamp has to be later than the one before, with no repeats.',
      },
      longEnough: {
        label: 'Every chapter lasts 10 seconds or more',
        fix: 'Move or remove the chapters marked below.',
        explain: 'Including the last one, measured to the end of the video, and no timestamp past the end.',
      },
      formatOk: {
        label: 'Timestamps YouTube can read',
        fix: 'Use colons and two digit seconds: 4:10, not 4.10 or 4:1.',
        explain: 'Colons, never dots or commas, two digit seconds, and hours for videos over an hour (1:02:15).',
      },
    },
    issues: {
      badFormat: 'Not a valid time',
      dotted: 'Uses a dot or comma: write it with a colon',
      noTitle: 'No title',
      duplicate: 'Same time as another chapter',
      outOfOrder: 'Earlier than the line before',
      tooShort: 'Shorter than 10 seconds',
      pastEnd: 'After the end of the video',
    },
    cta: {
      title: 'Tired of writing timestamps by hand?',
      bodyBefore: 'Use the',
      linkText: 'ChapterGen YouTube chapter generator',
      bodyAfter: 'to get the whole list from your video file, already in YouTube format.',
      button: 'Generate chapters free',
    },
    rulesSection: {
      heading: 'What YouTube checks before showing chapters',
      intro: 'YouTube reads the timestamps in the description and only turns them into chapters when every one of these holds:',
    },
    notes: {
      heading: 'The list is right but chapters still do not show',
      intro: 'Some causes are outside the description, so no checker can see them:',
      items: [
        'The change is recent. Chapters can take a few minutes to appear after saving.',
        'The timestamps are in a comment. Only the description creates chapters.',
        'The video is a Short. Shorts do not show chapters.',
        'The channel has an active Community Guidelines strike, or YouTube considers the video not suitable for all viewers.',
      ],
      guideLink: 'Read the full guide: YouTube chapters not showing',
    },
    faq: [
      {
        question: 'Is the chapters checker free?',
        answer: 'Yes, with no sign-up and no limit. The check runs in your browser and the description is never sent anywhere.',
      },
      {
        question: 'Can timestamps be in the middle of a line?',
        answer:
          'The checker reads the first timestamp on each line, wherever it is. Starting each line with the time is still the safest format, because it is the one YouTube documents.',
      },
      {
        question: 'Why does the last chapter need the video length?',
        answer:
          'The last chapter also has to last 10 seconds, measured to the end of the video. Without the length the checker cannot measure it, so it checks every other chapter.',
      },
      {
        question: 'Can the checker write the chapters for me?',
        answer:
          'The checker only reviews a list you already have. To generate one, upload the video or audio file to ChapterGen and get chapters with titles in YouTube format. The first 2 videos are free.',
      },
    ],
  },
  pages: {
    updated: 'Last updated: {date}',
    contactLead: 'Questions? Write to',
    about: {
      meta: {
        title: 'About ChapterGen — Why We Built an AI YouTube Chapter Generator',
        description:
          'ChapterGen turns a video or audio file into YouTube chapters. It started when ChatGPT and Claude could not process a long video. Here is why and how it works.',
      },
      eyebrow: 'About',
      title: 'Built because the obvious shortcut did not work',
      intro:
        'ChapterGen is a small, independent tool that turns a video or audio file into YouTube chapters with accurate timestamps and descriptive titles.',
      sections: [
        {
          heading: 'Why ChapterGen exists',
          paragraphs: [
            'I wanted chapters for a long video before publishing it. My first try was the obvious one: upload the file to ChatGPT and Claude and ask for timestamps.',
            'It did not work. The video file was too large to upload, the assistants could not actually listen to the audio, and when I pasted partial text the timestamps that came back were invented. Getting usable chapters still meant transcribing the video, splitting it by topic and checking every timestamp by hand.',
            'So I built a tool that does exactly that, end to end, from the file itself.',
          ],
        },
        {
          heading: 'How it works',
          paragraphs: [
            "ChapterGen extracts the audio from your file and transcribes it with the Whisper speech-recognition model, so every timestamp comes from the real audio. A language model then finds where the topic changes and writes a descriptive title for each section.",
            "The output follows YouTube's chapter rules: it starts at 0:00, has at least three chapters, and no chapter is shorter than 10 seconds. You can edit every title before you copy it.",
          ],
        },
        {
          heading: 'What makes it different',
          paragraphs: [
            'Most chapter tools need a public YouTube URL. ChapterGen works from the file, so you can add chapters to drafts, private and unlisted videos, and audio-only podcasts before anything is published.',
            'It supports 90+ languages, files up to 500 MB, and you can try it on 2 videos for free with just your email.',
          ],
        },
        {
          heading: 'Your files',
          paragraphs: [
            'Uploaded files are deleted from our servers after processing. We keep the transcript and the chapters so you can come back to them. The privacy policy explains the details.',
          ],
        },
      ],
      signature: 'Mauricio, founder of ChapterGen',
    },
    privacy: {
      meta: {
        title: 'Privacy Policy — ChapterGen',
        description: 'How ChapterGen handles the files you upload, your account data and payments.',
      },
      eyebrow: 'Legal',
      title: 'Privacy policy',
      updatedDate: 'October 18, 2026',
      intro:
        'This policy explains what ChapterGen collects when you use chaptergen.com, why, and what you can do about it. We collect as little as we can to run the service.',
      sections: [
        {
          heading: 'Files you upload',
          paragraphs: [
            'Video and audio files are uploaded to our server only to extract the audio and generate chapters. The original file is deleted after processing. The extracted audio is kept for 24 hours so you can transcribe it again in another language, then deleted. Incomplete uploads are removed automatically.',
          ],
        },
        {
          heading: 'Transcripts and chapters',
          paragraphs: [
            'We store the transcript, the generated chapters and basic file details (name, size, duration and language) so you can view, edit and copy your results later. They are linked to your account, or to an anonymous ID stored in your browser if you did not sign in.',
          ],
        },
        {
          heading: 'Account and payments',
          paragraphs: [
            'If you sign in, we store your email address to send you sign-in links and to keep your credits. There are no passwords.',
            'Payments are processed by Stripe. We never see or store your card details; we keep a record of each purchase (pack, amount and date).',
          ],
        },
        {
          heading: 'Service providers',
          paragraphs: [
            "Audio is sent to OpenAI's API for transcription, and the transcript is sent to OpenAI to generate chapter titles. Under OpenAI's API terms, this data is not used to train their models.",
            'We also use Stripe (payments), Resend (sign-in emails), Google Analytics and Mixpanel (anonymous usage analytics), and our hosting provider.',
          ],
        },
        {
          heading: 'Cookies and local storage',
          paragraphs: [
            'We use a session cookie to keep you signed in, and browser storage to remember your language and anonymous ID. Analytics tools set their own cookies to measure visits.',
          ],
        },
        {
          heading: 'Your choices',
          paragraphs: [
            'You can ask us to export or delete your account, transcripts and chapters at any time by email. We reply within 30 days.',
          ],
        },
      ],
    },
    terms: {
      meta: {
        title: 'Terms of Service — ChapterGen',
        description: 'The terms for using ChapterGen, the AI YouTube chapter generator.',
      },
      eyebrow: 'Legal',
      title: 'Terms of service',
      updatedDate: 'October 17, 2026',
      intro: 'By using chaptergen.com you agree to these terms. They are short on purpose.',
      sections: [
        {
          heading: 'The service',
          paragraphs: [
            'ChapterGen generates chapter timestamps and titles from video and audio files you upload. Results are produced by AI and may contain mistakes, so review them before publishing.',
          ],
        },
        {
          heading: 'Your content',
          paragraphs: [
            'You keep all rights to the files you upload and to the chapters generated from them. You confirm that you have the right to upload the content and that it does not break the law.',
          ],
        },
        {
          heading: 'Free use and credits',
          paragraphs: [
            'Every visitor can process 2 videos for free, up to 20 minutes each. Paid credits are sold in packs; one credit processes one video. Credits do not expire.',
            'If a video fails to process because of a problem on our side, email us and we will restore the credit. The same goes for any problem with a purchase, including a refund when appropriate.',
          ],
        },
        {
          heading: 'Acceptable use',
          paragraphs: [
            'Do not use ChapterGen to process content you do not have rights to, to overload the service, or to attempt to access other users’ data.',
          ],
        },
        {
          heading: 'Liability',
          paragraphs: [
            'ChapterGen is provided as is. To the extent allowed by law, our total liability is limited to the amount you paid us in the last 12 months.',
          ],
        },
        {
          heading: 'Changes',
          paragraphs: [
            'We may update these terms. The date at the top shows the latest version; continued use means you accept the changes.',
          ],
        },
      ],
    },
    notFound: {
      meta: {
        title: 'Page not found — ChapterGen',
      },
      code: '404',
      title: 'This page skipped a chapter',
      description: "The page you are looking for doesn't exist or has moved.",
      home: 'Go to the chapter generator',
      podcast: 'Podcast chapters',
      pricing: 'Pricing',
    },
  },
  app: {
    common: {
      close: 'Close',
      copy: 'Copy',
      copied: 'Copied',
      loadError: 'Could not load this page. Try again.',
      skip: 'Skip to content',
    },
    nav: {
      label: 'App',
      newVideo: 'New video',
      library: 'Library',
      billing: 'Billing',
      settings: 'Settings',
      support: 'Support',
      buyCredits: 'Buy credits',
      openMenu: 'Open menu',
      openLibrary: 'Open library',
    },
    account: {
      menu: 'Account menu',
      logout: 'Log out',
    },
    credits: {
      freeLeft: '{left} of {total} free videos left',
      count: '{n} credits | {n} credit | {n} credits',
    },
    dates: {
      today: 'Today, {time}',
      yesterday: 'Yesterday',
    },
    status: {
      ready: 'Ready',
      processing: 'Processing',
      failed: 'Failed',
      refunded: 'credit returned',
    },
    outputs: {
      chapters: { title: 'Chapters', description: 'Ready to paste in YouTube' },
      transcript: { title: 'Transcript', description: 'Copy, search or download .docx' },
      subtitles: { title: 'Subtitles', description: 'SRT and VTT files' },
    },
    audioLanguage: {
      label: 'Audio language',
      auto: 'Auto-detect',
    },
    upload: {
      dropTitle: 'Drop your video or audio here',
      dropRowTitle: 'Drop a video or audio file to start',
      formats: 'MP4, MOV, WebM, MP3, WAV, M4A · up to 500 MB',
      formatsCredit: 'MP4, MOV, WebM, MP3, WAV, M4A · up to 500 MB · 1 credit per video',
      choose: 'Choose file',
      uploading: 'Uploading · {percent}%',
      uploaded: 'Uploaded',
      startingTitle: 'Starting your video',
      startingLead: 'Finishing the upload. You will see the progress in a moment.',
      failed: 'The upload failed. Check your connection and try again.',
      failedTitle: 'The upload did not finish',
      failedLead: 'Nothing was charged. Try again with the same file.',
    },
    gate: {
      emailTitle: 'Where should we send your chapters?',
      emailLead: 'Your 2 free videos are linked to your email. We will send a 6-digit code to confirm it. Your file keeps uploading meanwhile.',
      emailLabel: 'Email',
      emailPlaceholder: "you{'@'}example.com",
      sendCode: 'Send code',
      sending: 'Sending…',
      noPassword: 'No password. No spam.',
      codeTitle: 'Check your inbox',
      codeLead: 'We sent a code to {email}. Processing starts as soon as you confirm.',
      codeLabel: 'Verification code',
      digit: 'Digit {n}',
      confirm: 'Confirm and generate',
      verifying: 'Checking…',
      changeEmail: 'Change email',
      resend: 'Resend code',
      resendIn: 'Resend in {s}s',
      errors: {
        generic: 'Something went wrong. Try again.',
        invalid_email: 'Enter a valid email address.',
        disposable_email: 'Please use a permanent email address, not a temporary inbox.',
        rate_limited: 'Too many codes requested. Wait a minute and try again.',
        email_failed: 'We could not send the email. Try again in a moment.',
        invalid: 'That code is not right. Check the latest email we sent.',
        invalid_code: 'Enter the 6-digit code.',
        expired: 'That code has expired. Request a new one.',
        too_many_attempts: 'Too many attempts. Request a new code.',
      },
    },
    login: {
      metaTitle: 'Log in — ChapterGen',
      title: 'Log in to ChapterGen',
      lead: 'Enter your email and we will send you a 6-digit code. No password needed.',
      confirm: 'Log in',
      checking: 'Checking your session…',
      invalidLink: 'That sign-in link has expired. Enter your email to get a code.',
      noAccount: 'New here?',
      tryFree: 'Try 2 videos free',
    },
    newVideo: {
      metaTitle: 'New video — ChapterGen',
      firstTitle: 'Let’s do your first video',
      title: 'Upload a new video',
      explainer: 'One credit gives you chapters, a transcript and subtitles',
      oneCredit: '1 credit = 1 video',
      chapter1: 'Intro',
      chapter2: 'The setup',
      chapter3: 'Results',
      subLine1: 'Welcome back,',
      subLine2: 'let’s get started.',
    },
    library: {
      metaTitle: 'Library — ChapterGen',
      subtitle: 'No videos yet | 1 video · chapters, transcript and subtitles | {n} videos · chapters, transcripts and subtitles for each',
      filterLabel: 'Filter videos',
      filters: { all: 'All', ready: 'Ready', processing: 'Processing', failed: 'Failed' },
      search: 'Search videos',
      noMatches: 'No videos match this filter.',
      purchased: 'Payment received. {n} credits were added to your account.',
      columns: {
        name: 'Name',
        duration: 'Duration',
        language: 'Language',
        created: 'Created',
        status: 'Status',
      },
    },
    processing: {
      steps: {
        upload: 'Upload',
        extracting: 'Extract audio',
        transcribing: 'Transcribe',
        generating: 'Write chapters',
      },
      state: { done: 'Done', active: 'In progress', todo: 'Pending' },
      done: 'Done',
      inProgress: 'In progress…',
      languageDetected: '{language} detected',
      emailNote: 'You can leave this page. We will email {email} when it is ready.',
      youGet: 'What you will get',
    },
    video: {
      processed: 'processed {when}',
      downloadAll: 'Download all (.zip)',
      notFoundTitle: 'Video not found',
      notFoundBody: 'It may belong to another account, or the link is wrong.',
      backToLibrary: 'Back to library',
      uploadAnother: 'Upload another file',
      creditReturned: 'The credit for this video was returned to your account.',
      wrongLanguage: 'Wrong language?',
      retranscribing: 'Transcribing again in {language}…',
      retranscribeFailed: 'We could not transcribe it again: {error} Your previous result is still here.',
      retranscribe: {
        title: 'Transcribe again in another language',
        lead: 'Pick the language spoken in the video. We replace the transcript, chapters and subtitles.',
        language: 'Language spoken in the video',
        choose: 'Choose a language',
        free: 'Free, once per video.',
        submit: 'Transcribe again',
        cancel: 'Cancel',
      },
      failure: {
        no_speech: {
          title: 'No speech detected',
          body: 'We could not hear anyone talking in this file. Check that it has a voice track and try again.',
        },
        no_audio: {
          title: 'This file has no audio',
          body: 'The file only contains video, so there is nothing to transcribe. Downloads from YouTube are often split into video and audio; upload a file that includes sound.',
        },
        audio_too_large: {
          title: 'This file is too long to process',
          body: 'The audio is too large for transcription. Try splitting it into shorter parts.',
        },
        duration_over_free_limit: {
          title: 'Longer than 20 minutes',
          body: 'Free videos can be up to 20 minutes. Buy credits to process videos of any length.',
        },
        insufficient_credits: {
          title: 'Not enough credits',
          body: 'This video needs a credit and your balance is empty.',
        },
        generic: {
          title: 'Something went wrong',
          body: 'We could not finish processing this file. Try uploading it again, or contact us if it keeps failing.',
        },
      },
    },
    tabs: {
      label: 'Results',
      chapters: 'Chapters',
      transcript: 'Transcript',
      subtitles: 'Subtitles',
      words: '{n} words',
    },
    chapters: {
      editHint: 'Click any time or title to edit · changes save automatically',
      saving: 'Saving…',
      saved: 'Saved',
      saveError: 'Could not save. Check the times (for example 1:05).',
      refine: 'Refine with AI',
      copy: 'Copy for YouTube',
      refining: 'Rewriting chapters…',
      refinesLeft: 'No AI refinements left on this free video | 1 AI refinement left on this free video | {n} AI refinements left on this free video',
      timeLabel: 'Chapter {n} time',
      titleLabel: 'Chapter {n} title',
      remove: 'Remove chapter {n}',
      add: 'Add chapter',
      checkTitle: 'YouTube check',
      rules: {
        zero: 'Starts at 0:00',
        count: '{n} chapters (minimum 3)',
        length: 'Every chapter is 10 seconds or longer',
        order: 'Times go in order',
      },
      previewTitle: 'Description preview',
      pasteHelp: 'Paste it in YouTube Studio → Details → Description. Turn off automatic chapters so YouTube keeps yours.',
      downloadTxt: 'Download .txt',
    },
    transcript: {
      search: 'Search transcript',
      copy: 'Copy text',
      matches: 'No matches | 1 match | {n} matches',
      noMatches: 'Nothing matches your search.',
      display: 'Display',
      groupByChapter: 'Group by chapter',
      showTimestamps: 'Show timestamps',
      words: '{n} words',
      reuseTitle: 'Reuse it',
      reuseBody: 'Turn the transcript into a blog post, show notes or a newsletter. Download it as .docx to edit in Google Docs or Word.',
    },
    subtitles: {
      format: 'Subtitle format',
      download: 'Download .{ext}',
      settings: 'Subtitle settings',
      maxChars: 'Max characters per line',
      maxLines: 'Max lines per caption',
      settingsHelp: '42 characters and 2 lines is the usual standard for YouTube and TV.',
      youtubeTitle: 'Add them to YouTube',
      youtubeHelp: 'YouTube Studio → Subtitles → Add language → Upload file → With timing. Also works in Vimeo, Premiere Pro and CapCut.',
    },
    billing: {
      metaTitle: 'Billing — ChapterGen',
      history: 'Purchase history',
      noPayments: 'No purchases yet.',
      date: 'Date',
      description: 'Pack',
      credits: 'Credits',
      amount: 'Amount',
      refunded: 'refunded',
    },
    settings: {
      metaTitle: 'Settings — ChapterGen',
      account: 'Account',
      email: 'Email',
      memberSince: 'Member since',
      signIn: 'Sign-in',
      signInValue: 'Code sent to your email. No password.',
      language: 'Language',
      languageHelp: 'Used for the app and for the emails we send you.',
      session: 'Session',
      deleteTitle: 'Delete account and data',
      deleteHelp: 'We delete your account, transcripts and chapters within 30 days. Unused credits are lost.',
      deleteCta: 'Request deletion',
      deleteSubject: 'Delete my ChapterGen account',
      deleteBody: 'Please delete my ChapterGen account ({email}) and all its data.',
    },
  },
  landings: {
    transcript: {
      meta: {
        title: "Video to Text: Transcribe Video & Audio with AI {'|'} ChapterGen",
        description:
          'Transcribe any video or audio file to text in 90+ languages, with timestamps, search and .docx export. No YouTube link needed. Try 2 videos free.',
      },
      hero: {
        badge: 'Works on private and unpublished files',
        title: 'Transcribe video to text, straight from the file',
        subtitle:
          'Upload a video or audio file and get the full transcript with timestamps, ready to copy or download as .txt or .docx. Chapters and subtitles come with it.',
      },
      showcase: {
        eyebrow: 'What you get',
        title: 'A transcript you can actually read',
        intro: 'Every word comes from the real audio, split into paragraphs and grouped under chapter headings.',
        bullets: [
          'Timestamps on every line, or plain paragraphs',
          'Search the whole transcript in a second',
          'Download as .txt or .docx for Google Docs and Word',
        ],
      },
      sample: {
        fileName: 'interview-maria.mp4',
        label: 'Example transcript',
        lines: [
          ['0:00', 'Thanks for having me. I started the company almost by accident, five years ago.'],
          ['0:07', 'We were a team of three, working from a kitchen table, and our first product failed.'],
          ['0:14', 'What saved us was talking to customers every single week, even when it hurt.'],
          ['0:21', 'That habit is still the most important thing we do today.'],
        ],
      },
      howItWorks: {
        eyebrow: 'How it works',
        title: 'How to transcribe a video to text',
        intro: 'No YouTube link and no install. It works with files on your computer.',
        steps: [
          {
            title: 'Upload your file',
            description: 'MP4, MOV, WebM, MKV, MP3, WAV, M4A and more, up to 500 MB.',
          },
          {
            title: 'AI transcribes it',
            description:
              'We transcribe the audio with OpenAI Whisper. The language is detected automatically, with 90+ supported.',
          },
          {
            title: 'Copy or download',
            description: 'Copy the text, search it, or download it as .txt or .docx. Chapters and subtitles are included.',
          },
        ],
      },
      useCases: {
        eyebrow: 'Use cases',
        title: 'What people transcribe',
        items: [
          { title: 'Interviews', description: 'Quote your guests word for word and find any answer by searching.' },
          { title: 'Podcasts', description: 'Turn each episode into show notes, a blog post or a newsletter.' },
          { title: 'Lectures & courses', description: 'Give students a readable, searchable version of every class.' },
          { title: 'Meetings & webinars', description: 'Keep a written record of what was said, with timestamps.' },
        ],
      },
      faq: {
        title: 'Transcription — FAQ',
        items: [
          {
            question: 'How do I convert a video to text?',
            answer:
              'Upload the video file to ChapterGen. We extract the audio, transcribe it and give you the full text with timestamps. You can copy it or download it as .txt or .docx.',
          },
          {
            question: 'Which languages are supported?',
            answer: 'More than 90, detected automatically, including English, Spanish, Portuguese, French and German.',
          },
          {
            question: 'Can I transcribe a private or unpublished YouTube video?',
            answer: 'Yes. You upload the file itself, so the video never needs to be public.',
          },
          {
            question: 'Does it work with audio files?',
            answer: 'Yes: MP3, WAV, M4A, AAC, OGG and FLAC work the same as video.',
          },
          {
            question: 'How much does it cost?',
            answer:
              'Your first 2 videos are free (up to 20 minutes each) after confirming your email. Then credit packs start at $5 for 5 videos, with no subscription. Each credit includes the transcript, chapters and subtitles.',
          },
          {
            question: 'What happens to my file?',
            answer: 'The file is deleted from our servers after processing. The transcript stays in your library so you can come back to it.',
          },
        ],
      },
      finalCta: {
        title: 'Turn your next video into text.',
        subtitle: 'Try it free on 2 videos. Chapters and subtitles included.',
        cta: 'Transcribe a file',
      },
    },
    subtitles: {
      meta: {
        title: "AI Subtitle Generator — SRT & VTT from Video {'|'} ChapterGen",
        description:
          'Generate SRT and VTT subtitles from any video or audio file, with readable lines, ready for YouTube, Premiere and CapCut. Try 2 videos free.',
      },
      hero: {
        badge: 'SRT and VTT, ready to upload',
        title: 'AI subtitle generator for SRT and VTT files',
        subtitle:
          'Upload a video or audio file and download SRT or VTT subtitles with readable line lengths. Chapters and the full transcript come with it.',
      },
      showcase: {
        eyebrow: 'What you get',
        title: 'Subtitles that are easy to read',
        intro: 'Timing comes from the real audio, and every caption is split into short, balanced lines.',
        bullets: [
          'SRT or VTT, downloaded in one click',
          'Choose characters per line and lines per caption',
          'Works in YouTube, Vimeo, Premiere Pro and CapCut',
        ],
      },
      sample: {
        fileName: 'tutorial-color-grading.srt',
        label: 'Example SRT',
        lines: [
          ['1', '00:00:00,000 --> 00:00:03,200', 'Welcome back. Today we are\ngrading this clip from scratch.'],
          ['2', '00:00:03,200 --> 00:00:06,450', 'First, set the white balance\nbefore touching any color.'],
          ['3', '00:00:06,450 --> 00:00:09,900', 'Then bring the shadows down\njust a little.'],
        ],
      },
      howItWorks: {
        eyebrow: 'How it works',
        title: 'How to generate subtitles for a video',
        intro: 'Works with the file on your computer, before or after you publish.',
        steps: [
          {
            title: 'Upload your video',
            description: 'MP4, MOV, WebM, MKV or audio files, up to 500 MB.',
          },
          {
            title: 'AI writes the captions',
            description:
              'We transcribe the audio and split it into captions with the line length you choose (42 characters and 2 lines by default).',
          },
          {
            title: 'Download SRT or VTT',
            description: 'Upload the file to YouTube Studio, Vimeo or your editor. Timing is already set.',
          },
        ],
      },
      useCases: {
        eyebrow: 'Use cases',
        title: 'Where subtitles help',
        items: [
          { title: 'YouTube videos', description: 'Upload an SRT with timing so viewers can watch with the sound off.' },
          { title: 'Social clips', description: 'Burn captions in CapCut or Premiere for Reels, Shorts and TikTok.' },
          { title: 'Courses', description: 'Make every lesson accessible and easier to follow.' },
          { title: 'Translations', description: 'Start from an accurate SRT and translate it, instead of typing from zero.' },
        ],
      },
      faq: {
        title: 'Subtitles — FAQ',
        items: [
          {
            question: 'How do I add subtitles to a YouTube video?',
            answer:
              'Download the SRT, then go to YouTube Studio → Subtitles → Add language → Upload file → With timing, and pick the file.',
          },
          {
            question: 'What is the difference between SRT and VTT?',
            answer:
              'Both store captions with timings. SRT is the most widely supported format; VTT is the web standard used by HTML5 players. YouTube accepts both.',
          },
          {
            question: 'Can I change the line length?',
            answer: 'Yes. Choose the maximum characters per line and lines per caption, and the preview updates before you download.',
          },
          {
            question: 'Which languages are supported?',
            answer: 'More than 90, detected automatically. The subtitles are in the language spoken in the video.',
          },
          {
            question: 'How much does it cost?',
            answer:
              'Your first 2 videos are free (up to 20 minutes each) after confirming your email. Then credit packs start at $5 for 5 videos. Each credit includes subtitles, the transcript and chapters.',
          },
        ],
      },
      finalCta: {
        title: 'Subtitles for your next video, in minutes.',
        subtitle: 'Try it free on 2 videos. Transcript and chapters included.',
        cta: 'Generate subtitles',
      },
    },
  },
}
