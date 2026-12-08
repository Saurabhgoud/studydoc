import multer from "multer";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({
  storage: storage,
  limits: {
    filesize: 10 * 1024 * 1024,
  },

  fileFilter: (req, file, cb) => {
    const allowedType = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "text/plain",
    ];
    if (allowedType.includes(file.minitype)) {
      cb(null, true);
    } else {
      cb(new Error("only PDF, DOCS and TXT files are alloweed"));
    }
  },
});
export default upload;
