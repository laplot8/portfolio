import { projects } from "@/lib/data";
import { projectPreview } from "@/components/project-preview";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project
    ? projectPreview(project)
    : new Response(null, { status: 404 });
}
