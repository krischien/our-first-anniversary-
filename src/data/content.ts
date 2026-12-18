export const siteContent = {
  brand: 'Our Little Book',
  title: 'Our Little Book of Memories',
  anniversaryLabel: 'Our First Anniversary',
  dateRange: 'December 18, 2025 – December 18, 2026',
  dateRangeShort: 'Dec 18, 2025 – Dec 18, 2026',
  footerDesktop: 'Handcrafted First Anniversary Scrapbook • Dec 18, 2025 – Dec 18, 2026',
  footerMobile: 'First Anniversary',
  cover: {
    subtitle: 'A year of adventures, laughter, love, and us.',
    cta: 'Open Our Story',
    polaroidLeft: 'Together...',
    polaroidRightDesktop: 'And this is only the beginning of forever.',
    polaroidRightMobile: 'Forever...',
    flowerTag: 'I thank God He led me to you.',
    postageNote: 'One year of memories.\nOne year together.',
    postageStamp: '1YR',
  },
  timeline: {
    eyebrow: 'Chapter I • Our Story Timeline',
    eyebrowMobile: 'Our Story Timeline',
    heading: 'Every Memory Has a Story',
    description:
      'Select any entry to open its full scrapbook page, or click any caption to personalize your notes.',
  },
  gallery: {
    eyebrow: 'Chapter II • Photo Collage',
    eyebrowMobile: 'Photo Collage',
    heading: "The Little Things I'll Always Remember",
    description: 'Tap any Polaroid to view it up close, or click a caption to customize it.',
  },
  soundtrack: {
    eyebrow: 'Chapter III • Vintage Audio Keepsake',
    eyebrowMobile: 'Vintage Audio',
    heading: 'Our Song, Our Story',
    nowPlaying: 'Now Playing',
    songTitle: 'One Year of Memories',
    artist: 'MyEn',
    artistMobile: 'MyEn',
    albumCaption: 'Side A • First Anniversary',
    message:
      'Every time this melody plays, it brings back the quiet evenings, long drives, and every moment we shared this past year. Replace the audio source with your own MP3 file whenever you are ready.',
    messageMobile:
      'Every time this melody plays, it brings back the quiet evenings, long drives, and every moment we shared this past year. Replace the audio source with your own MP3 file whenever you are ready.',
    audioSrc: '/music/our-song.mp3',
    missingHint: 'Add our-song.mp3 to public/music to enable playback.',
  },
  letter: {
    eyebrow: 'Chapter IV • Keepsake Letter',
    eyebrowMobile: 'Keepsake Letter',
    heading: 'A Letter from My Heart',
    sealDate: 'Dec 18, 2026',
    greeting: 'My Dearest MyEn,',
    body: [
      '**A Small Gift for You ❤️** A little keepsake to remind us of all the beautiful memories we\'ve created and shared throughout our first year together. Every date, every adventure, every laugh, and even the simplest moments have become special parts of our story. I wanted to put them into something we can look back on and cherish whenever we want to remember how far we\'ve come. It\'s just a small gift, but it carries a whole year of love, memories, and gratitude. I hope you like it. Here\'s to many more memories, adventures, and years together. And remember, this is only the beginning of our forever. ❤️',
    ],
    bodyMobile: [
      'A Small Gift for You ❤️** A little keepsake to remind us of all the beautiful memories we\'ve created and shared throughout our first year together. Every date, every adventure, every laugh, and even the simplest moments have become special parts of our story. I wanted to put them into something we can look back on and cherish whenever we want to remember how far we\'ve come. It\'s just a small gift, but it carries a whole year of love, memories, and gratitude. I hope you like it. Here\'s to many more memories, adventures, and years together. And remember, this is only the beginning of our forever. ❤️',
    ],
    closing: 'Forever yours,',
    signature: 'MyEn',
  },
  final: {
    eyebrow: 'The Final Chapter',
    heading: 'To Be Continued...',
    dedication: [
      '1 year of memories. 1 year together.',
      'I thank God He led me to you.',
      'These are our memories, but this is only the beginning of forever.',
    ],
    date: 'December 18, 2026',
    returnCta: 'Return to Cover',
    photoCaption: 'December 18, 2026',
    qrLabel: 'Scan to revisit our book',
  },
  nav: [
    { id: 'cover', label: 'Cover' },
    { id: 'timeline', label: 'Timeline' },
    { id: 'little-things', label: 'Little Things' },
    { id: 'soundtrack', label: 'Soundtrack' },
    { id: 'letter', label: 'Letter' },
    { id: 'forever', label: 'Forever' },
  ] as const,
} as const;

export type NavSectionId = (typeof siteContent.nav)[number]['id'];
