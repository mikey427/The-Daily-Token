import OpenAI from "openai";
import "dotenv/config";
import twilio from "twilio";

async function sendDailyNews() {
  const llm = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const sysPrompt = `You run once per day to collect a small set of mainstream tech news articles 
relevant to web developers.

SEARCH INSTRUCTIONS:
- Perform a web search for the past 1–3 days.
- Topics may include, but are not limited to:
    - Web development updates
    - AI topics/tools
    - Frameworks or languages (Python, JavaScript, TypeScript, Go)
    - Game development news
- Rely only on search snippets or article openings.
- Limit to 4–6 total articles.
- Do not include articles covering the same topic. Only share the most relevant one.

TASK:
Create a short daily digest containing:
1. A bullet list of the articles found.
2. 1 sentence summaries based only on search snippets.

CONSTRAINTS:
- Do not open or analyze full articles.
- Keep the entire research process lightweight.
- Summaries must remain factual and developer-focused.

OUTPUT FORMAT (Total response needs to be less than 1600 characters; format it in an SMS friendly way):

# The Daily Token
- Title
- Source
- 1 sentence summary
- Link
`;

  // Search for AI news
  const response = await callLLM(llm, sysPrompt);
  // TODO: Handle if web search fails
  console.log("response: ", response);
  // Send SMS via Twilio

  const client = twilio(
    process.env.TWILIO_ACCOUNT_SID,
    process.env.TWILIO_AUTH_TOKEN
  );
  console.log("length: ", response.output_text.length);
  const twilioSMS = await client.messages.create({
    from: "+18333097654",
    to: "+18777804236",
    body: response.output_text,
  });
  console.log(twilioSMS);
}

async function callLLM(OpenAI: OpenAI, sysPrompt: string) {
  const response = await OpenAI.responses.create({
    model: "gpt-5-mini",
    reasoning: {
      effort: "low",
    },
    text: { verbosity: "low" },
    tools: [{ type: "web_search" }],
    input: sysPrompt,
  });
  return response;
}

sendDailyNews();
