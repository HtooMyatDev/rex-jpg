export interface BlogPostData {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  coverPhotoId: string;
  category: string;
  content: string[];
}

export const BLOG_POSTS: BlogPostData[] = [
  {
    id: 1,
    slug: "behind-the-lens-mfu-murals",
    title: "Behind the Lens: Mae Fah Luang Street Murals",
    excerpt:
      "Exploring the vibrant campus art of Mae Fah Luang University and the stories painted on walls by a global student community.",
    date: "June 15, 2026",
    readTime: "5 min read",
    coverPhotoId: "street--01-orange-leaves",
    category: "Behind the Scenes",
    content: [
      "Mae Fah Luang University is widely known as one of the most beautiful campuses in Thailand, but in 2026, its beauty extends far beyond the natural greenery and misty hills. Walking through the university grounds this semester, you’ll find that the concrete pathways and campus walls have been completely transformed.",
      "A collaborative initiative bringing together student creators, local Chiang Rai artists, and international exchange voices has turned parts of the campus into a sprawling, living gallery. As a photographer, capturing these brand-new 2026 murals wasn't just about documenting art—it was about framing the vibrant energy of a truly global student community.",
    ],
  },
  {
    id: 2,
    slug: "gear-essentials-2026",
    title: "My Gear Essentials for 2026",
    excerpt:
      "A look at the camera body, lenses, and accessories that make it into my everyday carry bag.",
    date: "May 28, 2026",
    readTime: "4 min read",
    coverPhotoId: "monochrome--01-better-in-bw-i",
    category: "Gear",
    content: [
      'One of the most common questions I get is "what camera do you use?" So here\'s a breakdown of my current kit and why I chose each piece.',
      "My main body is versatile enough for both street and portrait work. I prioritize low-light performance and fast autofocus — two things that matter enormously when you're shooting events or candid street scenes.",
      "For lenses, I keep it simple: a sigma 16-50mm kitlens for street work (it forces you to move and compose with your feet), and a sigma 56mm f/1.4 for portraits and low-light situations, and for zoom I might have to buy it for later.",
      "Accessories-wise, I always carry a few extra batteries, a ND filter for long exposure shots, and a rain cover — Chiang Rai's weather can change in minutes.",
      "My philosophy with gear is this: the best camera is the one you have with you. Don't let equipment anxiety stop you from shooting. Master what you have, then upgrade when your skills outgrow your tools.",
    ],
  },
  {
    id: 3,
    slug: "first-year-of-photography",
    title: "What I Learned from My First Year of Photography",
    excerpt:
      "Reflections on growth, mistakes, and the moments that shaped my creative eye during year one.",
    date: "April 10, 2026",
    readTime: "6 min read",
    coverPhotoId: "portrait--01-blurry-nights",
    category: "Personal",
    content: [
      "One year ago, I picked up a camera with serious intent for the first time. Looking back at my earliest photos, I can see how far I've come — and how much further I have to go.",
      "The biggest lesson? Shoot more, think less. In the beginning, I'd spend so much time worrying about settings and composition rules that I'd miss the moment entirely. Now, I trust my instincts more and let the camera be an extension of my eye.",
      "I also learned the importance of having a community. Joining MFU Photoclub was a turning point. Being surrounded by other creatives who push you, critique your work honestly, and celebrate your wins is invaluable.",
      "Mistakes I made: shooting everything in auto mode for too long, not backing up my photos (I lost a month of work to a corrupt SD card), and comparing my day-one work to someone else's year-ten work.",
      "If you're starting out, here's my advice: shoot every day, even if it's just with your phone. Study light — it's the single most important element in photography. And most importantly, shoot what you love. The passion shows in the work.",
      "Year two is about pushing boundaries: more documentary projects, experimenting with film photography, and building a body of work that tells a cohesive story about life in Northern Thailand.",
    ],
  },
];
