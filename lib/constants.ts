import {
  AppWindow,
  Bitcoin,
  BookMarked,
  BookOpen,
  Bot,
  Brain,
  Braces,
  CalendarDays,
  Coffee,
  Crosshair,
  CheckSquare,
  ChefHat,
  Disc3,
  Droplets,
  Flag,
  Gamepad2,
  Gauge,
  Gift,
  Globe,
  Grid2x2,
  HandHelping,
  Heart,
  Home,
  ImageIcon,
  Keyboard,
  Landmark,
  MapPin,
  Mountain,
  MoonStar,
  Music4,
  LinkIcon,
  Layout,
  Palette,
  PenTool,
  ScanHeart,
  ScanText,
  Scissors,
  ScrollText,
  ShoppingBag,
  Sparkles,
  SpellCheck,
  SprayCan,
  Sprout,
  Sword,
  Volume2,
  FileText,
  Zap,
  LucideIcon,
} from "lucide-react";
import { SOCIAL_PROFILES } from "./seo";

// Types
export type Language = "uy" | "en";

export interface NavItem {
  id: string;
  title: string;
  url: string;
}

export interface Benefit {
  id: string;
  title: string;
  text: string;
  backgroundUrl: string;
  iconUrl: string;
  imageUrl: string;
  url: string;
  light?: boolean;
}

export interface RoadmapItem {
  id: string;
  title: string;
  text: string;
  date: string;
  status: "done" | "progress";
  videoUrl?: string;
  imageUrl?: string;
  colorful?: boolean;
  links?: { title: string; url: string }[];
  games?: { title: string; url: string }[];
}

export interface Integration {
  id: string;
  title: string;
  description: string;
  icon: string;
  iconSize: number;
  ctaLabel: string;
  ctaUrl: string;
  features: string[];
}

export interface Tool {
  id: number;
  name: { uy: string; en: string };
  description: { uy: string; en: string };
  url: string;
  icon: LucideIcon;
  category: {
    key: string;
    label: { uy: string; en: string };
  };
  isNew?: boolean;
}

export interface Social {
  id: string;
  title: string;
  iconUrl?: string;
  icon?: LucideIcon;
  url: string;
}

// Assets paths
export const benefitIcon1 = "/assets/benefits/icon-1.svg";
export const benefitIcon2 = "/assets/benefits/icon-2.svg";
export const benefitIcon3 = "/assets/benefits/icon-3.svg";
export const benefitIcon4 = "/assets/benefits/icon-4.svg";
export const benefitIcon5 = "/assets/benefits/icon-5.svg";
export const benefitIcon6 = "/assets/benefits/icon-6.svg";
export const benefitImage2 = "/assets/benefits/image-2.png";

export const chromecast = "/assets/chrome-cast.svg";
export const disc02 = "/assets/disc-02.svg";
export const file02 = "/assets/file-02.svg";
export const homeSmile = "/assets/home-smile.svg";
export const plusSquare = "/assets/plus-square.svg";
export const recording01 = "/assets/recording-01.svg";
export const recording03 = "/assets/recording-03.svg";
export const searchMd = "/assets/search-md.svg";
export const sliders04 = "/assets/sliders-04.svg";

export const notification2 = "/assets/notification/image-2.png";
export const notification3 = "/assets/notification/image-3.png";
export const notification4 = "/assets/notification/image-4.png";

export const roadmapVideo1 = "/assets/roadmap/video-1.mp4";
export const roadmap2 = "/assets/roadmap/image-2.png";
export const roadmap3 = "/assets/roadmap/image-3.png";
export const roadmap4 = "/assets/roadmap/image-4.png";

export const yourlogo = "/assets/yourlogo.png";
export const mylogo1 = "/assets/mylogo1.png";
export const mylogo2 = "/assets/mylogo2.png";
export const mylogo3 = "/assets/mylogo3.png";
export const mylogo4 = "/assets/mylogo4.png";

export const twitter = "/assets/socials/twitter.svg";
export const instagram = "/assets/socials/instagram.svg";
export const telegram = "/assets/socials/telegram.svg";

// Additional assets for design components
export const curve1 = "/assets/collaboration/curve-1.svg";
export const curve2 = "/assets/collaboration/curve-2.svg";
export const gradient = "/assets/gradient.png";
export const play = "/assets/play.svg";
export const brainwaveWhiteSymbol = "/assets/brainwave-symbol-white.svg";
export const brainwaveSymbol = "/assets/brainwave-symbol.svg";
export const lines = "/assets/pricing/lines.svg";
export const stars = "/assets/pricing/stars.svg";
export const smallSphere = "/assets/4-small.png";
export const check = "/assets/check.svg";
export const loading = "/assets/loading.png";
export const notification1 = "/assets/notification/image-1.png";
export const service1 = "/assets/services/service-1.png";
export const serviceBefore = "/assets/services/before.png";
export const serviceAfter = "/assets/services/after.png";
export const service3 = "/assets/services/service-3.mp4";
export const heroBackground = "/assets/hero/hero-background.png";
export const robot = "/assets/hero/robot.jpg";
export const heroCurve = "/assets/hero/curve.png";

// Navigation
export const navigation: Record<Language, NavItem[]> = {
  uy: [
    { id: "0", title: "ئىقتىدارلىرى", url: "#features" },
    { id: "1", title: "ئاساسلىق تۈرلەر", url: "#integrations" },
    { id: "6", title: "قوراللار", url: "#products" },
    { id: "2", title: "قوللانما", url: "#how-to-use" },
    { id: "3", title: "ئىشلىتىش", url: "#roadmap" },
    { id: "8", title: "ماقالىلەر", url: "/articles" },
    { id: "7", title: "ئىدراك ھەققىدە", url: "/what-is-idirak" },
  ],
  en: [
    { id: "0", title: "Features", url: "#features" },
    { id: "1", title: "Core projects", url: "#integrations" },
    { id: "6", title: "Tools", url: "#products" },
    { id: "2", title: "How It Works", url: "#how-to-use" },
    { id: "3", title: "Get started", url: "#roadmap" },
    { id: "8", title: "Articles", url: "/articles" },
    { id: "7", title: "About", url: "/what-is-idirak" },
  ],
};

export const heroIcons = [homeSmile, file02, searchMd, plusSquare];
export const notificationImages = [notification4, notification3, notification2];
export const companyLogos = [yourlogo, mylogo1, mylogo2, mylogo3, mylogo4];

export const brainwaveServices: Record<Language, string[]> = {
  uy: ["رەسىم ھاسىللاش", "رەسىم سۈزۈكلەشتۈرۈش", "رەسىم بىرىكتۈرۈش"],
  en: ["Image generation", "Image enhancement", "Image compositing"],
};

export const brainwaveServicesIcons = [
  recording03,
  recording01,
  disc02,
  chromecast,
  sliders04,
];

