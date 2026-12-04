"use client";

import { useRef, useState } from "react";
import Form from "next/form";
import Style from "./SearchForm.module.css";
import { useSearchTransition } from "../SearchTransition";

type SearchFormProps = {
    defaultValue?: string;
    /** Parâmetros mantidos numa nova busca (ex.: ordenação escolhida). */
    keep?: Record<string, string | undefined>;
    autoFocus?: boolean;
};

const SearchForm = ({ defaultValue = "", keep = {}, autoFocus = false }: SearchFormProps) => {
    const id = "busca-page";
    const input = useRef<HTMLInputElement>(null);
    const [value, setValue] = useState(defaultValue);
    const transition = useSearchTransition();

    const clear = () => {
        setValue("");
        input.current?.focus();
    };

    return (
        <Form
            action="/busca"
            role="search"
            className={`${Style.search} ${Style.page}`}
            onSubmit={(e) => {
                // Na página de resultados, a nova busca acontece dentro da transição
                if (!transition) return;
                e.preventDefault();
                const data = new URLSearchParams();
                new FormData(e.currentTarget).forEach((v, k) => typeof v === "string" && v && data.set(k, v));
                transition.navigate(`/busca?${data.toString()}`);
            }}
        >
            <label htmlFor={id} className="visually-hidden">
                Buscar artigos
            </label>
            <svg className={Style.search__icon} viewBox="0 0 20 20" aria-hidden="true">
                <circle cx="8.5" cy="8.5" r="5.75" fill="none" stroke="currentColor" strokeWidth="1.75" />
                <path d="M13 13l4.5 4.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
            </svg>
            <input
                ref={input}
                id={id}
                name="q"
                type="search"
                placeholder="Tecnologia, conceito ou autor"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === "Escape" && value) {
                        e.preventDefault();
                        clear();
                    }
                }}
                autoComplete="off"
                enterKeyHint="search"
                autoFocus={autoFocus}
                className={Style.search__input}
            />
            {Object.entries(keep).map(([name, v]) => (v ? <input key={name} type="hidden" name={name} value={v} /> : null))}

            <button
                type="button"
                className={Style.search__clear}
                onClick={clear}
                data-visible={value.length > 0}
                tabIndex={value.length > 0 ? 0 : -1}
                aria-hidden={value.length === 0}
            >
                <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M6 6l8 8M14 6l-8 8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                </svg>
                <span className="visually-hidden">Limpar termo</span>
            </button>
            <button type="submit" className={Style.search__submit}>
                Buscar
            </button>
        </Form>
    );
};

export default SearchForm;
