"use client";

import type { ProjectData } from "./data";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import IonIcon from "@reacticons/ionicons";
import LazyImage from "../components/LazyImage";

function getPlaceholderUrl(src?: string) {
    if (!src) return undefined;

    try {
        const url = new URL(src);
        if (url.hostname === "i.imgur.com") {
            const dot = url.pathname.lastIndexOf(".");
            if (dot > -1) url.pathname = `${url.pathname.slice(0, dot)}t${url.pathname.slice(dot)}`;
            return url.toString();
        }
        if (url.hostname.includes("googleusercontent.com")) {
            url.pathname = url.pathname.replace(/=w\d+(?:-h\d+)?[^/]*/, "=w96-h60-rw");
            return url.toString();
        }
    } catch {
        return undefined;
    }

    return undefined;
}

const Card = motion.create(Link);

export default function Project({ project, showFeatured, rememberPosition }: {
    project: ProjectData;
    showFeatured?: boolean;
    rememberPosition: (slug: string) => void;
}) {
    const { slug, title, summary, thumbnail, screenshots, icon, directLink } = project;
    const reduced = useReducedMotion();

    const sharedKey = (part: "preview" | "title" | "summary") => directLink ? undefined : `${slug}-${part}`;

    return (
        <Card
            href={directLink || `/projects/${slug}`}
            target={directLink ? "_blank" : undefined}
            rel={directLink ? "noopener noreferrer" : undefined}
            onNavigate={() => rememberPosition(slug)}
            className="group block h-full rounded-3xl bg-secondary p-2 transition-shadow hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-black/25"
            layout={reduced ? false : "position"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.22, ease: [0.2, 0.8, 0.25, 1] }}
        >
            <div className="relative">
                {thumbnail ? (
                    <div data-hero-exit-key={screenshots?.length ? undefined : sharedKey("preview")} className="rounded-2xl">
                        <LazyImage src={thumbnail} placeholderSrc={getPlaceholderUrl(thumbnail)}
                            alt="" className="rounded-2xl" aspectRatio="16/10" />
                    </div>
                ) : (
                    <div className="grid aspect-[16/10] place-items-center rounded-2xl bg-background">
                        <img src={icon} alt="" loading="lazy" className="size-20 object-contain" />
                    </div>
                )}
                {showFeatured && (
                    <span className="absolute right-2.5 top-2.5 flex size-7 items-center justify-center rounded-full bg-amber-100 text-sm text-amber-900 shadow-sm dark:bg-amber-950 dark:text-amber-200">
                        <IonIcon name="star" aria-hidden="true" />
                        <span className="sr-only">Featured</span>
                    </span>
                )}
            </div>
            <div className="px-3 py-4">
                <h2 className="flex items-center gap-1.5 text-lg font-bold">
                    <span data-hero-exit-key={sharedKey("title")}>{title}</span>
                    <IonIcon name={directLink ? "arrow-up-outline" : "chevron-forward"}
                        className={`text-sm opacity-35 transition-transform group-hover:translate-x-0.5 ${directLink ? "rotate-45" : ""}`} />
                </h2>
                <p data-hero-exit-key={sharedKey("summary")} className="mt-1 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{summary}</p>
            </div>
        </Card>
    );
}
