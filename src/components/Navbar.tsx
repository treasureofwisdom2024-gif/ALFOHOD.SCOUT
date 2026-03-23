'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import LanguageSwitcher from './LanguageSwitcher';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const t = useTranslations('Navigation');
  const locale = useLocale();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: t('home'), href: '/' },
    { name: t('programs'), href: '/programs' },
    { name: t('resources'), href: '/resources' },
    { name: t('contact'), href: '/contact' },
  ];

  return (
    <header className="fixed top-0 z-50 w-full glass-nav bg-white/70 dark:bg-slate-900/70 shadow-sm shadow-purple-900/5">
      <div className="container flex h-[72px] items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center space-x-2 rtl:space-x-reverse">
            <span className="text-2xl font-black tracking-tighter text-primary-container dark:text-tertiary-fixed">
              ALFOHOD.SCOUT
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-8 pl-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-bold text-slate-600 hover:text-primary-container dark:text-slate-400 dark:hover:text-tertiary-fixed transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-4">
            <button className="px-5 py-2.5 rounded-lg font-bold text-sm bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 transition-all shadow-sm">Donate</button>
            <button className="px-5 py-2.5 rounded-lg font-bold text-sm bg-primary-container text-white shadow-lg shadow-primary-container/30 hover:scale-95 transition-all">Join Now</button>
          </div>
          <div className="hidden md:block">
            <LanguageSwitcher />
          </div>
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side={locale === 'ar' ? 'right' : 'left'}>
              <nav className="flex flex-col gap-4 mt-8">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="text-lg font-medium"
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="pt-4 border-t">
                  <LanguageSwitcher />
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
