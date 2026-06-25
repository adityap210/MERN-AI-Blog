import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export const generateBlog = async (title) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",

      contents: `
You are a professional blog writer.

Write a high-quality blog on the following topic:

"${title}"

Rules:

- Return ONLY valid JSON.
- Do NOT wrap JSON inside markdown.
- Excerpt must be ONE short sentence and under 180 characters.
- Content should be between 100 and 200 words.
- Write in plain text only.
- Do NOT use Markdown.
- Do NOT use HTML.
- Do NOT include code examples.
- Explain the topic in simple, beginner-friendly English.
- Write the blog in 1 natural paragraphs.
- Do NOT use headings or titles inside the content.
- Keep the flow natural like a real blog article.
- End with a short concluding sentence.

Return exactly this JSON format:

{
  "excerpt": "",
  "content": ""
}
`,
    });

    let text = response.text.trim();

   
    text = text.replace(/```json/g, "");
    text = text.replace(/```/g, "").trim();

    return JSON.parse(text);
  } catch (error) {
    console.error("FULL GEMINI ERROR:");
    console.error(error);

    throw new Error("Failed to generate blog");
  }
};