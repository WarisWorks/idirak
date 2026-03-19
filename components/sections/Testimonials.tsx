"use client";

import { useMemo } from "react";
import Image from "next/image";
import { useLanguage } from "@/lib/i18n/context";
import { Star, Quote } from "lucide-react";

const testimonialsCopy = {
  uy: {
    title: "ئىشلەتكۈچىلەر پىكىرى",
    testimonials: [
      {
        id: 1,
        name: "ئەخمەت",
        role: "پروگراممېر",
        avatar: "/assets/notification/image-1.png",
        content:
          "ئىدراك سۇپىسى ئۇيغۇرچە AI قوراللىرى بىلەن ئىشلەشنى ناھايىتى ئاسانلاشتۇردى. ھەر كۈنى ئىشلىتىۋاتىمەن!",
        rating: 5,
      },
      {
        id: 2,
        name: "مەرياما",
        role: "ئوقۇتقۇچى",
        avatar: "/assets/notification/image-2.png",
        content:
          "بالىلارغا ئۇيغۇرچە ئۆگىتىشتە كۆپ پايدىلىنىۋاتىمەن. ئاجايىپ قوراللار!",
        rating: 5,
      },
      {
        id: 3,
        name: "ئىبراھىم",
        role: "تەتقىقاتچى",
        avatar: "/assets/notification/image-3.png",
        content:
          "OCR ۋە تەرجىمە قوراللىرى ئىلمىي خىزمىتىمگە كۆپ ياردەم بەردى. تەۋسىيە قىلىمەن.",
        rating: 5,
      },
    ],
  },
  en: {
    title: "What Users Say",
    testimonials: [
      {
        id: 1,
        name: "Ahmed",
        role: "Developer",
        avatar: "/assets/notification/image-1.png",
        content:
          "Idirak platform made working with Uyghur AI tools incredibly easy. I use it every day!",
        rating: 5,
      },
      {
        id: 2,
        name: "Maryam",
        role: "Teacher",
        avatar: "/assets/notification/image-2.png",
        content:
          "I use it extensively for teaching Uyghur to children. Amazing tools!",
        rating: 5,
      },
      {
        id: 3,
        name: "Ibrahim",
        role: "Researcher",
        avatar: "/assets/notification/image-3.png",
        content:
          "The OCR and translation tools have greatly helped my research work. Highly recommended.",
        rating: 5,
      },
    ],
  },
};

export default function Testimonials() {
  const { language, dir } = useLanguage();
  const copy = useMemo(
    () => testimonialsCopy[language] || testimonialsCopy.uy,
    [language]
  );

  return (
    <section className="py-16 lg:py-24 bg-n-8" dir={dir}>
      <div className="container">
        <h2 className="h3 text-center mb-12 text-white">{copy.title}</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {copy.testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="relative p-6 rounded-2xl bg-n-7 border border-n-6 hover:border-color-1/30 transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-color-1/20" />
              <div className="flex items-center gap-4 mb-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-white">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-n-3">{testimonial.role}</p>
                </div>
              </div>
              <div className="flex gap-1 mb-3">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              <p className="text-n-2 leading-relaxed">{testimonial.content}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
