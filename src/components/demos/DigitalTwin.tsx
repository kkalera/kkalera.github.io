import { useEffect, useRef } from "react";
import type { PortDemo } from "../../vendor/portscape/portscape-embed";

// The 3D terminal is portscape (three.js), vendored as one prebuilt bundle in
// src/vendor/portscape/ with its data in public/portscape/. To update both, in
// the portscape repo run:
//   npm run build -w @portscape/embed
//   npm run export -w @portscape/embed -- ../kkalera.github.io/src/vendor/portscape ../kkalera.github.io/public/portscape
// The bundle is imported lazily so three.js only loads on this page.

export default function DigitalTwin() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let demo: PortDemo | undefined;
    let cancelled = false;
    import("../../vendor/portscape/portscape-embed.js")
      .then(({ mountPortDemo }) =>
        mountPortDemo(ref.current!, {
          baseUrl: import.meta.env.BASE_URL + "portscape/zeebrugge",
          preset: "Container terminal",
          presets: ["Container terminal", "Quay close-up", "Outer harbour", "Port overview"],
          startAt: 3600, // 07:00 — daylight, cranes busy (the replay runs 06:00–10:00)
          speed: 30,
        }),
      )
      .then((d) => {
        if (cancelled) d.dispose();
        else demo = d;
      })
      .catch((e) => console.error(e));
    return () => {
      cancelled = true;
      demo?.dispose();
    };
  }, []);

  return (
    <div
      ref={ref}
      className="h-[min(78vh,820px)] min-h-[460px] w-full overflow-hidden rounded-xl border border-[var(--color-border-solid)] bg-[var(--color-surface)]"
    />
  );
}
