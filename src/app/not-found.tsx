import Link from "next/link";
import Style from "./listing.module.css";
import { Categorias } from "@/lib/blog";

export default function NotFound() {
    return (
        <div className="wrap">
            <header className={Style.listing__header}>
                <h1 className={Style.listing__title}>Página não encontrada</h1>
                <div className={Style.listing__aside}>
                    <p className={Style.listing__summary}>
                        O endereço pode ter mudado ou o artigo não existe. Volte para o início ou escolha um assunto.
                    </p>
                </div>
            </header>
            <section className={Style.listing__empty}>
                <ul>
                    <li>
                        <Link href="/">Ir para o início</Link>
                    </li>
                    {Categorias.map((c) => (
                        <li key={c.slug}>
                            <Link href={`/categorias/${c.slug}`}>{c.name}</Link>
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
}
