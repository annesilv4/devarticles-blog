import Link from "next/link";
import Style from "./Title.module.css";

type TitleProps = {
    title: string;
    id?: string;
    description?: string;
    link?: { href: string; label: string };
};

const Title = ({ title, id, description, link }: TitleProps) => {
    return (
        <div className={Style.title__wrap}>
            <div>
                <h2 id={id} className={Style.title}>
                    {title}
                </h2>
                {description && <p className={Style.title__description}>{description}</p>}
            </div>
            {link && (
                <Link href={link.href} className={Style.title__link}>
                    {link.label}
                </Link>
            )}
        </div>
    );
};

export default Title;
