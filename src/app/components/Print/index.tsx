import Image from "next/image";
import Style from "./Print.module.css";

type PrintProps = {
    src: string;
    alt: string;
    sizes: string;
    /** "cyan": cópia em cianótipo que revela as cores no hover/foco do link pai.
     *  "develop": revela as cores uma única vez ao carregar (página do artigo). */
    mode?: "cyan" | "develop";
    preload?: boolean;
    className?: string;
};

const Print = ({ src, alt, sizes, mode = "cyan", preload = false, className = "" }: PrintProps) => {
    return (
        <div className={`${Style.print} ${Style[mode]} ${className}`} data-print>
            <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className={Style.print__img} />
        </div>
    );
};

export default Print;
