import { urlForImage } from '@/sanity/lib/utils'
import Image from 'next/image'
interface ImageBoxProps {
  'image'?: { asset?: any }
  'alt'?: string
  'width'?: number
  'height'?: number
  'size'?: string
  'classesWrapper'?: string
  'data-sanity'?: string
}
export default function ImageBox({
  image,
  alt = 'ÕæÑÉ ßÔÇİÉ ÇáİåæÏ',
  width = 3500,
  height = 2000,
  size = '100vw',
  classesWrapper,
  ...props
}: ImageBoxProps) {
  // ÊæáíÏ ÇáÑÇÈØ ãä Sanity ãÚ ÊÍÏíÏ ÇáÃÈÚÇÏ æÇáŞÕ
  const imageUrl = image && urlForImage(image)?.height(height).width(width).fit('crop').url()
  return (
    <div
      className={elative w-full overflow-hidden rounded-2xl bg-slate-100 \}
      data-sanity={props['data-sanity']}
    >
      {imageUrl ? (
        <Image
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 hover:scale-105"
          alt={alt}
          width={width}
          height={height}
          sizes={size}
          src={imageUrl}
          priority={width > 2000} // ÊÍãíá ÇáÕæÑ ÇáßÈíÑÉ ßÃæáæíÉ
        />
      ) : (
        // ÍÇáÉ ÇÍÊíÇØíÉ İí ÍÇá ÚÏã æÌæÏ ÕæÑÉ
        <div className="flex h-full w-full items-center justify-center text-slate-400">
          ?? áÇ ÊæÌÏ ÕæÑÉ
        </div>
      )}
    </div>
  )
}
