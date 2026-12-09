
const Groq = require("groq-sdk");

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

const askGroq = async (messages) => {
    console.log("Sending request to Groq...");

    const completion = await groq.chat.completions.create({
        model: "openai/gpt-oss-20b",
        messages,
    });

    console.log("Groq response received!");

    return completion.choices[0].message.content;
};

module.exports = { askGroq };
