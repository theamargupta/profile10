import { describe, expect, it } from "vitest";
import { mdToHtml } from "./markdown";

function shape(html: string): string {
  const box = document.createElement("div");
  box.innerHTML = html;
  return box.innerHTML;
}

describe("mdToHtml removes what can run", () => {
  it.each([
    ["a script and its text", "Hello <script>steal()</script>world", "<p>Hello world</p>\n"],
    ["an event handler", '<p onclick="steal()">Hi</p>', "<p>Hi</p>"],
    ["an image handler", '<p><img src="x.png" onerror="steal()"></p>', '<p><img src="x.png"></p>'],
    ["a javascript link in Markdown", "[x](javascript:steal())", "<p><a>x</a></p>\n"],
    ["a javascript link behind entities", '<p><a href="java&#115;cript:steal()">x</a></p>', "<p><a>x</a></p>"],
    ["an svg", '<p>a<svg onload="steal()"><path d="M0"></path></svg>b</p>', "<p>ab</p>"],
    ["a style block and its text", "<p>a</p><style>p{position:fixed}</style>", "<p>a</p>"],
    ["a style attribute", '<p style="position:fixed">a</p>', "<p>a</p>"],
    ["a form field that is not a checkbox", '<p>a<input type="password" name="p">b</p>', "<p>ab</p>"],
    ["an embed from another host", '<p>a</p><iframe src="https://evil.example/embed/1"></iframe>', "<p>a</p>"],
    ["an embed with its own document", '<p>a</p><iframe srcdoc="<script>steal()</script>"></iframe>', "<p>a</p>"],
    ["an embed with a relative address", '<p>a</p><iframe src="/admin"></iframe>', "<p>a</p>"],
  ])("%s", (_name, input, expected) => {
    expect(shape(mdToHtml(input))).toBe(expected);
  });
});

describe("mdToHtml keeps what a post uses", () => {
  it("every kind of GFM Markdown", () => {
    const post = [
      "# Title", "Text with **bold**, *em*, ~~gone~~, `code <path>` and [a link](https://example.com/a?b=1&c=2 \"T\").",
      "Line one  \nline two", "> quote", "3. three\n4. four", "- [x] done\n- [ ] open",
      "```ts\nconst a = b < c && \"d\";\n```", "| a | b |\n| :-- | --: |\n| 1 | 2 |", "![alt](https://example.com/i.png)", "---",
      "[mail](mailto:a@example.com) and [jump](#part) and [page](/blog/x)",
    ].join("\n\n");
    const html = shape(mdToHtml(post));
    for (const part of [
      "<h1>Title</h1>", "<strong>bold</strong>", "<em>em</em>", "<del>gone</del>", "<code>code &lt;path&gt;</code>",
      '<a href="https://example.com/a?b=1&amp;c=2" title="T">a link</a>', "Line one<br>line two", "<blockquote>", '<ol start="3">',
      '<input checked="" disabled="" type="checkbox"> done', '<input disabled="" type="checkbox"> open',
      '<pre><code class="language-ts">const a = b &lt; c &amp;&amp; "d";', '<th align="left">a</th>', '<td align="right">2</td>',
      '<img src="https://example.com/i.png" alt="alt">', "<hr>", '<a href="mailto:a@example.com">', '<a href="#part">', '<a href="/blog/x">',
    ]) expect(html).toContain(part);
  });

  it.each([
    ["classes and ids", '<p class="mt-4 text-lg" id="part">a</p>'],
    ["a link that opens a new tab", '<p><a href="https://example.com" target="_blank" rel="noopener noreferrer">x</a></p>'],
    ["a figure", '<figure><img src="/a.png" alt="" width="10" height="20" loading="lazy"><figcaption>c</figcaption></figure>'],
    ["a fold", "<div><details open=\"\"><summary>more</summary>text</details></div>"],
    ["a YouTube embed", '<p>a</p><iframe src="https://www.youtube-nocookie.com/embed/abc" title="v" width="560" height="315" allow="fullscreen" allowfullscreen="" loading="lazy"></iframe>'],
  ])("%s", (_name, html) => {
    expect(shape(mdToHtml(html))).toBe(shape(html));
  });

  it("nothing for an empty post", () => {
    expect(mdToHtml(null)).toBe("");
    expect(mdToHtml("")).toBe("");
  });
});
