import Image from "next/image";

type Props = {
  photo?: string;
  tone?: "paper" | "mist" | "navy";
  photoOpacity?: "low" | "medium" | "high";
  priority?: boolean;
  className?: string;
};

const photoOpacityClass = {
  low: "opacity-20",
  medium: "opacity-35",
  high: "opacity-50",
};

const toneClass = {
  paper: "atmosphere-paper",
  mist: "atmosphere-mist",
  navy: "atmosphere-navy",
};

export default function AtmosphereBackdrop({
  photo,
  tone = "paper",
  photoOpacity = "low",
  priority = false,
  className = "",
}: Props) {
  const isNavy = tone === "navy";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${toneClass[tone]} ${className}`}
    >
      {photo && (
        <>
          <Image
            src={photo}
            alt=""
            fill
            priority={priority}
            sizes="100vw"
            className={`object-cover ${photoOpacityClass[photoOpacity]}`}
          />
          <div
            className={`absolute inset-0 ${
              isNavy
                ? "bg-gradient-to-br from-[#0d1b2a]/95 via-[#0d1b2a]/80 to-[#0d1b2a]/55"
                : "bg-gradient-to-br from-[#f5f6f8]/90 via-[#f5f6f8]/75 to-[#f5f6f8]/55"
            }`}
          />
        </>
      )}

      <svg
        className={`absolute inset-0 h-full w-full opacity-[0.14] ${
          isNavy ? "text-[#93c5fd]" : "text-[#3b82f6]"
        }`}
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M-80 760C120 680 240 720 380 600C520 480 600 320 760 370C920 420 980 620 1160 520C1300 440 1380 250 1520 220"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="M-40 900C180 800 320 840 460 700C600 560 700 460 860 520C1020 580 1100 760 1260 690C1380 638 1430 520 1520 480"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.55"
        />
        <circle cx="760" cy="370" r="3.5" fill="var(--gold)" />
        <circle cx="1160" cy="520" r="3" fill="var(--gold)" />
      </svg>
    </div>
  );
}