// Benefits
export const benefits: Record<Language, Benefit[]> = {
  uy: [
    {
      id: "0",
      title: "خالىغاننى سوراڭ",
      text: "ئىشلەتكۈچىلەر نۇرغۇن مەنبەلەردىن ئىزدىمەيلا  سوئالىغا تېز جاۋاب تاپالايدۇ.",
      backgroundUrl: "/assets/benefits/card-1.svg",
      iconUrl: benefitIcon1,
      imageUrl: benefitImage2,
      url: "https://search.idirak.com/",
    },
    {
      id: "1",
      title: "OCR سكانېر",
      text: "رەسىمدىن ئۇيغۇرچە، ئەرەبچە، ئىنگلىزچە تېكىستنى ئاپتوماتىك تونۇش ۋە ئېلىش قورالى",
      backgroundUrl: "/assets/benefits/card-2.svg",
      iconUrl: benefitIcon2,
      imageUrl: benefitImage2,
      light: true,
      url: "https://ocr.idirak.com/",
    },
    {
      id: "2",
      title: "ئۇيغۇرچە ئۆگىنىش",
      text: "4خىل تىلدا ئۇيغۇرچە ئۆگىنەلەيسىز",
      backgroundUrl: "/assets/benefits/card-3.svg",
      iconUrl: benefitIcon3,
      imageUrl: benefitImage2,
      url: "https://ogen.idirak.com/",
    },
    {
      id: "3",
      title: "پروگرامما ئۆگىنىش",
      text: "ھەرخىل پروگرامما تىلى ۋە AI ھەققىدە بىلىم ئېلىڭ",
      backgroundUrl: "/assets/benefits/card-4.svg",
      iconUrl: benefitIcon4,
      imageUrl: benefitImage2,
      light: true,
      url: "https://programmer.idirak.com/",
    },
    {
      id: "4",
      title: "بوياش",
      text: "رەسىملەرنى بوياش ۋە رەڭ بېرىش سۇپىسى",
      backgroundUrl: "/assets/benefits/card-5.svg",
      iconUrl: benefitIcon5,
      imageUrl: benefitImage2,
      url: "https://boyash.idirak.com/",
    },
    {
      id: "5",
      title: "AI پاراڭ",
      text: "ئۇيغۇرچە سۈنئىي ئىدراك بىلەن پاراڭلىشىش سۇپىسى",
      backgroundUrl: "/assets/benefits/card-6.svg",
      iconUrl: benefitIcon6,
      imageUrl: benefitImage2,
      url: "https://chat.idirak.com/",
    },
  ],
  en: [
    {
      id: "0",
      title: "Ask Anything",
      text: "Get answers instantly without digging through countless sources.",
      backgroundUrl: "/assets/benefits/card-1.svg",
      iconUrl: benefitIcon1,
      imageUrl: benefitImage2,
      url: "https://search.idirak.com/",
    },
    {
      id: "1",
      title: "OCR Scanner",
      text: "Extract Uyghur, Arabic, and English text from images automatically with AI-powered recognition.",
      backgroundUrl: "/assets/benefits/card-2.svg",
      iconUrl: benefitIcon2,
      imageUrl: benefitImage2,
      light: true,
      url: "https://ocr.idirak.com/",
    },
    {
      id: "2",
      title: "Learn Uyghur",
      text: "Learn Uyghur in 4 different languages.",
      backgroundUrl: "/assets/benefits/card-3.svg",
      iconUrl: benefitIcon3,
      imageUrl: benefitImage2,
      url: "https://ogen.idirak.com/",
    },
    {
      id: "3",
      title: "Learn Programming",
      text: "Discover various programming languages and AI topics.",
      backgroundUrl: "/assets/benefits/card-4.svg",
      iconUrl: benefitIcon4,
      imageUrl: benefitImage2,
      light: true,
      url: "https://programmer.idirak.com/",
    },
    {
      id: "4",
      title: "Paint",
      text: "Image painting and coloring platform.",
      backgroundUrl: "/assets/benefits/card-5.svg",
      iconUrl: benefitIcon5,
      imageUrl: benefitImage2,
      url: "https://boyash.idirak.com/",
    },
    {
      id: "5",
      title: "AI Chat",
      text: "Chat with artificial intelligence in Uyghur language.",
      backgroundUrl: "/assets/benefits/card-6.svg",
      iconUrl: benefitIcon6,
      imageUrl: benefitImage2,
      url: "https://chat.idirak.com/",
    },
  ],
};

// Roadmap
export const roadmap: Record<Language, RoadmapItem[]> = {
  uy: [
    {
      id: "0",
      title: "ئاۋازنى تېكىستقا ئايلاندۇرۇش",
      text: "ئۇيغۇرچە سۆزلىگەنلىرىڭىزنى ئاپتوماتىك تېكىستقا ئايلاندۇرىدۇ. يېزىش ئۈچۈن ۋاقىت كەتمەيدۇ، پەقەت سۆزلەڭ — سىستېما سىز ئۈچۈن يازىدۇ.",
      date: "ماي 2026",
      status: "done",
      videoUrl: roadmapVideo1,
      colorful: true,
      links: [
        { title: "ئاۋازنى تېكىستقا", url: "https://voice.idirak.com/" },
        { title: "2ئاۋازنى تېكىستقا", url: "https://asr.idirak.com/" },
        { title: "تېكىستنى ئاۋازغا", url: "https://tts.idirak.com/" },
      ],
    },
    {
      id: "1",
      title: "ئويۇن ئويناش",
      text: "مەۋھۇم ئويۇن ئويناش ۋە پاراڭبوت بىلەن ماسلىشىپ ئويۇنلارنى بىرگە ئويناش سىزنى ئويۇن ئىچىدىكى ھەقىقى پىرسوناژغا ئايلاندۇرىدۇ",
      date: "ئاپرىل 2026",
      status: "progress",
      imageUrl: roadmap2,
      games: [
        { title: "تېپىڭ", url: "https://tap.idirak.com/" },
        { title: "رېتىم", url: "https://retim.idirak.com/" },
        { title: "يىلان", url: "https://yilan.idirak.com/" },
        { title: "مەيدان سوقۇش ئويۇنى", url: "https://meydan.idirak.com/" },
      ],
    },
    {
      id: "2",
      title: "پاراڭبوتنى خاسلاشتۇرۇش",
      text: "ئىشلەتكۈچىلەرنىڭ پاراڭلىشىشنىڭ تاشقى قىياپىتى ۋە ھەرىكىتىنى خاسلاشتۇرۇپ ، ئۇلار بىلەن ئارىلىشىشنى تېخىمۇ قىزىقارلىق  قىلىدۇ.",
      date: "ئىيۇن 2026",
      status: "done",
      imageUrl: roadmap3,
    },
    {
      id: "3",
      title: "API بىلەن بىرلەشتۈرۈش",
      text: "ھەر قايسى سۇپىلارغا چەكلىمىسىز ئۇلىغىلى بولىدۇ،ھەمدە خىزمىتىىڭىزگە تېخىمۇ قولايلىق يەتكۈزىدۇ",
      date: "ئاۋغۇست 2026",
      status: "progress",
      imageUrl: roadmap4,
    },
  ],
  en: [
    {
      id: "0",
      title: "Speech to Text",
      text: "Convert your Uyghur speech to text automatically. No typing needed — just speak, and the system writes for you.",
      date: "May 2026",
      status: "done",
      videoUrl: roadmapVideo1,
      colorful: true,
      links: [
        { title: "Try it", url: "https://voice.idirak.com/" },
        { title: "Try it", url: "https://asr.idirak.com/" },
        { title: "Text to Speech", url: "https://tts.idirak.com/" },
      ],
    },
    {
      id: "1",
      title: "Game Mode",
      text: "Co-play immersive games with the assistant acting as an in-world character for you.",
      date: "April 2026",
      status: "progress",
      imageUrl: roadmap2,
      games: [
        { title: "Heads Up!", url: "https://tap.idirak.com/" },
        { title: "Image Game", url: "https://retim.idirak.com/" },
        { title: "Snake", url: "https://yilan.idirak.com/" },
        { title: "Meydan Battle Game", url: "https://meydan.idirak.com/" },
      ],
    },
    {
      id: "2",
      title: "Custom Personas",
      text: "Personalise avatars and behaviours so every chat feels engaging and on-brand.",
      date: "June 2026",
      status: "done",
      imageUrl: roadmap3,
    },
    {
      id: "3",
      title: "API Integrations",
      text: "Unlimited integrations across platforms that streamline your services effortlessly.",
      date: "August 2026",
      status: "progress",
      imageUrl: roadmap4,
    },
  ],
};

// Collaboration
export const collabText: Record<Language, string> = {
  uy: "خاتىرە، AI OCR، تېكىستنى ئاۋازغا ئايلاندۇرۇش، ياردەمچى ئاگېنت قۇرغۇچ ۋە AI پاراڭ — ھەممىسى ئوخشاش ئۇيغۇرچە تىل مۇھەررىكى ئۈستىگە قۇرۇلغان، شۇڭا بىر قورالدا ئۆگەنگىنىڭىز باشقىلىرىدا بىكار كەتمەيدۇ.",
  en: "Notes, AI OCR, text-to-speech, the Yardem agent builder, and AI chat all run on the same Uyghur-language engine — what you learn in one tool carries over to the rest.",
};

export const collabContent: Record<Language, { id: string; title: string; text?: string }[]> = {
  uy: [
    { id: "0", title: "بىر مۇھەررىك، بەش قورال", text: collabText.uy },
    { id: "1", title: "ئۇيغۇرچىگە ئالاھىدە مۆلچەرلەنگەن" },
    { id: "2", title: "توختىماي كېڭىيىۋاتىدۇ" },
  ],
  en: [
    { id: "0", title: "One engine, five tools", text: collabText.en },
    { id: "1", title: "Purpose-built for Uyghur" },
    { id: "2", title: "Always expanding" },
  ],
};

