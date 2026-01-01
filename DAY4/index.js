import { GoogleGenAI, Type } from "@google/genai";
import readLineSync from "readline-sync";
import "dotenv";


const ai = new GoogleGenAI({});

async function CryptoCurrency({coin}){
	const response = await fetch(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=inr&ids=${coin}`);
	const data = await response.json();
	return data;
}

async function WeatherAPI({city}){
	const responce = await fetch(`http://api.weatherapi.com/v1/current.json?key=35343777e89941e58a375445251011&q=${city}&aqi=no`);
	const data = await responce.json();
	return data;
}


// Give Crypto Tool to LLM via object format 

const CryptoInfo = {
	name:"CryptoCurrency",
	description:"we can give u current price and other information related to any crypto currency like bitcoin, ethereum, solana etc",
	parameters: {
		type: Type.OBJECT,
		properties:{
			coin: {
				type:Type.STRING,
				description:"It will be the name of crypto currecy like bitcoin, solana etc"
			},
		},
		required:['coin']
	}
}

const WeatherInfo = {
	name:"WeatherAPI",
	description:"We can give u current weather and related information of any cities like Mumbai, London, Delhi etc ",
	parameters:{
		type: Type.OBJECT,
		properties:{
			city:{
				type: Type.STRING,
				description:"It will be the name of city like Mumbai, Pune, Delhi, Texas etc and fetch weather information related to that city",
			}
		},
		required:['city']
	}
}

const tools = [{
	functionDeclarations: [CryptoInfo, WeatherInfo]
}];

const toolFunctions = {
	"CryptoCurrency": CryptoCurrency,
	"WeatherAPI" : WeatherAPI
}

const History = [];

async function RunAgent(){

	while(true){
		const result = await ai.models.generateContent({
			model : "gemini-2.5-flash",
			contents: History,
			config : {tools},
		});

		if(result.functionCalls && result.functionCalls.length > 0){

			const functionCall = result.functionCalls[0];

			const {name, args} = functionCall;
			
			const response = await toolFunctions[name](args);

			const functionResponsePart = {
				name: functionCall.name,
				response:{
					result:response,
				},
			};

			// Send Function back to LLM

			History.push({
				role: "model",
				parts: [{functionCall: functionCall}],
			})

			History.push({
				role: "tool",
				parts: [{
					functionResponse:{
						name: functionCall.name,
						response: response,
					}
				}]
			})
		}

		else{
			History.push({
				role: "model",
				parts: [{text: result.text}]
			});

			console.log(result.text);
			break;
		}
	}
}


while(true){
	const question = readLineSync.question ("Ask me Anything...");

	if(question == 'exit'){
		break;
	}

	History.push({
	role : 'user',
	parts : [{text: question}]
	});

	await RunAgent();
}