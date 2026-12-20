import { notFound } from "next/navigation";
import projects from "../data";
import ProjectDetail from "../ProjectDetail";

const detailProjects = projects.filter(project => !project.directLink);

export function generateStaticParams() {
    return detailProjects.map(({ slug }) => ({ slug }));
}

async function getProject(params) {
    const { slug } = await params;
    const project = detailProjects.find(item => item.slug === slug);
    if (!project) notFound();
    return project;
}

export async function generateMetadata({ params }) {
    const { title, summary, slug } = await getProject(params);
    return {
        title: `${title} | 윤태인`,
        description: summary,
        alternates: { canonical: `https://yuntae.in/projects/${slug}` },
    };
}

export default async function ProjectPage({ params }) {
    return <ProjectDetail project={await getProject(params)} />;
}