// Integrations
export const integrations: Record<Language, Integration[]> = {
  uy: [
    {
      id: "0",
      title: "خاتىرە ئۇلىنىشى",
      description: "خاتىرە ۋە پىلان يېزىش سۇپىسى ئارقىلىق مەھىم ئۇچۇرلىرىڭىزنى ساقلاڭ ۋە ئىدارە قىلىڭ.",
      icon: "/icon/note.png",
      iconSize: 80,
      ctaLabel: "ھازىرلا باشلاڭ",
      ctaUrl: "https://note.idirak.com/",
      features: [
        "خاتىرە ۋە ئىدىيەلەرنى تىز يېزىش",
        "ئېھتىياجىڭىز بويىچە تەشكىللەش",
        "ھەر ۋاقىت ھەر يەردە زىيارەت قىلىش",
      ],
    },
    {
      id: "1",
      title: "تەگسىز ئۇلىنىشى",
      description: "رەسىمنى تەگسىز قىلىش قورالى ئارقىلىق رەسىملىرىڭىزنىڭ ئارقا كۆرۈنۈشىنى ئېلىپ تاشلاڭ.",
      icon: "/icon/tegsiz.png",
      iconSize: 80,
      ctaLabel: "رەسىم تەگسىز قىلىش",
      ctaUrl: "https://tegsiz.idirak.com/",
      features: [
        "ئاسان ۋە تېز ئىشلىتىلىش",
        "يۇقىرى سۈپەتلىك نەتىجە",
        "ھەرخىل فورماتنى قوللاش",
      ],
    },
    {
      id: "2",
      title: "تەگلىكلەر ئۇلىنىشى",
      description: "ئۈستەل سۈرىتى توپلىمى ۋە يۈكلەش سۇپىسى ئارقىلىق چىرايلىق تەگلىكلەر تېپىڭ.",
      icon: "/icon/teglik.png",
      iconSize: 80,
      ctaLabel: "تەگلىك يۈكلەش",
      ctaUrl: "https://teglik.idirak.com/",
      features: [
        "يۇقىرى ھالدىكى تەگلىك توپلىمى",
        "ھەرخىل تېما ۋە ئۇسلۇب",
        "ئاسان يۈكلەش ۋە ئىشلىتىش",
      ],
    },
  ],
  en: [
    {
      id: "0",
      title: "Memory Integration",
      description: "Save and manage your important notes and plans through our memory and planning platform.",
      icon: "/icon/note.png",
      iconSize: 80,
      ctaLabel: "Start Now",
      ctaUrl: "https://note.idirak.com/",
      features: [
        "Quick note-taking for memories and ideas",
        "Organize according to your needs",
        "Access anywhere, anytime",
      ],
    },
    {
      id: "1",
      title: "Borderless Integration",
      description: "Remove image backgrounds instantly with our powerful background removal tool.",
      icon: "/icon/tegsiz.png",
      iconSize: 80,
      ctaLabel: "Remove Background",
      ctaUrl: "https://tegsiz.idirak.com/",
      features: [
        "Easy and fast to use",
        "High-quality results",
        "Support for various formats",
      ],
    },
    {
      id: "2",
      title: "Wallpaper Integration",
      description: "Discover and download beautiful wallpapers from our curated collection.",
      icon: "/icon/teglik.png",
      iconSize: 80,
      ctaLabel: "Browse Wallpapers",
      ctaUrl: "https://teglik.idirak.com/",
      features: [
        "High-quality wallpaper collection",
        "Various themes and styles",
        "Easy download and use",
      ],
    },
  ],
};

// Social links
export const socials: Social[] = [
  { id: "0", title: "X", iconUrl: twitter, url: SOCIAL_PROFILES.x },
  { id: "1", title: "Instagram", iconUrl: instagram, url: SOCIAL_PROFILES.instagram },
  { id: "2", title: "Ko-fi", icon: Coffee, url: SOCIAL_PROFILES.koFi },
];

