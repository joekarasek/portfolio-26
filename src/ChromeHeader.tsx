import { useLenis } from "lenis/react";

const CHROME_OFFSET = -56;

type ChromeHeaderProps = {
  onNavigate?: (targetId: string) => void;
};

export function ChromeHeader({ onNavigate }: ChromeHeaderProps) {
  const lenis = useLenis();

  const scrollTo = (targetId: string) => {
    onNavigate?.(targetId);
    const target = document.getElementById(targetId);
    if (!target) return;

    if (lenis) {
      lenis.scrollTo(target, { offset: CHROME_OFFSET });
      return;
    }

    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="chrome">
      <div className="chrome__inner">
        <button className="chrome__name" type="button" onClick={() => scrollTo("top")}>
          Joseph Karasek
        </button>
        <button className="chrome__cta" type="button" onClick={() => scrollTo("contact")}>
          Let&apos;s talk
        </button>
      </div>
    </header>
  );
}
