import express from "express";
import upload from "../middleware/upload.js";
import authMiddleware from "../middleware/auth-middleware.js";
import { uploadDocument } from "../controller/document-controller.js";

const documentRoutes = express.Router();

documentRoutes.post(
  "/",
  authMiddleware,
  upload.single("document"),
  uploadDocument,
);

export default documentRoutes;
