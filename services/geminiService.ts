
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function compareSql(sqlA: string, sqlB: string): Promise<string> {
    const prompt = `
    You are an expert SQL code comparison tool. Your task is to compare two SQL code snippets and generate an HTML representation of the differences.

    Here is the first SQL snippet (SQL A):
    ---
    ${sqlA}
    ---

    Here is the second SQL snippet (SQL B):
    ---
    ${sqlB}
    ---

    Analyze the differences between SQL A and SQL B. Generate a single HTML block that highlights these differences. Follow these rules precisely:
    1.  Wrap the entire output in a <pre><code class="language-sql"> block.
    2.  For each line of the diff, wrap it in its own <div>.
    3.  If a line was added in SQL B, give its <div> the class "diff-added".
    4.  If a line was removed from SQL A, give its <div> the class "diff-removed".
    5.  If a line is unchanged between both, give its <div> the class "diff-common".
    6.  Ensure all special HTML characters like '<', '>', and '&' within the SQL code are properly escaped (e.g., use '&lt;', '&gt;', '&amp;').
    7.  Do not include any explanation, commentary, or markdown backticks (\`\`\`) outside of the requested HTML block. The output must start with <pre> and end with </code></pre>.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        const text = response.text;
        
        // Clean up the response to ensure it's valid HTML
        const cleanedText = text
          .replace(/^```html\s*/, '')
          .replace(/```$/, '')
          .trim();
          
        return cleanedText;

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to get comparison from Gemini API.");
    }
}
