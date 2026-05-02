import dotenv from 'dotenv';
dotenv.config({ override: true });
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { HarmBlockThreshold, HarmCategory } from "@google/generative-ai";
import natural from 'natural';
import fs from 'fs';

const model = new ChatGoogleGenerativeAI({
  model: "gemini-flash-latest",
  apiVersion: "v1beta",
  maxOutputTokens: 2048,
  safetySettings: [
    {
      category: HarmCategory.HARM_CATEGORY_HARASSMENT,
      threshold: HarmBlockThreshold.BLOCK_LOW_AND_ABOVE,
    },
  ],
});

const tokenizer = new natural.WordTokenizer();

function loadDocuments() {
  try {
    const content = fs.readFileSync("./data/info.txt", "utf-8");
    const docs = [{ pageContent: content }];
    console.log("Loaded documents:", docs);
    return docs;
  } catch (error) {
    console.error("Error loading documents:", error);
    return [];
  }
}

function retrieveData(query, documents) {
  const queryTokens = tokenizer.tokenize(query.toLowerCase());
  let bestMatch = null;
  let highestScore = 0;

  documents.forEach(document => {
    if (!document || !document.pageContent) {
      console.error("Document or document page content is undefined.");
      return;
    }
    const sentences = document.pageContent.split(/[\r\n]+/).filter(line => line.trim() !== ''); // Split into sentences
    sentences.forEach(sentence => {
      console.log("Processing sentence:", sentence);
      let sentenceTokens = tokenizer.tokenize(sentence.toLowerCase());
      let intersection = sentenceTokens.filter(token => queryTokens.includes(token));
      let score = intersection.length;

      if (score > highestScore) {
        highestScore = score;
        bestMatch = sentence;
      }
    });
  });

  return bestMatch || "No relevant information found.";
}

async function generateResponse(query) {
  try {
    const documents = await loadDocuments();
    if (!documents.length) {
      return "Failed to load documents or documents are empty.";
    }
    const retrievedData = await retrieveData(query, documents);
    const augmentedQuery = `${query} Considering the following fact: ${retrievedData}`;
    const responses = await model.invoke([
      [
        "human",
        augmentedQuery
      ],
    ]);

    return responses;
  } catch (error) {
    console.error("Error during data retrieval or generation:", error);
    return "An error occurred while generating the response.";
  }
}

generateResponse("What is the estimated population of the Earth?")
  .then(response => console.log("Generated Response:", response.content))
  .catch(error => console.error(error));
