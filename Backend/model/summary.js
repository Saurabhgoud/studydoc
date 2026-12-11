import mongoose from "mongoose";

const summarySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    documentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Document",
      required: true,
    },
    summary: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

const Summary = mongoose.model("Summary", summarySchema);
export default Summary;
