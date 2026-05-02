# Gemini RAG Prototype

A simple Retrieval-Augmented Generation (RAG) application using LangChain.js and Google's Gemini Flash.

## Overview
This application reads a local text file (`data/info.txt`) and uses it as a knowledge base. When a query is made, it searches the text for relevant information using keyword-based retrieval, provides that context to Gemini, and generates a grounded response.

## Repository
[https://github.com/aislandmin/RAG_using_LangChain_Gemini.git](https://github.com/aislandmin/RAG_using_LangChain_Gemini.git)

## Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- A Google Gemini API Key from [Google AI Studio](https://aistudio.google.com/app/api-keys)

## Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/aislandmin/RAG_using_LangChain_Gemini.git
   cd RAG_using_LangChain_Gemini
   ```
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Configure Environment**:
   Copy `.env.example` to `.env` and add your API key:
   ```env
   GOOGLE_API_KEY=your_actual_api_key_here
   ```

## Usage

To run the default example:
```bash
node index.js
```

## Successful Output Example
When running `node index.js`, you should see output similar to this:

```text
Loaded documents: [ { pageContent: '...' } ]
Processing sentence: The giant squid...
Processing sentence: The population of the earth...
...
Generated Response: Based on current estimates from the United Nations... the estimated population of the Earth is approximately 8.1 billion people as of mid-2024.

* The 8 Billion Mark: The world officially surpassed the 8 billion milestone on November 15, 2022.
* Current Growth: The population is currently growing at a rate of about 0.9% per year...
```

## Project structure
- `index.js`: Main application logic (RAG implementation).
- `data/info.txt`: The local knowledge base used for retrieval.
- `.env.example`: Template for environment variables.

## How it Works
1. **Load**: Ingests `./data/info.txt` using the native `fs` module.
2. **Retrieve**: Uses the `natural` library to find the most relevant sentence based on word overlap.
3. **Augment**: Injects the found fact into the prompt.
4. **Generate**: Calls `gemini-flash-latest` via LangChain to create a final, natural response.
