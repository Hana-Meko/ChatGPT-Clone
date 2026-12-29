import { createConversationService } from "../service/chat.service.js";
// import { GoogleGenAI } from "@google/genai";
import { getRecentConversationRows } from "../service/chat.service.js";

async function createConversationController(req, res) {
  try {
    const { question } = req.body;
    const result = await createConversationService(question);
    res.status(201).json({
      status: true,
      message: "Conversation created successfully",
      data: result,
    });
  } catch (error) {
    throw error;
  }
}

async function getConversationsController(req, res) {
  try {
    const result = await getRecentConversationRows(100);
    res.status(200).json({
      status: true,
      message: "Conversations retrieved successfully",
      data: result,
    });
  } catch (error) {
    throw error;
  }
}

export { createConversationController, getConversationsController };
