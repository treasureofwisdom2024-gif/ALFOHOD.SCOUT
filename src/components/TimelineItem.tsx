import ImageBox from "@/components/ImageBox";
import type { MilestoneItem } from "@/types";
export function TimelineItem({ milestone }: { milestone: MilestoneItem }) {
  const { description, duration, image, tags, title } = milestone;
  // ������� ������� ��������
  const startYear = duration?.start
    ? new Date(duration.start).getFullYear()
    : undefined;
  const endYear = duration?.end ? new Date(duration.end).getFullYear() : "����";
  return (
    <div className="group flex min-h-[150px] font-arabic last:pb-2">
      <div className="flex flex-col items-center">
        {/* ������ ������� (Thumbnail) */}
        <div
          className="relative overflow-hidden rounded-xl bg-blue-900 border-2 border-white shadow-sm"
          style={{ width: "65px", height: "65px" }}
        >
          <ImageBox
            image={image}
            alt={title || "������ �����"}
            size="10vw"
            width={65}
            height={65}
          />
        </div>
        {/* ���� ������ ������ */}
        <div className="mt-2 w-0.5 grow bg-slate-200 group-last:hidden rounded-full" />
      </div>
      <div className="flex-initial pr-6 pb-8 text-right">
        {/* ������� ������� ����� */}
        <div className="text-xl font-black text-blue-900 mb-1">{title}</div>
        {/* ������ �������� */}
        <div className="text-sm font-bold text-slate-500 flex items-center gap-2 mb-3">
          {tags?.map((tag, key) => (
            <span key={key} className="flex items-center">
              {tag}
              <span className="mx-2 text-[10px] text-blue-300">?</span>
            </span>
          ))}
          <span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded text-xs">
            {startYear} � {endYear}
          </span>
        </div>
        {/* ��� ����� */}
        <div className="text-lg text-slate-600 leading-relaxed font-medium">
          {description}
        </div>
      </div>
    </div>
  );
}
