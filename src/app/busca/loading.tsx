"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import SearchHeader from "./SearchHeader";
import Style from "./Search.module.css";

/** Mostra o termo já digitado e esqueletos no formato exato dos resultados. */
function LoadingContent() {
    const params = useSearchParams();
    const query = (params.get("q") ?? "").trim();
    const ordem = params.get("ordem") === "recentes" ? "recentes" : undefined;

    return (
        <div className="wrap" aria-busy="true">
            <SearchHeader query={query} status={query ? undefined : ""} ordem={ordem} />
            {query && <ResultsSkeleton featured={!ordem} />}
            <p className="visually-hidden" role="status">
                Buscando artigos…
            </p>
        </div>
    );
}

function ResultsSkeleton({ featured }: { featured: boolean }) {
    return (
        <div aria-hidden="true">
            <div className={`${Style.toolbar} ${Style.skeleton__toolbar}`}>
                <span className={Style.skeleton__bar} style={{ width: "22rem" }} />
                <span className={Style.skeleton__bar} style={{ width: "14rem" }} />
            </div>
            <div className={Style.results}>
                {featured && (
                    <div className={`${Style.top} ${Style.skeleton__top}`}>
                        <span className={Style.skeleton__block} />
                        <div className={Style.skeleton__stack}>
                            <span className={Style.skeleton__bar} style={{ width: "30%" }} />
                            <span className={Style.skeleton__title} />
                            <span className={Style.skeleton__title} style={{ width: "70%" }} />
                            <span className={Style.skeleton__bar} style={{ width: "95%" }} />
                            <span className={Style.skeleton__bar} style={{ width: "85%" }} />
                        </div>
                    </div>
                )}
                {[0, 1, 2].map((i) => (
                    <div key={i} className={Style.skeleton__row}>
                        <span className={Style.skeleton__bar} style={{ width: "4.5rem" }} />
                        <div className={Style.skeleton__stack}>
                            <span className={Style.skeleton__bar} style={{ width: "6rem" }} />
                            <span className={Style.skeleton__bar} style={{ width: "75%", height: "1.4rem" }} />
                            <span className={Style.skeleton__bar} style={{ width: "92%" }} />
                        </div>
                        <span className={`${Style.skeleton__block} ${Style.skeleton__thumb}`} />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default function Loading() {
    return (
        <Suspense fallback={null}>
            <LoadingContent />
        </Suspense>
    );
}
