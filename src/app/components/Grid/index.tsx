import type { Artigo } from "@/types/types";
import Style from "./Grid.module.css";
import Card from "../Card";

type GridProps = {
    artigos: Artigo[];
    query?: string;
    showCategory?: boolean;
    /** Gera o resumo de cada item (ex.: trecho com o termo buscado). */
    excerptFor?: (artigo: Artigo) => string;
};

/** Lista editorial de artigos (arquivo, categorias e busca). */
const Grid = ({ artigos, query, showCategory = true, excerptFor }: GridProps) => {
    return (
        <ol className={Style.grid}>
            {artigos.map((artigo) => (
                <li key={artigo.id}>
                    <Card
                        artigo={artigo}
                        variant="row"
                        query={query}
                        showCategory={showCategory}
                        excerpt={excerptFor?.(artigo)}
                    />
                </li>
            ))}
        </ol>
    );
};

export default Grid;
