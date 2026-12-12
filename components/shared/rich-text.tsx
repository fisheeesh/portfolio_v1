import type { ReactNode } from "react";

const INLINE = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*(\S(?:.*?\S)?)\*\*|__(\S(?:.*?\S)?)__|\*(?![\s*])((?:\*\*[^*]+\*\*|[^*])+?)\*(?!\*)/g;

const isSafeHref = (href: string) => /^(https?:\/\/|mailto:|\/)/.test(href);

const renderInline = (text: string, keyPrefix: string): ReactNode[] => {
    const nodes: ReactNode[] = [];
    let last = 0;

    for (const match of text.matchAll(INLINE)) {
        const [whole, linkText, href, bold, underline, italic] = match;
        const index = match.index ?? 0;
        const key = `${keyPrefix}-${index}`;

        if (index > last) nodes.push(text.slice(last, index));

        if (linkText !== undefined) {
            nodes.push(
                isSafeHref(href) ? (
                    <a
                        key={key}
                        href={href}
                        target={href.startsWith("/") ? undefined : "_blank"}
                        rel="noopener noreferrer"
                        className="font-medium text-brand underline underline-offset-2 hover:opacity-80"
                    >
                        {renderInline(linkText, key)}
                    </a>
                ) : (
                    whole
                )
            );
        } else if (bold !== undefined) {
            nodes.push(<strong key={key} className="font-bold">{renderInline(bold, key)}</strong>);
        } else if (underline !== undefined) {
            nodes.push(<u key={key} className="underline underline-offset-2">{renderInline(underline, key)}</u>);
        } else if (/\s$/.test(italic)) {
            nodes.push(whole);
        } else {
            nodes.push(<em key={key} className="italic">{renderInline(italic, key)}</em>);
        }

        last = index + whole.length;
    }

    if (last < text.length) nodes.push(text.slice(last));
    return nodes;
};

export const RichText = ({ text, className = "" }: { text: string; className?: string }) => (
    <div className={className}>
        {text
            .trim()
            .split(/\n\s*\n/)
            .map((paragraph, i) => (
                <p key={i}>{renderInline(paragraph.replace(/\s+/g, " ").trim(), `p${i}`)}</p>
            ))}
    </div>
);
