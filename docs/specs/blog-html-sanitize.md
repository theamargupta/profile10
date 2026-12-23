# Blog HTML is cleaned before it reaches a page

Ticket: KAMAI-210. One place: `mdToHtml` in `src/lib/markdown.ts` calls `cleanHtml` in `src/lib/clean-html.ts`, for Markdown posts and for posts stored as HTML.

## What it does
- Keeps the text, tables, code, images, folds, checkboxes of GFM lists, classes and ids of a post.
- Keeps an `<iframe>` only from `www.youtube.com` and `www.youtube-nocookie.com`.
- Keeps links with `http`, `https`, `mailto`, `tel`, and relative links.

## What it refuses
- `<script>` and `<style>` with their text, event handlers, `style` attributes, `<svg>`, form fields other than a checkbox.
- `javascript:` and `data:` addresses, embeds from any other host, embeds with `srcdoc` or a relative address.

## Why this library
`sanitize-html` parses with htmlparser2 and needs no DOM. `isomorphic-dompurify` needs jsdom on the server, and its README names `ERR_REQUIRE_ESM` for Next.js on Vercel from version 3.0.0 on.

## Not covered
The preview in the admin editor shows what is typed, uncleaned. Only the signed-in owner sees it. The text under the field says what the published page drops.

## Proof
Every published post, 66 in `blog_posts` and 22 in `blog_published`, was rendered before and after on 24 December 2026 and parsed as a page: 88 of 88 are the same. The bytes differ in 85, because `&quot;` and `&#39;` become the plain characters, void tags end in ` />`, and in `chrome-s-built-in-ai-and-gemini-nano-explained-what-your-web-app-makes-each-visi` a bare `&` in one link becomes `&amp;`. The comparison runs through `articleBody`, as the page does.
