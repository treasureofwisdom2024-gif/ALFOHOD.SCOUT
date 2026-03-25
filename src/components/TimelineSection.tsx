import { TimelineItem } from "@/components/TimelineItem";
import { studioUrl } from "@/sanity/lib/api";
import type { MilestoneItem } from "@/types";
import type { StudioPathLike } from "@sanity/client/csm";
import { createDataAttribute, stegaClean } from "next-sanity";
import OptimisticSortOrder from "./OptimisticSortOrder";
interface LocalTimelineItem {
  _key: string;
  title: string;
  milestones: MilestoneItem[];
}
export function TimelineSection({
  timelines,
  id,
  type,
  path,
}: {
  timelines: LocalTimelineItem[];
  id: string | null;
  type: string | null;
  path: StudioPathLike;
}) {
  const dataAttribute =
    id && type
      ? createDataAttribute({
          baseUrl: studioUrl,
          id,
          type,
          path,
        })
      : null;
  return (
    <div
      className="flex flex-col gap-10 pt-16 text-black md:flex-row md:gap-20"
      data-sanity={dataAttribute?.()}
    >
      <OptimisticSortOrder id={id} path={path}>
        {timelines?.map((timeline) => {
          const { title, milestones, _key } = timeline;
          return (
            <div
              className="w-full md:w-1/2"
              key={_key}
              data-sanity={dataAttribute?.([{ _key }])}
            >
              {/* ����� ����� ������ */}
              <div className="pb-8 font-arabic text-2xl font-black text-blue-900 border-b-2 border-blue-50 mb-8 inline-block">
                {stegaClean(title)}
              </div>
              <OptimisticSortOrder
                id={id}
                path={[...(path as any), { _key }, "milestones"]}
              >
                {milestones?.map((experience) => (
                  <div
                    key={experience._key}
                    data-sanity={dataAttribute?.([
                      { _key },
                      "milestones",
                      { _key: experience._key },
                    ])}
                    className="group"
                  >
                    <TimelineItem milestone={stegaClean(experience)} />
                  </div>
                ))}
              </OptimisticSortOrder>
            </div>
          );
        })}
      </OptimisticSortOrder>
    </div>
  );
}
