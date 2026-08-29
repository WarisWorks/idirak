"use client";

import { useMemo } from "react";
import { MessageCircleHeart } from "lucide-react";
import StaggerTestimonials, {
  type StaggerTestimonial,
} from "@/components/ui/stagger-testimonials";
import { useLanguage } from "@/lib/i18n/context";
import abdullaAvatar from "@/public/assets/testimonials/abdulla.png";
import ahmedAvatar from "@/public/assets/testimonials/ahmed.png";
import dilnurAvatar from "@/public/assets/testimonials/dilnur.png";
import gulnarAvatar from "@/public/assets/testimonials/gulnar.png";
import ibrahimAvatar from "@/public/assets/testimonials/ibrahim.png";
import maryamAvatar from "@/public/assets/testimonials/maryam.png";
import nurmuhemmetAvatar from "@/public/assets/testimonials/nurmuhemmet.png";

type TestimonialsCopy = {
  eyebrow: string;
  title: string;
  description: string;
  hint: string;
  previous: string;
  next: string;
  region: string;
  goTo: (name: string) => string;
  testimonials: StaggerTestimonial[];
};

const testimonialAvatars = {
  abdulla: abdullaAvatar,
  ahmed: ahmedAvatar,
  dilnur: dilnurAvatar,
  gulnar: gulnarAvatar,
  ibrahim: ibrahimAvatar,
  maryam: maryamAvatar,
  nurmuhemmet: nurmuhemmetAvatar,
} as const;

