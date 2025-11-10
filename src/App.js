import React, { useState } from "react";

const endpoint = "https://models.inference.ai.azure.com/chat/completions";
const model = "gpt-4o-mini";
const token = process.env.REACT_APP_GITHUB_TOKEN;


const products = [
  { name: "iPhone 14", price: 899, category: "phone" },
  { name: "Samsung Galaxy A54", price: 450, category: "phone" },
  { name: "OnePlus Nord", price: 350, category: "phone" },
  { name: "MacBook Air", price: 1200, category: "laptop" },
  { name: "Dell Inspiron", price: 700, category: "laptop" },
  { name: "Sony Headphones", price: 150, category: "accessory" },
];

export default function ProductRecommender() {
  const [query, setQuery] = useState("");
  const [responseText, setResponseText] = useState("");
  const [loading, setLoading] = useState(false);

  async function getRecommendations() {
    if (!query.trim()) return;
    setLoading(true);
    setResponseText("");

    const prompt = `
You are a helpful product recommendation assistant.
Here is the catalog of products:
${products.map((p) => `${p.name} - $${p.price} (${p.category})`).join("\n")}

User request: "${query}"

Reply naturally with your top recommendations and reasoning.
`;

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          model,
          messages: [{ role: "user", content: prompt }],
        }),
      });

      const data = await response.json();
      console.log("Raw model output:", data);

      const modelReply = data?.choices?.[0]?.message?.content || "No response.";
      setResponseText(modelReply);
    } catch (error) {
      console.error("Error fetching recommendations:", error);
      setResponseText(" Something went wrong while contacting the AI.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Poppins, sans-serif",
        padding: 40,
        gap: 40,
      }}
    >
      {/* Left: AI Recommender Panel */}
      <div
        style={{
          background: "white",
          borderRadius: 20,
          boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
          padding: "40px 50px",
          maxWidth: 650,
          width: "100%",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "2.5rem", color: "#333" }}>
          🛍️ AI Product Recommender
        </h1>
        <p style={{ color: "#555", fontSize: "1.2rem", marginBottom: 30 }}>
          Ask for what you want — e.g., <em>“I want a phone under $500”</em>
        </p>

        <div style={{ display: "flex", justifyContent: "center" }}>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type your product preference..."
            style={{
              padding: "15px 20px",
              width: "70%",
              fontSize: "1.2rem",
              borderRadius: 10,
              border: "2px solid #ccc",
              outline: "none",
              transition: "0.3s",
            }}
            onFocus={(e) => (e.target.style.border = "2px solid #7d5fff")}
            onBlur={(e) => (e.target.style.border = "2px solid #ccc")}
          />
          <button
            onClick={getRecommendations}
            disabled={loading}
            style={{
              marginLeft: 15,
              padding: "15px 25px",
              fontSize: "1.1rem",
              backgroundColor: "#7d5fff",
              color: "white",
              border: "none",
              borderRadius: 10,
              cursor: "pointer",
              transition: "0.3s",
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#6c4fee")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#7d5fff")}
          >
            {loading ? "Thinking..." : "Recommend"}
          </button>
        </div>

        <div style={{ marginTop: 40 }}>
          <h2 style={{ color: "#333", marginBottom: 10 }}>AI Response:</h2>
          <div
            style={{
              whiteSpace: "pre-wrap",
              background: "#f8f9fb",
              padding: 20,
              borderRadius: 15,
              boxShadow: "inset 0 0 10px rgba(0,0,0,0.05)",
              fontSize: "1.1rem",
              color: "#222",
              textAlign: "left",
              minHeight: 150,
            }}
          >
            {responseText || "No response yet."}
          </div>
        </div>
      </div>

      {/* Right: Product List */}
      <div
        style={{
          background: "white",
          borderRadius: 20,
          boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
          padding: "30px 40px",
          maxWidth: 400,
          width: "100%",
          height: "auto",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "#333", fontSize: "1.8rem", marginBottom: 20 }}>
           Product Catalog
        </h2>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          {products.map((p, index) => (
            <div
              key={index}
              style={{
                background: "#f8f9fb",
                borderRadius: 15,
                padding: "15px 20px",
                textAlign: "left",
                boxShadow: "inset 0 0 8px rgba(0,0,0,0.05)",
                fontSize: "1.1rem",
              }}
            >
              <strong style={{ color: "#333" }}>{p.name}</strong>
              <p style={{ margin: "5px 0", color: "#666" }}>
                Category: {p.category}
              </p>
              <p style={{ margin: "0", color: "#7d5fff", fontWeight: "bold" }}>
                ${p.price}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
