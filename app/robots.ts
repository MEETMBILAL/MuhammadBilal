import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

const AI_AND_SEARCH = ["Googlebot", "Bingbot", "Applebot", "DuckDuckBot", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-Web", "Claude-User", "Claude-SearchBot", "anthropic-ai", "PerplexityBot", "Perplexity-User", "Google-Extended", "GoogleOther", "Applebot-Extended", "Meta-ExternalAgent", "Meta-ExternalFetcher", "FacebookBot", "Amazonbot", "DuckAssistBot", "cohere-ai", "MistralAI-User", "YouBot", "CCBot", "Diffbot", "Bytespider", "PanguBot", "Timpibot"];

export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }, ...AI_AND_SEARCH.map((userAgent) => ({ userAgent, allow: "/", disallow: "/api/" }))], sitemap: `${SITE}/sitemap.xml`, host: SITE };
}
