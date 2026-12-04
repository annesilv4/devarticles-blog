"use client";

import { createContext, useContext, useTransition } from "react";
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";
import { useRouter } from "next/navigation";
import Style from "./SearchTransition.module.css";

type Ctx = { pending: boolean; navigate: (href: string) => void };
const SearchTransitionContext = createContext<Ctx | null>(null);

/** Usado pelo formulário de busca: `null` fora da página de resultados. */
export const useSearchTransition = () => useContext(SearchTransitionContext);

/**
 * Mantém a página de resultados responsiva enquanto filtros, ordenação
 * ou uma nova busca carregam: os resultados atuais esmaecem até a resposta chegar.
 */
export function SearchTransition({ children }: { children: ReactNode }) {
    const router = useRouter();
    const [pending, startTransition] = useTransition();
    const navigate = (href: string) => startTransition(() => router.push(href, { scroll: false }));

    return <SearchTransitionContext.Provider value={{ pending, navigate }}>{children}</SearchTransitionContext.Provider>;
}

/** Link comum (funciona sem JavaScript) que, com JS, navega dentro da transição. */
export function TransitionLink({ href, onClick, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
    const ctx = useSearchTransition();
    const handle = (e: MouseEvent<HTMLAnchorElement>) => {
        onClick?.(e);
        if (!ctx || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        ctx.navigate(href);
    };
    return <a href={href} onClick={handle} {...props} />;
}

export function PendingRegion({ children, className = "" }: { children: ReactNode; className?: string }) {
    const pending = useSearchTransition()?.pending ?? false;
    return (
        <div className={`${Style.region} ${className}`} data-pending={pending} aria-busy={pending}>
            <span className={Style.bar} aria-hidden="true" />
            {children}
        </div>
    );
}
