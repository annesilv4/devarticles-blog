import { Artigos } from "./artigos";
import type { Artigo, Categoria, CategoriaSlug } from "@/types/types";

export const Categorias: Categoria[] = [
    { slug: "front-end", name: "Front-end", summary: "React, Next.js e TypeScript para construir interfaces." },
    { slug: "css", name: "CSS", summary: "Layout, estilo e sistemas de design no navegador." },
    { slug: "back-end", name: "Back-end", summary: "APIs, servidores e bancos de dados com Node.js." },
    { slug: "ferramentas", name: "Ferramentas", summary: "Git, Docker e o fluxo de trabalho do dia a dia." },
    { slug: "qualidade", name: "Qualidade", summary: "Testes automatizados e performance na web." },
];

/** Todos os artigos, do mais recente para o mais antigo. */
export function getArtigos(): Artigo[] {
    return [...(Artigos as Artigo[])].sort((a, b) => b.date.localeCompare(a.date));
}

export function getArtigo(slug: string): Artigo | undefined {
    return getArtigos().find((artigo) => artigo.slug === slug);
}

export function getCategoria(slug: string): Categoria | undefined {
    return Categorias.find((categoria) => categoria.slug === slug);
}

export function getArtigosPorCategoria(slug: CategoriaSlug): Artigo[] {
    return getArtigos().filter((artigo) => artigo.category === slug);
}

/** Datas ISO (AAAA-MM-DD) são tratadas em UTC para não "voltar um dia" no fuso do Brasil. */
export function formatDate(date: string, style: "long" | "day" = "long"): string {
    const d = new Date(`${date}T00:00:00Z`);
    if (style === "day") {
        // "8 mar." — dia e mês abreviado, para colunas de data
        const day = d.getUTCDate();
        const month = d.toLocaleDateString("pt-BR", { timeZone: "UTC", month: "short" });
        return `${day} ${month}`;
    }
    return d.toLocaleDateString("pt-BR", { timeZone: "UTC", day: "numeric", month: "long", year: "numeric" });
}

export function readingTime(artigo: Artigo): number {
    const words = `${artigo.content} ${artigo.description}`.trim().split(/\s+/).length;
    return Math.max(1, Math.round(words / 200));
}

export function paragraphs(text: string): string[] {
    return text
        .split("\n")
        .map((p) => p.trim())
        .filter(Boolean);
}

function normalize(text: string): string {
    return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

/** Busca sem diferenciar maiúsculas e acentos. Títulos com correspondência vêm primeiro. */
export function searchArtigos(query: string): Artigo[] {
    const terms = normalize(query).split(/\s+/).filter(Boolean);
    if (terms.length === 0) return [];

    return getArtigos()
        .map((artigo) => {
            const categoria = getCategoria(artigo.category)?.name ?? "";
            const title = normalize(artigo.title);
            const body = normalize(`${artigo.content} ${artigo.description} ${artigo.author} ${categoria}`);
            const matchesAll = terms.every((t) => title.includes(t) || body.includes(t));
            const score = terms.reduce((acc, t) => acc + (title.includes(t) ? 3 : 0) + (body.includes(t) ? 1 : 0), 0);
            return { artigo, score: matchesAll ? score : 0 };
        })
        .filter((r) => r.score > 0)
        .sort((a, b) => b.score - a.score)
        .map((r) => r.artigo);
}

export { normalize };

/**
 * Trecho do artigo em torno da primeira ocorrência de um termo buscado,
 * para o leitor ver por que o resultado apareceu. Sem ocorrência, usa o resumo.
 */
export function snippet(artigo: Artigo, query: string, size = 190): string {
    const terms = normalize(query).split(/\s+/).filter((t) => t.length > 1);
    const fallback = artigo.content.length > size ? `${artigo.content.slice(0, artigo.content.lastIndexOf(" ", size))}…` : artigo.content;
    if (terms.length === 0) return fallback;

    for (const source of [artigo.content, ...paragraphs(artigo.description)]) {
        const folded = normalize(source);
        if (folded.length !== source.length) continue;
        const hit = Math.min(...terms.map((t) => folded.indexOf(t)).filter((i) => i >= 0));
        if (!Number.isFinite(hit)) continue;

        let start = Math.max(0, hit - Math.round(size * 0.3));
        if (start > 0) start = source.indexOf(" ", start) + 1;
        let end = Math.min(source.length, start + size);
        if (end < source.length) end = source.lastIndexOf(" ", end);
        return `${start > 0 ? "…" : ""}${source.slice(start, end).trim()}${end < source.length ? "…" : ""}`;
    }
    return fallback;
}

/** Termos sugeridos para novas buscas: só entram os que trazem resultados reais. */
export function suggestedTerms(): string[] {
    return ["React", "TypeScript", "CSS Grid", "Docker", "Git", "Testes", "Performance", "API"].filter(
        (term) => searchArtigos(term).length > 0,
    );
}
