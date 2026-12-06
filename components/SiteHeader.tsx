import type { MouseEvent } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  LockKeyhole,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cloudGroups, cloudTabs } from '@/data/cloud-nav';
import type { Lang } from '@/data/portfolio';
import { contactPath, resourcesPath } from '@/data/site';

// The header of every page. The Swirl Cloud menu and the phone menu are native
// popovers, so they open without JavaScript: other pages render this as static
// HTML, and the page script (src/layouts/Layout.astro) closes a menu after one
// of its links. The homepage hydrates the header on narrow screens only to
// close the phone menu after an in-page link.
export default function SiteHeader({
  lang,
  home,
  alternates,
  current,
}: Readonly<{
  lang: Lang;
  // The homepage path; omitted on the homepage, whose links stay in the page.
  home?: string;
  // This page in each language, for the language switch.
  alternates: Record<Lang, string>;
  // The site section of the page, marked in the navigation.
  current?: 'cloud';
}>) {
  const en = lang === 'en';
  const t = (fr: string, eng: string) => (en ? eng : fr);
  const section = (id: string) => `${home ?? ''}#${id}`;
  const before = [
    [home ?? '#home', t('Accueil', 'Home')],
    [section('expertises'), t('Expertises', 'Expertise')],
  ];
  const after = [
    [section('projects'), t('Références', 'Projects')],
    [section('about'), t('L’entreprise', 'Company')],
  ];
  const link = ([href, label]: string[]) => (
    <a
      key={href}
      className={href === '#home' ? 'active' : undefined}
      href={href}
    >
      {label}
    </a>
  );
  const close = (event: MouseEvent<HTMLAnchorElement>) =>
    event.currentTarget.closest<HTMLElement>('[popover]')?.hidePopover();
  const english = (only?: boolean) => (only && !en ? 'en' : undefined);
  return (
    <>
      <header className="header wrap">
        <a className="brand" href={home ?? '#home'} aria-label="Swirl">
          <img src="/assets/mark.svg" alt="" width="40" height="38" /> Swirl
          <i>.</i>
        </a>
        <nav aria-label={t('Navigation principale', 'Main navigation')}>
          {before.map(link)}
          <button
            type="button"
            className={`nav-menu${current === 'cloud' ? ' active' : ''}`}
            popoverTarget="cloud-menu"
          >
            Swirl Cloud
            <ChevronDown size={14} aria-hidden="true" />
          </button>
          {after.map(link)}
        </nav>
        <div className="header-actions">
          {/* Handled by the page's theme script (src/layouts/Layout.astro),
              so it works on pages that load no JavaScript of their own. */}
          <button
            type="button"
            className="theme-toggle"
            data-theme-toggle=""
            aria-pressed="false"
            aria-label={t('Mode clair', 'Light mode')}
            title={t('Mode clair ou sombre', 'Light or dark mode')}
          >
            <Sun className="theme-icon-light" size={16} aria-hidden="true" />
            <Moon className="theme-icon-dark" size={16} aria-hidden="true" />
          </button>
          <div className="language" aria-label={t('Langue', 'Language')}>
            <a
              href={alternates.fr}
              lang="fr"
              aria-current={!en ? 'page' : undefined}
            >
              FR<span className="sr-only"> – Français</span>
            </a>
            <span aria-hidden="true">/</span>
            <a
              href={alternates.en}
              lang="en"
              aria-current={en ? 'page' : undefined}
            >
              EN<span className="sr-only"> – English</span>
            </a>
          </div>
          {/* Swirl's own platform, for its staff. */}
          <a
            className="cloud-link"
            href="https://cloud.swirlit.dev"
            title={t(
              'Le portail Swirl Cloud de Swirl, réservé aux collaborateurs',
              'Swirl’s own Swirl Cloud portal, for employees',
            )}
          >
            <LockKeyhole size={12} aria-hidden="true" />
            <span className="cloud-link-text">
              {t('Espace collaborateurs', 'Employee access')}
            </span>
          </a>
          <Button
            className="menu-toggle"
            variant="ghost"
            size="icon"
            aria-label="Menu"
            popoverTarget="mobile-nav"
          >
            <Menu className="menu-open" aria-hidden="true" />
            <X className="menu-close" aria-hidden="true" />
          </Button>
        </div>
      </header>
      <nav
        className="cloud-menu"
        id="cloud-menu"
        popover="auto"
        aria-label={t('Menu Swirl Cloud', 'Swirl Cloud menu')}
      >
        <div className="wrap cloud-menu-inner">
          {cloudGroups.map((group) => (
            <div key={group.id} className="cloud-menu-group">
              <p className="cloud-menu-label">{group.label[lang]}</p>
              <ul>
                {group.links.map((item) => (
                  <li key={item.label.en}>
                    <a href={item.href(lang)} hrefLang={english(item.english)}>
                      <span className="cloud-menu-title">
                        {item.label[lang]}
                      </span>
                      <span className="cloud-menu-text">{item.text[lang]}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="cloud-menu-footer">
            <p>
              {t(
                'Le cloud de votre entreprise, sur des serveurs que vous maîtrisez.',
                'Your company cloud, on servers you control.',
              )}
            </p>
            <a className="text-link" href={contactPath(lang)}>
              {t('Demander une démo', 'Request a demo')}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </nav>
      <nav
        className="mobile-nav"
        id="mobile-nav"
        popover="auto"
        aria-label={t('Navigation mobile', 'Mobile navigation')}
      >
        <div className="wrap">
          {before.map(([href, label]) => (
            <a key={href} href={href} onClick={close}>
              {label}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ))}
          <div className="mobile-nav-group">
            <p>Swirl Cloud</p>
            {cloudTabs.map((tab) => (
              <a
                key={tab.id}
                href={tab.href(lang)}
                hrefLang={english(tab.id === 'docs')}
                onClick={close}
              >
                {tab.label[lang]}
              </a>
            ))}
            <a href={resourcesPath(lang)} onClick={close}>
              {t('Guides réglementaires', 'Regulation guides')}
            </a>
          </div>
          {[...after, [section('contact'), 'Contact']].map(([href, label]) => (
            <a key={href} href={href} onClick={close}>
              {label}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ))}
        </div>
      </nav>
    </>
  );
}
