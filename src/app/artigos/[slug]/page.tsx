import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Style from "./DetailArtigo.module.css";
import Print from "../../components/Print";
import Card from "../../components/Card";
import ReadingProgress from "../../components/ReadingProgress";
import { formatDate, getArtigo, getArtigos, getCategoria, paragraphs, readingTime } from "@/lib/blog";

interface ArtigoPageProps {
    params: Promise<{
        slug: string;
    }>;
}

export const dynamic = "force-static";

export async function generateStaticParams() {
    return getArtigos().map((artigo) => ({
        slug: artigo.slug,
    }));
}

export async function generateMetadata({ params }: ArtigoPageProps): Promise<Metadata> {
    const { slug } = await params;
    const artigo = getArtigo(slug);

    if (!artigo) {
        return {
            title: "Artigo não encontrado",
            description: "Este artigo não existe",
        };
    }

    return {
        title: artigo.title,
        description: artigo.content.substring(0, 120) + "...",
        openGraph: {
            title: `${artigo.title} | DevArticles`,
            description: artigo.description,
            images: [`${artigo.image}`],
        },
    };
}

export default async function ArtigoPage({ params }: ArtigoPageProps) {
    const { slug } = await params;
    const artigo = getArtigo(slug);

    if (!artigo) {
        return notFound();
    }

    const categoria = getCategoria(artigo.category);
    const datePt = formatDate(artigo.date);
    const minutos = readingTime(artigo);

    // Continue lendo: primeiro do mesmo assunto, depois os mais recentes
    const outros = getArtigos().filter((a) => a.id !== artigo.id);
    const relacionados = [
        ...outros.filter((a) => a.category === artigo.category),
        ...outros.filter((a) => a.category !== artigo.category),
    ].slice(0, 3);

    return (
        <>
            <ReadingProgress target="texto" />
            <article className={Style.detalhes}>
                <header className={`wrap ${Style.detalhes__header}`}>
                    <nav aria-label="Trilha de navegação" className={Style.detalhes__crumbs}>
                        <ol>
                            <li>
                                <Link href="/">Início</Link>
                            </li>
                            {categoria && (
                                <li>
                                    <Link href={`/categorias/${categoria.slug}`}>{categoria.name}</Link>
                                </li>
                            )}
                        </ol>
                    </nav>
                    <div className={Style.detalhes__headline}>
                        <h1 className={Style.detalhes__title}>{artigo.title}</h1>
                        <p className={Style.detalhes__dek}>{artigo.content}</p>
                    </div>
                </header>

                <figure className={`wrap ${Style.detalhes__figure}`}>
                    <Print
                        src={artigo.image}
                        alt={`Imagem de capa do artigo ${artigo.title}`}
                        sizes="(max-width: 1280px) 100vw, 1200px"
                        mode="develop"
                        preload
                        className={Style.detalhes__image}
                    />
                </figure>

                <div className={`wrap ${Style.detalhes__body}`}>
                    <aside className={Style.detalhes__meta} aria-label="Sobre este artigo">
                        <dl>
                            <div>
                                <dt>Por</dt>
                                <dd className={Style.meta__author}>{artigo.author}</dd>
                            </div>
                            <div>
                                <dt>Publicado em</dt>
                                <dd>
                                    <time dateTime={artigo.date}>{datePt}</time>
                                </dd>
                            </div>
                            <div>
                                <dt>Leitura</dt>
                                <dd>{minutos} minutos</dd>
                            </div>
                            {categoria && (
                                <div>
                                    <dt>Assunto</dt>
                                    <dd>
                                        <Link href={`/categorias/${categoria.slug}`} className={Style.meta__link}>
                                            {categoria.name}
                                        </Link>
                                    </dd>
                                </div>
                            )}
                        </dl>
                    </aside>

                    <div id="texto" className={Style.detalhes__info}>
                        {paragraphs(artigo.description).map((p, i) => (
                            <p key={i}>{p}</p>
                        ))}
                        <p className={Style.detalhes__end}>
                            <Link href="/" className={Style.detalhes__voltar}>
                                Voltar para o início
                            </Link>
                        </p>
                    </div>
                </div>
            </article>

            <section className={`wrap ${Style.related}`} aria-labelledby="continue">
                <h2 id="continue" className={Style.related__title}>
                    Continue lendo
                </h2>
                <ul className={Style.related__list}>
                    {relacionados.map((a) => (
                        <li key={a.id}>
                            <Card artigo={a} variant="text" />
                        </li>
                    ))}
                </ul>
            </section>
        </>
    );
}
