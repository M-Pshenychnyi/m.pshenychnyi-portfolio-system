import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Words } from "@/components/motion/Words";
import type { ContentNode, WorkCase } from "@/lib/work";

type Props = { content: ContentNode; images: WorkCase["images"] };

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

function attr(node: ContentNode, name: string): string {
  const value = node.attributes[name];
  return typeof value === "string" ? value : "";
}

// Текст заголовка без форматування, щоб показати його по словах. З посиланням чи жирним — null.
function plainText(node: ContentNode): string | null {
  if (node.type === "text") return attr(node, "content");
  if (node.type !== "heading" && node.type !== "inline") return null;
  const parts = node.children.map(plainText);
  return parts.includes(null) ? null : parts.join("");
}

// Текст кейсу з Keystatic (Markdoc): блоки йдуть у тому порядку, як в адмінці.
// Заголовки в тексті починаються з h2: h1 на сторінці один, назва кейсу.
function renderNode(node: ContentNode, key: number, images: Props["images"]): ReactNode {
  const children = node.children.map((child, index) => renderNode(child, index, images));

  switch (node.type) {
    case "heading": {
      const level = Number(node.attributes.level) || 2;
      const Heading = level <= 2 ? "h2" : level === 3 ? "h3" : "h4";
      const size = level <= 3 ? "text-lead" : "text-body";
      const text = plainText(node);
      return (
        <Heading key={key} data-reveal={text ? "title" : "item"} className={`font-body ${size} md:max-w-3/4`}>
          {text ? <Words text={text} /> : children}
        </Heading>
      );
    }
    case "paragraph": {
      // Абзац, у якому лише картинка, стає картинкою на всю ширину.
      const only = node.children.length === 1 ? node.children[0] : null;
      const image = only?.type === "inline" && only.children.length === 1 && only.children[0].type === "image" ? only.children[0] : null;
      if (image) return renderNode(image, key, images);
      return <p key={key} data-reveal="item" className="font-body text-body md:max-w-3/4">{children}</p>;
    }
    case "image": {
      const src = attr(node, "src");
      const size = images[src];
      if (!size) return null;
      return (
        <div key={key} data-reveal="photo">
          <Image
            src={src}
            alt={attr(node, "alt")}
            width={size.width}
            height={size.height}
            sizes="(min-width: 1280px) 1280px, 100vw"
            className="h-auto w-full"
          />
        </div>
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
      return <li key={key} data-reveal="item">{children}</li>;
    case "blockquote":
      return <blockquote key={key} data-reveal="item" className="border-l border-ink pl-6 font-body text-body md:max-w-3/4">{children}</blockquote>;
    case "hr":
      return <hr key={key} data-reveal="line" className="border-line" />;
    case "fence":
      return <pre key={key} data-reveal="item" className="overflow-x-auto bg-surface p-4 font-body text-caption md:max-w-3/4">{attr(node, "content")}</pre>;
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
