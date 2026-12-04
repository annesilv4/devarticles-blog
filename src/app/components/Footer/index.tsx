import Link from "next/link";
import Style from "./Footer.module.css";
import { Categorias } from "@/lib/blog";

const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer className={Style.footer}>
            <div className={`wrap ${Style.footer__grid}`}>
                <div className={Style.footer__brand}>
                    <p className={Style.footer__wordmark}>DevArticles</p>
                    <p className={Style.footer__tagline}>Artigos e tutoriais para desenvolvedores.</p>
                </div>

                <nav className={Style.footer__nav} aria-label="Assuntos no rodapé">
                    <h2 className={Style.footer__heading}>Assuntos</h2>
                    <ul>
                        {Categorias.map((c) => (
                            <li key={c.slug}>
                                <Link href={`/categorias/${c.slug}`}>{c.name}</Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <nav className={Style.footer__nav} aria-label="Navegação no rodapé">
                    <h2 className={Style.footer__heading}>Navegar</h2>
                    <ul>
                        <li>
                            <Link href="/">Início</Link>
                        </li>
                        <li>
                            <Link href="/#arquivo">Arquivo</Link>
                        </li>
                        <li>
                            <Link href="/busca">Buscar</Link>
                        </li>
                    </ul>
                </nav>
            </div>

            <div className={`wrap ${Style.footer__bottom}`}>
                <p className={Style.footer__text}>DevArticles {year}</p>
                <p className={Style.footer__text}>&copy; Todos os direitos reservados.</p>
            </div>
        </footer>
    );
};

export default Footer;
