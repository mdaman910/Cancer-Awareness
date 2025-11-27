import React, { useEffect, useState } from "react";

export default function Quotes() {
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");
  const [loading, setLoading] = useState(false);

  const getQuote = async () => {
    try {
      setLoading(true);

      // 100% working API
      const res = await fetch("https://dummyjson.com/quotes/random");
      const data = await res.json();

      setQuote(data.quote);
      setAuthor(data.author);
    } catch (err) {
      setQuote("Could not load quote. Please try again.");
      setAuthor("");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getQuote();
  }, []);

  return (
    <div
      style={{
        maxWidth: "650px",
        margin: "50px auto",
        padding: "35px",
        background: "#fff",
        borderRadius: "20px",
        boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
        textAlign: "center",
      }}
    >
      <h2
        style={{
          marginBottom: "20px",
          fontWeight: "800",
          fontSize: "1.8rem",
        }}
      >
        Inspiration of the Day
      </h2>

      <p
        style={{
          fontSize: "1.2rem",
          color: "#444",
          minHeight: "60px",
          lineHeight: "1.6",
        }}
      >
        {loading ? "Loading..." : `“${quote}”`}
      </p>

      {author && (
        <p
          style={{
            marginTop: "10px",
            color: "#e63946",
            fontWeight: "700",
          }}
        >
          — {author}
        </p>
      )}

      <button
        onClick={getQuote}
        style={{
          marginTop: "25px",
          padding: "12px 28px",
          background: "#e63946",
          color: "#fff",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
          fontWeight: "600",
          fontSize: "1rem",
        }}
      >
        Refresh Quote
      </button>
    </div>
  );
}
