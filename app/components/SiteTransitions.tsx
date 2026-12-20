"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Ssgoi, SsgoiLayoutBoundary, type SsgoiConfig } from "@ssgoi/react";
import { axis, hero } from "@ssgoi/react/view-transitions";
import { useReducedMotion } from "framer-motion";
import { SkulletProvider } from "skullet/react";
import { ProjectNavigation } from "../projects/ProjectNavigation";
import NavBar from "./NavBar";

const framework = {
    useRoute() {
        const pathname = usePathname();
        return pathname ? { pathname } : null;
    },
};

const config: SsgoiConfig = {
    transitions: [
        { ordered: ["/projects", "/projects/[slug]"], transition: hero({ type: "fade", variant: "smooth" }) },
        { ordered: ["/", "/projects"], transition: axis({ type: "x" }) },
        { on: "/**", transition: axis({ type: "y", variant: "non-directional" }) },
    ],
};
const reducedConfig: SsgoiConfig = {};
const skeletonTheme = {
    light: { base: "rgb(20 17 32 / 0.13)", highlight: "rgb(255 255 255 / 0.55)" },
    dark: { base: "rgb(255 255 255 / 0.15)", highlight: "rgb(255 255 255 / 0.28)" },
    animation: "group-shimmer",
    radius: "6px",
} as const;

export default function SiteTransitions({ children }: { children: ReactNode }) {
    const reduceMotion = useReducedMotion();
    const pathname = usePathname();

    return (
        <SkulletProvider theme={skeletonTheme} reveal="smart">
            <div className="relative z-0 min-h-dvh overflow-x-clip">
                <ProjectNavigation>
                    <Ssgoi config={reduceMotion ? reducedConfig : config} framework={framework}>
                        <SsgoiLayoutBoundary>{children}</SsgoiLayoutBoundary>
                    </Ssgoi>
                </ProjectNavigation>
            </div>
            {(pathname === "/" || pathname === "/projects") && <NavBar pathname={pathname} />}
        </SkulletProvider>
    );
}
