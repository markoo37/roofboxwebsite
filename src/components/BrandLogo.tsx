/**
 * The Napfény tetőbox logo, painted in the current text colour (CSS mask,
 * see `.brand-logo`), so it follows any palette or bar tone.
 */
export function BrandLogo({ className = "" }: { className?: string }) {
  return <span role="img" aria-label="Napfény tetőbox" className={`brand-logo ${className}`} />;
}
