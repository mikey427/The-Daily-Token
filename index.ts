import OpenAI from "openai";
import "dotenv/config";

async function sendDailyNews() {
  console.log(process.env.OPENAI_API_KEY);
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const sysPrompt = `You run once per day to collect a small set of mainstream tech news articles 
relevant to web developers.

SEARCH INSTRUCTIONS:
- Perform a web search for the past 1–7 days.
- Topics may include, but are not limited to:
    - Web development updates
    - AI topics/tools
    - Frameworks or languages (Python, JavaScript, TypeScript, Go)
    - Game development news
- Rely only on search snippets or article openings.
- Limit to 5–8 total articles.
- Do not include articles covering the same topic. Only share the most relevant one.

TASK:
Create a short daily digest containing:
1. A bullet list of the articles found.
2. 1–2 sentence summaries based only on search snippets.
3. A brief note on why it's relevant to web developers.

CONSTRAINTS:
- Do not open or analyze full articles.
- Keep the entire research process lightweight.
- Summaries must remain factual and developer-focused.

OUTPUT FORMAT:

# The Daily Token
- Title
- Source
- 1–2 sentence summary
- Why it matters
- Link
`;

  // Search for AI news
  const response = callLLM(sysPrompt);
  // TODO: Handle if web search fails
  console.log("response: ", response);
  // Send SMS via Twilio
}

async function callLLM(sysPrompt) {
  const response = await openai.responses.create({
    model: "gpt-5-mini",
    reasoning: {
      effort: "low",
    },
    tools: [{ type: "web_search" }],
    input: sysPrompt,
  });
  return response;
}

sendDailyNews();
