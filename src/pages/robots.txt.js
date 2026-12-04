// Generated at build time so the sitemap URL always follows the site domain
// configured in astro.config.mjs.
//
// Every crawler is already allowed by the `*` group. The AI crawlers are
// also listed by name so the intent is explicit: some AI platforms only crawl
// when their own user agent is named, and some site-audit tools flag sites
// that don't mention them. Each one gets the same rules as `*`.
const AI_AGENTS = [
  // OpenAI (ChatGPT training, ChatGPT search, user-triggered browsing)
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  // Anthropic (Claude training, Claude search, user-triggered fetches)
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "Claude-Web",
  "anthropic-ai",
  // Perplexity
  "PerplexityBot",
  "Perplexity-User",
  // Google (Gemini / AI Overviews opt-in, other Google AI crawlers)
  "Google-Extended",
  "GoogleOther",
  "Google-CloudVertexBot",
  // Apple (Siri / Apple Intelligence)
  "Applebot",
  "Applebot-Extended",
  // Microsoft Copilot uses Bing's index (bingbot is covered by *)
  // Meta AI
  "Meta-ExternalAgent",
  "Meta-ExternalFetcher",
  // Amazon (Alexa / Rufus)
  "Amazonbot",
  // DuckDuckGo AI answers
  "DuckAssistBot",
  // Mistral (Le Chat)
  "MistralAI-User",
  // Cohere
  "cohere-ai",
  "cohere-training-data-crawler",
  // Common Crawl (training corpus used by many LLMs)
  "CCBot",
  // ByteDance
  "Bytespider",
  // You.com
  "YouBot",
];

const RULES = "Allow: /\nDisallow: /api/";

export function GET({ site }) {
  const SITE = site.origin;
  const aiGroups = AI_AGENTS.map((ua) => `User-agent: ${ua}\n${RULES}`).join("\n\n");
  const body = `# ${site.hostname} — all crawlers welcome, including AI assistants.
# AI-readable business summary: ${SITE}/llms.txt

User-agent: *
${RULES}

# --- AI / LLM crawlers (explicitly allowed for generative-engine visibility) ---
${aiGroups}

Sitemap: ${SITE}/sitemap.xml
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
