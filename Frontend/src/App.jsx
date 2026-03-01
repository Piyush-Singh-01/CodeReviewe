import "prismjs/themes/prism-tomorrow.css";
import Editor from "react-simple-code-editor";
import Prism from "prismjs";
import { useEffect, useState } from "react";
import axios from "axios";
import Markdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";

function App() {
  const [code, setCode] = useState(`function sum(a, b){
  return a + b;
}`);
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    Prism.highlightAll();
  }, [code]);

  async function reviewCode() {
    try {
      setLoading(true);
      const response = await axios.post(
        "https://code-reviewer-backend-vswx.onrender.com/ai/get-res",
        { code }
      );
      setReview(response.data);
    } catch (err) {
      setReview("❌ Error while reviewing code. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-800 px-4 py-4 text-center">
        <h1 className="text-2xl md:text-3xl font-bold text-cyan-400">
          AI Code Review
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Paste your code and get instant AI feedback
        </p>
      </header>

      {/* Main Layout */}
      <main className="flex-1 flex flex-col lg:flex-row gap-4 p-4 overflow-hidden">
        {/* LEFT - Editor */}
        <section className="flex-1 flex flex-col bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
          {/* Panel Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800">
            <h2 className="font-semibold text-lg">Code Editor</h2>
            <button
              onClick={reviewCode}
              disabled={loading}
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-indigo-500 hover:opacity-90 transition disabled:opacity-50 font-medium cursor-pointer"
            >
              {loading ? "Reviewing..." : "Review Code"}
            </button>
          </div>

          {/* Editor */}
          <div className="flex-1 overflow-auto">
            <Editor
              value={code}
              onValueChange={(code) => setCode(code)}
              highlight={(code) =>
                Prism.highlight(code, Prism.languages.javascript, "javascript")
              }
              padding={16}
              style={{
                fontFamily: '"Fira Code", monospace',
                fontSize: 14,
                minHeight: "100%",
                background: "#020617",
                color: "#e2e8f0",
              }}
            />
          </div>
        </section>

        {/* RIGHT - Review */}
        <section className="flex-1 flex flex-col bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-800">
            <h2 className="font-semibold text-lg">AI Review</h2>
          </div>

          <div className="flex-1 overflow-auto p-4 prose prose-invert max-w-none">
            {review ? (
              <Markdown rehypePlugins={[rehypeHighlight]}>
                {review}
              </Markdown>
            ) : (
              <p className="text-slate-500">
                Your AI review will appear here...
              </p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
