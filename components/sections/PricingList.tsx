"use client";

import { useMemo } from "react";
import Image from "next/image";
import { check, integrations } from "@/lib/constants";
import Button from "@/components/ui/Button";
import { useLanguage } from "@/lib/i18n/context";

const PricingList: React.FC = () => {
  const { language } = useLanguage();
  const plans = useMemo(
    () => integrations[language] || integrations.uy,
    [language]
  );
  const dir = language === "uy" ? "rtl" : "ltr";

  return (
    <div className="flex gap-[1rem] max-lg:flex-wrap">
      {plans.map((item) => (
        <div
          key={item.id}
          className="w-[19rem] max-lg:w-full h-full px-6 bg-n-8 border border-n-6 rounded-[2rem] lg:w-auto even:py-14 odd:py-8 odd:my-4 [&>h4]:first:text-color-2 [&>h4]:even:text-color-1 [&>h4]:last:text-color-3"
          dir={dir}
        >
          <h4 className="h4 mb-4">{item.title}</h4>
          <p className="body-2 min-h-[4rem] mb-3 text-n-1/50">
            {item.description}
          </p>
          <div className="flex items-center justify-center h-[5.5rem] mb-6">
            {item.icon && (
              <div className="flex items-center justify-center w-20 h-20 rounded-2xl bg-n-7 border border-n-6">
                <Image
                  src={item.icon}
                  width={item.iconSize || 48}
                  height={item.iconSize || 48}
                  alt={item.title}
                  className="object-contain"
                />
              </div>
            )}
          </div>

          <Button className="w-full mb-6" href={item.ctaUrl} white>
            {item.ctaLabel}
          </Button>
          <ul>
            {item.features.map((feature, index) => (
              <li
                key={index}
                className="flex items-start py-5 border-t border-n-6"
              >
                <Image
                  className="ml-4"
                  src={check}
                  width={24}
                  height={24}
                  alt="Check"
                />
                <p className="body-2">{feature}</p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default PricingList;
