import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import "../style/global.css";

const DocumentSummary = ({ documentId }) => {
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");

  // Fetch previously saved summary
  useEffect(() => {
    const fetchSavedSummary = async () => {
      try {
        setError("");
        setFetching(true);
        setSummary("");

        const token = localStorage.getItem("token");

        if (!token) {
          setError("Please login first");
          return;
        }

        const response = await fetch(
          `http://localhost:4000/api/documents/${documentId}/summary`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        const data = await response.json();

        if (!response.ok) {
          setError(data.message || "Failed to fetch summary");
          return;
        }

        setSummary(data.summary || "");
      } catch (error) {
        console.log("Fetch Saved Summary Error:", error);
        setError("Something went wrong while loading summary");
      } finally {
        setFetching(false);
      }
    };

    fetchSavedSummary();
  }, [documentId]);

  // Generate or regenerate summary
  const generateSummary = async () => {
    try {
      setError("");
      setLoading(true);

      const token = localStorage.getItem("token");

      if (!token) {
        setError("Please login first");
        return;
      }

      const response = await fetch(
        `http://localhost:4000/api/documents/${documentId}/summary`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Failed to generate summary");
        return;
      }

      setSummary(data.summary || "");
    } catch (error) {
      console.log("Generate Summary Error:", error);
      setError("Something went wrong while generating summary");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="document-summary">
      {fetching ? (
        <div className="document-summary__status">
          <span className="document-summary__spinner"></span>
          Loading Saved Summary...
        </div>
      ) : (
        <>
          {error && <div className="document-summary__error">{error}</div>}

          {summary ? (
            <div className="document-summary__card">
              {/* Regenerate button at the top */}
              <div className="document-summary__footer">
                <button
                  className="document-summary__button"
                  onClick={generateSummary}
                  disabled={loading}
                >
                  {loading ? "Regenerating..." : "↻ Regenerate Summary"}
                </button>
              </div>

              {/* Summary heading */}
              <div className="document-summary__header">
                <div>
                  <span className="document-summary__eyebrow">
                    AI GENERATED NOTES
                  </span>

                  <h2>Document Summary</h2>

                  <p>Your document has been summarized successfully.</p>
                </div>

                <span className="document-summary__badge">✓ Ready</span>
              </div>

              {/* Summary content */}
              <div className="document-summary__body">
                <ReactMarkdown>{summary}</ReactMarkdown>
              </div>
            </div>
          ) : (
            <div className="document-summary__card document-summary__empty">
              <div className="document-summary__icon">✦</div>

              <h2>Generate Your Summary</h2>

              <p>
                Let AI convert your document into simple, well-organized notes
                with important points and headings.
              </p>

              <button
                className="document-summary__button"
                onClick={generateSummary}
                disabled={loading}
              >
                {loading ? "Generating Summary..." : "✨ Generate Summary"}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default DocumentSummary;
