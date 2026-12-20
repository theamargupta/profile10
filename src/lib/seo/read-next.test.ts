import { describe, expect, it } from "vitest";
import { articleBody, readNext } from "./read-next";

describe("Read next", () => {
  const posts = Array.from({ length: 76 }, (_, i) => ({ slug: String(i) }));
  it("keeps every post reachable from its neighbours as the archive grows", () => {
    for (const [i, post] of posts.entries()) {
      const links = readNext(posts, post.slug).map((p) => p.slug);
      expect(new Set(links).size).toBe(3);
      expect(links).not.toContain(post.slug);
      if (i > 0) expect(links).toContain(posts[i - 1].slug);
      if (i + 1 < posts.length) expect(links).toContain(posts[i + 1].slug);
    }
  });
  it("uses only available, unique destinations even in a tiny archive", () => {
    expect(readNext([], "none")).toEqual([]);
    expect(readNext([posts[0]], "0")).toEqual([]);
    expect(readNext([posts[0], posts[1], posts[1]], "0")).toEqual([posts[1]]);
    expect(readNext(posts, "missing")).toEqual(posts.slice(0, 3));
  });
});

it("removes only a matching, plain repeated title at the start of the body", () => {
  expect(articleBody("<h1>My title</h1>\n<p>Body</p>", "My title")).toBe("<p>Body</p>");
  for (const html of ["<h1>Another</h1>", "<p>Body</p><h1>My title</h1>", "<h1 id='top'>My title</h1>"]) {
    expect(articleBody(html, "My title")).toBe(html);
  }
});

it("shows related stories in both directions only while they are published", () => {
  const a = { slug: "gpt-6-2-sol-vs-astra-which-one-should-a-web-app-call-explained" };
  const b = { slug: "gpt-6-3-astra-same-price-near-the-top-and-a-habit-of-doing-more-than-asked-expla" };
  const others = ["1", "2", "3"].map((slug) => ({ slug }));
  const posts = [a, ...others, b];
  expect(readNext(posts, a.slug)[0]).toBe(b);
  expect(readNext(posts, b.slug)[0]).toBe(a);
  expect(readNext([a, ...others], a.slug)).toEqual(others);
});
