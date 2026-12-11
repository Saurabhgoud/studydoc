import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import DocumentChat from "../Component/DocumentChat";
import DocumentSummary from "../Component/DocumentSummary";
import "../style/global.css";

function DocumentWorkspace() {
  const { id } = useParams();

  const [document, setDocument] = useState(null);
  const [error, setError] = useState("");
  const [questionCount, setQuestionCount] = useState(0);
  const [activeTab, setActiveTab] = useState("chat");

  // Get document details
  useEffect(() => {
    const controller = new AbortController();

    setDocument(null);
    setError("");
    setQuestionCount(0);

    const getDocument = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setError("Please login first");
          return;
        }

        const response = await fetch(
          `http://localhost:4000/api/documents/${id}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
            signal: controller.signal,
          },
        );

        const data = await response.json();

        if (controller.signal.aborted) return;

        if (response.ok) {
          setDocument(data);
          console.log("Document:", data);
        } else {
          setError(data.message);
        }
      } catch (error) {
        if (error.name === "AbortError") return;

        console.log(error);
        setError("Something went wrong");
      }
    };

    getDocument();

    return () => controller.abort();
  }, [id]);

  // Generate Summary
  const handleSummary = async () => {
    try {
      console.log("Summary button clicked");

      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first");
        return;
      }

      const response = await fetch(
        `http://localhost:4000/api/documents/${id}/summary`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const data = await response.json();

      console.log(data);

      if (!response.ok) {
        alert(data.message);
      }
    } catch (error) {
      console.log("Summary Error:", error);

      alert("Failed to generate summary");
    }
  };

  if (error) {
    return <p>{error}</p>;
  }

  if (!document || document._id !== id) {
    return <p>Loading document...</p>;
  }

  return (
    <div className="workspace-page">
      <Link to="/dashboard" style={{ gridColumn: "1 / -1" }}>
        ← Back to dashboard
      </Link>

      <h1>{document.originalName}</h1>

      <p>File Type: {document.fileType}</p>

      <p>File Size: {(document.fileSize / 1024).toFixed(2)} KB</p>

      <p>Total Words: {document.wordCount ?? "Not available"}</p>

      <p>Questions Asked: {questionCount}</p>

      {/* AI Workspace */}

      <div className="workspace-chat">
        {/* Workspace Tabs */}

        <div className="workspace-tabs">
          <button
            className={activeTab === "chat" ? "active-tab" : ""}
            onClick={() => setActiveTab("chat")}
          >
            AI Chat
          </button>

          <button
            className={activeTab === "summary" ? "active-tab" : ""}
            onClick={() => setActiveTab("summary")}
          >
            Summary
          </button>

          <button disabled>Notes</button>

          <button disabled>MCQs</button>

          <button disabled>Flashcards</button>
        </div>

        {/* Document Chat Component */}

        {/* <DocumentChat
          key={id}
          documentId={id}
          onQuestionCountChange={setQuestionCount}
        /> */}
        {activeTab === "chat" ? (
          <DocumentChat
            key={id}
            documentId={id}
            onQuestionCountChange={setQuestionCount}
          />
        ) : (
          <DocumentSummary documentId={id} />
        )}
      </div>
    </div>
  );
}

export default DocumentWorkspace;
