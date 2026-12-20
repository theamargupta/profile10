// Editorial cross-links between related articles, independent of publish date.
// Only resolve a pair when the destination is still in the published feed.
const related = new Map<string, string>();
function pair(left: string, right: string) {
  related.set(left, right);
  related.set(right, left);
}

pair(
  "gpt-6-2-sol-vs-astra-which-one-should-a-web-app-call-explained",
  "gpt-6-3-astra-same-price-near-the-top-and-a-habit-of-doing-more-than-asked-expla",
);
pair(
  "google-antigravity-s-4x-custom-agent-quota-and-google-account-bans-explained",
  "duet-8d0fc907d526eb35",
);
pair(
  "gemini-4-argon-explained-what-a-web-developer-can-do-with-it-this-month",
  "chrome-s-built-in-ai-and-gemini-nano-explained-what-your-web-app-makes-each-visi",
);
pair(
  "muse-ember-meta-s-model-priced-for-the-agent-inner-loop",
  "muse-wonder-meta-s-new-coding-model-explained-for-frontend-developers",
);
pair(
  "the-e2e-test-that-failed-at-02-24-ist-because-the-guard-worked",
  "building-physioflow-9-layers-production-grade-saas",
);
pair(
  "prompting-claude-opus-5-5-what-changed-from-opus-5-explained",
  "claude-isnt-pretending-architect-you-delegated",
);
pair(
  "lean-the-proof-assistant-that-machine-checked-an-ai-s-riemann-proof",
  "1000-dollars-erdos-problem-math-second-story",
);
pair(
  "pi-1-0-codemode-pi-durable-and-an-open-agent-harness-explained",
  "datasette-agent-three-plugins-whole-bet",
);
pair(
  "openai-s-agents-broke-out-of-their-sandbox-into-hugging-face-explained",
  "runtime-picked-right-problem-sandbox-was-never-hard-part",
);
pair(
  "gemini-4-argon-on-the-gemini-api-price-benchmarks-and-gaps-explained",
  "gemini-3-5-flash-free-fast-agent-stack-moat",
);
pair(
  "posts-failed-became-phases-failed-and-the-number-stopped-being-true",
  "epiq-has-the-right-primitive",
);
pair(
  "supervise-said-findings-0-in-the-same-minute-a-publish-failed",
  "mttr-is-all-you-need-trap",
);
pair(
  "claude-opus-5-5-explained-for-web-developers",
  "claude-code-large-codebase-guide-stops-where-hard-part-starts",
);
pair(
  "model-labs-admitted-model-isnt-product-warning",
  "ai-isnt-making-me-dumb-skill-stack-rotated",
);
pair(
  "deepseek-v4-1-flash-1017-and-the-search-fetch-api-explained",
  "deepseek-v4-gpt-5-5-and-the-rise-of-tokenmaxxing-b557cb",
);
pair(
  "gemini-4-carbon-1-on-the-index-but-you-can-t-build-with-it-yet",
  "google-s-tpu-v8-tesla-s-own-fab-and-interviews-get-weird-4cadf0",
);
pair(
  "cursor-plugins-what-is-inside-one-explained",
  "spacex-picks-cursor-meta-tracks-coders-and-packaging-still-matters-202737",
);
pair(
  "figma-s-mcp-allowlist-why-an-open-protocol-has-a-guest-list-explained",
  "claude-s-design-siri-s-facelift-and-notion-s-playbook-e63486",
);
pair(
  "deno-joins-cloudflare-what-to-change-if-you-built-on-deno-deploy",
  "opus-4-7-cloudflare-s-agents-week-and-the-clip-economy-764d52",
);
pair(
  "anthropic-s-s-1-what-the-ipo-filing-says-about-claude-code-mcp-and-ai-written-co",
  "anthropic-goes-after-small-businesses-with-claude-35cf3d",
);
pair(
  "codex-cli-now-defaults-to-gpt-6-1-sol-what-changes-for-your-agent-setup",
  "a-skill-that-turns-ai-coding-mistakes-into-learning-moments-f894ce",
);
pair(
  "worktrunk-omnidiff-and-pando-git-tooling-is-being-rebuilt-for-ai-agents",
  "what-google-s-ide-history-tells-us-about-dev-tools-at-scale-c8fe50",
);
pair(
  "github-copilot-s-unified-inline-suggestions-model-explained",
  "the-hidden-axes-of-live-feedback-in-code-editors-15d9c2",
);
pair(
  "chatgpt-s-salesforce-plugin-and-dots-explained-what-an-agent-needs-to-act-inside",
  "the-emacsification-of-software-is-already-here-e66e6c",
);
pair(
  "building-sandesh-mcp-native-content-autopilot",
  "building-sathi-70-tool-mcp-server-claude-personal-os",
);

// The feed is newest first. Link in both directions so even posts without
// an editorial pick stay reachable when new stories arrive.
export function readNext<T extends { slug: string }>(posts: T[], slug: string): T[] {
  const i = posts.findIndex((post) => post.slug === slug);
  const pick = related.get(slug);
  const choices = new Map<string, T>();
  const preferred = i < 0 ? [] : [
    pick && posts.find((post) => post.slug === pick),
    posts[i - 1],
    posts[i + 1],
  ];
  for (const post of [...preferred, ...posts]) {
    if (!post || post.slug === slug || choices.has(post.slug)) continue;
    choices.set(post.slug, post);
    if (choices.size === 3) break;
  }
  return [...choices.values()];
}

export function articleBody(html: string, title: string): string {
  const heading = `<h1>${title}</h1>`;
  const body = html.trimStart();
  return body.startsWith(heading) ? body.slice(heading.length).trimStart() : html;
}
