import { useState, useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";

function DocumentChat({ documentId, onQuestionCountChange }) {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [historyError, setHistoryError] = useState("");

  const chatRef = useRef(null);
  const requestRef = useRef(null);

  // Get saved chat history
  useEffect(() => {
    const controller = new AbortController();

    setHistoryLoading(true);
    setHistoryError("");
    setMessages([]);

    const getChatHistory = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setHistoryError("Please login first");
          return;
        }

        const response = await fetch(
          `http://localhost:4000/api/documents/${documentId}/history`,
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

        if (!response.ok) {
          setHistoryError(data.message || "Failed to load chat history");
          return;
        }

        console.log("Chat History:", data);

        setMessages(data);
      } catch (error) {
        if (error.name === "AbortError") return;

        console.log("Chat History Error:", error);
        setHistoryError("Failed to load chat history");
      } finally {
        if (!controller.signal.aborted) {
          setHistoryLoading(false);
        }
      }
    };

    getChatHistory();

    return () => controller.abort();
  }, [documentId]);

  // Update total questions in parent component
  useEffect(() => {
    onQuestionCountChange(messages.length);
  }, [messages.length, onQuestionCountChange]);

  // Automatically scroll to latest message
  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages, loading]);

  // Stop old request when component is removed
  useEffect(() => {
    return () => {
      requestRef.current?.abort();
    };
  }, []);

  // Ask question from AI
  const handleAsk = async () => {
    if (!question.trim() || loading || historyLoading) {
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first");
      return;
    }

    const controller = new AbortController();
    requestRef.current = controller;

    try {
      setLoading(true);

      console.log("AI typing started");

      const userQuestion = question.trim();

      console.log("User Question:", userQuestion);

      // Display user message immediately
      setMessages((oldMessages) => [
        ...oldMessages,
        {
          question: userQuestion,
          answer: "",
        },
      ]);

      setQuestion("");

      // Send question to backend
      const response = await fetch(
        `http://localhost:4000/api/documents/${documentId}/chat`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify({
            question: userQuestion,
          }),

          signal: controller.signal,
        },
      );

      // Check response error
      if (!response.ok) {
        const data = await response.json();

        throw new Error(data.message || "Failed to generate answer");
      }

      // Create stream reader
      const reader = response.body.getReader();

      const decoder = new TextDecoder();

      let fullAnswer = "";

      // Receive AI response chunks
      while (true) {
        const { done, value } = await reader.read();

        const text = decoder.decode(value, {
          stream: !done,
        });

        fullAnswer += text;

        console.log("Received Chunk:", text);

        const currentAnswer = fullAnswer;

        // Update latest AI message
        setMessages((oldMessages) =>
          oldMessages.map((msg, index) =>
            index === oldMessages.length - 1
              ? { ...msg, answer: currentAnswer }
              : msg,
          ),
        );

        // Stop loop when streaming completes
        if (done) {
          break;
        }
      }

      if (!fullAnswer.trim()) {
        throw new Error("AI returned an empty response");
      }

      console.log("Complete AI Answer:", fullAnswer);
    } catch (error) {
      if (controller.signal.aborted) return;

      console.log("AI Chat Error:", error);

      // Mark incomplete or failed answer
      setMessages((oldMessages) =>
        oldMessages.map((msg, index) =>
          index === oldMessages.length - 1 ? { ...msg, failed: true } : msg,
        ),
      );

      alert(error.message || "Failed to generate answer");
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }

      requestRef.current = null;

      console.log("AI typing stopped");
    }
  };

  return (
    <>
      {/* Chat Messages */}

      <div className="chat-messages" ref={chatRef}>
        {historyLoading && (
          <div className="chat-empty">
            <p>Loading chat history...</p>
          </div>
        )}

        {historyError && <p style={{ color: "red" }}>{historyError}</p>}

        {!historyLoading && !historyError && messages.length === 0 && (
          <div className="chat-empty">
            <h2>Chat with your document</h2>

            <p>Ask anything about your study material.</p>
          </div>
        )}

        {messages.map((msg, index) => (
          <div className="chat-message" key={msg._id || index}>
            {/* User Message */}

            <div className="user-message">{msg.question}</div>

            {/* AI Message */}

            {msg.answer && (
              <div className="ai-message">
                <ReactMarkdown>{msg.answer}</ReactMarkdown>
              </div>
            )}

            {/* Failed Answer Message */}

            {msg.failed && (
              <p style={{ color: "red", fontSize: "13px" }}>
                Response incomplete. Please try again.
              </p>
            )}
          </div>
        ))}

        {/* AI Typing Indicator */}

        {loading && !messages[messages.length - 1]?.answer && (
          <div className="typing-indicator">
            <span></span>
            <span></span>
            <span></span>
          </div>
        )}
      </div>

      {/* Question Input */}

      <div className="chat-input">
        <input
          type="text"
          placeholder="Ask anything about your document..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleAsk();
            }
          }}
          disabled={loading || historyLoading}
        />

        <button
          type="button"
          onClick={handleAsk}
          disabled={loading || historyLoading || !question.trim()}
        >
          {loading ? "Thinking..." : historyLoading ? "Loading..." : "Ask"}
        </button>
      </div>
    </>
  );
}

export default DocumentChat;
