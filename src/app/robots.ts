import type { MetadataRoute } from 'next';

// Política explícita: se permite el rastreo de buscadores y de asistentes de IA
// (ChatGPT, Perplexity, Claude, Gemini/Google-Extended, Copilot/Bing) para que
// puedan citar la información factual de la firma. Ver también /llms.txt.
const AI_BOTS = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'Perplexity-User',
  'ClaudeBot', 'Claude-User', 'anthropic-ai', 'Google-Extended', 'CCBot',
  'Applebot-Extended', 'meta-externalagent', 'Bingbot',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      ...AI_BOTS.map((userAgent) => ({ userAgent, allow: '/' })),
    ],
    sitemap: 'https://www.rozualafayette.com/sitemap.xml',
    host: 'https://www.rozualafayette.com',
  };
}
