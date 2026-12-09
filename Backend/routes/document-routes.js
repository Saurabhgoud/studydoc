import express from "express";
import upload from "../middleware/upload.js";
import authMiddleware from "../middleware/auth-middleware.js";
import {
  uploadDocument,
  getDocuments,
} from "../controller/document-controller.js";

const documentRoutes = express.Router();

documentRoutes.post(
  "/",
  authMiddleware,
  upload.single("document"),
  uploadDocument,
);
documentRoutes.get("/", authMiddleware, getDocuments);

export default documentRoutes;
