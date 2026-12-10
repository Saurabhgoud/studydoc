import Document from "../model/documents.js";
import mongoose from "mongoose";

// Upload Document
export const uploadDocument = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Please select a valid file",
      });
    }

    console.log("User Info:", req.userInfo);

    if (!req.userInfo?.id) {
      return res.status(401).json({
        message: "User ID not found",
      });
    }

    const document = await Document.create({
      userId: req.userInfo.id,
      originalName: req.file.originalname,
      fileName: req.file.filename,
      fileType: req.file.mimetype,
      fileSize: req.file.size,
      filePath: req.file.path,
    });

    console.log(document);

    res.status(201).json({
      message: "File uploaded successfully",
      document,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "File upload failed",
    });
  }
};

// Get All Documents
export const getDocuments = async (req, res) => {
  try {
    if (!req.userInfo?.id) {
      return res.status(401).json({
        message: "Please login first",
      });
    }

    const documents = await Document.find({
      userId: req.userInfo.id,
    });

    console.log(documents);

    res.status(200).json(documents);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to get documents",
    });
  }
};

// Get Single Document
export const getSingleDocument = async (req, res) => {
  try {
    const id = req.params.id;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid Document ID",
      });
    }

    if (!req.userInfo?.id) {
      return res.status(401).json({
        message: "User ID not found",
      });
    }

    const document = await Document.findOne({
      _id: id,
      userId: req.userInfo.id,
    });

    if (!document) {
      return res.status(404).json({
        message: "Document not found",
      });
    }

    console.log(document);

    res.status(200).json(document);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to get document",
    });
  }
};

// Generate Summary
export const generateSummary = async (req, res) => {
  console.log("Summary function called");

  const id = req.params.id;

  console.log("Document ID:", id);

  res.status(200).json({
    message: "Summary API is working",
  });
};
