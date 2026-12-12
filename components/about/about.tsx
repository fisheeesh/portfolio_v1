import { AiOutlineArrowRight } from "react-icons/ai";
import Wave from "../shared/wave";
import { SectionHeader } from "../shared/section-header";
import { Reveal } from "../shared/reveal";
import { Stats } from "../shared/stats";
import { Socials } from "../shared/socials";

const About = () => {
    return (
        <>
            <Wave />
            <section id="about" className="relative z-[10] w-[90%] max-w-[1150px] mx-auto overflow-hidden pt-28 pb-48 px-4 max-[480px]:text-[1.6rem]">
                <SectionHeader title="About" dir="l" />
                <div className="grid grid-cols-[1fr_360px] gap-6 max-[992px]:grid-cols-1">
                    <div>
                        <Reveal>
                            <p className="mb-6 text-[15px] sm:text-base md:text-justify first-letter:bg-brand first-letter:text-white first-letter:rounded first-letter:mr-2 first-letter:p-[6px] sm:first-letter:text-[1.4rem] first-letter:text-[1.3rem] first-letter:font-bold first-letter:float-left">
                                Hello there! Name&apos;s Swam Yi Phyo, and I&apos;m a full-stack developer who genuinely loves building things worth being proud of. I care about clean code, minimalist UI, and shipping stuff that actually works in production, not just in demos. Most of my time goes into figuring out the right way to solve a problem before writing a single line, then building it so it&apos;s fast, scalable, and polished on every device.
                            </p>
                        </Reveal>
                        <Reveal>
                            <p className="mb-6 text-[15px] sm:text-base md:text-justify">
                                On the frontend I lean on <strong>React</strong> and <strong>Next.js</strong> with TypeScript, and on the backend I work mostly with <strong>FastAPI</strong> and <strong>Node.js</strong>. I also work a lot with agentic coding these days, wiring up AI tools and harnesses to move faster and offload the grunt work while I focus on architecture and the hard decisions. After shipping real enterprise systems and building a lot alongside AI, big and complex is where I feel most at home.
                            </p>
                        </Reveal>
                        <Reveal>
                            <p className="mb-6 text-[15px] sm:text-base md:text-justify max-[480px]:text-left">
                                Outside of code, golf keeps my head clear, and I&apos;m a big Naruto guy. I chase progress like it&apos;s the only option, so let&apos;s connect and build something worth shipping.
                            </p>
                        </Reveal>
                        <Reveal>
                            <div className="flex items-center gap-6">
                                <div className="flex items-center gap-2 text-lg font-medium text-brand">
                                    <span>Links</span>
                                    <AiOutlineArrowRight aria-hidden="true" />
                                </div>
                                <Socials />
                            </div>
                        </Reveal>
                    </div>
                    <Stats />
                </div>
            </section>
        </>
    );
};

export default About;