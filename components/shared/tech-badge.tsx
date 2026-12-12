import Image from "next/image";
import type { ReactNode } from "react";
import {
    SiCelery, SiClaude, SiClickhouse, SiCloudflare, SiDocker, SiExpress, SiFastapi, SiFramer,
    SiGraphql, SiJavascript, SiKubernetes, SiMongodb, SiMongoose, SiNextdotjs, SiNginx, SiNodedotjs, SiPostgresql,
    SiPrisma, SiPython, SiRabbitmq, SiReact, SiReactquery, SiReactrouter, SiRedis, SiRedux,
    SiShadcnui, SiSupabase, SiTailwindcss, SiTypescript, SiVmware,
} from "react-icons/si";

type IconProps = { className?: string; "aria-hidden"?: boolean };
type Logo = { Icon: (props: IconProps) => ReactNode } | { src: string };

const VectorIcon = (props: IconProps) => (
    <svg viewBox="0 0 64 64" fill="currentColor" {...props}>
        <path d="M53.968 13h9.521L40.814 50.415l-4.704-7.743zM22.555 50.218L45.111 13H33.86L22.785 31.195 11.706 13H0z" />
    </svg>
);
const GroqIcon = (props: IconProps) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M12.036 2c-3.853-.035-7 3-7.036 6.781-.035 3.782 3.055 6.872 6.908 6.907h2.42v-2.566h-2.292c-2.407.028-4.38-1.866-4.408-4.23-.029-2.362 1.901-4.298 4.308-4.326h.1c2.407 0 4.358 1.915 4.365 4.278v6.305c0 2.342-1.944 4.25-4.323 4.279a4.375 4.375 0 01-3.033-1.252l-1.851 1.818A7 7 0 0012.029 22h.092c3.803-.056 6.858-3.083 6.879-6.816v-6.5C18.907 4.963 15.817 2 12.036 2z" />
    </svg>
);

const LOGOS: Record<string, Logo> = {
    nextjs: { Icon: SiNextdotjs },
    react: { Icon: SiReact },
    reactjs: { Icon: SiReact },
    typescript: { Icon: SiTypescript },
    javascript: { Icon: SiJavascript },
    nodejs: { Icon: SiNodedotjs },
    expressjs: { Icon: SiExpress },
    python: { Icon: SiPython },
    fastapi: { Icon: SiFastapi },
    supabase: { Icon: SiSupabase },
    framermotion: { Icon: SiFramer },
    tailwind: { Icon: SiTailwindcss },
    tailwindcss: { Icon: SiTailwindcss },
    shadcnui: { Icon: SiShadcnui },
    tanstackquery: { Icon: SiReactquery },
    redux: { Icon: SiRedux },
    zustand: { src: "/tech/zustand.webp" },
    mongodb: { Icon: SiMongodb },
    postgresql: { Icon: SiPostgresql },
    redis: { Icon: SiRedis },
    rabbitmq: { Icon: SiRabbitmq },
    prisma: { Icon: SiPrisma },
    mongoose: { Icon: SiMongoose },
    docker: { Icon: SiDocker },
    kubernetes: { Icon: SiKubernetes },
    claudecode: { Icon: SiClaude },
    codex: { src: "/tech/codex.svg" },
    reactrouter: { Icon: SiReactrouter },
    clickhouse: { Icon: SiClickhouse },
    vector: { Icon: VectorIcon },
    celery: { Icon: SiCelery },
    cloudflare: { Icon: SiCloudflare },
    nginx: { Icon: SiNginx },
    vmware: { Icon: SiVmware },
    graphql: { Icon: SiGraphql },
    groqai: { Icon: GroqIcon },
};

const toKey = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, "");

export const TechBadge = ({ name }: { name: string }) => {
    const logo = LOGOS[toKey(name)];

    return (
        <span
            className={`inline-flex cursor-default items-center gap-[7px] rounded-full border border-[#e4e6ee] bg-white py-1.5 text-[14.5px] font-medium leading-normal text-[#2b2c33] ${logo ? "pl-2.5 pr-[13px]" : "px-[13px]"}`}
        >
            {logo &&
                ("src" in logo ? (
                    <Image
                        src={logo.src}
                        alt=""
                        aria-hidden="true"
                        width={16}
                        height={16}
                        unoptimized
                        className="size-4 shrink-0 brightness-0 opacity-85"
                    />
                ) : (
                    <logo.Icon aria-hidden className="size-4 shrink-0 text-[#2b2c33]" />
                ))}
            {name}
        </span>
    );
};
