// Turns links inside admin-written plain text into clickable <a> elements
// (no innerHTML). Supported:
//   https://example.com, http://…, www.example.com   → link showing the URL
//   [label](https://example.com)                     → link showing "label"
//   info@iau.uz                                      → mailto link
// Only http(s), mailto, tel and site-relative targets are ever linked.

const LINK_RE =
  /\[([^\]\n]+)\]\(((?:https?:\/\/|mailto:|tel:|\/(?!\/))[^\s)]+)\)|((?:https?:\/\/|www\.)[^\s<>"']+)|([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/g;

// Drop sentence punctuation after a URL; keep ")" when it closes a "(" in the URL.
function trimUrl(url) {
  let end = url.length;
  for (;;) {
    const ch = url[end - 1];
    if (".,;:!?'\"]".includes(ch)) {
      end -= 1;
    } else if (ch === ")") {
      const body = url.slice(0, end);
      if ((body.match(/\(/g) || []).length >= (body.match(/\)/g) || []).length) break;
      end -= 1;
    } else {
      break;
    }
  }
  return url.slice(0, end);
}

function anchor(href, label, key) {
  const external = /^https?:\/\//i.test(href);
  return (
    <a
      key={key}
      href={href}
      className="rich-link"
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {label}
    </a>
  );
}

/** Returns an array of strings and <a> elements for one piece of text. */
export function linkify(text, keyPrefix = "l") {
  const src = String(text ?? "");
  const out = [];
  let last = 0;
  let m;
  LINK_RE.lastIndex = 0;

  while ((m = LINK_RE.exec(src)) !== null) {
    let raw = m[0];
    let node;

    if (m[1] !== undefined) {
      node = anchor(m[2], m[1], `${keyPrefix}-${m.index}`);
    } else if (m[3] !== undefined) {
      const url = trimUrl(m[3]);
      raw = url;
      const href = /^www\./i.test(url) ? `https://${url}` : url;
      node = anchor(href, url, `${keyPrefix}-${m.index}`);
    } else {
      node = anchor(`mailto:${m[4]}`, m[4], `${keyPrefix}-${m.index}`);
    }

    if (m.index > last) out.push(src.slice(last, m.index));
    out.push(node);
    last = m.index + raw.length;
    LINK_RE.lastIndex = last;
  }

  if (last < src.length) out.push(src.slice(last));
  return out;
}
