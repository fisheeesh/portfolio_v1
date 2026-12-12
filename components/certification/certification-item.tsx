import { Reveal } from "../shared/reveal";
import { TechTag } from "../shared/tech-tag";

interface Props {
    title: string,
    school: string,
    date: string,
    link: string,
    description: string,
    tech: string[]
}

export const CertificationItem = ({
    title,
    school,
    date,
    link,
    description,
    tech,
}: Props) => {

    return (
        <div className="mb-[2.4rem] space-y-3 pt-0 px-[1.2rem] pb-[2.4rem] border-b border-b-gray-300 max-[480px]:pt-0 max-[480px]:px-0 max-[480px]:pb-[2.4rem]">
            <div className="flex items-center justify-between max-[700px]:flex-col max-[700px]:items-start">
                <Reveal>
                    <span className="font-bold text-2xl">{title}</span>
                </Reveal>
                <Reveal>
                    <span className="font-medium">{date}</span>
                </Reveal>
            </div>

            <div className="flex items-center justify-between max-[700px]:flex-col max-[700px]:items-start">
                <Reveal>
                    <span className="text-brand font-bold">{school}</span>
                </Reveal>
                <Reveal>
                    <a
                        href={link}
                        className="transition font-medium duration-200 hover:text-brand"
                        target="_blank"
                        rel="nofollow"
                        title="View Certificate"
                        aria-label="View Certificate"
                    >
                        Certificate
                    </a>
                </Reveal>
            </div>
            <Reveal>
                <p className="md:text-justify">{description}</p>
            </Reveal>
            <Reveal>
                <div className="flex flex-wrap gap-2 pt-1">
                    {tech.map((item) => (
                        <TechTag key={item} name={item} />
                    ))}
                </div>
            </Reveal>
        </div>
    );
};
