import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Grid from "../../components/Grid";
import Style from "../../listing.module.css";
import { Categorias, getArtigosPorCategoria, getCategoria } from "@/lib/blog";

interface CategoriaPageProps {
    params: Promise<{ slug: string }>;
}

export const dynamic = "force-static";
export const dynamicParams = false;

export async function generateStaticParams() {
    return Categorias.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: CategoriaPageProps): Promise<Metadata> {
    const { slug } = await params;
    const categoria = getCategoria(slug);
    if (!categoria) return { title: "Assunto não encontrado" };
    return { title: categoria.name, description: categoria.summary };
}

export default async function CategoriaPage({ params }: CategoriaPageProps) {
    const { slug } = await params;
    const categoria = getCategoria(slug);
    if (!categoria) return notFound();

    const artigos = getArtigosPorCategoria(categoria.slug);

    return (
        <div className="wrap">
            <header className={Style.listing__header}>
                <h1 className={Style.listing__title}>{categoria.name}</h1>
                <div className={Style.listing__aside}>
                    <p className={Style.listing__summary}>{categoria.summary}</p>
                    <p className={Style.listing__count}>
                        {artigos.length} {artigos.length === 1 ? "artigo publicado" : "artigos publicados"}
                    </p>
                </div>
            </header>

            <Grid artigos={artigos} showCategory={false} />

            <nav className={Style.listing__others} aria-label="Outros assuntos">
                <h2>Outros assuntos</h2>
                <ul>
                    {Categorias.filter((c) => c.slug !== categoria.slug).map((c) => (
                        <li key={c.slug}>
                            <Link href={`/categorias/${c.slug}`}>{c.name}</Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </div>
    );
}
