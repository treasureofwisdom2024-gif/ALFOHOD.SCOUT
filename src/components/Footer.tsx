'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { Link } from '@/i18n/routing';

export default function Footer() {
  const t = useTranslations('Navigation');
  
  return (
    <footer className="w-full pt-16 pb-8 bg-slate-50 border-t border-slate-200 dark:bg-slate-950 dark:border-slate-800">
      <div className="container max-w-7xl mx-auto px-4 lg:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-8 h-8 rounded-full overflow-hidden">
                <Image src="/images/logo.png" alt="WOSM Logo" fill sizes="32px" className="object-cover opacity-90" />
              </div>
              <h3 className="text-lg font-bold text-[#622599] dark:text-[#a855f7] tracking-tight">ALFOHOD.SCOUT</h3>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">
              Empowering the next generation through scouting and adventure.
            </p>
          </div>
          <div className="md:col-span-1">
            <h4 className="text-xs font-semibold mb-6 text-[#622599] dark:text-[#a855f7] uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-4 text-xs font-medium text-slate-500">
              <li><Link href="/" className="hover:text-[#622599] dark:hover:text-[#a855f7] transition-all">{t('home')}</Link></li>
              <li><Link href="/about" className="hover:text-[#622599] dark:hover:text-[#a855f7] transition-all">{t('about')}</Link></li>
              <li><Link href="/programs" className="hover:text-[#622599] dark:hover:text-[#a855f7] transition-all">{t('programs')}</Link></li>
            </ul>
          </div>
          <div className="md:col-span-1">
            <h4 className="text-xs font-semibold mb-6 text-[#622599] dark:text-[#a855f7] uppercase tracking-wider">Follow Us</h4>
            <div className="flex gap-4">
              <span className="text-slate-400 hover:text-[#622599] transition-colors cursor-pointer text-sm font-bold">FB</span>
              <span className="text-slate-400 hover:text-[#622599] transition-colors cursor-pointer text-sm font-bold">TW</span>
              <span className="text-slate-400 hover:text-[#622599] transition-colors cursor-pointer text-sm font-bold">IG</span>
            </div>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-[10px] tracking-wide uppercase font-semibold text-slate-500 dark:text-slate-500">
            &copy; {new Date().getFullYear()} ALFOHOD.SCOUT. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
