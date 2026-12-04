"use client";
import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';

const MotionLink = motion.create(Link);

const NavBar = ({ pathname }: { pathname: string }) => {
    const reduceMotion = useReducedMotion();
    const tabs = [
        { label: 'About', link: '/' },
        { label: 'Projects', link: '/projects' },
    ];

    return (<nav className="site-nav" aria-label="주 메뉴">
        <div className="pointer-events-none fixed bottom-0 left-0 right-0 z-[100] flex justify-center items-center w-full p-12 backdrop-blur-sm" style={{ WebkitMaskImage: 'linear-gradient(to top, var(--background) 55%, rgba(0, 0, 0, 0) 100%)', maskImage: 'linear-gradient(to top, var(--background) 55%, rgba(0, 0, 0, 0) 100%)' }}>
        </div>
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100]">
            <div className="flex gap-1 p-2 rounded-full bg-[var(--background)] border-gray-500 shadow-md">
                {tabs.map((tab) => (
                        <MotionLink
                            key={tab.link}
                            href={tab.link}
                            aria-current={pathname === tab.link ? 'page' : undefined}
                            className={`
                                px-4 py-2 rounded-full text-sm font-medium transition-colors
                                ${pathname === tab.link
                                    ? 'bg-gray-200 dark:bg-gray-800 text-[var(--foreground)]'
                                    : 'text-[var(--foreground)] hover:bg-white/10 dark:hover:bg-white/5'
                                }
                            `}
                            whileHover={reduceMotion ? undefined : { scale: 1.05 }}
                            whileTap={reduceMotion ? undefined : { scale: 0.95 }}
                        >
                            {tab.label}
                        </MotionLink>
                ))}
            </div>
        </div>
    </nav>

    );
};

export default NavBar;
