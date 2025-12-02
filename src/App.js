import React, { useState } from 'react';

function App() {
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(20);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async () => {
    if (!query) return;
    setLoading(true);
    setResults(null);
    setError(null);
    
    try {
      // Connect to Backend
      const response = await fetch(`http://127.0.0.1:8000/scan/${query}?limit=${limit}`);
      const data = await response.json();
      setResults(data);
    } catch (err) {
      setError("Failed to connect to backend. Is it running?");
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Segoe UI, sans-serif", backgroundColor: "#f5f7fa", minHeight: "100vh" }}>
      
      {/* Header Section */}
      <div style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
        <h1 style={{ color: "#2c3e50", marginBottom: "10px" }}>🧬 BioScan: AI Drug Discovery</h1>
        <p style={{ color: "#7f8c8d" }}>Deep literature mining for <b>{query || "Viral Targets"}</b></p>
        
        <div style={{ background: "white", padding: "20px", borderRadius: "12px", boxShadow: "0 4px 6px rgba(0,0,0,0.05)", marginTop: "30px" }}>
          <input 
            type="text" 
            placeholder="Enter Target (e.g., Dengue Virus)" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ padding: "12px", width: "60%", border: "1px solid #ddd", borderRadius: "6px", marginRight: "10px" }}
          />
          <select 
            value={limit} 
            onChange={(e) => setLimit(e.target.value)}
            style={{ padding: "12px", border: "1px solid #ddd", borderRadius: "6px", marginRight: "10px" }}
          >
            <option value="10">Scan 10 Papers</option>
            <option value="50">Scan 50 Papers</option>
            <option value="100">Scan 100 Papers</option>
          </select>
          <button 
            onClick={handleSearch} 
            disabled={loading}
            style={{ padding: "12px 25px", backgroundColor: "#3498db", color: "white", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "bold" }}
          >
            {loading ? "Analyzing..." : "Start Scan"}
          </button>
        </div>
      </div>

      {/* Results Section */}
      {error && <div style={{ color: "red", textAlign: "center", marginTop: "20px" }}>{error}</div>}

      {results && (
        <div style={{ maxWidth: "800px", margin: "30px auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px", color: "#555" }}>
            <span>Scanned: <b>{results.scanned_count}</b> papers</span>
            <span>Found: <b>{results.relevant_findings}</b> hits</span>
            <span>Time: <b>{results.execution_time}</b></span>
          </div>

          {results.data.map((paper, index) => (
            <div key={index} style={{ background: "white", padding: "20px", marginBottom: "15px", borderRadius: "8px", borderLeft: "5px solid #2ecc71", boxShadow: "0 2px 4px rgba(0,0,0,0.05)" }}>
              <h3 style={{ margin: "0 0 10px 0", fontSize: "18px", color: "#2c3e50" }}>{paper.title}</h3>
              
              <div style={{ backgroundColor: "#f8f9fa", padding: "15px", borderRadius: "6px" }}>
                {paper.matches.map((match, i) => (
                  <div key={i} style={{ marginBottom: "10px", paddingBottom: "10px", borderBottom: "1px solid #eee" }}>
                    <div style={{ marginBottom: "5px" }}>
                      <span style={{ backgroundColor: "#e8f6f3", color: "#16a085", padding: "4px 8px", borderRadius: "4px", fontWeight: "bold", fontSize: "14px" }}>
                        💊 Drug Candidate: {match.drug}
                      </span>
                    </div>
                    <p style={{ margin: "0", fontSize: "14px", color: "#555", fontStyle: "italic" }}>
                      "...{match.context}..."
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;