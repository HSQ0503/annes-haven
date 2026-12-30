import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export function Brand({ onClick, logo = site.logo, tagline = site.tagline }: { onClick?: () => void; logo?: string; tagline?: string }) {
  return (
    <Link
      href="/"
      className="brand"
      aria-label={`${site.name}, home`}
      onClick={onClick}
    >
      <Image
        src={logo}
        alt="Anne's Haven logo"
        width={58}
        height={58}
        priority
      />
      <span>
        <span className="bt">
          {site.name}
          <span className="c3">501(c)(3)</span>
        </span>
        <span className="bs">{tagline}</span>
      </span>
    </Link>
  );
}
