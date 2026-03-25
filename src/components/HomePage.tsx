import { Header } from "@/components/Header";
import { OptimisticSortOrder } from "@/components/OptimisticSortOrder";
import { ProjectListItem } from "@/components/ProjectListItem";
import type { HomePageQueryResult } from "@/sanity.types";
import { studioUrl } from "@/sanity/lib/api";
import { resolveHref } from "@/sanity/lib/utils";
import { createDataAttribute } from "next-sanity";
import Link from "next/link";
export interface HomePageProps {
  data: HomePageQueryResult | null;
}
export async function HomePage({ data }: HomePageProps) {
  // ��� �������� ���� ������� �� ��� ��� ���� ������
  const { overview = [], showcaseProjects = [], title = "" } = data ?? {};
  const dataAttribute =
    data?._id && data?._type
      ? createDataAttribute({
          baseUrl: studioUrl,
          id: data._id,
          type: data._type,
        })
      : null;
  return (
    <div className="space-y-20 pb-20">
      {/* ��� ������� ������ ������� */}
      {title && (
        <Header
          id={data?._id || null}
          type={data?._type || null}
          path={["overview"]}
          centered
          title={title}
          description={overview}
        />
      )}
      {/* ����� �������� ������� */}
      <div className="mx-auto max-w-[90rem] rounded-2xl border border-slate-200 overflow-hidden shadow-sm bg-white">
        <OptimisticSortOrder id={data?._id} path={"showcaseProjects"}>
          {showcaseProjects &&
            showcaseProjects.length > 0 &&
            showcaseProjects.map((project) => {
              const href = resolveHref(project?._type, project?.slug);
              if (!href) return null;
              return (
                <Link
                  key={project._key}
                  href={href}
                  className="group flex flex-col gap-x-10 p-6 transition-all duration-300 border-b last:border-b-0 hover:bg-slate-50 xl:flex-row odd:xl:flex-row-reverse items-center"
                  data-sanity={dataAttribute?.([
                    "showcaseProjects",
                    { _key: project._key },
                  ])}
                >
                  <ProjectListItem project={project as any} />
                </Link>
              );
            })}
        </OptimisticSortOrder>
      </div>
    </div>
  );
}
