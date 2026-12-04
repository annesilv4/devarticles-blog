import type { Metadata } from "next";
import Link from "next/link";
import { PendingRegion, SearchTransition, TransitionLink } from "../components/SearchTransition";
import Grid from "../components/Grid";
import Card from "../components/Card";
import SearchHeader from "./SearchHeader";
import Style from "./Search.module.css";
import { Categorias, getArtigos, searchArtigos, snippet, suggestedTerms } from "@/lib/blog";
import type { CategoriaSlug } from "@/types/types";

type Ordem = "relevancia" | "recentes";

interface BuscaPageProps {
    searchParams: Promise<{ q?: string | string[]; categoria?: string | string[]; ordem?: string | string[] }>;
}

const first = (v?: string | string[]) => (Array.isArray(v) ? v[0] : v) ?? "";

export async function generateMetadata({ searchParams }: BuscaPageProps): Promise<Metadata> {
    const query = first((await searchParams).q).trim();
    return {
        title: query ? `Resultados para “${query}”` : "Pesquisar artigos",
        description: "Encontre artigos por tema, tecnologia ou autor.",
        robots: query ? { index: false } : undefined,
    };
}

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export default async function BuscaPage({ searchParams }: BuscaPageProps) {
    const params = await searchParams;
    const query = first(params.q).trim();
    const ordem: Ordem = first(params.ordem) === "recentes" ? "recentes" : "relevancia";

    // A lógica de busca é a mesma de sempre; filtro e ordenação atuam sobre o resultado dela
    const resultados = query ? searchArtigos(query) : [];

    const contagem = Categorias.map((c) => ({
        ...c,
        total: resultados.filter((a) => a.category === c.slug).length,
    })).filter((c) => c.total > 0);

    const pedida = first(params.categoria) as CategoriaSlug;
    const categoria = contagem.find((c) => c.slug === pedida);

    const filtrados = resultados.filter((a) => !categoria || a.category === categoria.slug);
    const lista = ordem === "recentes" ? [...filtrados].sort((a, b) => b.date.localeCompare(a.date)) : filtrados;
    const [melhor, ...demais] = ordem === "relevancia" ? lista : [];

    const href = (changes: { categoria?: string | null; ordem?: Ordem }) => {
        const sp = new URLSearchParams({ q: query });
        const cat = changes.categoria === undefined ? categoria?.slug : changes.categoria;
        const ord = changes.ordem ?? ordem;
        if (cat) sp.set("categoria", cat);
        if (ord !== "relevancia") sp.set("ordem", ord);
        return `/busca?${sp.toString()}`;
    };

    let status = "";
    if (query && resultados.length === 0) status = "Nenhum artigo encontrado.";
    else if (query && categoria)
        status = `${plural(filtrados.length, "artigo", "artigos")} em ${categoria.name}, de ${resultados.length} no total.`;
    else if (query)
        status = `${plural(resultados.length, "artigo encontrado", "artigos encontrados")} em ${plural(contagem.length, "assunto", "assuntos")}.`;

    const excerptFor = (a: Parameters<typeof snippet>[0]) => snippet(a, query);

    return (
        <SearchTransition>
            <div className="wrap">
                <SearchHeader query={query} status={query ? status : ""} ordem={ordem === "recentes" ? ordem : undefined} />

                <PendingRegion>
                    {resultados.length > 0 && (
                        <>
                            <div className={Style.toolbar}>
                                <nav aria-label="Filtrar por assunto" className={Style.filters}>
                                    <ul>
                                        <li>
                                            <TransitionLink href={href({ categoria: null })} aria-current={!categoria ? "true" : undefined}>
                                                Todos <span className={Style.filters__count}>{resultados.length}</span>
                                            </TransitionLink>
                                        </li>
                                        {contagem.map((c) => (
                                            <li key={c.slug}>
                                                <TransitionLink
                                                    href={href({ categoria: c.slug })}
                                                    aria-current={categoria?.slug === c.slug ? "true" : undefined}
                                                >
                                                    {c.name} <span className={Style.filters__count}>{c.total}</span>
                                                </TransitionLink>
                                            </li>
                                        ))}
                                    </ul>
                                </nav>

                                <div className={Style.sort} role="group" aria-labelledby="ordenar">
                                    <span id="ordenar" className={Style.sort__label}>
                                        Ordenar por
                                    </span>
                                    <TransitionLink href={href({ ordem: "relevancia" })} aria-current={ordem === "relevancia" ? "true" : undefined}>
                                        Relevância
                                    </TransitionLink>
                                    <TransitionLink href={href({ ordem: "recentes" })} aria-current={ordem === "recentes" ? "true" : undefined}>
                                        Mais recentes
                                    </TransitionLink>
                                </div>
                            </div>

                            <div className={Style.results} key={`${categoria?.slug ?? "todos"}-${ordem}`}>
                                {melhor && (
                                    <section className={Style.top} aria-labelledby="mais-relevante">
                                        <h2 id="mais-relevante" className={Style.top__label}>
                                            Mais relevante
                                        </h2>
                                        <Card
                                            artigo={melhor}
                                            variant="top"
                                            query={query}
                                            excerpt={snippet(melhor, query, 260)}
                                            showCategory={!categoria}
                                        />
                                    </section>
                                )}

                                {(ordem === "recentes" ? lista : demais).length > 0 && (
                                    <section aria-labelledby="lista-resultados">
                                        <h2 id="lista-resultados" className={melhor ? Style.list__label : "visually-hidden"}>
                                            {melhor ? "Outros resultados" : "Resultados do mais recente ao mais antigo"}
                                        </h2>
                                        <Grid artigos={ordem === "recentes" ? lista : demais} query={query} excerptFor={excerptFor} showCategory={!categoria} />
                                    </section>
                                )}
                            </div>
                        </>
                    )}

                    {resultados.length === 0 && <EmptyState query={query} />}
                </PendingRegion>
            </div>
        </SearchTransition>
    );
}