const testimonialsCopy: Record<"uy" | "en", TestimonialsCopy> = {
  uy: {
    eyebrow: "ئىدراك جامائىتى",
    title: "ئىشلەتكۈچىلەر پىكىرى",
    description:
      "ئۇيغۇرچە AI قوراللىرىنى ھەر كۈنى ئىشلىتىۋاتقان ئوقۇتقۇچى، تەتقىقاتچى ۋە ئىجادىيەتچىلەرنىڭ ئاۋازى.",
    hint: "كارتىنى بېسىڭ، سۈرۈڭ ياكى ← → كۇنۇپكىسى بىلەن كۆرۈڭ.",
    previous: "ئالدىنقى پىكىر",
    next: "كېيىنكى پىكىر",
    region: "ئىشلەتكۈچىلەر پىكىرى",
    goTo: (name) => `${name} نىڭ پىكرىنى كۆرۈش`,
    testimonials: [
      {
        id: 1,
        name: "ئەخمەت",
        role: "پروگراممېر",
        avatar: testimonialAvatars.ahmed,
        rating: 5,
        quote:
          "ئىدراك سۇپىسى ئۇيغۇرچە AI قوراللىرى بىلەن ئىشلەشنى ناھايىتى ئاسانلاشتۇردى. ھەر كۈنى ئىشلىتىۋاتىمەن!",
      },
      {
        id: 2,
        name: "مەريەم",
        role: "ئوقۇتقۇچى",
        avatar: testimonialAvatars.maryam,
        rating: 5,
        quote:
          "بالىلارغا ئۇيغۇرچە ئۆگىتىشتە كۆپ پايدىلىنىۋاتىمەن. ئاجايىپ قوراللار!",
      },
      {
        id: 3,
        name: "ئىبراھىم",
        role: "تەتقىقاتچى",
        avatar: testimonialAvatars.ibrahim,
        rating: 5,
        quote:
          "OCR ۋە تەرجىمە قوراللىرى ئىلمىي خىزمىتىمگە كۆپ ياردەم بەردى. تەۋسىيە قىلىمەن.",
      },
      {
        id: 4,
        name: "دىلنۇر",
        role: "ئوقۇغۇچى",
        avatar: testimonialAvatars.dilnur,
        rating: 5,
        quote:
          "دەرس تەييارلىقىمدا ئۇيغۇرچە سوئال-جاۋاب قورالى ۋاقتىمنى يېرىمغا قىسقارتتى.",
      },
      {
        id: 5,
        name: "ئابدۇللا",
        role: "تەرجىمان",
        avatar: testimonialAvatars.abdulla,
        rating: 5,
        quote:
          "تېكىست، ئاۋاز ۋە رەسىم قوراللىرىنىڭ بىر سۇپىدا يىغىلىشى ئىش ئۇسۇلۇمنى تولۇق ئۆزگەرتتى.",
      },
      {
        id: 6,
        name: "گۈلنار",
        role: "لايىھىلىگۈچى",
        avatar: testimonialAvatars.gulnar,
        rating: 5,
        quote:
          "ئۇيغۇرچە خەت نۇسخىسى ۋە RTL قوللىشى بەك پۇختا ئىشلەنگەن ــ تەپسىلاتلارغا كۆڭۈل بۆلۈنگەن.",
      },
      {
        id: 7,
        name: "نۇرمۇھەممەت",
        role: "ئاتا-ئانا",
        avatar: testimonialAvatars.nurmuhemmet,
        rating: 5,
        quote:
          "بالىلىرىم ئانا تىلىنى ئۆگىنىشكە قىزىقىپ قالدى. بۇنداق سۇپىنى ئۇزۇندىن بېرى كۈتكەنىدۇق.",
      },
    ],
  },
  en: {
    eyebrow: "Idirak community",
    title: "What Users Say",
    description:
      "Voices from the teachers, researchers, and makers working with Uyghur AI tools every day.",
    hint: "Click a card, swipe, or use ← → to browse.",
    previous: "Previous testimonial",
    next: "Next testimonial",
    region: "Testimonials",
    goTo: (name) => `Show the testimonial from ${name}`,
    testimonials: [
      {
        id: 1,
        name: "Ahmed",
        role: "Developer",
        avatar: testimonialAvatars.ahmed,
        rating: 5,
        quote:
          "Idirak made working with Uyghur AI tools incredibly easy. I use it every single day.",
      },
      {
        id: 2,
        name: "Maryam",
        role: "Teacher",
        avatar: testimonialAvatars.maryam,
        rating: 5,
        quote:
          "I use it constantly for teaching Uyghur to children. The tools are genuinely amazing.",
      },
      {
        id: 3,
        name: "Ibrahim",
        role: "Researcher",
        avatar: testimonialAvatars.ibrahim,
        rating: 5,
        quote:
          "The OCR and translation tools have massively helped my research work. Highly recommended.",
      },
      {
        id: 4,
        name: "Dilnur",
        role: "Student",
        avatar: testimonialAvatars.dilnur,
        rating: 5,
        quote:
          "The Uyghur Q&A tool cut my study prep time in half. I can finally work in my own language.",
      },
      {
        id: 5,
        name: "Abdulla",
        role: "Translator",
        avatar: testimonialAvatars.abdulla,
        rating: 5,
        quote:
          "Having text, voice, and image tools gathered in one place completely changed how I work.",
      },
      {
        id: 6,
        name: "Gulnar",
        role: "Designer",
        avatar: testimonialAvatars.gulnar,
        rating: 5,
        quote:
          "The Uyghur typography and RTL support are properly built — someone clearly cared about the details.",
      },
      {
        id: 7,
        name: "Nurmuhemmet",
        role: "Parent",
        avatar: testimonialAvatars.nurmuhemmet,
        rating: 5,
        quote:
          "My kids actually got curious about their mother tongue. We waited a long time for a platform like this.",
      },
    ],
  },
};

export default function Testimonials() {
  const { language, dir } = useLanguage();
  const copy = useMemo(
    () => testimonialsCopy[language] ?? testimonialsCopy.uy,
    [language],
  );

  return (
    <section
      id="testimonials"
      className="v2-testimonials-section"
      dir={dir}
      aria-labelledby="testimonials-title"
    >
      <div aria-hidden="true" className="v2-atlas-field" />
      <div className="container">
        <header className="mx-auto max-w-3xl text-center">
          <span className="v2-eyebrow">
            <MessageCircleHeart aria-hidden="true" className="h-4 w-4" />
            {copy.eyebrow}
          </span>
          <h2 id="testimonials-title" className="v2-section-title mx-auto mt-6">
            {copy.title}
          </h2>
          <p className="v2-section-copy mx-auto mt-5">{copy.description}</p>
        </header>

        <div className="mt-12">
          <StaggerTestimonials
            testimonials={copy.testimonials}
            dir={dir}
            labels={{
              previous: copy.previous,
              next: copy.next,
              region: copy.region,
              goTo: copy.goTo,
            }}
          />
        </div>

        <p className="mt-6 text-center text-xs text-n-4">{copy.hint}</p>
      </div>
    </section>
  );
}
