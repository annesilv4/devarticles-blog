"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Style from "./Header.module.css";
import { Categorias } from "@/lib/blog";

const Header = () => {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // Fecha o menu ao navegar
    const [lastPath, setLastPath] = useState(pathname);
    if (pathname !== lastPath) {
        setLastPath(pathname);
        setOpen(false);
    }

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);

    const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

    return (
        <header className={`${Style.header} ${scrolled ? Style.scrolled : ""}`}>
            <div className={`wrap ${Style.header__container}`}>
                <Link href="/" className={Style.header__logo} aria-label="DevArticles, página inicial">
                    <span className={Style.logo__mark} aria-hidden="true" />
                    <span>DevArticles</span>
                </Link>

                <nav className={Style.header__nav} aria-label="Assuntos">
                    <ul>
                        <li>
                            <Link href="/" aria-current={isActive("/") ? "page" : undefined}>
                                Início
                            </Link>
                        </li>
                        {Categorias.map((c) => {
                            const href = `/categorias/${c.slug}`;
                            return (
                                <li key={c.slug}>
                                    <Link href={href} aria-current={isActive(href) ? "page" : undefined}>
                                        {c.name}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                <div className={Style.header__actions}>
                    <Link
                        href="/busca"
                        className={Style.header__search}
                        aria-label="Pesquisar artigos"
                        aria-current={isActive("/busca") ? "page" : undefined}
                        data-tooltip="Pesquisar"
                    >
                        <svg viewBox="0 0 20 20" aria-hidden="true">
                            <circle cx="8.5" cy="8.5" r="5.75" fill="none" stroke="currentColor" strokeWidth="1.75" />
                            <path d="M13 13l4.5 4.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                        </svg>
                    </Link>

                    <button
                        type="button"
                        className={Style.header__toggle}
                        aria-expanded={open}
                        aria-controls="menu-mobile"
                        onClick={() => setOpen((v) => !v)}
                    >
                        <span className={Style.toggle__icon} aria-hidden="true" />
                        <span className="visually-hidden">{open ? "Fechar menu" : "Abrir menu"}</span>
                    </button>
                </div>
            </div>

            <div id="menu-mobile" className={Style.drawer} data-open={open} hidden={!open}>
                <div className="wrap">
                    <ul className={Style.drawer__list}>
                        <li>
                            <Link href="/" aria-current={isActive("/") ? "page" : undefined}>
                                <span>Início</span>
                                <small>Destaques, assuntos e arquivo completo.</small>
                            </Link>
                        </li>
                        {Categorias.map((c) => {
                            const href = `/categorias/${c.slug}`;
                            return (
                                <li key={c.slug}>
                                    <Link href={href} aria-current={isActive(href) ? "page" : undefined}>
                                        <span>{c.name}</span>
                                        <small>{c.summary}</small>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </div>
        </header>
    );
};

export default Header;
