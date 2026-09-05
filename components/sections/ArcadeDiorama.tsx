import { useId } from "react";
import styles from "./ArcadeDiorama.module.css";

/** A decorative, resolution-independent arcade scene; the enclosing card owns interaction. */
export default function ArcadeDiorama() {
  const id = `arcade-${useId().replace(/:/g, "")}`;
  const paint = (name: string) => `url(#${id}-${name})`;

  return (
    <div className={styles.diorama} aria-hidden="true">
      <div className={styles.parallax}>
        <svg
          className={styles.scene}
          viewBox="0 0 720 430"
          fill="none"
          focusable="false"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id={`${id}-halo`}>
              <stop stopColor="#925BFF" stopOpacity=".35" />
              <stop offset=".56" stopColor="#7639EA" stopOpacity=".11" />
              <stop offset="1" stopColor="#7639EA" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`${id}-floor`}>
              <stop stopColor="#B77AFF" stopOpacity=".42" />
              <stop offset=".56" stopColor="#7433DA" stopOpacity=".16" />
              <stop offset="1" stopColor="#7433DA" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${id}-orbit`} x1="166" y1="242" x2="570" y2="356" gradientUnits="userSpaceOnUse">
              <stop stopColor="#64E8FF" stopOpacity=".9" />
              <stop offset=".45" stopColor="#A68AFF" stopOpacity=".14" />
              <stop offset="1" stopColor="#B061FF" stopOpacity=".75" />
            </linearGradient>
            <linearGradient id={`${id}-platform-side`} x1="360" y1="287" x2="360" y2="358" gradientUnits="userSpaceOnUse">
              <stop stopColor="#55318C" />
              <stop offset=".45" stopColor="#251447" />
              <stop offset="1" stopColor="#100D29" />
            </linearGradient>
            <linearGradient id={`${id}-platform-top`} x1="257" y1="259" x2="420" y2="354" gradientUnits="userSpaceOnUse">
              <stop stopColor="#3C295E" />
              <stop offset=".5" stopColor="#231638" />
              <stop offset="1" stopColor="#412566" />
            </linearGradient>
            <linearGradient id={`${id}-shell-edge`} x1="45" y1="43" x2="322" y2="245" gradientUnits="userSpaceOnUse">
              <stop stopColor="#A68AEF" />
              <stop offset=".3" stopColor="#6944B7" />
              <stop offset=".56" stopColor="#452475" />
              <stop offset=".85" stopColor="#241443" />
              <stop offset="1" stopColor="#6B45A9" />
            </linearGradient>
            <linearGradient id={`${id}-shell`} x1="101" y1="25" x2="219" y2="223" gradientUnits="userSpaceOnUse">
              <stop stopColor="#C0A0FF" />
              <stop offset=".25" stopColor="#A682F3" />
              <stop offset=".62" stopColor="#7E53CD" />
              <stop offset="1" stopColor="#5B3894" />
            </linearGradient>
            <linearGradient id={`${id}-rim`} x1="100" y1="31" x2="267" y2="218" gradientUnits="userSpaceOnUse">
              <stop stopColor="#EEE3FF" stopOpacity=".95" />
              <stop offset=".48" stopColor="#CDB1FF" stopOpacity=".34" />
              <stop offset="1" stopColor="#B18CF1" stopOpacity=".18" />
            </linearGradient>
            <linearGradient id={`${id}-shoulder`} x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#746391" />
              <stop offset="1" stopColor="#252036" />
            </linearGradient>
            <linearGradient id={`${id}-dark`} x1="0" y1="0" x2=".8" y2="1">
              <stop stopColor="#504260" />
              <stop offset="1" stopColor="#171323" />
            </linearGradient>
            <linearGradient id={`${id}-pad`} x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#1C1730" />
              <stop offset="1" stopColor="#453054" />
            </linearGradient>
            <linearGradient id={`${id}-cyan`} x1="0" y1="0" x2=".5" y2="1">
              <stop stopColor="#B7FFFA" />
              <stop offset=".3" stopColor="#55F3EA" />
              <stop offset="1" stopColor="#08A8B6" />
            </linearGradient>
            <linearGradient id={`${id}-pink`} x1="0" y1="0" x2=".5" y2="1">
              <stop stopColor="#FFE1FD" />
              <stop offset=".3" stopColor="#FF87D8" />
              <stop offset="1" stopColor="#D53DA3" />
            </linearGradient>
            <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#FFF2AD" />
              <stop offset=".32" stopColor="#FFDF60" />
              <stop offset=".66" stopColor="#F9B822" />
              <stop offset="1" stopColor="#D78316" />
            </linearGradient>
            <linearGradient id={`${id}-gold-edge`} x1="0" y1="0" x2="1" y2=".5">
              <stop stopColor="#FFDD5B" />
              <stop offset=".55" stopColor="#A65D11" />
              <stop offset="1" stopColor="#E7A620" />
            </linearGradient>
            <linearGradient id={`${id}-cube-top`} x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#9CFAED" />
              <stop offset="1" stopColor="#38BDBD" />
            </linearGradient>
            <linearGradient id={`${id}-cube-pink`} x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#F3B1FF" />
              <stop offset="1" stopColor="#AA61E8" />
            </linearGradient>
            <filter id={`${id}-glow`} x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="4" />
            </filter>
            <filter id={`${id}-shadow`} x="-30%" y="-30%" width="170%" height="180%">
              <feDropShadow dx="4" dy="22" stdDeviation="15" floodColor="#070514" floodOpacity=".6" />
            </filter>
            <g id={`${id}-coin`}>
              <ellipse cx="5" cy="3" rx="23" ry="29" fill={paint("gold-edge")} />
              <path d="M11 -22 17 -18M17 -10 23 -7M19 3 26 5M16 15 23 16M10 25 16 25" stroke="#784713" strokeWidth="1.5" opacity=".55" />
              <ellipse rx="23" ry="29" fill={paint("gold")} stroke="#FFECA4" strokeWidth="1.4" />
              <ellipse rx="17" ry="22" stroke="#AB680F" strokeOpacity=".45" strokeWidth="1.5" />
              <path d="m0 -13 4 8 8 1-6 7 1 10-7-5-7 5 1-10-6-7 8-1Z" fill="#BA7711" opacity=".75" />
              <path d="m0 -14 4 8 8 1-6 7 1 10-7-5-7 5 1-10-6-7 8-1Z" fill="#FFE993" />
              <path d="M-17 -6c0-8 5-15 10-17" stroke="#FFF7CF" strokeWidth="2" strokeLinecap="round" />
            </g>
            <g id={`${id}-spark`} fill="currentColor">
              <path d="M0-10 2.5-2.5 10 0 2.5 2.5 0 10-2.5 2.5-10 0-2.5-2.5Z" />
            </g>
          </defs>

          <ellipse className={styles.halo} cx="363" cy="201" rx="302" ry="196" fill={paint("halo")} />
          <g stroke="#BB9AFB" strokeOpacity=".2">
            <path d="m148 158 42-43 43 12M518 95l40 35 36-5M152 281l28 30M559 236l36 19 29-19" strokeDasharray="2 7" />
            <circle cx="148" cy="158" r="3" fill="#A59AFF" />
            <circle cx="594" cy="125" r="3" fill="#A59AFF" />
            <circle cx="624" cy="236" r="3" fill="#68E7E7" />
          </g>

          <g>
            <ellipse cx="360" cy="340" rx="230" ry="46" fill={paint("floor")} />
            <ellipse cx="360" cy="310" rx="205" ry="65" stroke={paint("orbit")} strokeWidth="1" strokeDasharray="3 10" />
            <ellipse cx="360" cy="310" rx="184" ry="56" stroke={paint("orbit")} strokeWidth="1" />
            <path d="M220 303v15c0 24 63 44 140 44s140-20 140-44v-15Z" fill={paint("platform-side")} stroke="#B283FF" strokeOpacity=".22" />
            <ellipse cx="360" cy="303" rx="140" ry="44" fill={paint("platform-top")} stroke="#A175D7" strokeOpacity=".65" />
            <ellipse cx="360" cy="301" rx="126" ry="35" stroke="#CF9DFF" strokeOpacity=".22" />
            <path d="M236 329c26 15 70 24 124 24 57 0 104-11 129-27" stroke="#A37AFF" strokeWidth="2" strokeLinecap="round" filter={paint("glow")} />
            <path d="M236 329c26 15 70 24 124 24 57 0 104-11 129-27" stroke="#A37AFF" strokeWidth="1.5" strokeLinecap="round" />
            <path d="m280 297 80-22 80 22-80 23Z" stroke="#B392F5" strokeOpacity=".11" />
            <ellipse className={styles.controllerShadow} cx="359" cy="298" rx="99" ry="24" fill="#0B0716" opacity=".4" />
          </g>

          <g className={styles.rearCube}>
            <g transform="translate(525 220) rotate(10)">
              <path d="m0-22 24 13v27L0 32-24 18V-9Z" fill="#244761" />
              <path d="m0-22 24 13L0 5-24-9Z" fill={paint("cube-top")} />
              <path d="M0 5 24-9v27L0 32Z" fill="#237F88" />
              <path d="m0 5-24-14v27L0 32Z" fill="#38AFB1" />
              <path d="m-22-8 22 12L22-8M0 5v25" stroke="#B0FFFF" strokeOpacity=".4" />
            </g>
          </g>

          <g className={styles.coinOne}>
            <use href={`#${id}-coin`} transform="translate(205 111) rotate(-24) scale(1.12)" />
          </g>
          <g className={styles.coinTwo}>
            <use href={`#${id}-coin`} transform="translate(523 112) rotate(24) scale(.86)" />
          </g>

          <g className={styles.controller}>
            <g transform="translate(186 87) rotate(-12 180 110)" filter={paint("shadow")}>
              <path d="M68 48V35c0-8 8-13 22-13h34c11 0 16 7 16 14v16M221 48V35c0-8 7-13 20-13h29c14 0 22 6 22 16v18" fill={paint("shoulder")} stroke="#A091BA" strokeWidth="1.5" />
              <path d="M92 43c-24 0-39 17-48 45L13 185c-11 35-2 58 23 62 19 3 37-18 62-51 8-10 19-16 31-16h99c12 0 22 7 30 17 23 30 43 52 61 48 26-6 34-29 24-62l-31-96c-9-27-22-44-48-44Z" fill={paint("shell-edge")} stroke="#4A2F76" strokeWidth="1.5" />
              <path d="M92 32c-24 0-39 17-48 45L13 174c-11 35-2 58 23 62 19 3 37-18 62-51 8-10 19-16 31-16h99c12 0 22 7 30 17 23 30 43 52 61 48 26-6 34-29 24-62l-31-96c-9-27-22-44-48-44Z" fill={paint("shell")} stroke={paint("rim")} strokeWidth="2" />
              <path d="M58 64c7-16 20-25 35-25h169c17 0 29 9 37 27" stroke="#E4D3FF" strokeOpacity=".54" strokeWidth="3" strokeLinecap="round" />
              <path d="M23 185c-4 18 0 32 13 35M329 184c3 16-1 28-11 33" stroke="#D6B4FF" strokeOpacity=".2" strokeWidth="3" strokeLinecap="round" />
              <path d="m51 136-20 61M302 137l20 57" stroke="#4D2C7A" strokeOpacity=".28" strokeWidth="3" strokeLinecap="round" />

              <rect x="136" y="54" width="85" height="51" rx="12" fill="#54377D" stroke="#C1A0F0" strokeOpacity=".55" />
              <rect x="140" y="57" width="77" height="44" rx="9" fill={paint("pad")} />
              <path d="m165 81 8-8 8 8-8 8Zm20-8 8 8-8 8" stroke="#BBA0E8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M159 110h39" stroke="#66FAF0" strokeWidth="2.5" strokeLinecap="round" filter={paint("glow")} />
              <path d="M159 110h39" stroke="#99FFF7" strokeWidth="1.6" strokeLinecap="round" />

              <circle cx="86" cy="97" r="32" fill="#6A439F" stroke="#D5B4FF" strokeOpacity=".35" />
              <path d="M79 74h14v15h15v16H93v15H79v-15H64V89h15Z" fill="#21182F" transform="translate(1 4)" />
              <path d="M79 73h14v15h15v16H93v15H79v-15H64V88h15Z" fill={paint("dark")} stroke="#786A87" strokeWidth="1.2" strokeLinejoin="round" />
              <path d="m82 80 4-3 4 3M71 92l-3 4 3 4M101 92l3 4-3 4m-22 9 4 3 4-3" stroke="#928599" strokeWidth="1" strokeLinecap="round" />
              <circle cx="86" cy="96" r="4" fill="#272033" />

              <g>
                <circle cx="271" cy="75" r="13" fill="#432552" />
                <circle cx="271" cy="71" r="12" fill={paint("cyan")} stroke="#BFFAF0" strokeWidth="1" />
                <path d="m271 65-4 8h8Z" stroke="#136C75" strokeWidth="1.5" strokeLinejoin="round" />
                <circle cx="293" cy="97" r="13" fill="#692346" />
                <circle cx="293" cy="93" r="12" fill={paint("pink")} stroke="#FFCBEF" strokeWidth="1" />
                <circle cx="293" cy="93" r="4.5" stroke="#AA2D7C" strokeWidth="1.5" />
                <circle cx="249" cy="97" r="13" fill="#432552" />
                <circle cx="249" cy="93" r="12" fill={paint("pink")} stroke="#FFCBEF" strokeWidth="1" />
                <rect x="245" y="89" width="8" height="8" rx="1" stroke="#A83482" strokeWidth="1.4" />
                <circle cx="271" cy="119" r="13" fill="#214351" />
                <circle cx="271" cy="115" r="12" fill={paint("cyan")} stroke="#BFFAF0" strokeWidth="1" />
                <path d="m267 111 8 8m0-8-8 8" stroke="#16757D" strokeWidth="1.5" strokeLinecap="round" />
              </g>

              <g>
                <ellipse cx="128" cy="142" rx="25" ry="23" fill="#4C2E76" stroke="#C299FF" strokeOpacity=".6" />
                <ellipse cx="128" cy="140" rx="19" ry="18" fill="#24192F" />
                <ellipse cx="128" cy="134" rx="20" ry="18" fill={paint("dark")} stroke="#766382" strokeWidth="1.5" />
                <ellipse cx="128" cy="133" rx="14" ry="12" stroke="#94809F" strokeOpacity=".5" strokeWidth="1.2" />
                <path d="M113 131c1-6 8-12 15-12" stroke="#B09BBE" strokeOpacity=".5" strokeWidth="1.5" strokeLinecap="round" />
                <ellipse cx="229" cy="142" rx="25" ry="23" fill="#4C2E76" stroke="#C299FF" strokeOpacity=".6" />
                <ellipse cx="229" cy="140" rx="19" ry="18" fill="#24192F" />
                <ellipse cx="229" cy="134" rx="20" ry="18" fill={paint("dark")} stroke="#766382" strokeWidth="1.5" />
                <ellipse cx="229" cy="133" rx="14" ry="12" stroke="#94809F" strokeOpacity=".5" strokeWidth="1.2" />
                <path d="M214 131c1-6 8-12 15-12" stroke="#B09BBE" strokeOpacity=".5" strokeWidth="1.5" strokeLinecap="round" />
              </g>
              <circle cx="178" cy="140" r="9" fill="#5D3D86" stroke="#BA95EC" strokeOpacity=".45" />
              <path d="M178 135v5m-3-3a4 4 0 1 0 6 0" stroke="#D1B0FF" strokeWidth="1.4" strokeLinecap="round" />
              <g fill="#49306B" opacity=".65">
                {[165, 172, 179, 186, 193].map((x) => <circle key={x} cx={x} cy="122" r="1.3" />)}
              </g>
            </g>
          </g>

          <g className={styles.frontCube}>
            <g transform="translate(187 263) rotate(-13)">
              <path d="m0-25 27 15v30L0 36-27 20v-30Z" fill="#793F9E" />
              <path d="m0-25 27 15L0 6-27-10Z" fill={paint("cube-pink")} />
              <path d="M0 6 27-10v30L0 36Z" fill="#713CAB" />
              <path d="m0 6-27-16v30L0 36Z" fill="#AA69D7" />
              <path d="m-25-15 8 5 8-5-8-5Zm16 9 8 5 8-5-8-5Zm16-9 8 5 8-5-8-5Z" fill="#F3D3FF" opacity=".52" />
              <path d="m-25-9 25 14L25-9M0 6v28" stroke="#E3A8FF" strokeOpacity=".6" />
            </g>
          </g>
          <g className={styles.coinThree}>
            <use href={`#${id}-coin`} transform="translate(547 279) rotate(25) scale(1.02)" />
          </g>

          <g className={styles.sparkles}>
            <use href={`#${id}-spark`} transform="translate(160 203) scale(.7)" color="#87F9F3" />
            <use href={`#${id}-spark`} transform="translate(570 174) scale(.9)" color="#DAC0FF" />
            <use href={`#${id}-spark`} transform="translate(476 58) scale(.58)" color="#FFD66E" />
            <use href={`#${id}-spark`} transform="translate(250 322) scale(.45)" color="#D5B1FF" />
            <circle cx="254" cy="77" r="2.5" fill="#B697FF" />
            <circle cx="497" cy="326" r="2" fill="#71EEE7" />
            <circle cx="132" cy="235" r="2" fill="#D6BCFF" />
          </g>
        </svg>
      </div>
    </div>
  );
}
