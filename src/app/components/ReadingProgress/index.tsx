"use client";

import { useEffect, useRef } from "react";
import Style from "./ReadingProgress.module.css";

/** Barra fina que acompanha a leitura do elemento indicado. */
const ReadingProgress = ({ target }: { target: string }) => {
    const bar = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = document.getElementById(target);
        if (!el || !bar.current) return;
        let frame = 0;

        const update = () => {
            frame = 0;
            const rect = el.getBoundingClientRect();
            const total = rect.height - window.innerHeight * 0.6;
            const progress = Math.min(1, Math.max(0, -rect.top / Math.max(total, 1) + 0.02));
            bar.current?.style.setProperty("--progress", String(rect.top > 0 ? 0 : progress));
        };
        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };

        update();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, [target]);

    return <div ref={bar} className={Style.progress} aria-hidden="true" />;
};

export default ReadingProgress;
