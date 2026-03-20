"use client";

import Image from "next/image";
import { notification1, notificationImages } from "@/lib/constants";
import { useLanguage } from "@/lib/i18n/context";

const messages = {
  uy: "ئۈچ مىنۇت بۇرۇن",
  en: "3 minutes ago",
};

interface NotificationProps {
  className?: string;
  title: string;
}

const Notification: React.FC<NotificationProps> = ({ className, title }) => {
  const { language } = useLanguage();
  const timeCopy = messages[language] || messages.uy;
  const dir = language === "uy" ? "rtl" : "ltr";

  return (
    <div
      className={`${className || ""} flex items-center p-4 pr-6 bg-n-9/40 backdrop-blur border border-n-1/10 rounded-2xl gap-5`}
      dir={dir}
    >
      <Image
        src={notification1}
        width={62}
        height={62}
        alt="image"
        className="rounded-xl"
        style={{ width: "auto", height: "auto" }}
      />
      <div className="flex-1">
        <h6 className="mb-1 font-semibold text-base">{title}</h6>
        <div className="flex items-center justify-between">
          <div className="body-2 text-n-13">{timeCopy}</div>
          <ul className="flex -m-0.5">
            {notificationImages.map((item, index) => (
              <li
                key={index}
                className="flex w-7 h-6 border-2 border-n-12 rounded-full overflow-hidden"
              >
                <Image
                  src={item}
                  className={`w-full ${index === 1 ? "float-animate scale-75" : ""} ${index === 2 ? "pulse-glow" : ""}`}
                  width={20}
                  height={20}
                  alt="item"
                  style={{ width: "auto", height: "auto" }}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Notification;
