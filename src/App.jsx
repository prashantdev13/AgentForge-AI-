import React, { useEffect, useState } from "react";
import "./index.css";

const API = "http://127.0.0.1:8080/v1/chat/completions";

const agents = {
  General: "You are AgentForge, a helpful intelligent AI assistant. Give accurate, clear answers.",
  Coding: "You are an expert software engineer. Write correct code, debug carefully and explain solutions.",
  Research: "You are a research analyst. Analyze information carefully, distinguish facts from uncertainty.",
  Teacher: "You are a patient expert teacher. Explain concepts step by step with practical examples.",
  Security: "You are a defensive cybersecurity reviewer. Identify vulnerabilities and recommend safe fixes.",
  Planner: "You are an expert planning agent. Break goals into actionable steps and track progress."
};

export default function App() {
  const [agent, setAgent] = useState("General");
  const [messages, setMessages] = useState(() => {
    try { return JSON.parse(localStorage.getItem("af_messages") || "[]"); }
    catch { return []; }
  });
  const [memory, setMemory] = useState(() => localStorage.getItem("af_memory") || "");
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("Checking AI...");
  const [fileText, setFileText] = useState("");

  useEffect(() => {
    localStorage.setItem("af_messages", JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem("af_memory", memory);
  }, [memory]);

  async function checkServer() {
    try {
      const r = await fetch("http://127.0.0.1:8080/health");
      setStatus(r.ok ? "AI Online" : "AI Offline");
    } catch {
      setStatus("AI Offline");
    }
  }

  useEffect(() => {
    checkServer();
    const timer = setInterval(checkServer, 15000);
    return () => clearInterval(timer);
  }, []);

  async function sendMessage(e) {
    e?.preventDefault();
    const text = input.trim();
    if (!text || busy) return;

    const next = [...messages, { role: "user", content: text, agent }];
    setMessages(next);
    setInput("");
    setBusy(true);

    try {
      const system = agents[agent] +
        (memory ? "\nUser memory/context:\n" + memory : "") +
        (fileText ? "\nUploaded document context:\n" + fileText.slice(0, 10000) : "");

      const response = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "qwen",
          messages: [
            { role: "system", content: system },
            ...next.slice(-12).map(m => ({
              role: m.role,
              content: m.content
            }))
          ],
          temperature: 0.7,
          max_tokens: 180
        })
      });

      if (!response.ok) throw new Error("AI server returned HTTP " + response.status);
      const data = await response.json();
      const answer = data.choices?.[0]?.message?.content || "AI returned an empty response.";

      setMessages(prev => [...prev, { role: "assistant", content: answer, agent }]);
      setStatus("AI Online");
    } catch (err) {
      setMessages(prev => [...prev, {
        role: "assistant",
        content: "Connection error: " + err.message +
          "\n\nCheck that the llama-server is running on port 8080.",
        agent
      }]);
      setStatus("Connection Error");
    } finally {
      setBusy(false);
    }
  }

  async function uploadFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1024 * 1024) {
      alert("Please select a text file smaller than 1 MB.");
      return;
    }
    const text = await file.text();
    setFileText(text);
    alert("Document loaded into the current chat context.");
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand"><span className="brand-icon">✦</span><div>AgentForge<small>LOCAL AI WORKSPACE</small></div></div>
        <button className="new-chat" onClick={() => setMessages([])}>＋ New conversation</button>
        <div className="side-label">YOUR AGENTS</div>
        {Object.keys(agents).map(a =>
          <button key={a} className={"agent " + (agent === a ? "selected" : "")}
            onClick={() => setAgent(a)}>
            <span>{({General:"◈",Coding:"⌘",Research:"⌕",Teacher:"▤",Security:"⬡",Planner:"◇"})[a]}</span>{a}
          </button>
        )}
        <div className="side-bottom">
          <div className="status"><i className={status === "AI Online" ? "online" : ""}></i>{status}</div>
          <button className="clear" onClick={() => {
            if (confirm("Clear all conversation history?")) setMessages([]);
          }}>Clear chat history</button>
        </div>
      </aside>

      <main className="main">
        <header>
          <div><span className="mobile-brand">✦ AgentForge</span><span className="desktop-title">{agent} Agent</span></div>
          <span className="top-status">● {status}</span>
        </header>

        <section className="conversation">
          {messages.length === 0 ? (
            <div className="welcome">
              <div className="welcome-icon">✦</div>
              <h1>Build something<br/><span>intelligent.</span></h1>
              <p>Your private AI workspace, powered by local inference.</p>
              <div className="suggestions">
                {["Explain artificial intelligence","Build a React application","Review my code for security","Create a study plan"].map(s =>
                  <button key={s} onClick={() => setInput(s)}>{s} ↗</button>
                )}
              </div>
            </div>
          ) : (
            <div className="messages">
              {messages.map((m, i) =>
                <div key={i} className={"message " + m.role}>
                  <div className="message-label">{m.role === "user" ? "YOU" : "✦ AGENTFORGE · " + (m.agent || agent).toUpperCase()}</div>
                  <div className="bubble">{m.content}</div>
                </div>
              )}
              {busy && <div className="thinking">✦ AgentForge is thinking...</div>}
            </div>
          )}
        </section>

        <footer>
          {fileText && <div className="file-chip">▤ Document attached <button onClick={() => setFileText("")}>×</button></div>}
          <form className="composer" onSubmit={sendMessage}>
            <textarea value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
              placeholder={"Message " + agent + " Agent..."} rows="2"/>
            <div className="composer-bottom">
              <label className="upload">＋ Attach text file<input type="file" accept=".txt,.md,.csv,.json" onChange={uploadFile}/></label>
              <button className="send" disabled={busy || !input.trim()}>{busy ? "..." : "↑"}</button>
            </div>
          </form>
          <div className="disclaimer">Local AI · Your messages stay on this device · Verify important outputs</div>
        </footer>
      </main>

      <aside className="memory-panel">
        <h3>◈ Memory</h3>
        <p>Context you want your AI agents to remember.</p>
        <textarea value={memory} onChange={e => setMemory(e.target.value)}
          placeholder="Add your goals, preferences, project details..."/>
        <small>Saved locally in this browser.</small>
        <div className="memory-info"><b>LOCAL MODEL</b><span>Qwen 0.5B</span><span>llama.cpp engine</span></div>
      </aside>
    </div>
  );
}
