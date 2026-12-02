// Minimal, safe Markdown renderer for admin-written text (no innerHTML).
// Supports: # headings, - / * / 1. lists, paragraphs, line breaks,
// **bold**, *italic*, [link](url) (http(s), mailto, tel and site-relative only).

import { linkify } from "../utils/linkify";

const SAFE_URL = /^(https?:\/\/|mailto:|tel:|\/(?!\/))/i;
const INLINE = /(\*\*([^*]+)\*\*|\*([^*\s][^*]*)\*|\[([^\]]+)\]\(([^)\s]+)\))/g;

function renderInline(text, keyPrefix) {
  const out = [];
  let last = 0;
  let m;
  INLINE.lastIndex = 0;
  while ((m = INLINE.exec(text)) !== null) {
    if (m.index > last) out.push(...linkify(text.slice(last, m.index), `${keyPrefix}-t${last}`));
    const key = `${keyPrefix}-${m.index}`;
    if (m[2] !== undefined) {
      out.push(<strong key={key}>{m[2]}</strong>);
    } else if (m[3] !== undefined) {
      out.push(<em key={key}>{m[3]}</em>);
    } else if (SAFE_URL.test(m[5])) {
      const external = /^https?:\/\//i.test(m[5]);
      out.push(
        <a key={key} href={m[5]} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {m[4]}
        </a>
      );
    } else {
      out.push(m[4]);
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(...linkify(text.slice(last), `${keyPrefix}-t${last}`));
  return out;
}

function renderLines(lines, keyPrefix) {
  return lines.flatMap((line, i) => {
    const parts = renderInline(line.trim(), `${keyPrefix}-${i}`);
    return i === 0 ? parts : [<br key={`${keyPrefix}-br${i}`} />, ...parts];
  });
}

/**
 * @param {string} text            Markdown source
 * @param {string} [skipHeading]   Drop a leading heading equal to this text (e.g. page title)
 * @param {number} [headingOffset] Shift heading levels (1 → "#" renders as h2)
 */
export default function Markdown({ text, skipHeading, headingOffset = 1, className }) {
  const lines = String(text || "").replace(/\r\n?/g, "\n").split("\n");
  const blocks = [];
  let para = [];
  let list = null;

  const flushPara = () => {
    if (para.length) blocks.push({ type: "p", lines: para });
    para = [];
  };
  const flushList = () => {
    if (list) blocks.push(list);
    list = null;
  };

  for (const raw of lines) {
    const line = raw.trimEnd();
    const heading = line.match(/^\s*(#{1,6})\s+(.*)$/);
    const ul = line.match(/^\s*[-*+]\s+(.*)$/);
    const ol = line.match(/^\s*\d+[.)]\s+(.*)$/);

    if (!line.trim()) {
      flushPara();
      flushList();
    } else if (heading) {
      flushPara();
      flushList();
      blocks.push({ type: "h", level: heading[1].length, text: heading[2].replace(/#+\s*$/, "").trim() });
    } else if (ul || ol) {
      flushPara();
      const kind = ul ? "ul" : "ol";
      if (!list || list.type !== kind) {
        flushList();
        list = { type: kind, items: [] };
      }
      list.items.push((ul || ol)[1]);
    } else if (list && /^\s{2,}\S/.test(raw)) {
      list.items[list.items.length - 1] += ` ${line.trim()}`;
    } else {
      flushList();
      para.push(line);
    }
  }
  flushPara();
  flushList();

  // Admins often repeat the page title as the first line (as a heading or plain text).
  const norm = (v) => String(v).replace(/[*_#\s]+/g, " ").trim().toLowerCase();
  const first = blocks[0];
  const firstText =
    first?.type === "h" ? first.text : first?.type === "p" && first.lines.length === 1 ? first.lines[0] : null;
  if (skipHeading && firstText !== null && norm(firstText) === norm(skipHeading)) {
    blocks.shift();
  }

  return (
    <div className={className}>
      {blocks.map((b, i) => {
        const key = `b${i}`;
        if (b.type === "h") {
          const Tag = `h${Math.min(6, b.level + headingOffset)}`;
          return <Tag key={key}>{renderInline(b.text, key)}</Tag>;
        }
        if (b.type === "ul" || b.type === "ol") {
          const Tag = b.type;
          return (
            <Tag key={key}>
              {b.items.map((item, j) => (
                <li key={j}>{renderInline(item, `${key}-${j}`)}</li>
              ))}
            </Tag>
          );
        }
        return <p key={key}>{renderLines(b.lines, key)}</p>;
      })}
    </div>
  );
}
