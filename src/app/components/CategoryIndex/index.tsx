import Link from "next/link";
import Style from "./CategoryIndex.module.css";
import { Categorias, getArtigosPorCategoria } from "@/lib/blog";

/** Índice de assuntos: cada coluna mostra a categoria e seus artigos reais. */
const CategoryIndex = () => {
    return (
        <ul className={Style.index}>
            {Categorias.map((categoria) => {
                const artigos = getArtigosPorCategoria(categoria.slug);
                return (
                    <li key={categoria.slug} className={Style.index__item}>
                        <Link href={`/categorias/${categoria.slug}`} className={Style.index__head}>
                            <span className={Style.index__name}>{categoria.name}</span>
                            <span className={Style.index__count}>
                                {artigos.length} {artigos.length === 1 ? "artigo" : "artigos"}
                            </span>
                        </Link>
                        <p className={Style.index__summary}>{categoria.summary}</p>
                        <ul className={Style.index__list}>
                            {artigos.map((artigo) => (
                                <li key={artigo.id}>
                                    <Link href={`/artigos/${artigo.slug}`}>{artigo.title}</Link>
                                </li>
                            ))}
                        </ul>
                    </li>
                );
            })}
        </ul>
    );
};

export default CategoryIndex;
