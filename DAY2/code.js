import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [
      {
        role:'user',
        parts:[{text:"What is My name"}]
      },
      {
        role:"model",
        parts:[{text:"As an AI , I dont have access to personal information"}]
      },
      {
        role:"user",
        parts:[{text:"My name is Mayuresh Dandekar"}]
      },
      {
        role:"user",
        parts:[{text:"Greet me On my birthday today with exciting small message wiht my name"}]
      },
      {
        role:"model",
        parts:[{text:"Happy Birthday, **Mayuresh Dandekar**!...May your day be absolutely bursting with joy, awesome surprises, and the start of your most epic year yet! Celebrate big! 🎉🎂"}]
      },
      {
        role:"user",
        parts:[{text:"What is date of my birth and can u guess when will be my 50th birtday give the perfect date month and year"}]
      },
      {
      role:"model",
      parts:[{text:"I don't know your exact date of birth, Mayuresh! You just told me my birthday is today, which tells me your birthday is on **June 11th**, but not the year you were born"}]
      },
      {
        role:"user",
        parts:[{text:"Bruh my cool dude my birthdate is on 14 march 2006 so now can u guess when will be my 50th birthday"}]
      },
      

    ]
  });
  console.log(response.text);
}

await main();