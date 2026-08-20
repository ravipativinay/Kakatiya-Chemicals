import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
}

export function Logo({ className, showText = true, size = "md" }: LogoProps) {
  const sizes = {
    sm: { icon: 32, text: "text-lg" },
    md: { icon: 40, text: "text-xl" },
    lg: { icon: 56, text: "text-2xl" },
  };

  const s = sizes[size];

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <svg
        width={s.icon}
        height={s.icon}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2d8f7e" />
            <stop offset="100%" stopColor="#1e5c53" />
          </linearGradient>
          <linearGradient id="bondGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>
        </defs>
        <circle cx="24" cy="24" r="22" fill="url(#logoGrad)" />
        <circle cx="24" cy="14" r="5" fill="white" opacity="0.95" />
        <circle cx="14" cy="28" r="4.5" fill="white" opacity="0.9" />
        <circle cx="34" cy="28" r="4.5" fill="white" opacity="0.9" />
        <circle cx="24" cy="36" r="3.5" fill="#fbbf24" opacity="0.95" />
        <line x1="24" y1="19" x2="17" y2="24.5" stroke="url(#bondGrad)" strokeWidth="2" strokeLinecap="round" />
        <line x1="24" y1="19" x2="31" y2="24.5" stroke="url(#bondGrad)" strokeWidth="2" strokeLinecap="round" />
        <line x1="17" y1="31.5" x2="24" y2="33" stroke="url(#bondGrad)" strokeWidth="2" strokeLinecap="round" />
        <line x1="31" y1="31.5" x2="24" y2="33" stroke="url(#bondGrad)" strokeWidth="2" strokeLinecap="round" />
      </svg>
      {showText && (
        <div className="flex flex-col leading-tight">
          <span className={cn("font-display font-bold text-slate-900", s.text)}>
            Kakatiya
          </span>
          <span className="text-xs font-semibold uppercase tracking-widest text-brand-600">
            Chemicals
          </span>
        </div>
      )}
    </div>
  );
}
