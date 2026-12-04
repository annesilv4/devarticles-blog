import Grid from "./components/Grid";
import Title from "./components/Title";
import Hero from "./components/Hero";
import Card from "./components/Card";
import CategoryIndex from "./components/CategoryIndex";
import { getArtigos } from "@/lib/blog";
import Style from "./page.module.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "DevArticles | Artigos em Destaque" },
  description: "Confira os principais artigos sobre desenvolvimento web",
};

export const dynamic = "force-static";

export default async function Home() {
  const artigos = getArtigos();
  const [principal, lead, ...resto] = artigos;
  const laterais = resto.slice(0, 2);
  const arquivo = resto.slice(2);

  return (
    <>
      <Hero artigo={principal} />

      <section className={`wrap ${Style.section}`} aria-labelledby="destaques">
        <Title id="destaques" title="Em destaque" />
        <div className={Style.featured}>
          <div className={Style.featured__lead}>
            <Card artigo={lead} variant="lead" />
          </div>
          <ul className={Style.featured__side}>
            {laterais.map((artigo) => (
              <li key={artigo.id}>
                <Card artigo={artigo} variant="side" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={Style.topics} aria-labelledby="assuntos">
        <div className="wrap">
          <Title
            id="assuntos"
            title="Assuntos"
            description="Cinco trilhas para estudar no seu ritmo, do layout no navegador ao deploy em contêineres."
          />
          <CategoryIndex />
        </div>
      </section>

      <section className={`wrap ${Style.section}`} aria-labelledby="arquivo-titulo" id="arquivo">
        <Title id="arquivo-titulo" title="Arquivo" description="Todos os artigos anteriores, do mais novo ao mais antigo." />
        <Grid artigos={arquivo} />
      </section>
    </>
  );
}
