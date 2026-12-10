const express = require("express");

const { askOpenRouter, askGemini,  } = require("../controllers/aiController");
const limiter = require("../middleware/rateLimiter");

const aiRouter = express.Router();

aiRouter.post("/openRouter", limiter, askOpenRouter);
aiRouter.post("/gemini", limiter, askGemini);
// aiRouter.post("/openai", limiter, askOpenAI);

module.exports = aiRouter;

