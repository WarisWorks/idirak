import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Standalone output for Netlify
  output: "standalone",

  // Image optimization settings
  images: {
    unoptimized: true, // Netlify handles image optimization
    remotePatterns: [
      {
        protocol: "https",
        hostname: "pub-e996a69c756e4a53b179008287248f05.r2.dev",
      },
    ],
  },

  // No trailing slashes
  trailingSlash: false,

  // Preserve indexed legacy article URLs after the native React migration
  async redirects() {
    return [
      { source: "/privacy/namaztime.html", destination: "/privacy/namaztime", permanent: true },
      { source: "/articles/ai-encyclopedia.html", destination: "/articles/ai-encyclopedia", permanent: true },
      { source: "/articles/aws.html", destination: "/articles/aws", permanent: true },
      { source: "/articles/azure.html", destination: "/articles/azure", permanent: true },
      { source: "/articles/huggingface.html", destination: "/articles/huggingface", permanent: true },
      { source: "/articles/anthropic-claude.html", destination: "/articles/anthropic-claude", permanent: true },
      { source: "/articles/openai-chatgpt.html", destination: "/articles/openai-chatgpt", permanent: true },
      { source: "/articles/rag-ai-algorithms.html", destination: "/articles/rag-ai-algorithms", permanent: true },
      { source: "/articles/langchain.html", destination: "/articles/langchain", permanent: true },
      { source: "/articles/ollama-local-llm.html", destination: "/articles/ollama-local-llm", permanent: true },
      { source: "/articles/python-ai.html", destination: "/articles/python-ai", permanent: true },
      { source: "/articles/prompt-engineering.html", destination: "/articles/prompt-engineering", permanent: true },
      { source: "/articles/gcp.html", destination: "/articles/gcp", permanent: true },
      { source: "/articles/fastapi-langchain.html", destination: "/articles/fastapi-langchain", permanent: true },
      { source: "/articles/hosting-platforms.html", destination: "/articles/hosting-platforms", permanent: true },
      { source: "/articles/ai-agents.html", destination: "/articles/ai-agents", permanent: true },
      { source: "/articles/vllm-high-speed-inference.html", destination: "/articles/vllm-high-speed-inference", permanent: true },
      { source: "/articles/fine-tuning.html", destination: "/articles/fine-tuning", permanent: true },
      { source: "/articles/vector-database.html", destination: "/articles/vector-database", permanent: true },
      { source: "/articles/fine-tuning-vs-rag.html", destination: "/articles/fine-tuning-vs-rag", permanent: true },
      { source: "/articles/docker-containers.html", destination: "/articles/docker-containers", permanent: true },
      { source: "/articles/vibe-coding.html", destination: "/articles/vibe-coding", permanent: true },
      { source: "/articles/mcp-model-context-protocol.html", destination: "/articles/mcp-model-context-protocol", permanent: true },
      { source: "/articles/google-gemini.html", destination: "/articles/google-gemini", permanent: true },
      { source: "/articles/open-source-llms.html", destination: "/articles/open-source-llms", permanent: true },
      { source: "/articles/ai-safety-alignment.html", destination: "/articles/ai-safety-alignment", permanent: true },
      { source: "/articles/perplexity-ai.html", destination: "/articles/perplexity-ai", permanent: true },
      { source: "/articles/grok-xai.html", destination: "/articles/grok-xai", permanent: true },
      { source: "/articles/ai-search-engines.html", destination: "/articles/ai-search-engines", permanent: true },
      { source: "/articles/vpn-virtual-private-network.html", destination: "/articles/vpn-virtual-private-network", permanent: true },
      { source: "/articles/object-detection.html", destination: "/articles/object-detection", permanent: true },
      { source: "/articles/detection-models-yolo.html", destination: "/articles/detection-models-yolo", permanent: true },
    ];
  },

  // Headers for caching static assets
  async headers() {
    return [
      {
        source: "/:all*(svg|jpg|png|webp|mp4|woff|woff2)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