// Tools - Full list
export const tools: Tool[] = [
  {
    id: 75,
    name: { uy: "خەرىتە", en: "Map" },
    description: { uy: "ئۇيغۇر ماكان خەرىتىسى ۋە ئىزدەش سۇپىسى", en: "Uyghur location map and exploration platform." },
    url: "https://map.idirak.com/",
    icon: MapPin,
    category: { key: "tools", label: { uy: "قورال", en: "Tools" } },
    isNew: true,
  },
  {
    id: 74,
    name: { uy: "ئىشىك", en: "Doors" },
    description: { uy: "ئىشىك لايىھە ۋە تاللاش سۇپىسى", en: "Door design and selection platform." },
    url: "https://doors.idirak.com/",
    icon: Home,
    category: { key: "design", label: { uy: "لايىھە", en: "Design" } },
    isNew: true,
  },
  {
    id: 73,
    name: { uy: "مودا", en: "Fashion" },
    description: { uy: "ئۇيغۇر كىيىم-كېچەك ۋە مودا سۇپىسى", en: "Uyghur fashion and clothing platform." },
    url: "https://fashion.idirak.com/",
    icon: ShoppingBag,
    category: { key: "design", label: { uy: "لايىھە", en: "Design" } },
    isNew: true,
  },
  {
    id: 72,
    name: { uy: "ئېلىپبە", en: "Elipbe" },
    description: { uy: "ئۇيغۇر ئېلىپبەسىنى ئۆگىنىش ۋە مەشىق قىلىش سۇپىسى", en: "Uyghur alphabet learning and practice platform." },
    url: "https://elipbe.idirak.com/",
    icon: Keyboard,
    category: { key: "education", label: { uy: "مائارىپ", en: "Education" } },
    isNew: true,
  },
  {
    id: 71,
    name: { uy: "ياردەمچى ئورلاشتۇرغۇچ", en: "Yardem" },
    description: { uy: "AI ئاگېنت ئىش ئېقىمى قۇرۇش ۋە ئورلاشتۇرۇش سۇپىسى. ئاگېنتلارنى سۆرەپ قويۇش ئارقىلىق بىرلەشتۈرۈڭ.", en: "Visual AI agent workflow builder and orchestrator — drag, drop and connect agents to automate tasks." },
    url: "https://yardem.idirak.com/",
    icon: Bot,
    category: { key: "ai", label: { uy: "سۈنئىي ئەقىل", en: "AI" } },
    isNew: true,
  },
  {
    id: 70,
    name: { uy: "سۈنئىي ئەقىل مودېلى", en: "AI Model" },
    description: { uy: "ئۇيغۇرچە سۈنئىي ئەقىل مودېللىرىنى سىناپ بېقىڭ ۋە ئۆزىڭىزنىڭ ئىشلىتىشىگە ماسلاشتۇرۇڭ.", en: "Explore and interact with Uyghur AI models." },
    url: "https://model.idirak.com/",
    icon: Brain,
    category: { key: "ai", label: { uy: "سۈنئىي ئەقىل", en: "AI" } },
    isNew: true,
  },
  {
    id: 69,
    name: { uy: "ئۇيغۇرچە كالېندار", en: "Uyghur Calendar" },
    description: { uy: "ئۇيغۇرچە كالېندار ئارقىلىق پىلانلىرىڭىزنى باشقۇرۇڭ. ئاي، ھەپتە، كۈن كۆرۈنۈشلىرى بار.", en: "Manage your schedule with the Uyghur calendar. Includes month, week and day views." },
    url: "https://calendar.idirak.com/",
    icon: CalendarDays,
    category: { key: "productivity", label: { uy: "ئىشلەتكۈچلۈك", en: "Productivity" } },
    isNew: true,
  },
  {
    id: 68,
    name: { uy: "OCR - تېكىست ئاجرىتىش", en: "AI OCR" },
    description: { uy: "سۈنئىي ئەقىل ئارقىلىق رەسىم ۋە PDF دىن تېكىست ئاجرىتىش. 18 دىن ئارتۇق تىلنى قوللايدۇ.", en: "Extract text from images & PDFs with AI. Supports 18+ languages including Uyghur." },
    url: "https://aiocr.idirak.com/",
    icon: ScanText,
    category: { key: "ai", label: { uy: "سۈنئىي ئەقىل", en: "AI" } },
    isNew: true,
  },
  {
    id: 67,
    name: { uy: "ماكانىم", en: "Makanim" },
    description: { uy: "ئەقلىي ئۆي سىستېمىسى - ھاۋا، بىخەتەرلىك، يورۇقلۇق ۋە ئېنېرگىيە باشقۇرۇش", en: "Smart home system - climate, security, lighting & energy management." },
    url: "https://makanim.idirak.com/",
    icon: Home,
    category: { key: "smarthome", label: { uy: "ئەقلىي ئۆي", en: "Smart Home" } },
    isNew: true,
  },
  {
    id: 47,
    name: { uy: "ئىسلام", en: "Islam" },
    description: { uy: "ئىسلام دىنى ھەققىدە بىلىم ۋە قوللانمىلار", en: "Islamic knowledge and resources." },
    url: "https://islam.idirak.com/",
    icon: MoonStar,
    category: { key: "faith", label: { uy: "دىنىي", en: "Faith" } },
    isNew: true,
  },
  {
    id: 39,
    name: { uy: "تەگلىكلەر", en: "Wallpaper" },
    description: { uy: "ئۈستەل سۈرىتى توپلىمى ۋە يۈكلەش", en: "Downloadable wallpaper collection." },
    url: "https://teglik.idirak.com/",
    icon: ImageIcon,
    category: { key: "graphics", label: { uy: "رەسىم", en: "Graphics" } },
  },
  {
    id: 1,
    name: { uy: "ئۇيغۇر تائاملىرى", en: "Uyghur Cuisine" },
    description: { uy: "تائام رېتسېپلىرى", en: "Traditional recipe collection." },
    url: "https://risale.netlify.app/",
    icon: ChefHat,
    category: { key: "recipe", label: { uy: "تائام", en: "Recipe" } },
  },
  {
    id: 2,
    name: { uy: "تەبرىكنامە", en: "Greeting Cards" },
    description: { uy: "تەبرىك كارتىسى ياساش بېتى", en: "Create personalised greeting cards." },
    url: "https://tebrik.netlify.app/",
    icon: Gift,
    category: { key: "graphics", label: { uy: "رەسىم", en: "Graphics" } },
  },
  {
    id: 3,
    name: { uy: "تەگسىز", en: "Borderless" },
    description: { uy: "رەسىمنى تەگسىز قىلىش قورالى", en: "Remove image backgrounds instantly." },
    url: "https://tegsiz.idirak.com/",
    icon: Scissors,
    category: { key: "graphics", label: { uy: "رەسىم", en: "Graphics" } },
  },
  {
    id: 4,
    name: { uy: "پىلانىتلار تور بېتى", en: "Planets Explorer" },
    description: { uy: "پىلانىتلار ھەققىدە مەلۇمات بېتى", en: "Discover information about planets." },
    url: "https://planit.idirak.com/",
    icon: CheckSquare,
    category: { key: "utility", label: { uy: "قوللىنىشچان", en: "Utility" } },
    isNew: true,
  },
  {
    id: 5,
    name: { uy: "ئىزلاپ يېزىش", en: "Trace & Write" },
    description: { uy: "بالىلار ۋە ئۇيغۇرچە ئۆگىنىۋاتقانلار ئۈچۈن", en: "Designed for children and Uyghur learners." },
    url: "https://depter.idirak.com/",
    icon: PenTool,
    category: { key: "education", label: { uy: "مائارىپ", en: "Education" } },
  },
  {
    id: 6,
    name: { uy: "ھېكىمەت خەزىنىسى", en: "Wisdom Treasury" },
    description: { uy: "ماقال-تەمسىل ۋە مەسەللەر", en: "Collection of proverbs and sayings." },
    url: "https://hekimet.idirak.com/",
    icon: BookOpen,
    category: { key: "education", label: { uy: "مائارىپ", en: "Education" } },
  },
  {
    id: 7,
    name: { uy: "كونۇپكا - قول كۆندۈرۈش", en: "KeyDrill" },
    description: { uy: "ئۇيغۇرچە قول كۆندۈرۈش قورالى", en: "Uyghur typing practice utility." },
    url: "https://konupka.idirak.com/",
    icon: Keyboard,
    category: { key: "education", label: { uy: "مائارىپ", en: "Education" } },
  },
  {
    id: 8,
    name: { uy: "سۆز زەنجىرى ئويۇنى", en: "Word Chain Game" },
    description: { uy: "ئۇيغۇرچە سۆزلۈك مىقدارىڭىزنى دەڭسەپ بېقىڭ", en: "Challenge your Uyghur vocabulary." },
    url: "https://zenjirsoz.tilim.net/",
    icon: LinkIcon,
    category: { key: "games", label: { uy: "ئويۇن", en: "Games" } },
  },
  {
    id: 9,
    name: { uy: "دۇنيا سائىتى", en: "World Clock" },
    description: { uy: "دۇنياۋى ۋاقىتنى كۆرۈش قورالى", en: "Check time around the globe." },
    url: "https://waqit.vercel.app/",
    icon: HandHelping,
    category: { key: "tools", label: { uy: "قورال", en: "Tools" } },
  },
  {
    id: 10,
    name: { uy: "ئوغۇز AI", en: "Oghuz AI" },
    description: { uy: "تۈركىي قەۋملەرنىڭ تىللىرىدا سۆزلەشكۈچ AI", en: "AI assistant for Turkish dialects." },
    url: "https://oghuzai.idirak.com/",
    icon: Layout,
    category: { key: "ai", label: { uy: "تەرجىمان", en: "AI Site" } },
  },
  {
    id: 11,
    name: { uy: "قولاي", en: "Qolay" },
    description: { uy: "ئاسان ئىشلىتىلىدىغان ئۇيغۇر خىزمەت سۇپىسى", en: "Easy-to-use Uyghur service platform." },
    url: "https://qolay.idirak.com/",
    icon: Sparkles,
    category: { key: "service", label: { uy: "مۇلازىمەت", en: "Service" } },
  },
  {
    id: 12,
    name: { uy: "ئىدراك ئىزدەش بېتى", en: "Idirak" },
    description: { uy: "ئىدراك ئىزدەش بېتى", en: "Uyghur AI portal." },
    url: "https://search.idirak.com/",
    icon: Brain,
    category: { key: "ai", label: { uy: "AI", en: "AI" } },
  },
  {
    id: 13,
    name: { uy: "ئۇيغۇر سۈنئىي ئەقىل بېتى", en: "Idrak AI" },
    description: { uy: "ئۇيغۇر سىرلىق بىلىملىرىنى ئىزدەش", en: "Search Uyghur cultural knowledge." },
    url: "https://ai.idirak.com/",
    icon: Sparkles,
    category: { key: "culture", label: { uy: "مەدەنىيەت", en: "Culture" } },
  },
  {
    id: 14,
    name: { uy: "ئەتلەس AI", en: "Atlas AI" },
    description: { uy: "AI ئارقىلىق رەسىم ياساش قورالى", en: "Generate images with AI." },
    url: "https://etlesai.vercel.app/",
    icon: ImageIcon,
    category: { key: "ai", label: { uy: "AI", en: "AI" } },
  },
  {
    id: 15,
    name: { uy: "ئۇيغۇر ئالىم", en: "Uyghur Scholar" },
    description: { uy: "تەتقىقات ئۈچۈن ئۇيغۇرچە تور بەت", en: "Research hub for Uyghur studies." },
    url: "https://uyghur.idirak.com/",
    icon: BookOpen,
    category: { key: "research", label: { uy: "تەتقىقات", en: "Research" } },
  },
  {
    id: 16,
    name: { uy: "ئۇلىنىش AI", en: "Ulan AI" },
    description: { uy: "AI قوراللىرى ۋە ئۇيغۇر تېخنىكا", en: "Uyghur AI tools and technology resources." },
    url: "https://ulan-ai.vercel.app/",
    icon: Brain,
    category: { key: "ai", label: { uy: "AI", en: "AI" } },
  },
  {
    id: 17,
    name: { uy: "رىۋايەت", en: "Riwayet" },
    description: { uy: "ئويۇن تەشۋىقات بېتى", en: "Promotional site for a game." },
    url: "https://riwayet-six.vercel.app/",
    icon: BookOpen,
    category: { key: "games", label: { uy: "ئويۇن", en: "Games" } },
  },
  {
    id: 18,
    name: { uy: "تىلىم", en: "Tilim" },
    description: { uy: "ئۇيغۇر تىلى ئۆگىنىش سۇپىسى-ياسىلىۋاتىدۇ", en: "Uyghur learning platform (in progress)." },
    url: "https://www.tilim.net/",
    icon: Globe,
    category: { key: "education", label: { uy: "مائارىپ", en: "Education" } },
  },
  {
    id: 19,
    name: { uy: "چۆچەكلەر خەزىنىسى", en: "Fairy Tale Treasury" },
    description: { uy: "سۈنئىي ئىدراك ئىشلىتىپ چۆچەك يېزىڭ", en: "Write stories with AI assistance." },
    url: "https://chochek.tilim.net/",
    icon: BookMarked,
    category: { key: "education", label: { uy: "مائارىپ", en: "Education" } },
  },
  {
    id: 20,
    name: { uy: "دانىشمەن AI", en: "Danishmen AI" },
    description: { uy: "مۇشۇنداق بىر ئويىمىز بار ئەمما...", en: "Concept assistant to explore new ideas." },
    url: "https://danishmenai.vercel.app/",
    icon: BookMarked,
    category: { key: "technology", label: { uy: "تېخنىكا", en: "Technology" } },
  },
  {
    id: 21,
    name: { uy: "كىرىم-چىقىم باشقۇرۇش", en: "Budget Manager" },
    description: { uy: "كىرىم - چىقىمىڭزنى باشقۇرۇشقا قولاي سۇپا", en: "Manage income and expenses easily." },
    url: "https://maliye.vercel.app/",
    icon: Landmark,
    category: { key: "finance", label: { uy: "ئىقتىساد", en: "Finance" } },
  },
  {
    id: 22,
    name: { uy: "رەسىمگەر", en: "Resimger" },
    description: { uy: "رەسىم فورمات ئالماشتۇرغۇچ", en: "Convert image formats." },
    url: "https://resimger.idirak.com/",
    icon: ImageIcon,
    category: { key: "graphics", label: { uy: "رەسىم", en: "Graphics" } },
  },
  {
    id: 23,
    name: { uy: "سالامەت بولۇڭ", en: "Stay Healthy" },
    description: { uy: "ساغلاملىقىڭىز ئۈچۈن بەدىنىڭزگە دىققەت قىلىپ تۇرۇڭ", en: "Stay mindful about your health." },
    url: "https://saghlam.vercel.app/",
    icon: ScanHeart,
    category: { key: "health", label: { uy: "ساغلاملىق", en: "Health" } },
  },
  {
    id: 24,
    name: { uy: "پروگرامما تىلى", en: "Programming Languages" },
    description: { uy: "ھەرخىل پروگرامما تىلى ۋە AI ھەققىدە", en: "Discover programming languages and AI topics." },
    url: "https://programmer.idirak.com/",
    icon: Braces,
    category: { key: "software", label: { uy: "پروگرامما", en: "Software" } },
  },
  {
    id: 25,
    name: { uy: "كىرىپتو بازار Crypto", en: "Crypto Market" },
    description: { uy: "شىفىرلىق تەڭگە ھەققىدە بىلىملەر", en: "Insights on digital currencies." },
    url: "https://crypto.idirak.com/",
    icon: Bitcoin,
    category: { key: "crypto", label: { uy: "شىفىرلىق", en: "Crypto" } },
  },
  {
    id: 26,
    name: { uy: "قولاي كىچىك قوراللار", en: "Qolay Mini Tools" },
    description: { uy: "كۆرۈنمە يۈزگە كۆپلىگەن ئەپچاقلارنى كۆرسىتىپ ئىشلىتەلەيسىز", en: "Access a suite of handy desktop widgets." },
    url: "https://widget.idirak.com/",
    icon: AppWindow,
    category: { key: "software", label: { uy: "پروگرامما", en: "Software" } },
  },
  {
    id: 27,
    name: { uy: "تەرجىمە تىللار", en: "Translation Hub" },
    description: { uy: "دۇنيادىكى تىللارنى ئۆز-ئارا تەرجىمە قىلدىغان سۇپا", en: "Translate across all languages." },
    url: "https://terjime.idirak.com/",
    icon: Globe,
    category: { key: "language", label: { uy: "تىل", en: "Language" } },
  },
  {
    id: 28,
    name: { uy: "AI پاراڭ", en: "AI Chat" },
    description: { uy: "ئىچكى سىناق باسقۇچىدا...", en: "Currently in internal testing." },
    url: "https://chat.idirak.com/",
    icon: Bot,
    category: { key: "intelligence", label: { uy: "ئىدراك", en: "Intelligence" } },
  },
  {
    id: 29,
    name: { uy: "ھەشتەگ ھاسىللىغۇچ", en: "Hashtag Generator" },
    description: { uy: "سوشىيال مېدىيا ئۈچۈن ھەستەگ ھاسىللىغۇچ بېتى", en: "Generate social media hashtags." },
    url: "https://teswir.vercel.app/",
    icon: Bot,
    category: { key: "intelligence", label: { uy: "ئىدراك", en: "Intelligence" } },
  },
  {
    id: 30,
    name: { uy: "مۇنبەر", en: "Forum" },
    description: { uy: "مۇنازىرە ۋە پىكىر ئالماشتۇرۇش سۇپا", en: "Debate and discussion platform." },
    url: "https://munber.idirak.com/",
    icon: Layout,
    category: { key: "service", label: { uy: "مۇلازىمەت", en: "Service" } },
  },
  {
    id: 31,
    name: { uy: "ئۇيغۇر تىلى ئۆگىنىش", en: "Learn Uyghur" },
    description: { uy: "باشقا تىل ئارقىلق ئۇيغۇر تىلى ئۆگىنىش سۇپىسى", en: "Learn Uyghur through other languages." },
    url: "https://ogen.idirak.com/",
    icon: BookOpen,
    category: { key: "education", label: { uy: "مائارىپ", en: "Education" } },
  },
  {
    id: 32,
    name: { uy: "ئىلمپەن", en: "Science Hub" },
    description: { uy: "ئۇيغۇرچە پەن-ئىلىم ئۆگىنىش سۇپىسى", en: "Uyghur science learning hub." },
    url: "https://ilimpen.tilim.net/",
    icon: BookOpen,
    category: { key: "education", label: { uy: "مائارىپ", en: "Education" } },
  },
  {
    id: 33,
    name: { uy: "خاراكتېر", en: "Characters" },
    description: { uy: "ئۇيغۇر مەدەنىيىتىنىڭ 3D خاراكتېرلىرى ۋە كەسىپلەردە", en: "3D Uyghur cultural characters and professions." },
    url: "https://haraktir.netlify.app/",
    icon: ImageIcon,
    category: { key: "ai", label: { uy: "AI", en: "AI" } },
  },
  {
    id: 34,
    name: { uy: "بالىلار", en: "Children" },
    description: { uy: "بالىلار ئۈچۈن شېئىر-ناخشا ۋە ئويۇن سۇپىسى", en: "Poems, songs, and games for kids." },
    url: "https://sheir.tilim.net/",
    icon: Sparkles,
    category: { key: "education", label: { uy: "مائارىپ", en: "Education" } },
  },
  {
    id: 35,
    name: { uy: "Power QR", en: "Power QR" },
    description: { uy: "ئۇيغۇرچە QR كود ياساش ۋە قوراللىرى", en: "Create Uyghur QR codes and tools." },
    url: "https://qr.idirak.com/",
    icon: Grid2x2,
    category: { key: "tools", label: { uy: "قورال", en: "Tools" } },
  },
  {
    id: 36,
    name: { uy: "سۆزلۈكلەر", en: "Dictionaries" },
    description: { uy: "ئۇيغۇرچە سۆزلۈكلەر توپلىمى", en: "Collection of Uyghur dictionaries." },
    url: "https://sozluk.tilim.net/",
    icon: BookOpen,
    category: { key: "education", label: { uy: "مائارىپ", en: "Education" } },
  },
  {
    id: 37,
    name: { uy: "كىتابخۇمار", en: "Kitaphumar" },
    description: { uy: "ئۇيغۇرچە كىتاب مەزمۇنلىرىغا قىزىققانلار ئۈچۈن", en: "Resources for Uyghur book lovers." },
    url: "https://kitaphumar.idirak.com/",
    icon: BookOpen,
    category: { key: "education", label: { uy: "مائارىپ", en: "Education" } },
  },
  {
    id: 38,
    name: { uy: "رامىزان ياردەمچىسى", en: "Ramadan Assistant" },
    description: { uy: "رامىزانغا كۆڭۈل بۆلۈپ، ئىسلامىي قوللانمىلارغا تېز يېتىڭ.", en: "Stay on top of Ramadan schedules and Islamic resources." },
    url: "https://ramizan.idirak.com/",
    icon: MoonStar,
    category: { key: "faith", label: { uy: "دىنىي", en: "Faith" } },
  },
  {
    id: 40,
    name: { uy: "بوياش", en: "Paint" },
    description: { uy: "رەسىملەرنى بوياش سۇپىسى", en: "Image painting platform." },
    url: "https://boyash.idirak.com/",
    icon: ImageIcon,
    category: { key: "graphics", label: { uy: "رەسىم", en: "Graphics" } },
    isNew: true,
  },
  {
    id: 41,
    name: { uy: "لايىھە", en: "Design" },
    description: { uy: "گرافىك لايىھە قوراللىرى", en: "Graphic design tools." },
    url: "https://design.idirak.com/",
    icon: Layout,
    category: { key: "design", label: { uy: "لايىھە", en: "Design" } },
    isNew: true,
  },
  {
    id: 42,
    name: { uy: "رېتىم- ئويۇن", en: "Image Game" },
    description: { uy: "ئائىلىدە ياكى دوستلار ئارا ئانا تىلىنى ئىقتىدارىنى سىنايدىغان ئويۇن سۇپىسى", en: "Family or friends game to test mother tongue skills." },
    url: "https://retim.idirak.com/",
    icon: ImageIcon,
    category: { key: "games", label: { uy: "ئويۇن", en: "Games" } },
    isNew: true,
  },
  {
    id: 43,
    name: { uy: "خاتىرە", en: "Memory" },
    description: { uy: "خاتىرە ۋە پىلان يېزىش سۇپىسى", en: "Memory and plan writing platform." },
    url: "https://note.idirak.com/",
    icon: PenTool,
    category: { key: "utility", label: { uy: "قوللىنىشچان", en: "Utility" } },
    isNew: true,
  },
  {
    id: 44,
    name: { uy: "تېپىڭ", en: "Heads Up!" },
    description: { uy: "تېپىڭ ئويۇنى", en: "Family & Party Game." },
    url: "https://tap.idirak.com/",
    icon: HandHelping,
    category: { key: "tools", label: { uy: "قورال", en: "Tools" } },
    isNew: true,
  },
  {
    id: 45,
    name: { uy: "يىلان", en: "Snake" },
    description: { uy: "كلاسسىك يىلان ئويۇنى", en: "Classic snake game." },
    url: "https://yilan.idirak.com/",
    icon: ImageIcon,
    category: { key: "games", label: { uy: "ئويۇن", en: "Games" } },
    isNew: true,
  },
  {
    id: 46,
    name: { uy: "زامان ئىدراك", en: "Zaman Idrak" },
    description: { uy: "كىشى ئەقىلىدىن ئاشىدىغان كەلگۈسىنى كۆرۈڭ.", en: "Discover the future beyond human intelligence." },
    url: "https://zaman.idirak.com/",
    icon: Sparkles,
    category: { key: "ai", label: { uy: "AI", en: "AI" } },
    isNew: true,
  },
  {
    id: 48,
    name: { uy: "زەررە", en: "Zerre +" },
    description: { uy: "زەررە شەكىللەر سۇپىسى", en: "Zerre platform." },
    url: "https://zerre.idirak.com/",
    icon: Sparkles,
    category: { key: "ai", label: { uy: "AI", en: "AI" } },
    isNew: true,
  },
  {
    id: 49,
    name: { uy: "OCR سكانېر", en: "OCR Scanner" },
    description: { uy: "رەسىمدىن ئۇيغۇرچە تېكىست ئېلىش قورالى", en: "Extract Uyghur text from images." },
    url: "https://ocr.idirak.com/",
    icon: ImageIcon,
    category: { key: "ai", label: { uy: "AI", en: "AI" } },
    isNew: true,
  },
  {
    id: 50,
    name: { uy: "ئاۋازنى تېكىستقا", en: "Voice to Text" },
    description: { uy: "ئۇيغۇرچە سۆزلىگەنلىرىڭىزنى ئاپتوماتىك تېكىستقا ئايلاندۇرىدۇ", en: "Convert Uyghur speech to text automatically." },
    url: "https://voice.idirak.com/",
    icon: Bot,
    category: { key: "ai", label: { uy: "AI", en: "AI" } },
    isNew: true,
  },
  {
    id: 51,
    name: { uy: "ASR ئاۋاز تونۇش", en: "ASR Voice Recognition" },
    description: { uy: "سۈنئىي ئىدراك ئارقىلىق ئاۋاز تونۇش سىستېمىسى", en: "AI-powered automatic speech recognition system." },
    url: "https://asr.idirak.com/",
    icon: Bot,
    category: { key: "ai", label: { uy: "AI", en: "AI" } },
    isNew: true,
  },
  {
    id: 52,
    name: { uy: "تېكىستنى ئاۋازغا", en: "Text to Speech" },
    description: { uy: "ئۇيغۇرچە تېكىستنى سۈنئىي ئىدراك ئارقىلىق تەبىئىي ئاۋازغا ئايلاندۇرۇش", en: "Convert Uyghur text to natural speech with AI." },
    url: "https://tts.idirak.com/",
    icon: Volume2,
    category: { key: "ai", label: { uy: "AI", en: "AI" } },
    isNew: true,
  },
  {
    id: 53,
    name: { uy: "تېزلىك سىنىقى", en: "Speed Test" },
    description: { uy: "تور تېزلىكىڭىزنى سىناش قورالى - چۈشۈرۈش، يۈكلەش ۋە Ping", en: "Test your internet speed - Download, Upload & Ping." },
    url: "https://speed.idirak.com/",
    icon: Gauge,
    category: { key: "tools", label: { uy: "قورال", en: "Tools" } },
    isNew: true,
  },
  {
    id: 54,
    name: { uy: "ئارزۇ", en: "Arzu" },
    description: { uy: "ئارزۇ-ئۈمىد ئورتاقلىشىش سۇپىسى", en: "Share your wishes and dreams." },
    url: "https://arzu.idirak.com/",
    icon: Heart,
    category: { key: "design", label: { uy: "لايىھە", en: "Design" } },
    isNew: true,
  },
  {
    id: 55,
    name: { uy: "ۋەتەن", en: "Weten" },
    description: { uy: "ۋەتەن مەدەنىيىتى ۋە لايىھە سۇپىسى", en: "Homeland culture and design platform." },
    url: "https://weten.idirak.com/",
    icon: Flag,
    category: { key: "design", label: { uy: "لايىھە", en: "Design" } },
    isNew: true,
  },
  {
    id: 56,
    name: { uy: "پالۋان", en: "Palwan" },
    description: { uy: "قەھرىمانلار ۋە تارىخىي شەخسلەر سۇپىسى", en: "Heroes and historical figures platform." },
    url: "https://palwan.idirak.com/",
    icon: Sword,
    category: { key: "hero", label: { uy: "قەھرىمان", en: "Hero" } },
    isNew: true,
  },
  {
    id: 57,
    name: { uy: "دۇنيارىم", en: "Dunyarim" },
    description: { uy: "بالىلار ئۈچۈن ئىجادىي تەربىيە سۇپىسى", en: "Creative education platform for children." },
    url: "https://dunyarim.idirak.com/",
    icon: Palette,
    category: { key: "education", label: { uy: "مائارىپ", en: "Education" } },
    isNew: true,
  },
  {
    id: 58,
    name: { uy: "بازار", en: "Bazar" },
    description: { uy: "بازار ئويۇنى", en: "Bazar game." },
    url: "https://bazar.idirak.com/",
    icon: HandHelping,
    category: { key: "games", label: { uy: "ئويۇن", en: "Games" } },
    isNew: true,
  },
  {
    id: 59,
    name: { uy: "كەلگۈسى", en: "Kelgusi" },
    description: { uy: "كەلگۈسى سۇپىسى", en: "Future platform." },
    url: "https://kelgusi.idirak.com/",
    icon: Sparkles,
    category: { key: "tools", label: { uy: "قورال", en: "Tools" } },
    isNew: true,
  },
  {
    id: 60,
    name: { uy: "رەسىم ھاسىللىغۇچ", en: "Generate" },
    description: { uy: "مەزمۇن ياساش سۇپىسى", en: "Content generation platform." },
    url: "https://generate.idirak.com/",
    icon: Bot,
    category: { key: "tools", label: { uy: "قورال", en: "Tools" } },
    isNew: true,
  },
  {
    id: 61,
    name: { uy: "ئاددى خاتىرە", en: "Simple Notes" },
    description: { uy: "ئاددى ۋە تېز خاتىرە يېزىش سۇپىسى", en: "Simple and fast note-taking platform." },
    url: "https://write.idirak.com/",
    icon: FileText,
    category: { key: "utility", label: { uy: "قوللىنىشچان", en: "Utility" } },
    isNew: true,
  },
  {
    id: 62,
    name: { uy: "يازغۇچىلار", en: "Writers" },
    description: { uy: "ئۇيغۇر يازغۇچىلار ۋە شائىرلارنىڭ رەقەملىك ئارخىپى", en: "Digital archive of Uyghur writers, poets, and scholars." },
    url: "https://writers.idirak.com/",
    icon: PenTool,
    category: { key: "culture", label: { uy: "مەدەنىيەت", en: "Culture" } },
    isNew: true,
  },
  {
    id: 63,
    name: { uy: "ئويۇن ئىدراك", en: "Oyun Idirak" },
    description: { uy: "ئۇيغۇرچە ئويۇنلار مەركىزى — بارلىق ئويۇنلار بىر جايدا", en: "Uyghur games hub — all games in one place." },
    url: "https://oyun.idirak.com/",
    icon: Gamepad2,
    category: { key: "games", label: { uy: "ئويۇن", en: "Games" } },
    isNew: true,
  },
  {
    id: 64,
    name: { uy: "ئىنگلىزچە ئۆگىنىش", en: "Uyghur English" },
    description: { uy: "ئۇيغۇرلار ئۈچۈن AI ئىنگلىزچە ئۆگىنىش سۇپىسى", en: "AI-powered English learning platform for Uyghur speakers." },
    url: "https://english.idirak.com/",
    icon: BookOpen,
    category: { key: "education", label: { uy: "مائارىپ", en: "Education" } },
    isNew: true,
  },
  {
    id: 65,
    name: { uy: "قەھرىمانلار", en: "Heroes" },
    description: { uy: "ئويغانغان زىمىن تور ئويۇنى تەشۋىقات بېتى", en: "Awakened Land online game promotional page." },
    url: "https://heroes.idirak.com/",
    icon: Sword,
    category: { key: "hero", label: { uy: "قەھرىمان", en: "Hero" } },
    isNew: true,
  },
  {
    id: 66,
    name: { uy: "نەقىش", en: "Neqish" },
    description: { uy: "ھەر خىل نەقىشلەر ئۆرنەكلىرى ۋە ماترىياللار", en: "Pattern and style design platform." },
    url: "https://neqish.idirak.com/",
    icon: Palette,
    category: { key: "design", label: { uy: "لايىھە", en: "Design" } },
    isNew: true,
  },
  {
    id: 76,
    name: { uy: "مەيدان سوقۇش ئويۇنى", en: "Meydan Battle Game" },
    description: {
      uy: "ئۈچ قەۋەتلىك يىپەك شەھەرچىسىدىكى رەڭ مۇسابىقىسى",
      en: "A colorful battle in a three-level Silk City.",
    },
    url: "https://meydan.idirak.com/",
    icon: Sword,
    category: { key: "games", label: { uy: "ئويۇن", en: "Games" } },
    isNew: true,
  },
  {
    id: 77,
    name: { uy: "موتور ئويۇنى", en: "Motor Game" },
    description: {
      uy: "قىزىقارلىق موتور مۇسابىقە ئويۇنى",
      en: "An exciting motor racing game.",
    },
    url: "https://motor-game.idirak.com/",
    icon: Gauge,
    category: { key: "games", label: { uy: "ئويۇن", en: "Games" } },
    isNew: true,
  },
  {
    id: 78,
    name: { uy: "ئاناتومىيە دەرىسخانىسى", en: "Anatomy Studio" },
    description: {
      uy: "يۈرەك، مېڭە، ئۆپكە قاتارلىق ئەزالارنىڭ تەپسىلىي 3D ئۈلگىلىرى ئارقىلىق ئاناتومىيەنى رەسسامدەك ئۆگىنىڭ.",
      en: "Learn anatomy like an artist with detailed, interactive 3D models of the heart, brain, lungs, and more.",
    },
    url: "https://anatomy.idirak.com/",
    icon: ScanHeart,
    category: { key: "education", label: { uy: "مائارىپ", en: "Education" } },
    isNew: true,
  },
  {
    id: 79,
    name: { uy: "بۈلبۈلباغ", en: "Bulbulbagh" },
    description: {
      uy: "قەشقەردىن ئىلھاملانغان قولدا سىزىلغان 3D ئۇيغۇر ۋاھە شەھىرىنى ئارىلاڭ، ھەقىقىي ئۇيغۇرچە سۆزلەرنى ئۆگىنىڭ ۋە ئىدراك مۇنارىغا چىقىڭ.",
      en: "Explore a hand-painted 3D Uyghur oasis town inspired by Kashgar, learn real Uyghur words, and climb the Idirak Tower.",
    },
    url: "https://bulbulbagh.idirak.com/",
    icon: MapPin,
    category: { key: "games", label: { uy: "ئويۇن", en: "Games" } },
    isNew: true,
  },
  {
    id: 80,
    name: { uy: "توك يولى", en: "Circuitz" },
    description: {
      uy: "ئېلېكتر توك تىزمىسىنى قول بىلەن سىزىپ، ئويناپ تۇرۇپ ئۆگىنىدىغان ئۆز-ئارا تەسىرلىشىدىغان لابوراتورىيە.",
      en: "An interactive circuit-drawing lab that teaches electrical circuits by playing, in Uyghur.",
    },
    url: "https://tokyoli.idirak.com/",
    icon: Zap,
    category: { key: "education", label: { uy: "مائارىپ", en: "Education" } },
    isNew: true,
  },
  {
    id: 81,
    name: { uy: "بېتىم", en: "Betim" },
    description: {
      uy: "سۈنئىي ئەقىل بىلەن نەچچە سېكۇنتتا سۈپەتلىك ئۇيغۇرچە تور بەتلىرىنى قۇرۇڭ، جانلىق كۆرۈڭ ۋە تەييار قېلىپلاردىن باشلاڭ.",
      en: "Build quality Uyghur web pages in seconds with AI, preview them live, and start from ready-made templates.",
    },
    url: "https://betim.idirak.com/",
    icon: Layout,
    category: { key: "ai", label: { uy: "سۈنئىي ئەقىل", en: "AI" } },
    isNew: true,
  },
  {
    id: 82,
    name: { uy: "ئۇيغۇر سىزما دەپتىرى", en: "Uyghur Coloring Book" },
    description: {
      uy: "قەشقەردىن تەڭرىتاغقىچە سوزۇلغان 25 سۇلۇق بوياق سىزمىسى ئارقىلىق ئۇيغۇر مەدەنىيىتى، تارىخى، شەھەرلىرى ۋە ھۈنەرلىرىنى بايقاڭ.",
      en: "Discover Uyghur culture, history, cities, and crafts through 25 line-art illustrations stretching from Kashgar to the Tianshan.",
    },
    url: "https://sizma.idirak.com/",
    icon: Palette,
    category: { key: "graphics", label: { uy: "رەسىم", en: "Graphics" } },
    isNew: true,
  },
  {
    id: 83,
    name: { uy: "مېمار", en: "Mimar" },
    description: {
      uy: "ئۇيغۇر مېمارچىلىقىنىڭ ئۈچ ئۆلچەملىك ئاتلىسى. سەككىز ئىمارەتنى ئايلاندۇرۇپ كۆرۈڭ، ھەر بىر بۆلىكىنى ئوقۇڭ.",
      en: "A 3D atlas of Uyghur architecture — rotate eight buildings and read about each part.",
    },
    url: "https://mimar.idirak.com/",
    icon: Landmark,
    category: { key: "education", label: { uy: "مائارىپ", en: "Education" } },
    isNew: true,
  },
  {
    id: 84,
    name: { uy: "چىن تۆمۈر باتۇر", en: "Chin Tömür Batur" },
    description: {
      uy: "ئۇيغۇر رىۋايىتىدىكى قەھرىمان چىن تۆمۈر باتۇر ۋە ئۇنىڭ ئېتى بىلەن ئۇيغۇر بىناكارلىقىدىن ئىلھاملانغان رەڭدار بوستان ھويلىسىدا قىزىقارلىق ئۈچ ئۆلچەملىك سەپەرگە چىقىڭ.",
      en: "Join the legendary Uyghur hero Chin Tömür Batur and his horse on an exciting 3D journey through a colorful garden courtyard inspired by Uyghur architecture.",
    },
    url: "https://batur.idirak.com/",
    icon: Sword,
    category: { key: "games", label: { uy: "ئويۇن", en: "Games" } },
    isNew: true,
  },
  {
    id: 85,
    name: { uy: "ئىملا", en: "Imla" },
    description: {
      uy: "ئۇيغۇرچە تېكىستتىكى ئىملا خاتالىرىنى تېز ۋە بىخەتەر تەكشۈرۈڭ.",
      en: "Quickly and safely check spelling errors in Uyghur text.",
    },
    url: "https://imla.idirak.com/",
    icon: SpellCheck,
    category: { key: "language", label: { uy: "تىل", en: "Language" } },
    isNew: true,
  },
  {
    id: 86,
    name: { uy: "قۇتادغۇبىلىك", en: "Qutadghu Bilig" },
    description: {
      uy: "قۇتادغۇبىلىكتىن ئېلىنغان دانالىق بايتلىرىنى پادىشاھلىق خەت-چېكىت ئارخىۋى شەكلىدە ئوقۇپ سەيلە قىلىڭ.",
      en: "Explore verses of wisdom from the classic 11th-century Qutadghu Bilig, presented as an interactive royal letter archive.",
    },
    url: "https://bilik.idirak.com/",
    icon: ScrollText,
    category: { key: "education", label: { uy: "مائارىپ", en: "Education" } },
    isNew: true,
  },
  {
    id: 87,
    name: { uy: "ئۇيغۇرچە ئىسىملار لۇغىتى", en: "Uyghur Names Dictionary" },
    description: {
      uy: "7132 ئۇيغۇرچە ئىسىمنىڭ مەنىسى، باشقا شەكىللىرى ۋە كېلىپ چىقىشىنى ئىزدەڭ.",
      en: "Search 7,132 Uyghur names and explore their meanings, variants, and origins.",
    },
    url: "https://isim.idirak.com/",
    icon: BookMarked,
    category: { key: "language", label: { uy: "تىل", en: "Language" } },
    isNew: true,
  },
  {
    id: 88,
    name: { uy: "ئۇرۇق ئاتلىسى", en: "Seed Atlas" },
    description: {
      uy: "سەككىز ئاساسىي زىرائەتنىڭ ئۇرۇق قۇرۇلۇشى، ساقلاش توقۇلمىسى، تۆرەلمىسى، بىخلىنىشى ۋە جۇغراپىيەسىنى 3D شەكىلدە ئۆگىنىڭ.",
      en: "Learn, in 3D, the seed structure, storage tissue, germination, sprouting, and geography of eight essential crops.",
    },
    url: "https://seeds.idirak.com/",
    icon: Sprout,
    category: { key: "education", label: { uy: "مائارىپ", en: "Education" } },
    isNew: true,
  },
  {
    id: 89,
    name: { uy: "ماشىنا مۇسابىقىسى", en: "Car Race" },
    description: {
      uy: "تېز سۈرئەتلىك ماشىنا مۇسابىقە ئويۇنى",
      en: "Fast-paced car racing game.",
    },
    url: "https://race.idirak.com/",
    icon: Flag,
    category: { key: "games", label: { uy: "ئويۇن", en: "Games" } },
    isNew: true,
  },
  {
    id: 90,
    name: { uy: "بالىلار كىتابلىرى", en: "Kidsbook" },
    description: {
      uy: "بالىلار ئۈچۈن ئۇيغۇرچە رەسىملىك ھېكايىلەرنى ئوقۇڭ.",
      en: "Read illustrated stories in Uyghur for children.",
    },
    url: "https://aynuri.idirak.com/",
    icon: BookOpen,
    category: { key: "education", label: { uy: "مائارىپ", en: "Education" } },
    isNew: true,
  },
  {
    id: 91,
    name: { uy: "كىلاسسىك قويغۇچ", en: "Classic Player" },
    description: {
      uy: "ئۆزئارا تەسىرلىشىدىغان ئۈچ ئۆلچەملىك پىلاستىنكا قويغۇچتا ئۇيغۇر مۇزىكىلىرىنى ئاڭلاڭ.",
      en: "Listen to Uyghur music with an interactive 3D vinyl record player.",
    },
    url: "https://kuy.idirak.com/",
    icon: Disc3,
    category: { key: "culture", label: { uy: "مەدەنىيەت", en: "Culture" } },
    isNew: true,
  },
  {
    id: 92,
    name: { uy: "12 مۇقام تورى", en: "12 Muqam" },
    description: {
      uy: "ئۇيغۇر ئون ئىككى مۇقامىنى تونۇشتۇرىدىغان تور بەت.",
      en: "A site dedicated to the Uyghur Twelve Muqam.",
    },
    url: "https://muqam.idirak.com/",
    icon: Music4,
    category: { key: "culture", label: { uy: "مەدەنىيەت", en: "Culture" } },
    isNew: true,
  },
  {
    id: 93,
    name: { uy: "چۈشۈش", en: "Descent" },
    description: {
      uy: "تەڭرى تاغدىكى قىيالاردا ئۆتكۈزۈلىدىغان تېز سۈرئەتلىك مۇسابىقە ئويۇنى.",
      en: "Race down the cliffs of the Tianshan in a fast-paced Uyghur game.",
    },
    url: "https://welspit.idirak.com/",
    icon: Mountain,
    category: { key: "games", label: { uy: "ئويۇن", en: "Games" } },
    isNew: true,
  },
  {
    id: 94,
    name: { uy: "بىخەتەر قايتىش ھەرىكىتى", en: "Operation Safe Return" },
    description: {
      uy: "بىرىنچى شەخس نۇقتىسىدىن ھەربىي بازىنى تەكشۈرىدىغان ئۇيغۇرچە ئۈچ ئۆلچەملىك ئويۇن.",
      en: "Explore a military base in Mergen, a first-person 3D game in Uyghur.",
    },
    url: "https://mergen.idirak.com/",
    icon: Crosshair,
    category: { key: "games", label: { uy: "ئويۇن", en: "Games" } },
    isNew: true,
  },
  {
    id: 95,
    name: { uy: "سىياھ — زېمىن توپىلىڭى", en: "Ink — Turf Battle" },
    description: {
      uy: "تۆتكە تۆت زېمىن تالىشىش ئويۇنىدا مەيداننى بوياڭ، ئۆز سىياھىڭىزدا ئۈزۈڭ ۋە قارشى كوماندىغا جەڭ ئېلان قىلىڭ.",
      en: "Paint the arena, swim through your ink, and challenge the opposing team in Seyah, a 4-on-4 turf battle.",
    },
    url: "https://seyah.idirak.com/",
    icon: Droplets,
    category: { key: "games", label: { uy: "ئويۇن", en: "Games" } },
    isNew: true,
  },
  {
    id: 96,
    name: { uy: "سىياھ دولقۇنى", en: "Ink Wave" },
    description: {
      uy: "تۆت ئۇيغۇرچە مەيدان ۋە ئالتە پېرسوناژ بىلەن رەڭدار تۆتكە تۆت سىياھ جېڭىگە قاتنىشىپ، زېمىنغا ئىگە بولۇڭ.",
      en: "Claim territory in Seyah Purkush, a colorful 4-on-4 ink battle with four Uyghur arenas and six characters.",
    },
    url: "https://seyah-purkush.idirak.com/",
    icon: SprayCan,
    category: { key: "games", label: { uy: "ئويۇن", en: "Games" } },
    isNew: true,
  },
  {
    id: 97,
    name: { uy: "ۋەتەنگە ساياھەت", en: "Journey to the Homeland" },
    description: {
      uy: "قەدىمىي كوچىلار، بازار، مۇقام ھويلىسى ۋە ئۈزۈمزارلارنى پىيادە ياكى ھاۋادىن سەيلە قىلىپ بايقاڭ.",
      en: "Explore ancient streets, a bazaar, a Muqam courtyard, and vineyards on foot or from the air in Ziyaret.",
    },
    url: "https://ziyaret.idirak.com/",
    icon: MapPin,
    category: { key: "games", label: { uy: "ئويۇن", en: "Games" } },
    isNew: true,
  },
];
