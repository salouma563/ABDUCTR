# Ollamito

A refined AI chat experience powered by [Ollama](https://ollama.com/) open-source models. Built with Next.js 15 and styled with a luxury, minimal aesthetic.

## Features

- Real-time streaming chat with any Ollama model
- Model selector with auto-detection of installed models
- Markdown rendering with syntax highlighting
- Responsive, glass-morphism UI with luxury typography
- Configurable Ollama server URL
- Docker Compose setup for Ollama

## Getting Started

### Prerequisites

- Node.js 18+
- Ollama running locally or via Docker

### 1. Start Ollama

**Option A: Docker Compose (recommended)**

```bash
docker compose up -d
```

**Option B: Local installation**

```bash
# Install from https://ollama.com
ollama serve
```

### 2. Pull a model

```bash
# Pull a model (run this after Ollama is running)
docker exec ollamito-ollama ollama pull llama3.2

# Or if running locally:
ollama pull llama3.2
```

### 3. Install dependencies and run

```bash
cd ollamito
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Configure (optional)

Copy the environment file and set your Ollama URL:

```bash
cp .env.example .env.local
```

You can also change the Ollama URL directly in the chat UI settings.

## Architecture

```
ollamito/
  app/
    page.tsx          -- Main chat page with hero background
    layout.tsx        -- Root layout with metadata
    globals.css       -- Custom styles, animations, scrollbar
    api/
      chat/route.ts   -- Streaming proxy to Ollama /api/chat
      models/route.ts -- Proxy to Ollama /api/tags
  components/
    ChatUI.tsx        -- Main chat interface with state management
    MessageBubble.tsx -- Individual message with markdown rendering
    ModelSelector.tsx -- Dropdown to pick Ollama models
    TypingIndicator.tsx -- Animated typing dots
  docker-compose.yml  -- Ollama Docker configuration
```

## Tech Stack

- **Next.js 15** with App Router
- **Tailwind CSS** with custom luxury theme
- **react-markdown** + remark-gfm for message rendering
- **Ollama** for local LLM inference
- **Docker** for containerized Ollama deployment

## License

MIT
