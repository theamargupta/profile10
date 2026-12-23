import sanitizeHtml, { type IOptions } from "sanitize-html";

const EMBED_HOSTS = ["www.youtube.com", "www.youtube-nocookie.com"];

const OPTIONS: IOptions = {
  allowedTags: [...sanitizeHtml.defaults.allowedTags, "del", "details", "iframe", "img", "input", "ins", "summary"],
  allowedAttributes: {
    "*": ["class", "id"],
    a: ["href", "name", "rel", "target", "title"],
    details: ["open"],
    iframe: ["allow", "allowfullscreen", "height", "loading", "referrerpolicy", "src", "title", "width"],
    img: ["alt", "decoding", "height", "loading", "sizes", "src", "srcset", "title", "width"],
    input: ["checked", "disabled", "type"],
    ol: ["reversed", "start", "type"],
    td: ["align", "colspan", "rowspan"],
    th: ["align", "colspan", "rowspan", "scope"],
    time: ["datetime"],
  },
  allowedSchemes: ["http", "https", "mailto", "tel"],
  allowedIframeHostnames: EMBED_HOSTS,
  exclusiveFilter: ({ tag, attribs }) =>
    (tag === "iframe" && !attribs.src) || (tag === "input" && attribs.type !== "checkbox"),
};

export function cleanHtml(html: string): string {
  return sanitizeHtml(html, OPTIONS);
}
