"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import IonIcon from "@reacticons/ionicons";
import type { ProjectData } from "./data";
import { BackLink } from "./ProjectNavigation";
import ProjectScreenshots from "./ProjectScreenshots";

function Story({ url, title }: { url: string; title: string }) {
    const frame = useRef<HTMLIFrameElement>(null);
    const [height, setHeight] = useState(620);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        const origin = new URL(url).origin;
        function resize(event: MessageEvent) {
            if (event.origin !== origin || event.source !== frame.current?.contentWindow) return;
            const next = event.data?.height;
            if (Number.isFinite(next) && next > 0) setHeight(Math.ceil(next));
        }
        window.addEventListener("message", resize);
        return () => window.removeEventListener("message", resize);
    }, [url]);

    return (
        <section aria-busy={!loaded} className="mt-10 border-t border-black/10 dark:border-white/[0.08] pt-8">
            <h2 className="mb-4 text-xl font-bold">프로젝트 상세</h2>
            <div className="relative">
                {!loaded && (
                    <div role="status" className="absolute inset-x-0 space-y-4 motion-safe:animate-pulse">
                        <span className="sr-only">프로젝트 상세 글을 불러오는 중…</span>
                        <div className="h-6 w-2/5 rounded bg-secondary" />
                        <div className="h-3 rounded bg-secondary" />
                        <div className="h-3 w-4/5 rounded bg-secondary" />
                        <div className="aspect-video rounded-2xl bg-secondary" />
                    </div>
                )}
                <iframe ref={frame} src={url} title={`${title} 상세 글`} loading="lazy"
                    style={{ height }} onLoad={() => setLoaded(true)}
                    className={`block w-full border-0 motion-safe:transition-opacity ${loaded ? "opacity-100" : "opacity-0"}`} />
            </div>
        </section>
    );
}

export default function ProjectDetail({ project }: { project: ProjectData }) {
    const { slug, title, summary, categories, icon, info, links, screenshots, thumbnail, blogPostUrl } = project;
    const reduced = useReducedMotion();
    const [iconFailed, setIconFailed] = useState(false);

    return (
        <main className="project-scrollbar h-dvh overflow-y-auto overflow-x-hidden bg-background lg:grid lg:grid-rows-1 lg:grid-cols-[clamp(320px,29vw,460px)_minmax(0,1fr)] lg:overflow-hidden">
            <aside className="project-scrollbar relative z-10 min-h-0 px-5 pb-8 pt-3 sm:px-10 lg:overflow-y-auto lg:border-r lg:border-black/10 dark:border-white/[0.08] lg:px-[3vw] lg:pt-7">
                <BackLink slug={slug} />
                <div className="mt-5 flex items-center gap-4 lg:mt-[7vh] lg:block">
                    {icon && !iconFailed && (
                        <img src={icon} onError={() => setIconFailed(true)} alt="" className="size-16 shrink-0 rounded-2xl object-cover shadow-sm ring-1 ring-black/10 dark:ring-white/[0.08] lg:size-24 lg:rounded-3xl" />
                    )}
                    <div className={icon && !iconFailed ? "lg:mt-7" : undefined}>
                        <p className="text-xs font-semibold tracking-wide opacity-60">{categories.join(" · ")}</p>
                        <h1 data-hero-enter-key={`${slug}-title`} className="mt-1 w-fit break-keep text-2xl font-black tracking-tight lg:mt-2 lg:text-4xl">{title}</h1>
                    </div>
                </div>
                <p data-hero-enter-key={`${slug}-summary`} className="mt-4 break-keep leading-relaxed opacity-70">{summary}</p>
                {info?.length > 0 && (
                    <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm lg:mt-8 lg:gap-y-3">
                        {info.map(item => (
                            <div className="contents" key={item.name}>
                                <dt className="opacity-60">{item.name}</dt>
                                <dd className="font-semibold">{item.value}</dd>
                            </div>
                        ))}
                    </dl>
                )}
                <div className="mt-6 flex flex-wrap gap-2">
                    {links?.map(link => (
                        <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-4 py-2.5 text-sm font-semibold first:bg-foreground first:text-background hover:opacity-75">
                            {link.name}<IonIcon name="arrow-up-outline" className="rotate-45" />
                        </a>
                    ))}
                </div>
            </aside>
            <div className="project-scrollbar min-h-0 min-w-0 px-5 pb-16 sm:px-10 lg:overflow-y-auto lg:px-[4vw] lg:pt-14">
                <div className="mx-auto max-w-6xl">
                    {screenshots?.length ? (
                        <ProjectScreenshots title={title} images={screenshots} reducedMotion={reduced} />
                    ) : thumbnail && (
                        <img data-hero-enter-key={`${slug}-preview`} src={thumbnail} alt={`${title} 프로젝트 화면`} className="aspect-[16/10] max-h-[70dvh] w-full rounded-2xl bg-secondary object-contain" />
                    )}
                    {blogPostUrl && <Story key={slug} title={title} url={blogPostUrl} />}
                </div>
            </div>
        </main>
    );
}