function EmptyState({ query }: { query: string }) {
    const termos = suggestedTerms().filter((t) => t.toLowerCase() !== query.toLowerCase());
    const recentes = getArtigos().slice(0, 3);

    return (
        <div className={Style.empty}>
            <section className={Style.empty__main} aria-labelledby="sugestoes">
                <h2 id="sugestoes" className={Style.empty__title}>
                    {query ? "Vamos tentar de outro jeito" : "Por onde começar"}
                </h2>

                {query && (
                    <ul className={Style.empty__tips}>
                        <li>Confira a grafia: “{query}” não aparece em nenhum título ou texto publicado.</li>
                        <li>Prefira termos curtos, como o nome de uma tecnologia ou ferramenta.</li>
                        <li>Use menos palavras: todos os termos digitados precisam aparecer no artigo.</li>
                    </ul>
                )}

                <h3 className={Style.empty__subtitle}>{query ? "Buscas que trazem resultados" : "Buscas sugeridas"}</h3>
                <ul className={Style.chips}>
                    {termos.map((t) => (
                        <li key={t}>
                            <Link href={`/busca?q=${encodeURIComponent(t)}`}>{t}</Link>
                        </li>
                    ))}
                </ul>

                <h3 className={Style.empty__subtitle}>Ou explore um assunto</h3>
                <ul className={Style.chips}>
                    {Categorias.map((c) => (
                        <li key={c.slug}>
                            <Link href={`/categorias/${c.slug}`}>{c.name}</Link>
                        </li>
                    ))}
                </ul>

                {query && (
                    <Link href="/busca" className={Style.empty__clear}>
                        Limpar busca
                    </Link>
                )}
            </section>

            <section className={Style.empty__aside} aria-labelledby="recentes">
                <h2 id="recentes" className={Style.empty__asideTitle}>
                    Publicados recentemente
                </h2>
                <ul>
                    {recentes.map((a) => (
                        <li key={a.id}>
                            <Card artigo={a} variant="text" />
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
}
