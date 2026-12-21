import { codeToHtml } from "shiki";
import { CopyButton } from "./copy-button";

/** Highlighted on the server at build time: no shiki in the client bundle and no layout shift. */
export async function CodeBlock({ code, lang, title }: { code: string; lang: "ts" | "bash" | "json" | "yaml"; title: string }) {
  const html = await codeToHtml(code.trim(), { lang, theme: "github-dark-default" });
  return (
    <figure className="m-0 overflow-hidden rounded-[12px] border border-[#262a33] bg-[#0d0f13]">
      <figcaption className="flex min-h-12 items-center justify-between gap-3 border-b border-[#262a33] pl-4 pr-1.5">
        <span className="font-mono text-[12px] text-[#a3a6ae]">{title}</span>
        <CopyButton text={code.trim()} label={title} />
      </figcaption>
      <div className="shiki-wrap" dangerouslySetInnerHTML={{ __html: html }} />
    </figure>
  );
}
