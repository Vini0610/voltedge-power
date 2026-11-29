import { PortableText } from "@portabletext/react";
import { resolveLink } from "@/lib/resolveLink";
import Link from "next/link";
import { SanityImage } from "./sanity-image";

function CtaBlockRenderer({ value }: any) {
  if (!value.cta) return null;
  const resolved = resolveLink(value.cta);
  if (!resolved) return null;

  if (resolved.external) {
    return (
      <a
        href={resolved.href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block bg-accent text-black px-6 py-2 font-semibold hover:bg-yellow-500 transition-colors rounded"
      >
        {value.cta.label}
      </a>
    );
  }

  return (
    <Link
      href={resolved.href}
      className="inline-block bg-accent text-black px-6 py-2 font-semibold hover:bg-yellow-500 transition-colors rounded"
    >
      {value.cta.label}
    </Link>
  );
}

export function PortableTextRenderer({ content }: { content: any[] }) {
  if (!content) return null;

  const components = {
    types: {
      block: ({ value }: any) => {
        const style = value.style || "normal";

        if (style === "h2") {
          return <h2 className="text-2xl font-bold mt-8 mb-4">{value.children.map((c: any) => c.text).join("")}</h2>;
        }
        if (style === "h3") {
          return <h3 className="text-xl font-semibold mt-6 mb-3">{value.children.map((c: any) => c.text).join("")}</h3>;
        }
        if (style === "blockquote") {
          return (
            <blockquote className="border-l-4 border-accent pl-4 py-2 my-4 italic text-gray-600">
              {value.children.map((c: any) => c.text).join("")}
            </blockquote>
          );
        }

        return (
          <p className="mb-4 leading-relaxed">
            {value.children?.map((child: any, i: number) => {
              const text = child.text;
              const marks = child.marks || [];

              let element: any = text;
              marks.forEach((mark: string) => {
                if (mark === "strong") element = <strong key={`${i}-strong`}>{element}</strong>;
                else if (mark === "em") element = <em key={`${i}-em`}>{element}</em>;
                else if (mark === "code")
                  element = (
                    <code key={`${i}-code`} className="bg-gray-100 px-2 py-1 rounded text-sm">
                      {element}
                    </code>
                  );
              });

              return element;
            })}
          </p>
        );
      },
      image: ({ value }: any) => (
        <figure className="my-6">
          <div className="rounded overflow-hidden">
            <SanityImage
              src={value}
              width={800}
              height={400}
              alt={value.alt || 'Image'}
              className="w-full h-auto"
            />
          </div>
          {value.caption && <figcaption className="text-sm text-gray-600 mt-2 text-center">{value.caption}</figcaption>}
        </figure>
      ),
      ctaBlock: ({ value }: any) => (
        <div className="my-6">
          <CtaBlockRenderer value={value} />
        </div>
      ),
    },
    marks: {
      link: ({ children, value }: any) => {
        const resolved = resolveLink({ linkType: 'external', externalUrl: value.href });
        if (!resolved) return <span className="text-accent">{children}</span>;

        if (resolved.external) {
          return (
            <a href={resolved.href} className="text-accent hover:underline" target="_blank" rel="noopener noreferrer">
              {children}
            </a>
          );
        }

        return (
          <Link href={resolved.href} className="text-accent hover:underline">
            {children}
          </Link>
        );
      },
      strong: ({ children }: any) => <strong className="font-bold">{children}</strong>,
      em: ({ children }: any) => <em className="italic">{children}</em>,
      code: ({ children }: any) => <code className="bg-gray-100 px-2 py-1 rounded text-sm">{children}</code>,
    },
  };

  return <PortableText value={content} components={components} />;
}
