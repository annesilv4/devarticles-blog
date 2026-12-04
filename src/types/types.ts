export type CategoriaSlug = "front-end" | "css" | "back-end" | "ferramentas" | "qualidade";

export interface Artigo {
    id: number;
    category: CategoriaSlug;
    title: string;
    slug: string;
    author: string;
    date: string;
    content: string;
    description: string;
    image: string;
}

export interface Categoria {
    slug: CategoriaSlug;
    name: string;
    summary: string;
}
