import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Small, dependency-free Markdown renderer for blog articles (works in the build-time prerender).
 * Supports: ## / ### headings, paragraphs, "- " and "1. " lists, tables, **bold** and [links](/path).
 * If an article has no "##" headings, its "###" headings are treated as the top level (h2).
 */

const renderInline = (text: string, keyPrefix: string): React.ReactNode[] => {
  const nodes: React.ReactNode[] = [];
  const pattern = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let i = 0;
  while ((match = pattern.exec(text))) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const key = `${keyPrefix}-${i++}`;
    if (match[1] !== undefined) {
      nodes.push(<strong key={key}>{match[1]}</strong>);
    } else {
      const [label, href] = [match[2], match[3]];
      nodes.push(
        href.startsWith('/') ? (
          <Link key={key} to={href} className="text-[#650018] font-semibold underline hover:text-[#4d0012]">
            {label}
          </Link>
        ) : (
          <a key={key} href={href} target="_blank" rel="noopener noreferrer" className="text-[#650018] font-semibold underline">
            {label}
          </a>
        )
      );
    }
    last = pattern.lastIndex;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
};

const splitRow = (line: string) =>
  line
    .trim()
    .replace(/^\||\|$/g, '')
    .split('|')
    .map(c => c.trim());

export const MarkdownContent: React.FC<{ content: string }> = ({ content }) => {
  const lines = content.replace(/\r/g, '').trim().split('\n');
  const hasH2 = lines.some(l => /^##\s/.test(l.trim()));
  const blocks: React.ReactNode[] = [];
  let i = 0;
  let k = 0;

  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) {
      i++;
      continue;
    }

    const heading = line.match(/^(#{2,4})\s+(.*)$/);
    if (heading) {
      const depth = heading[1].length - (hasH2 ? 0 : 1);
      const text = renderInline(heading[2], `h${k}`);
      blocks.push(
        depth <= 2 ? (
          <h2 key={k++} className="font-serif text-xl sm:text-2xl font-bold text-[#650018] pt-4">
            {text}
          </h2>
        ) : (
          <h3 key={k++} className="font-serif text-lg font-bold text-[#262626] pt-2">
            {text}
          </h3>
        )
      );
      i++;
      continue;
    }

    if (line.startsWith('|')) {
      const rows: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) rows.push(lines[i++].trim());
      const [head, , ...body] = rows; // second row is the |---| separator
      blocks.push(
        <div key={k++} className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border border-[#E8E1DA]">
            <thead className="bg-[#FAF7F2]">
              <tr>
                {splitRow(head).map((c, j) => (
                  <th key={j} className="p-2.5 border-b border-[#E8E1DA] font-semibold text-[#650018]">
                    {renderInline(c, `th${k}-${j}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {body.map((r, ri) => (
                <tr key={ri} className="border-b border-[#E8E1DA] last:border-0">
                  {splitRow(r).map((c, j) => (
                    <td key={j} className="p-2.5 align-top">
                      {renderInline(c, `td${k}-${ri}-${j}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    const isUl = /^[-*]\s+/.test(line);
    const isOl = /^\d+\.\s+/.test(line);
    if (isUl || isOl) {
      const items: string[] = [];
      const re = isUl ? /^[-*]\s+/ : /^\d+\.\s+/;
      while (i < lines.length && re.test(lines[i].trim())) items.push(lines[i++].trim().replace(re, ''));
      const ListTag = isUl ? 'ul' : 'ol';
      blocks.push(
        <ListTag key={k++} className={`${isUl ? 'list-disc' : 'list-decimal'} pl-5 space-y-1.5`}>
          {items.map((it, j) => (
            <li key={j}>{renderInline(it, `li${k}-${j}`)}</li>
          ))}
        </ListTag>
      );
      continue;
    }

    const para: string[] = [];
    while (i < lines.length && lines[i].trim() && !/^(#{2,4}\s|[-*]\s|\d+\.\s|\|)/.test(lines[i].trim())) {
      para.push(lines[i++].trim());
    }
    blocks.push(<p key={k++}>{renderInline(para.join(' '), `p${k}`)}</p>);
  }

  return <>{blocks}</>;
};
