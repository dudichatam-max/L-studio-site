import { Link } from "wouter";
import { picture } from "@/lib/images";
import settings from "@content/general/settings.json";

type SiteLogoProps = {
  compact?: boolean;
};

export default function SiteLogo({ compact = false }: SiteLogoProps) {
  return (
    <Link href="/" className={`site-logo${compact ? " site-logo--compact" : ""}`} aria-label="L Studio, דף הבית">
      <span className="site-logo__mark">
        <img src={picture(settings.logo).src} alt="" width={30} height={30} />
      </span>
      <span className="site-logo__type">
        <strong>L Studio</strong>
        {!compact && <small>{settings.logoTagline}</small>}
      </span>
    </Link>
  );
}
