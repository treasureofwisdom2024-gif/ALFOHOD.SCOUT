import { CustomPortableText } from '@/components/CustomPortableText'
import ImageBox from '@/components/ImageBox'
import type { ShowcaseProject } from '@/types'
import type { PortableTextBlock } from 'next-sanity'
interface ProjectProps {
  project: ShowcaseProject
}
export function ProjectListItem(props: ProjectProps) {
  const { project } = props
  return (
    <div className="flex flex-col w-full xl:flex-row xl:items-start gap-6">
      {/* ⁄—÷ «·’Ê—… »‰”»… 16:9 */}
      <div className="w-full xl:w-9/12 overflow-hidden rounded-2xl shadow-sm group-hover:shadow-md transition-shadow duration-300">
        <ImageBox
          image={project.coverImage}
          alt={’Ê—… €·«› „‘—Ê⁄ \}
          classesWrapper="relative aspect-[16/9]"
        />
      </div>
      {/* ⁄—÷ «·‰’Ê’ »Ã«‰» «·’Ê—… ›Ì «·‘«‘«  «·ﬂ»Ì—… */}
      <div className="flex w-full xl:w-3/12 min-h-full">
        <TextBox project={project} />
      </div>
    </div>
  )
}
function TextBox({ project }: { project: ShowcaseProject }) {
  return (
    <div className="relative flex w-full flex-col justify-between p-2">
      <div>
        {/* «·⁄‰Ê«‰ - »Œÿ ⁄—»Ì ﬁÊÌ */}
        <div className="mb-3 text-2xl font-black tracking-tight text-blue-900 group-hover:text-blue-600 transition-colors">
          {project.title}
        </div>
        {/* „·Œ’ «·„‘—Ê⁄ - Ìœ⁄„ «·‰’Ê’ «·€‰Ì… */}
        <div className="font-arabic text-slate-500 leading-relaxed line-clamp-3 overflow-hidden text-lg">
          <CustomPortableText
            id={project._id}
            type={project._type}
            path={['overview']}
            value={project.overview as PortableTextBlock[]}
          />
        </div>
      </div>
      {/* «·Ê”Ê„ (Tags) - »‘ﬂ· ⁄’—Ì */}
      <div className="mt-6 flex flex-wrap gap-2">
        {project.tags?.map((tag, key) => (
          <span 
            className="px-3 py-1 text-sm font-bold text-blue-700 bg-blue-50 rounded-full border border-blue-100" 
            key={key}
          >
            #{tag}
          </span>
        ))}
      </div>
    </div>
  )
}
