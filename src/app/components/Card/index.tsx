import Style from "./Card.module.css";
import type { Artigo } from "@/types/types";
import Link from "next/link";
import Print from "../Print";
import Highlight from "../Highlight";
import { formatDate, getCategoria, readingTime } from "@/lib/blog";

interface CardProps {
    artigo: Artigo;
    /** lead: destaque grande · top: melhor resultado da busca · side: destaque lateral · row: linha do arquivo · text: só texto */
    variant?: "lead" | "top" | "side" | "row" | "text";
    /** Substitui o resumo padrão (ex.: trecho onde o termo buscado aparece). */
    excerpt?: string;
    query?: string;
    as?: "h2" | "h3";
    showCategory?: boolean;
}

const SIZES: Record<NonNullable<CardProps["variant"]>, string> = {
    lead: "(max-width: 760px) 100vw, 55vw",
    top: "(max-width: 760px) 100vw, 50vw",
    side: "(max-width: 760px) 40vw, 18vw",
    row: "(max-width: 760px) 30vw, 220px",
    text: "0px",
};

const Card = ({ artigo, variant = "row", query, excerpt, as: Heading = "h3", showCategory = true }: CardProps) => {
    const { title, slug, author, date, image, content } = artigo;
    const categoria = getCategoria(artigo.category);

    const limit = variant === "lead" ? 220 : 170;
    const resume =
        excerpt ?? (content.length > limit ? `${content.substring(0, content.lastIndexOf(" ", limit))}…` : content);

    return (
        <article className={`${Style.card} ${Style[variant]}`}>
            <Link href={`/artigos/${slug}`} className={Style.card__link}>
                {variant === "row" && (
                    <time className={Style.card__date} dateTime={date}>
                        <span>{formatDate(date, "day")}</span>
                        <span className={Style.card__year}>{date.slice(0, 4)}</span>
                    </time>
                )}

                {variant !== "text" && (
                    <Print src={image} alt="" sizes={SIZES[variant]} className={Style.card__image} />
                )}

                <div className={Style.card__info}>
                    {showCategory && categoria && <p className={Style.card__category}>{categoria.name}</p>}
                    <Heading className={Style.card__title}>
                        <span className={Style.card__titleText}>
                            <Highlight text={title} query={query} />
                        </span>
                    </Heading>
                    {variant !== "side" && (
                        <p className={Style.card__description}>
                            <Highlight text={resume} query={query} />
                        </p>
                    )}
                    <p className={Style.card__footer}>
                        <span className={Style.card__author}>{author}</span>
                        {variant !== "row" && (
                            <time dateTime={date} className={Style.card__meta}>
                                {formatDate(date)}
                            </time>
                        )}
                        <span className={Style.card__meta}>{readingTime(artigo)} min de leitura</span>
                    </p>
                    {variant === "top" && (
                        <span className={Style.card__cta} aria-hidden="true">
                            Ler artigo
                        </span>
                    )}
                </div>
            </Link>
        </article>
    );
};

export default Card;
