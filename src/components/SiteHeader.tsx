import { homePath, otherLocale, type Locale } from "@/content/i18n";
import { getContent, profile } from "@/content/site";
import { LanguageSwitch } from "./LanguageSwitch";
import { MobileMenu } from "./MobileMenu";
import { ScrollSpy } from "./ScrollSpy";
import { Container } from "./shared";

/*
 * The header is fully opaque and deliberately has no backdrop-filter or transform:
 * either one turns the header into the containing block for `position: fixed`
 * descendants, which clipped variant B's mobile menu to the header's height.
 */
export function SiteHeader({ locale, path }: { locale: Locale; path: string }) {
  const { nav: links, headerCta: cta, ui } = getContent(locale);
  const headerCta = { ...cta, href: (path ? homePath(locale) : "") + cta.href };
  const nav = (
    path
      ? [{ label: locale === "zh" ? "返回首页" : "Home", href: "#top" }]
      : links
  ).map((a) => ({
    ...a,
    href: (path ? homePath(locale) : "") + a.href,
  }));
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <Container className="flex h-[var(--header-h)] items-center justify-between gap-4 md:gap-6">
        <a
          href={homePath(locale) + "#top"}
          className="font-display text-[1.375rem] font-semibold lowercase tracking-[-0.035em] text-ink"
        >
          {profile.name ?? profile.fallbackMark}
          <span className="text-accent">.</span>
        </a>
        <nav
          aria-label={ui.primaryNav}
          className="hidden items-center gap-8 md:flex"
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              data-spy
              className="nav-link py-2 text-[0.9375rem] font-medium text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3 md:gap-5">
          <LanguageSwitch
            current={locale}
            href={
              path
                ? (locale === "zh" ? "/en" : "") + path
                : homePath(otherLocale(locale))
            }
            label={ui.languageNav}
            title={ui.switchTo}
            keepSection
          />
          {headerCta ? (
            <a
              href={headerCta.href}
              className="btn btn-secondary btn-sm hidden lg:inline-flex"
            >
              {headerCta.label}
            </a>
          ) : null}
          <MobileMenu nav={nav} cta={headerCta} ui={ui} />
        </div>
      </Container>
      <span aria-hidden className="scroll-progress" />
      <ScrollSpy />
    </header>
  );
}
