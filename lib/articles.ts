export type Article = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  image: string;
  readMinutes: number;
  date: string; // ISO
  body: { type: 'p' | 'h2' | 'ul'; text?: string; items?: string[] }[];
};

export const articles: Article[] = [
  {
    slug: 'building-healthier-relationships-through-counselling',
    title: 'Building healthier relationships through counselling',
    category: 'Relationships',
    excerpt: 'Counselling is not only for relationships in crisis. Here is how it helps couples communicate, repair and grow together.',
    image: '/servicephoto/couple2.png',
    readMinutes: 5,
    date: '2026-11-20',
    body: [
      { type: 'p', text: 'Many couples wait until things feel broken before they reach out for help. Yet counselling is often most effective earlier — when both partners still want to understand each other and simply do not know how to stop the same arguments repeating.' },
      { type: 'h2', text: 'Why the same fights keep happening' },
      { type: 'p', text: 'Most recurring arguments are not really about dishes, money or in-laws. They are about deeper needs: feeling respected, feeling safe, feeling chosen. When those needs go unspoken, each partner reacts to the surface issue and the real conversation never happens.' },
      { type: 'h2', text: 'What a counsellor actually does' },
      { type: 'ul', items: ['Slows the conversation down so each person feels heard', 'Helps you name the pattern instead of blaming each other', 'Teaches practical tools for disagreeing without damage', 'Creates a neutral space for topics that feel too risky at home'] },
      { type: 'h2', text: 'Small habits that make a big difference' },
      { type: 'p', text: 'Start complaints with “I feel…” rather than “You always…”. Take a 20-minute break when an argument gets heated, and agree to come back to it. Notice and say out loud the small things your partner does well. These are simple, but practised consistently they change the emotional climate of a relationship.' },
      { type: 'p', text: 'If you would like support, you can come to a session together or on your own — change in one partner often shifts the whole relationship.' },
    ],
  },
  {
    slug: 'the-power-of-self-compassion-in-healing',
    title: 'The power of self-compassion in healing',
    category: 'Personal growth',
    excerpt: 'Being kind to yourself is not weakness or excuse-making. Research shows it is one of the strongest foundations for recovery.',
    image: '/servicephoto/life3.png',
    readMinutes: 4,
    date: '2026-11-05',
    body: [
      { type: 'p', text: 'When we are struggling, many of us respond with a harsh inner voice: “Why can’t you just cope?” We assume self-criticism will push us to do better. In reality, it usually adds shame on top of pain and makes change harder.' },
      { type: 'h2', text: 'What self-compassion means' },
      { type: 'p', text: 'Self-compassion is treating yourself the way you would treat a close friend who is going through the same thing. It has three parts: noticing your pain without exaggerating or ignoring it, remembering that struggle is part of being human, and responding to yourself with warmth.' },
      { type: 'h2', text: 'Try this today' },
      { type: 'ul', items: ['When you notice self-criticism, pause and ask: what would I say to a friend right now?', 'Put a hand on your chest and take three slow breaths — physical warmth calms the nervous system', 'Write down one thing you handled today, however small'] },
      { type: 'p', text: 'Self-compassion is a skill, and like any skill it grows with practice. A counsellor can help you understand where your inner critic comes from and gently build a kinder way of relating to yourself.' },
    ],
  },
  {
    slug: 'work-stress-5-ways-to-avoid-burnout',
    title: 'Work stress: 5 ways to avoid burnout',
    category: 'Stress management',
    excerpt: 'Burnout builds slowly. These five practical habits help you notice the warning signs early and protect your energy.',
    image: '/servicephoto/carrer4.png',
    readMinutes: 5,
    date: '2026-10-22',
    body: [
      { type: 'p', text: 'Burnout is not just being tired. It is a state of emotional, mental and physical exhaustion caused by prolonged stress — often accompanied by cynicism about work and a feeling that nothing you do makes a difference.' },
      { type: 'h2', text: '1. Notice the early signs' },
      { type: 'p', text: 'Dreading Monday from Saturday evening, irritability over small things, poor sleep and frequent headaches are early signals. Catching them early makes recovery much easier.' },
      { type: 'h2', text: '2. Protect clear boundaries' },
      { type: 'p', text: 'Decide a time when work messages stop, and keep it most days. Constant availability keeps your stress response switched on.' },
      { type: 'h2', text: '3. Take real breaks' },
      { type: 'p', text: 'Short breaks away from screens — a walk, a stretch, a cup of tea by the window — restore focus far better than scrolling your phone at your desk.' },
      { type: 'h2', text: '4. Talk about workload early' },
      { type: 'p', text: 'Raise concerns with your manager before you are overwhelmed, and bring suggestions: what could be delayed, delegated or simplified.' },
      { type: 'h2', text: '5. Invest in life outside work' },
      { type: 'p', text: 'Friends, hobbies, movement and rest are not luxuries — they are what make sustained effort possible. If stress has already taken a toll, career counselling can help you find your way back.' },
    ],
  },
  {
    slug: 'overcoming-negative-thought-behavioral-patterns',
    title: 'Overcoming negative thought and behavioural patterns',
    category: 'Cognitive counselling',
    excerpt: 'Our thoughts shape how we feel and act. Learn how to spot unhelpful thinking traps and gently change them.',
    image: '/servicephoto/couple3.png',
    readMinutes: 6,
    date: '2026-10-08',
    body: [
      { type: 'p', text: 'Cognitive behavioural approaches start from a simple idea: situations do not directly cause our feelings — our interpretation of them does. Two people can receive the same short reply to a message; one shrugs it off, the other spends the evening convinced a friend is angry.' },
      { type: 'h2', text: 'Common thinking traps' },
      { type: 'ul', items: ['All-or-nothing thinking: “If it isn’t perfect, it’s a failure.”', 'Mind reading: “They think I’m boring.”', 'Catastrophising: “If this goes wrong, everything is ruined.”', 'Should statements: “I should be over this by now.”'] },
      { type: 'h2', text: 'A simple three-step exercise' },
      { type: 'p', text: 'Next time you notice a strong emotion, write down the situation, the automatic thought that popped up, and the feeling. Then ask: what is the evidence for this thought, and against it? What is a more balanced way of seeing it?' },
      { type: 'p', text: 'Over time this practice weakens old patterns and builds new ones. Behaviour change follows: when thoughts become more balanced, it gets easier to take small steps you have been avoiding.' },
      { type: 'p', text: 'These tools work best with guidance, especially when patterns are long-standing. Our counsellors can help you apply them to your own life at a pace that feels right.' },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}
