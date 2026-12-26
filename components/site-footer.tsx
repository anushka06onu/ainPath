"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n/context";
import { BrandMark } from "@/components/brand";
import { Button } from "@/components/ui/button";

const LINKS = [
  { href: "/#how", key: "how" as const },
  { href: "/#faq", key: "faq" as const },
  { href: "/docs", key: "docs" as const },
  { href: "/about", key: "sources" as const },
];

export function SiteFooter() {
  const { t } = useI18n();
  return (
    <footer className="mt-auto border-t border-border/80 bg-background">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_auto] lg:gap-20">
          <div className="sm:col-span-2 lg:col-span-1">
            <BrandMark className="!text-foreground" size="md" />
            <p className="mt-4 max-w-sm text-base leading-relaxed text-muted-foreground">
              {t.footer.tagline}
            </p>
          </div>

          <nav aria-label={t.footer.explore}>
            <p className="text-sm font-medium text-primary">{t.footer.explore}</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-8">
              {LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {t.nav[item.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-sm font-medium text-primary">{t.footer.begin}</p>
            <Button
              nativeButton={false}
              render={<Link href="/demo" />}
              variant="outline"
              size="lg"
              className="mt-4 h-11 px-5"
            >
              {t.nav.demo}
            </Button>
          </div>
        </div>

        <div className="grid gap-2 border-t border-border/60 py-6 text-xs leading-relaxed text-muted-foreground lg:grid-cols-2 lg:gap-12">
          <p>{t.footer.line1}</p>
          <p className="lg:text-right">{t.footer.line2}</p>
        </div>
      </div>
    </footer>
  );
}
