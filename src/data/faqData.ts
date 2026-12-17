export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How much does a website cost?',
    answer:
      'Our Essential package starts at an indicative ₹4,999 for up to 5 pages, and our Business package starts at ₹12,999 for custom UI/UX, animations, and CMS integration. Larger e-commerce platforms, booking systems, and custom web applications are quoted individually after scoping your exact requirements, third-party integrations, and hosting preferences.',
  },
  {
    question: 'How long does it take to build a website?',
    answer:
      'Most Essential websites are delivered within 7 to 14 days once copy and brand assets are ready. Custom Business websites typically take 2 to 4 weeks, while full e-commerce stores or custom web applications range from 4 to 8 weeks depending on complexity and review cycles.',
  },
  {
    question: 'Will my website work on mobile devices?',
    answer:
      'Yes. Every website we build follows a mobile-first responsive engineering approach, ensuring clean typography, readable spacing, fast loading, and comfortable tap targets across smartphones, tablets, laptops, and large monitors.',
  },
  {
    question: 'Can I update the website myself?',
    answer:
      'Yes. If you select our Business or Advanced plans—or add CMS integration to any build—we set up an intuitive content management interface so you can update text, photos, pricing, menus, or blog entries without touching code.',
  },
  {
    question: 'Do you provide domain and hosting services?',
    answer:
      'We guide you through purchasing your domain and setting up modern, reliable hosting (such as Vercel or your preferred provider) directly under your own account so you retain full control and pay standard provider rates with zero hidden markups.',
  },
  {
    question: 'Can you redesign my existing website?',
    answer:
      'Yes. We audit your existing website for visual clarity, mobile usability, speed bottlenecks, and SEO structure, then rebuild it into a faster, modern experience while preserving important URLs and search metadata.',
  },
  {
    question: 'Can you integrate online payments?',
    answer:
      'Yes. For e-commerce stores, booking platforms, and service deposits, we can integrate widely used payment gateways (such as Razorpay or Stripe, subject to your merchant account approval) with secure server-side verification.',
  },
  {
    question: 'Do you offer maintenance after launch?',
    answer:
      'Yes. We provide optional post-launch maintenance plans covering security updates, uptime checks, content updates, and incremental improvements, as well as on-demand support whenever you need new sections added.',
  },
  {
    question: 'Will I own my website?',
    answer:
      'Yes. Upon final project completion and payment, you retain full ownership of your custom website codebase, design assets, domain, and content—with no vendor lock-in.',
  },
  {
    question: 'Can I request custom functionality?',
    answer:
      'Yes. Beyond informational websites, we build interactive booking calendars, digital restaurant menus, customer dashboards, WhatsApp routing, multilingual sites, and third-party API integrations tailored to your workflow.',
  },
];
