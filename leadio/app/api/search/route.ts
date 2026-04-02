import { NextRequest, NextResponse } from "next/server";

const TAVILY_API_KEY = process.env.TAVILY_API_KEY || "";
const CEREBRAS_API_KEY = process.env.CEREBRAS_API_KEY || "";
const TAVILY_URL = "https://api.tavily.com/search";
const CEREBRAS_URL = "https://api.cerebras.ai/v1/chat/completions";

interface SearchParams {
  name?: string;
  jobTitle?: string;
  company?: string;
  industry?: string;
  country?: string;
  city?: string;
  skills?: string;
  keywords?: string;
}

function buildSearchQuery(params: SearchParams): string {
  const parts: string[] = [];

  if (params.name) parts.push(params.name);
  if (params.jobTitle) parts.push(params.jobTitle);
  if (params.company) parts.push(`at ${params.company}`);
  if (params.industry) parts.push(`in ${params.industry}`);
  if (params.city && params.country) {
    parts.push(`located in ${params.city}, ${params.country}`);
  } else if (params.country) {
    parts.push(`in ${params.country}`);
  } else if (params.city) {
    parts.push(`in ${params.city}`);
  }
  if (params.skills) parts.push(`skills: ${params.skills}`);
  if (params.keywords) parts.push(params.keywords);

  return parts.join(" ") + " professional profile LinkedIn";
}

async function searchTavily(query: string) {
  const response = await fetch(TAVILY_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      api_key: TAVILY_API_KEY,
      query,
      search_depth: "advanced",
      include_answer: true,
      include_raw_content: false,
      max_results: 10,
      include_domains: [
        "linkedin.com",
        "twitter.com",
        "x.com",
        "github.com",
        "crunchbase.com",
        "bloomberg.com",
        "forbes.com",
      ],
    }),
  });

  if (!response.ok) {
    throw new Error(`Tavily search failed: ${response.status}`);
  }

  return response.json();
}

async function searchTavilyGeneral(query: string) {
  const response = await fetch(TAVILY_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      api_key: TAVILY_API_KEY,
      query,
      search_depth: "advanced",
      include_answer: true,
      include_raw_content: false,
      max_results: 8,
    }),
  });

  if (!response.ok) {
    throw new Error(`Tavily general search failed: ${response.status}`);
  }

  return response.json();
}

async function extractLeadsWithAI(
  searchResults: Record<string, unknown>,
  generalResults: Record<string, unknown>,
  params: SearchParams
) {
  const prompt = `You are a lead extraction AI. Analyze the following search results and extract professional lead profiles.

Search parameters provided by the user:
${JSON.stringify(params, null, 2)}

Search results from professional networks:
${JSON.stringify(searchResults.results || [], null, 2)}

General search results:
${JSON.stringify(generalResults.results || [], null, 2)}

Tavily answer summary:
${(searchResults as Record<string, string>).answer || "No summary available"}

Extract up to 3 lead profiles from the search results. For each lead, provide as much detail as possible based ONLY on the search results. Do NOT fabricate information.

Return a JSON array of lead objects with this exact structure:
[
  {
    "name": "Full Name",
    "jobTitle": "Current Job Title",
    "company": "Company Name",
    "location": "City, Country",
    "email": "email if found publicly or null",
    "phone": "phone if found publicly or null",
    "bio": "Brief professional bio based on search results",
    "skills": ["skill1", "skill2"],
    "experience": ["Current Role at Company (Year-Present)", "Previous Role at Company (Year-Year)"],
    "education": "University/Degree if found or null",
    "socialMedia": {
      "linkedin": "LinkedIn URL or null",
      "twitter": "Twitter/X URL or null",
      "github": "GitHub URL or null",
      "facebook": "null",
      "instagram": "null",
      "website": "Personal website URL or null"
    },
    "sources": [{"title": "Source page title", "url": "source URL"}],
    "confidence": "high or medium or low"
  }
]

IMPORTANT:
- Only include information actually found in the search results
- Set confidence to "high" if multiple sources confirm details, "medium" for partial info, "low" for minimal info
- Include all relevant source URLs
- Return ONLY the JSON array, no other text`;

  const response = await fetch(CEREBRAS_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${CEREBRAS_API_KEY}`,
    },
    body: JSON.stringify({
      model: "llama-4-scout-17b-16e-instruct",
      messages: [
        {
          role: "system",
          content:
            "You are a data extraction assistant. You ONLY output valid JSON arrays. Never include markdown code fences or explanation text.",
        },
        { role: "user", content: prompt },
      ],
      max_tokens: 4096,
      temperature: 0.2,
    }),
  });

  if (!response.ok) {
    throw new Error(`Cerebras API error: ${response.status}`);
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content || "[]";

  // Parse JSON from the response, handling possible code fences
  let jsonStr = content.trim();
  if (jsonStr.startsWith("```")) {
    jsonStr = jsonStr.replace(/```(?:json)?\n?/g, "").trim();
  }

  try {
    const leads = JSON.parse(jsonStr);
    return Array.isArray(leads) ? leads : [];
  } catch {
    console.error("Failed to parse leads JSON:", jsonStr.substring(0, 200));
    return [];
  }
}

export async function POST(request: NextRequest) {
  try {
    const { params } = await request.json();

    if (!params || Object.keys(params).length === 0) {
      return NextResponse.json(
        { error: "Search parameters are required" },
        { status: 400 }
      );
    }

    const query = buildSearchQuery(params);

    // Run both searches in parallel
    const [professionalResults, generalResults] = await Promise.all([
      searchTavily(query),
      searchTavilyGeneral(
        `${params.name || ""} ${params.jobTitle || ""} ${params.company || ""} ${params.country || ""} contact information social media profile`.trim()
      ),
    ]);

    // Use AI to extract structured lead data
    const leads = await extractLeadsWithAI(
      professionalResults,
      generalResults,
      params
    );

    return NextResponse.json({ leads, query });
  } catch (error) {
    console.error("Search API error:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Search failed",
        leads: [],
      },
      { status: 500 }
    );
  }
}
