import Markdown, { type Components } from "react-markdown";
import remarkBreaks from "remark-breaks";
import remarkGfm from "remark-gfm";

const REMARK_PLUGINS = [remarkGfm, remarkBreaks];

const MARKDOWN_COMPONENTS: Components = {
  h1: ({ children }) => <h2 className="mt-4 text-h2 text-text-900">{children}</h2>,
  h2: ({ children }) => <h3 className="mt-3 text-h4 text-text-900">{children}</h3>,
  h3: ({ children }) => (
    <h4 className="mt-2 text-body-lg font-semibold text-text-900">{children}</h4>
  ),
  h4: ({ children }) => (
    <h5 className="text-body font-semibold text-text-900">{children}</h5>
  ),
  p: ({ children }) => <p className="text-body-lg text-text-900">{children}</p>,
  ul: ({ children }) => (
    <ul className="flex list-disc flex-col gap-2 pl-6 text-body-lg text-text-900 marker:text-text-500">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="flex list-decimal flex-col gap-2 pl-6 text-body-lg text-text-900 marker:text-text-500">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="pl-1">{children}</li>,
  strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
  blockquote: ({ children }) => (
    <blockquote className="flex flex-col gap-3 border-l-4 border-primary-200 pl-4 text-text-600">
      {children}
    </blockquote>
  ),
  hr: () => <hr className="my-2 border-primary-200" />,
  a: ({ href, children }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold text-primary-600 underline underline-offset-2"
    >
      {children}
    </a>
  ),
  img: () => null,
  table: ({ children }) => (
    <div className="w-full overflow-x-auto">
      <table className="w-full border-collapse text-left text-body text-text-900">{children}</table>
    </div>
  ),
  thead: ({ children }) => <thead className="bg-text-200">{children}</thead>,
  th: ({ children, style }) => (
    <th style={style} className="border border-text-300 px-3 py-2 font-semibold text-text-900">
      {children}
    </th>
  ),
  td: ({ children, style }) => (
    <td style={style} className="border border-text-300 px-3 py-2 align-top">
      {children}
    </td>
  ),
};

export function LegalMarkdown({ content }: { content: string }) {
  return (
    <div className="flex flex-col gap-4 break-words">
      <Markdown remarkPlugins={REMARK_PLUGINS} components={MARKDOWN_COMPONENTS} skipHtml>
        {content}
      </Markdown>
    </div>
  );
}
