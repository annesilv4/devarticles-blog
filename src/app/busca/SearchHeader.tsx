import Link from "next/link";
import SearchForm from "../components/SearchForm";
import Style from "./Search.module.css";

type SearchHeaderProps = {
    query: string;
    /** Texto de status; `undefined` mostra o esqueleto (carregamento). */
    status?: string;
    ordem?: string;
};

/** Cabeçalho da busca, compartilhado pela página e pelo estado de carregamento. */
const SearchHeader = ({ query, status, ordem }: SearchHeaderProps) => {
    const long = query.length > 16;

    return (
        <header className={Style.head}>
            <Link href="/" className={Style.back}>
                <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M12 4.5L6.5 10l5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Voltar para o início
            </Link>

            <div className={Style.head__grid}>
                <div className={Style.head__text}>
                    {query ? (
                        <h1 className={Style.head__title}>
                            <span className={Style.head__kicker}>Resultados da pesquisa para</span>
                            <span className={`${Style.head__term} ${long ? Style.head__termLong : ""}`}>
                                <span className={Style.term__ink}>“{query}”</span>
                            </span>
                        </h1>
                    ) : (
                        <h1 className={`${Style.head__title} ${Style.head__plain}`}>Pesquisar artigos</h1>
                    )}

                    <div className={Style.head__status}>
                        {status === undefined ? (
                            <span className={Style.skeleton__line} aria-hidden="true" />
                        ) : (
                            <p className={Style.head__count} role="status">
                                {status}
                            </p>
                        )}
                        <p className={Style.head__desc}>
                            A busca procura no título, no texto, no autor e no assunto de cada artigo, sem diferenciar acentos.
                        </p>
                    </div>
                </div>

                <div className={Style.head__field}>
                    <SearchForm key={query} defaultValue={query} keep={{ ordem }} autoFocus={!query} />
                </div>
            </div>
        </header>
    );
};

export default SearchHeader;
