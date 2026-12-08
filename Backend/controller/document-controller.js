import Document from "../model/documents.js";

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

  export const getDocuments = async (req, res) => {
    try {
      const documents = await Document.find({
        userId: req.userInfo.id,
      });
      console.log(documents);

      res.status(200).json(document);
    } catch (e) {
      console.log(error);
      res.status(500).json({
        message: "failed to get documents",
      });
    }
  };
};
