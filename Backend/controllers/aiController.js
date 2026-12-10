const { openRouter, gemini, } = require("../config/ai");
const sanitizehtml = require("sanitize-html");

const askOpenRouter = async (req, res) => {
    try {
        const { question } = req.body;
        if (typeof question !== "string" || question.trim() === "") {
            return res.status(400).json({ message: "Enter the question" });
        }
        const response = await openRouter.chat.completions.create({
            model: "nvidia/nemotron-3-ultra-550b-a55b:free",
            messages: [{ role: "user", content: question }],
            max_tokens: 1000
        });
        res.status(200).json({ success: true, message: response.choices[0].message.content });
    } catch (error) {
        console.error("OpenRouter Error:", error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

const askGemini = async (req, res) => {
    try {
        const { question } = req.body;
        if (typeof question !== "string" || question.trim() === "") {
            return res.status(400).json({ message:  "Enter the question" });
        }
        const response = await gemini.models.generateContent({
            model: "gemini-2.5-flash",
            contents: question
        });
        const answer = sanitizehtml(response.text, {
            allowedTags: ['p', 'b', 'h1', 'h2', 'strong', 'table'],
            allowedAttributes: {}
        });
        res.status(200).json({ success: true, message: answer });
    } catch (error) {
        console.error("Gemini Error:", error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// const askOpenAI = async (req, res) => {
//     try {
//         const { question } = req.body;
//         if (typeof question !== "string" || question.trim() === "") {
//             return res.status(400).json({ message: "Enter the question" });
//         }
//         const response = await openai.chat.completions.create({
//             model: "gpt-4o-mini",
//             messages: [{ role: "user", content: question }],
//             max_tokens: 1000
//         });
//         res.status(200).json({ success: true, message: response.choices[0].message.content });
//     } catch (error) {
//         console.error("OpenAI Error:", error.message);
//         res.status(500).json({ success: false, message: error.message });
//     }
// };

module.exports = { askOpenRouter, askGemini, };