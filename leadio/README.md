# Leadio

AI-powered lead generation and outreach platform. Find leads anywhere in the world with intelligent search powered by Cerebras LLM and Tavily AI.

## Features

- **AI Chat Interface** -- Conversational lead discovery with step-by-step guided search
- **Inline Form Submission** -- shadcn/ui powered forms rendered directly in the chat
- **Lead Detail Cards** -- Rich profile cards with full contact details, social media, skills, experience
- **Multi-Source Search** -- Tavily AI extracts data from LinkedIn, Twitter, GitHub, Crunchbase, and more
- **Cerebras LLM** -- Fast AI processing for natural language understanding and lead extraction
- **Luxury UI** -- Glass-morphism design with warm stone palette and serif typography

## Getting Started

### Prerequisites

- Node.js 18+
- Cerebras API key
- Tavily API key

### Setup

```bash
cd leadio
npm install

# Copy environment file and add your API keys
cp .env.example .env.local
```

Edit `.env.local`:
```
CEREBRAS_API_KEY=your_key_here
TAVILY_API_KEY=your_key_here
```

### Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Architecture

```
leadio/
  app/
    page.tsx              - Main page with background and chat
    layout.tsx            - Root layout
    globals.css           - Theme variables and animations
    api/
      chat/route.ts       - Cerebras LLM chat endpoint
      search/route.ts     - Tavily search + AI lead extraction
  components/
    ChatInterface.tsx     - Main chat with message routing
    MessageBubble.tsx     - Text messages with markdown
    LeadSearchForm.tsx    - Step-by-step inline search form
    LeadCard.tsx          - Rich lead profile card
    ui/                   - shadcn/ui primitives
  lib/
    types.ts              - TypeScript interfaces
    utils.ts              - Utility functions
```

## Tech Stack

- **Next.js 15** (App Router)
- **shadcn/ui** + Radix UI primitives
- **Tailwind CSS** with custom luxury theme
- **Cerebras AI** (llama-4-scout-17b-16e-instruct)
- **Tavily AI** for web search and data extraction
- **react-markdown** for message rendering

## License

MIT
