type LogoProps = { className?: string; imageClassName?: string };
export function Logo({ className = "", imageClassName = "" }: LogoProps) {
  return <span className={`inline-flex items-center gap-2 text-foreground ${className}`}>
    <img src="/reinvent-ai-labs-logo.png" alt="" aria-hidden="true" width="36" height="36" className={`h-9 w-9 shrink-0 object-contain grayscale invert ${imageClassName}`} />
    <span className="leading-tight">ReInvent<br />AI Labs</span>
  </span>;
}
