import { Fragment } from "react";

/** Destaca termos de busca com <mark>, ignorando maiúsculas e acentos. */
const Highlight = ({ text, query }: { text: string; query?: string }) => {
    const terms = (query ?? "")
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .toLowerCase()
        .split(/\s+/)
        .filter((t) => t.length > 1);

    if (terms.length === 0) return <>{text}</>;

    // Texto normalizado caractere a caractere, mantendo o índice original
    const chars = Array.from(text);
    const folded = chars.map((c) => c.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()).join("");
    if (folded.length !== chars.length) return <>{text}</>;

    const hit = new Array<boolean>(chars.length).fill(false);
    for (const term of terms) {
        let i = folded.indexOf(term);
        while (i !== -1) {
            for (let k = i; k < i + term.length; k++) hit[k] = true;
            i = folded.indexOf(term, i + term.length);
        }
    }

    const parts: { text: string; mark: boolean }[] = [];
    chars.forEach((c, i) => {
        const last = parts[parts.length - 1];
        if (last && last.mark === hit[i]) last.text += c;
        else parts.push({ text: c, mark: hit[i] });
    });

    return (
        <>
            {parts.map((p, i) => (p.mark ? <mark key={i}>{p.text}</mark> : <Fragment key={i}>{p.text}</Fragment>))}
        </>
    );
};

export default Highlight;
