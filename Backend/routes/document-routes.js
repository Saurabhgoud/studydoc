import express from "express";
import upload from "../middleware/upload.js";
import authMiddleware from "../middleware/auth-middleware.js";

import {
  uploadDocument,
  getDocuments,
  getSingleDocument,
} from "../controller/document-controller.js";
import {
  generateSummary,
  getSavedSummary,
} from "../controller/summary-controller.js";

import {
  chatWithDocument,
  getChatHistory,
} from "../controller/chat-controller.js";

const documentRoutes = express.Router();

documentRoutes.post(
  "/",
  authMiddleware,
  upload.single("document"),
  uploadDocument,
);

documentRoutes.get("/", authMiddleware, getDocuments);

documentRoutes.get("/:id", authMiddleware, getSingleDocument);

documentRoutes.post("/:id/chat", authMiddleware, chatWithDocument);

documentRoutes.post("/:id/summary", authMiddleware, generateSummary);
documentRoutes.get("/:id/summary", authMiddleware, getSavedSummary);
documentRoutes.get("/:id/history", authMiddleware, getChatHistory);

export default documentRoutes;
