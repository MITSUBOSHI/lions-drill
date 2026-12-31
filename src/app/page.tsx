import Link from "next/link";
import Image from "next/image";
import Logo from "./logo.png";
import { navItems } from "@/constants/navigation";
import Ruby from "@/components/common/Ruby";
import { TEAM } from "@/config/team";

export default function Home() {
  const drill = navItems.find((item) => item.href.startsWith("/number-drill/"));
  const otherFeatures = navItems.filter((item) => item !== drill);

  return (
    <div className="home-shell">
      <header className="home-heading">
        <Image
          src={Logo.src}
          width={80}
          height={80}
          alt={TEAM.logo.alt}
          priority
          className="home-logo"
        />
        <div>
          <h1>{TEAM.name}</h1>
          <p>
            {TEAM.subtitleSegments.map((segment, index) =>
              segment.reading ? (
                <Ruby key={index} reading={segment.reading}>
                  {segment.text}
                </Ruby>
              ) : (
                <span key={index}>{segment.text}</span>
              ),
            )}
          </p>
        </div>
      </header>

      {drill && (
        <Link href={drill.href} className="home-drill">
          <div>
            <h2>
              <Ruby reading={drill.titleReading}>{drill.title}</Ruby>
            </h2>
            <p>
              <Ruby reading={drill.descReading}>{drill.description}</Ruby>
            </p>
          </div>
          <span className="home-drill-action">
            <Ruby reading="はじめる">はじめる</Ruby>
            <span aria-hidden="true">→</span>
          </span>
        </Link>
      )}

      <section className="home-menu" aria-labelledby="menu-title">
        <h2 id="menu-title">
          <Ruby reading="めにゅー">メニュー</Ruby>
        </h2>
        <ul className="home-menu-list">
          {otherFeatures.map((feature) => (
            <li key={feature.href}>
              <Link href={feature.href} className="home-menu-link">
                <div>
                  <h3>
                    <Ruby reading={feature.titleReading}>{feature.title}</Ruby>
                  </h3>
                  <p>
                    <Ruby reading={feature.descReading}>
                      {feature.description}
                    </Ruby>
                  </p>
                </div>
                <span className="home-menu-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
