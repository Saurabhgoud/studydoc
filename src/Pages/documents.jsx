import { useState, useRef, useEffect } from "react";

function Documents() {
  const [file, setFile] = useState(null);
  const fileInputRef = useRef(null);
  const [documents, setDocuments] = useState([]);

  const getDocuments = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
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
        console.log(data);
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getDocuments();
  }, []);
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

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first");
        return;
      }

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

      console.log(data);

      if (response.ok) {
        alert("File uploaded successfully");
        setFile(null);
        fileInputRef.current.value = "";
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="Document-page">
      <h1>My Documents</h1>

      <p>Upload and manage your study Materials.</p>

      <input
        type="file"
        accept=".pdf,.docx,.txt"
        onChange={handleFileChange}
        ref={fileInputRef}
      />

      <button type="button" onClick={handleUpload}>
        Upload Document
      </button>
    </div>
  );
}

export default Documents;
