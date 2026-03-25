import { OptimisticSortOrder } from '@/components/OptimisticSortOrder'
import type { SettingsQueryResult } from '@/sanity.types'
import { studioUrl } from '@/sanity/lib/api'
import { resolveHref } from '@/sanity/lib/utils'
import { createDataAttribute, stegaClean } from 'next-sanity'
import Link from 'next/link'
interface NavbarProps {
  data: SettingsQueryResult
}
export function Navbar(props: NavbarProps) {
  const { data } = props
  const dataAttribute =
    data?._id && data?._type
      ? createDataAttribute({
          baseUrl: studioUrl,
          id: data._id,
          type: data._type,
        })
      : null
  return (
    <header
      className="sticky top-0 z-50 flex flex-wrap items-center gap-x-8 bg-white/90 px-6 py-4 backdrop-blur-md border-b border-slate-100 md:px-16 md:py-5 lg:px-32 shadow-sm"
      data-sanity={dataAttribute?.('menuItems')}
    >
      <OptimisticSortOrder id={data?._id} path="menuItems">
        {data?.menuItems?.map((menuItem) => {
          const href = resolveHref(menuItem?._type, menuItem?.slug)
          if (!href) return null
          const isHome = menuItem?._type === 'home'
          return (
            <Link
              key={menuItem._key}
              href={href}
              className={	ext-lg transition-colors duration-200 hover:text-blue-600 md:text-xl \}
              data-sanity={dataAttribute?.([
                'menuItems',
                { _key: menuItem._key as unknown as string },
              ])}
            >
              {stegaClean(menuItem.title)}
            </Link>
          )
        })}
      </OptimisticSortOrder>
      {/* ·„”… "ﬂ‘«›… «·›ÂÊœ" - ‘⁄«— ”—Ì⁄ √Ê «”„ */}
      <div className="mr-auto hidden md:block">
        <span className="text-sm font-bold bg-blue-50 text-blue-700 px-3 py-1 rounded-full border border-blue-100">
          ?? ⁄—Ì‰ «·›ÂÊœ
        </span>
      </div>
    </header>
  )
}
