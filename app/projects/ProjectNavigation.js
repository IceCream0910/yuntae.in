"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import IonIcon from "@reacticons/ionicons";

const ProjectList = createContext(null);
export const useProjectList = () => useContext(ProjectList);

export function ProjectNavigation({ children }) {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const position = useRef(null);
    const pathname = usePathname();

    useEffect(() => {
        if (pathname !== "/projects" && !pathname.startsWith("/projects/")) {
            position.current = null;
            setSelectedCategory("All");
        }
    }, [pathname]);

    return (
        <ProjectList.Provider value={{ selectedCategory, setSelectedCategory, position }}>
            {children}
        </ProjectList.Provider>
    );
}

export function BackLink({ slug }) {
    const { position } = useProjectList();
    const router = useRouter();
    return (
        <Link href="/projects" replace onNavigate={(event) => {
            if (position.current?.slug === slug) {
                event.preventDefault();
                router.back();
            }
        }} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold opacity-65 hover:opacity-100">
            <IonIcon name="arrow-back" /> 프로젝트 목록
        </Link>
    );
}
