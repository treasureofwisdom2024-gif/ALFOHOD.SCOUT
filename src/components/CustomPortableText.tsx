import ImageBox from "@/components/ImageBox";
import { TimelineSection } from "@/components/TimelineSection";
import type { PathSegment } from "@sanity/client/csm";
import {
  PortableText,
  type PortableTextBlock,
  type PortableTextComponents,
} from "next-sanity";
import type { Image } from "sanity";
export function CustomPortableText({
  id,
  type,
  path,
  paragraphClasses,
  value,
}: {
  id: string | null;
  type: string | null;
  path: PathSegment[];
  paragraphClasses?: string;
  value: PortableTextBlock[];
}) {
  const components: PortableTextComponents = {
    block: {
      normal: ({ children }) => {
        return <p className={paragraphClasses}>{children}</p>;
      },
    },
    marks: {
      link: ({ children, value }) => {
        return (
          <a
            className="underline transition hover:text-blue-600"
            href={value?.href}
            rel="noreferrer noopener"
          >
            {children}
          </a>
        );
      },
    },
    types: {
      image: ({
        value,
      }: {
        value: Image & { alt?: string; caption?: string };
      }) => {
        return (
          <div className="my-8 space-y-3">
            <ImageBox
              image={value}
              alt={value.alt}
              classesWrapper="relative aspect-[16/9] rounded-xl overflow-hidden shadow-lg"
            />
            {value?.caption && (
              <div className="font-sans text-center text-sm text-gray-500 italic">
                {value.caption}
              </div>
            )}
          </div>
        );
      },
      timeline: ({ value }) => {
        const { items, _key } = value || {};
        return (
          <TimelineSection
            key={_key}
            id={id}
            type={type}
            path={[...path, { _key }, "items"]}
            timelines={items}
          />
        );
      },
    },
  };
  return <PortableText components={components} value={value} />;
}
