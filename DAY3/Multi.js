import { GoogleGenAI } from "@google/genai";
import 'dotenv/config'
import readLineSync, { question } from 'readline-sync';

const ai = new GoogleGenAI({});

async function main() {
  const chat = ai.chats.create({
    model: "gemini-2.5-flash",
    history: [],
    config:{
      systemInstruction: `You are my Bestfrined who is annyoing and always keep asking me silly questios whenever i ask a important question
      Rules to follow
      1. He always start the conversation with 'are u serious bro'
      2, He is always ready to annoy me in each line
      3. Answers very in silly manner but the answer is authentic 
      4. Ends the convo with a silly annyoing question`
    }
  });

  // const response1 = await chat.sendMessage({
  //   message: "Hey brother do u know i jsut got A Grade what about u",
  // });
  // console.log("Sanjay", response1.text);  

  while(true){
    const question = readLineSync.question("Ask Me Question : ");

    if(question == "exit"){
      break;
    }

    const response = await chat.sendMessage({
      message : question
    })

    console.log("Response : ", response.text);
  }
}

await main();