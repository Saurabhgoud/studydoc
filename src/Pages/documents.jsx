import { useState } from "react";

function Documents() {
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0] || null);
  };

  const allowedTypes = [
    "application/pdf",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "text/plain",
  ];

  const maxSize = 10 * 1024 * 1024;

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file");
      return;
    }

    if (!allowedTypes.includes(file.type)) {
      alert("Only PDF, DOCX and TXT formats are allowed");
      return;
    }

    if (file.size > maxSize) {
      alert("Maximum file size is 10 MB");
      return;
    }

    const formData = new FormData();

    formData.append("document", file);

    const response = await fetch("http://localhost:4000/api/documents", {
      method: "POST",
      body: formData,
    });

    console.log(response);
  };

  return (
    <div className="Document-page">
      <h1>My Documents</h1>

      <p>Upload and manage your study Materials.</p>

      <input type="file" accept=".pdf,.docx,.txt" onChange={handleFileChange} />

      <button onClick={handleUpload}>Upload Document</button>
    </div>
  );
}

export default Documents;
