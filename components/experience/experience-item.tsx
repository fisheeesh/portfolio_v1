import { Reveal } from "../shared/reveal";
import { RichText } from "../shared/rich-text";
import { TechTag } from "../shared/tech-tag";

interface Props {
    title: string,
    role: string,
    date: string,
    location: string,
    description: string,
    tech: string[]
}

export const ExperienceItem = ({
    title,
    role,
    date,
    location,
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
                    <span className="text-brand font-bold">{role}</span>
                </Reveal>
                <Reveal>
                    <span className="font-medium">{location}</span>
                </Reveal>
            </div>
            <Reveal>
                <RichText text={description} className="space-y-3 md:text-justify" />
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
