import { GoogleGenAI } from "@google/genai";
import 'dotenv/config';

const ai = new GoogleGenAI({});

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: "What is current time here and according to it which coutry im from can u guess?",
    config: {
      systemInstruction: `current user name is Mayuresh Dandekar and the time is ${new Date} and age of the user is 41`,
    },
  });
  console.log(response.text);
}

await main();