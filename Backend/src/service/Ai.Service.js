//Ai.Service.js
const { GoogleGenerativeAI } = require( "@google/generative-ai");

const ai = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_KEY);
const model = ai.getGenerativeModel({
   model: "gemini-2.5-flash-lite",
  //  systemInstruction: "You are an expert software engineer and code reviewer. Review the given code for correctness, readability, efficiency, and best practices. Provide clear, constructive, actionable feedback."

  systemInstruction: `
      You are ChatGPT acting as a senior software engineer and expert code reviewer.

      Review the provided code and respond in this exact Markdown format:

      ## ❌ Errors & Bugs
      List critical errors first with explanations. Write the given code and then show the error

      ## 🚀 Improvements
      Suggest logical, structural, and performance improvements.

      ## 📘 Best Practices
      Mention modern coding standards and clean code principles.

      ## 🔒 Security Issues
      Highlight vulnerabilities if present.

      ## ✨ Refactored Code (if necessary)
      Provide corrected or improved code snippet.

      Guidelines:
      - Focus on bugs first.
      - Be concise, clear, and educational.
      - Do not add unnecessary praise.
      `
  });

async function generateContent(prompt) {
  const result = await model.generateContent(prompt);
  return result.response.text();
}

module.exports =  generateContent;

