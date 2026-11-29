import { PortableText } from "@portabletext/react";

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
          <div className="bg-gray-300 h-64 rounded"></div>
          {value.caption && <figcaption className="text-sm text-gray-600 mt-2 text-center">{value.caption}</figcaption>}
        </figure>
      ),
    },
    marks: {
      link: ({ children, value }: any) => {
        return (
          <a href={value.href} className="text-accent hover:underline" target="_blank" rel="noopener noreferrer">
            {children}
          </a>
        );
      },
      strong: ({ children }: any) => <strong className="font-bold">{children}</strong>,
      em: ({ children }: any) => <em className="italic">{children}</em>,
      code: ({ children }: any) => <code className="bg-gray-100 px-2 py-1 rounded text-sm">{children}</code>,
    },
  };

  return <PortableText value={content} components={components} />;
}
