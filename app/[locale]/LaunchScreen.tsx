import "./launch.css";

const devices = [
  [320, 568, 2],
  [375, 667, 2],
  [414, 736, 3],
  [375, 812, 3],
  [414, 896, 2],
  [414, 896, 3],
  [390, 844, 3],
  [428, 926, 3],
  [393, 852, 3],
  [430, 932, 3],
  [402, 874, 3],
  [420, 912, 3],
  [440, 956, 3],
] as const;

// iOS selects an exact physical-pixel image for each orientation.
export function StartupImages() {
  return devices.flatMap(([w, h, scale]) =>
    (["portrait", "landscape"] as const).map((orientation) => {
      const [x, y] = orientation === "portrait" ? [w, h] : [h, w];
      const href = `/launch/${x * scale}x${y * scale}.png`;
      return (
        <link
          key={href}
          rel="apple-touch-startup-image"
          href={href}
          media={`(device-width: ${w}px) and (device-height: ${h}px) and (-webkit-device-pixel-ratio: ${scale}) and (orientation: ${orientation})`}
        />
      );
    }),
  );
}

const launch = `// Only play on a fresh home-screen launch. Skip reloads and history navigation.
(function () {
  const installed = navigator.standalone || matchMedia('(display-mode: standalone), (display-mode: window-controls-overlay)').matches;
  if (!installed || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const nav = performance.getEntriesByType('navigation')[0];
  if ((nav && nav.type !== 'navigate') || document.referrer.startsWith(location.origin + '/')) return;
  const screen = document.getElementById('idirak-launch');
  if (!screen) return;
  function finish() { screen.hidden = true; }
  screen.hidden = false;
  screen.addEventListener('animationend', function (e) {
    if (e.target === screen) finish();
  });
  addEventListener('pagehide', finish, { once: true });
  setTimeout(finish, 2300);
})();`;

export function LaunchScreen() {
  return (
    <div id="idirak-launch" dir="ltr" aria-hidden="true" hidden suppressHydrationWarning>
      <span className="il-scene">
        <span className="il-field"></span>
        <span className="il-ring"></span>
        <span className="il-mark"></span>
        <span className="il-title" lang="en" dir="ltr">
          Idirak
          <span className="il-pulse"><i></i><i></i><i></i><i></i><i></i></span>
        </span>
      </span>
      <script dangerouslySetInnerHTML={{ __html: launch }} />
    </div>
  );
}
