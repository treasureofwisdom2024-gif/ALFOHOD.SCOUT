import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Team from "@/components/sections/Team";
const Components: any = {
  hero: Hero,
  services: Services,
  team: Team,
};
export default function PageBuilder({
  content,
}: {
  content: any[] | undefined;
}) {
  if (!content || !Array.isArray(content)) return null;
  return (
    <>
      {content.map((block: any) => {
        const Component = Components[block._type];
        if (!Component) return null;
        return <Component key={block._key} {...block} />;
      })}
    </>
  );
}
