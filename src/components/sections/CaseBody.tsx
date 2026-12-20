import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { ContentNode, WorkCase } from "@/lib/work";

type Props = { content: ContentNode; images: WorkCase["images"] };

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

function attr(node: ContentNode, name: string): string {
  const value = node.attributes[name];
  return typeof value === "string" ? value : "";
}

// Текст кейсу з Keystatic (Markdoc): блоки йдуть у тому порядку, як в адмінці.
// Заголовки в тексті починаються з h2: h1 на сторінці один, назва кейсу.
function renderNode(node: ContentNode, key: number, images: Props["images"]): ReactNode {
  const children = node.children.map((child, index) => renderNode(child, index, images));

  switch (node.type) {
    case "heading": {
      const level = Number(node.attributes.level) || 2;
      if (level <= 2) return <h2 key={key} className="font-body text-lead md:max-w-3/4">{children}</h2>;
      if (level === 3) return <h3 key={key} className="font-body text-lead md:max-w-3/4">{children}</h3>;
      return <h4 key={key} className="font-body text-body md:max-w-3/4">{children}</h4>;
    }
    case "paragraph": {
      // Абзац, у якому лише картинка, стає картинкою на всю ширину.
      const only = node.children.length === 1 ? node.children[0] : null;
      const image = only?.type === "inline" && only.children.length === 1 && only.children[0].type === "image" ? only.children[0] : null;
      if (image) return renderNode(image, key, images);
      return <p key={key} className="font-body text-body md:max-w-3/4">{children}</p>;
    }
    case "image": {
      const src = attr(node, "src");
      const size = images[src];
      if (!size) return null;
      return (
        <Image
          key={key}
          src={src}
          alt={attr(node, "alt")}
          width={size.width}
          height={size.height}
          sizes="(min-width: 1280px) 1280px, 100vw"
          className="h-auto w-full"
        />
      );
    }
    case "list": {
      const List = node.attributes.ordered ? "ol" : "ul";
      return (
        <List key={key} className={`flex flex-col gap-2 pl-6 font-body text-body md:max-w-3/4 ${node.attributes.ordered ? "list-decimal" : "list-disc"}`}>
          {children}
        </List>
      );
    }
    case "item":
      return <li key={key}>{children}</li>;
    case "blockquote":
      return <blockquote key={key} className="border-l border-ink pl-6 font-body text-body md:max-w-3/4">{children}</blockquote>;
    case "hr":
      return <hr key={key} className="border-line" />;
    case "fence":
      return <pre key={key} className="overflow-x-auto bg-surface p-4 font-body text-caption md:max-w-3/4">{attr(node, "content")}</pre>;
    case "code":
      return <code key={key}>{attr(node, "content")}</code>;
    case "strong":
      return <strong key={key}>{children}</strong>;
    case "em":
      return <em key={key}>{children}</em>;
    case "s":
      return <s key={key}>{children}</s>;
    case "link": {
      const href = attr(node, "href");
      const className = `underline hover:no-underline ${focus}`;
      return href.startsWith("/") ? (
        <Link key={key} href={href} className={className}>{children}</Link>
      ) : (
        <a key={key} href={href} className={className} rel="noopener noreferrer">{children}</a>
      );
    }
    case "text":
      return attr(node, "content");
    case "softbreak":
      return " ";
    case "hardbreak":
      return <br key={key} />;
    default:
      // document, inline та невідомі вузли: просто їхній вміст.
      return children;
  }
}

export function CaseBody({ content, images }: Props) {
  return (
    <div id="case-body" className="flex flex-col gap-8 pb-section">
      {content.children.map((child, index) => renderNode(child, index, images))}
    </div>
  );
}
