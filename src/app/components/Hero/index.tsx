import Link from "next/link";
import type { Artigo } from "@/types/types";
import Style from "./Hero.module.css";
import Print from "../Print";
import { formatDate, getCategoria, readingTime } from "@/lib/blog";

const Hero = ({ artigo }: { artigo: Artigo }) => {
    const categoria = getCategoria(artigo.category);

    return (
        <section className={Style.hero} aria-labelledby="hero-title">
            <div className={`wrap ${Style.hero__grid}`}>
                <Link href={`/artigos/${artigo.slug}`} className={Style.hero__media} tabIndex={-1} aria-hidden="true">
                    <Print src={artigo.image} alt="" sizes="(max-width: 860px) 100vw, 55vw" preload className={Style.hero__print} />
                </Link>

                <div className={Style.hero__text}>
                    {categoria && (
                        <Link href={`/categorias/${categoria.slug}`} className={Style.hero__category}>
                            {categoria.name}
                        </Link>
                    )}
                    <h1 id="hero-title" className={Style.hero__title}>
                        <Link href={`/artigos/${artigo.slug}`}>
                            <span>{artigo.title}</span>
                        </Link>
                    </h1>
                    <p className={Style.hero__dek}>{artigo.content}</p>
                    <p className={Style.hero__meta}>
                        <span className={Style.hero__author}>{artigo.author}</span>
                        <time dateTime={artigo.date}>{formatDate(artigo.date)}</time>
                        <span>{readingTime(artigo)} min de leitura</span>
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Hero;
