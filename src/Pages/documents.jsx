import { useState, useRef, useEffect } from "react";
import "../style/documents.css";
import { useNavigate } from "react-router-dom";

function Documents() {
  const [file, setFile] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const allowedTypes = [
    "application/pdf",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "text/plain",
  ];

  const maxSize = 10 * 1024 * 1024;

  // Get all documents
  const getDocuments = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setDocuments([]);
        return;
      }

      const response = await fetch("http://localhost:4000/api/documents", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.ok) {
        setDocuments(data);
      } else {
        console.log(data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getDocuments();
  }, []);

  // Select file
  const handleFileChange = (e) => {
    setFile(e.target.files[0] || null);
  };

  // Drag and drop file
  const handleDrop = (e) => {
    e.preventDefault();

    if (!uploading) {
      setFile(e.dataTransfer.files[0] || null);
    }
  };

  // Upload document
  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file");
      return;
    }

    if (!allowedTypes.includes(file.type)) {
      alert("Only PDF, DOCX and TXT files are allowed");
      return;
    }

    if (file.size > maxSize) {
      alert("Maximum file size is 10 MB");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first");
        return;
      }

      setUploading(true);

      const formData = new FormData();

      formData.append("document", file);

      const response = await fetch("http://localhost:4000/api/documents", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        alert("File uploaded successfully");

        setFile(null);

        fileInputRef.current.value = "";

        await getDocuments();
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="Document-page">
      {/* Page Heading */}

      <div className="documents-heading">
        <h1>My Documents</h1>

        <p>
          All your uploaded documents in one place. Open any document to chat,
          summarise and generate study material.
        </p>
      </div>

      {/* AI Study Space */}

      <div className="study-space">
        <div className="study-space-heading">
          <div className="study-space-icon">✦</div>

          <div>
            <h2>AI Study Space</h2>

            <p>Upload a document or choose from your library</p>
          </div>
        </div>

        {/* Upload Area */}

        <div
          className="upload-area"
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
        >
          <div className="upload-icon">↑</div>

          <h3>Drag & Drop your file here</h3>

          <span>or</span>

          <input
            type="file"
            accept=".pdf,.docx,.txt"
            onChange={handleFileChange}
            ref={fileInputRef}
            disabled={uploading}
            hidden
          />

          <button
            type="button"
            className="choose-file-btn"
            onClick={() => fileInputRef.current.click()}
            disabled={uploading}
          >
            + Choose File
          </button>

          <p>Supports: PDF, DOCX, TXT (Max 10MB)</p>

          {/* Selected File */}

          {file && (
            <div className="selected-file">
              <p>📄 {file.name}</p>

              <button
                type="button"
                className="upload-btn"
                onClick={handleUpload}
                disabled={uploading}
              >
                {uploading ? "Uploading..." : "Upload Document"}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* All Documents */}

      <div className="library-heading">
        <h2>All Documents</h2>

        <span>{documents.length} Documents</span>
      </div>

      <div className="documents-list">
        {documents.length === 0 && (
          <div className="empty-documents">
            <h3>No documents uploaded yet</h3>
            <p>Upload your first document to get started.</p>
          </div>
        )}

        {documents.map((doc) => (
          <div className="document-card" key={doc._id}>
            <div className="document-top">
              <div className="document-icon">
                <span>📄</span>

                {doc.originalName.split(".").pop().toUpperCase()}
              </div>

              <div className="document-info">
                <h3>{doc.originalName.replace(/\.[^.]+$/, "")}</h3>

                <div className="document-details">
                  <span>{(doc.fileSize / 1024).toFixed(1)} KB</span>

                  {typeof doc.wordCount === "number" && (
                    <span>{doc.wordCount} words</span>
                  )}

                  <span>
                    {new Date(doc.createdAt).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </div>
              </div>
            </div>

            <div className="document-bottom">
              <button
                type="button"
                className="summary-btn"
                disabled
                title="Coming soon"
              >
                ✦ Summary
              </button>

              <button
                type="button"
                className="workspace-btn"
                onClick={() => navigate(`/documents/${doc._id}`)}
              >
                Open Workspace ↗
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Documents;
