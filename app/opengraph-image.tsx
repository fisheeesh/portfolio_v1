import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Swam Yi Phyo, Full-Stack Developer. Grinding every day, ဘဝအတွက် နားရက်မရှိ. A manga-style panel with the avatar and the words SCHYEAH!!";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#111111";
const PAPER = "#fdfcf8";
const BRAND = "#3986FA";
const TAGLINE = { width: 1409, height: 219 };

const assetsPromise = Promise.all([
    readFile(path.join(process.cwd(), "assets/fonts/Bangers-Regular.ttf")),
    readFile(path.join(process.cwd(), "assets/fonts/Poppins-Bold.ttf")),
    readFile(path.join(process.cwd(), "assets/fonts/IBMPlexMono-Medium.ttf")),
    readFile(path.join(process.cwd(), "public/assets/yvl-syp.png")),
    readFile(path.join(process.cwd(), "assets/og/tagline-ink.png")),
]).then(([bangers, poppins, mono, avatar, tagline]) => ({
    fonts: [
        { name: "Bangers", data: bangers, weight: 400 as const, style: "normal" as const },
        { name: "Poppins", data: poppins, weight: 700 as const, style: "normal" as const },
        { name: "Plex Mono", data: mono, weight: 500 as const, style: "normal" as const },
    ],
    avatar: `data:image/png;base64,${avatar.toString("base64")}`,
    tagline: `data:image/png;base64,${tagline.toString("base64")}`,
}));

const rnd = (i: number) => {
    const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
    return x - Math.floor(x);
};

function MangaPanel({ height: h, avatar, tagline }: { height: number; avatar: string; tagline: string }) {
    const shift = (h - 630) / 2;
    const bottom = h - 24;
    const left = `24,24 624,24 540,${bottom} 24,${bottom}`;
    const right = `640,24 1176,24 1176,${bottom} 556,${bottom}`;
    const cx = 900;
    const cy = h / 2 + 55;
    const tagHeight = 27;
    const tagWidth = Math.round((tagHeight * TAGLINE.width) / TAGLINE.height);
    const lines = Array.from({ length: 110 }).map((_, i) => {
        const a = (i / 110) * Math.PI * 2 + rnd(i) * 0.03;
        const r1 = 215 + rnd(i + 300) * 70;
        const w = 0.004 + rnd(i + 600) * 0.012;
        const p = (r: number, ang: number) => `${(cx + Math.cos(ang) * r).toFixed(1)},${(cy + Math.sin(ang) * r).toFixed(1)}`;
        return `${p(r1, a)} ${p(1000, a - w)} ${p(1000, a + w)}`;
    });
    const dots: { x: number; y: number; r: number }[] = [];
    for (let y = h - 250; y <= h - 30; y += 14) {
        for (let x = 30; x <= 520; x += 14) {
            const r = 5.2 * (1 - Math.hypot(x - 30, y - bottom) / 420);
            if (r > 0.6) dots.push({ x, y, r });
        }
    }

    return (
        <div style={{ position: "relative", width: 1200, height: h, display: "flex", background: PAPER, fontFamily: "Bangers" }}>
            <svg width={1200} height={h} viewBox={`0 0 1200 ${h}`} style={{ position: "absolute", left: 0, top: 0 }}>
                <defs>
                    <clipPath id="left">
                        <polygon points={left} />
                    </clipPath>
                    <clipPath id="right">
                        <polygon points={right} />
                    </clipPath>
                </defs>
                <polygon points={left} fill="#ffffff" />
                <g clipPath="url(#left)">
                    {dots.map((d, i) => (
                        <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={BRAND} />
                    ))}
                </g>
                <polygon points={right} fill="#ffffff" />
                <g clipPath="url(#right)">
                    {lines.map((pts, i) => (
                        <polygon key={i} points={pts} fill={INK} />
                    ))}
                </g>
                <polygon points={left} fill="none" stroke={INK} strokeWidth={7} />
                <polygon points={right} fill="none" stroke={INK} strokeWidth={7} />
            </svg>
            <div style={{ position: "absolute", left: 710, top: cy - 190, width: 380, height: 380, display: "flex", backgroundImage: `url(${avatar})`, backgroundSize: "380px 380px", backgroundRepeat: "no-repeat" }} />
            <div style={{ position: "absolute", left: 868, top: 62 + shift, display: "flex", transform: "rotate(-10deg)", fontSize: 70, color: BRAND, WebkitTextStroke: `3px ${INK}`, letterSpacing: 2 }}>
                SCHYEAH!!
            </div>
            <div style={{ position: "absolute", left: 60, top: 60, display: "flex", alignItems: "center", gap: 9, padding: "8px 16px", background: "#ffffff", border: `4px solid ${INK}`, fontFamily: "Poppins", fontWeight: 700, fontSize: 17, color: INK, letterSpacing: 0.5 }}>
                <span>Grinding every day,</span>
                <div style={{ width: tagWidth, height: tagHeight, display: "flex", backgroundImage: `url(${tagline})`, backgroundSize: `${tagWidth}px ${tagHeight}px`, backgroundRepeat: "no-repeat" }} />
            </div>
            <div style={{ position: "absolute", left: 58, top: 150 + shift, display: "flex", flexDirection: "column", color: INK, lineHeight: 0.92, letterSpacing: 2 }}>
                <span style={{ fontSize: 132, textShadow: `6px 6px 0 ${BRAND}` }}>SWAM YI</span>
                <span style={{ fontSize: 132, textShadow: `6px 6px 0 ${BRAND}` }}>PHYO</span>
            </div>
            <div style={{ position: "absolute", left: 60, top: 470 + shift, display: "flex", padding: "6px 14px", background: INK, color: "#ffffff", fontFamily: "Plex Mono", fontSize: 18, letterSpacing: 1 }}>
                syp.dev
            </div>
        </div>
    );
}

export default async function OpengraphImage() {
    const { fonts, avatar, tagline } = await assetsPromise;
    return new ImageResponse(<MangaPanel height={size.height} avatar={avatar} tagline={tagline} />, { ...size, fonts });
}
