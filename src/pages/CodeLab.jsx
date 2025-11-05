import React, { useState, useRef, useEffect } from "react";
import Editor from "@monaco-editor/react";
import axios from "axios";
import { Play, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";

const CodeLab = () => {
  const [language, setLanguage] = useState("java");
  const [version, setVersion] = useState("4");
  const [code, setCode] = useState(`class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`);
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const outputRef = useRef();

  const languages = [
    { name: "Java", value: "java", versionIndex: "4" },
    { name: "Python", value: "python3", versionIndex: "3" },
    { name: "C", value: "c", versionIndex: "5" },
    { name: "C++", value: "cpp17", versionIndex: "1" },
    { name: "JavaScript", value: "nodejs", versionIndex: "4" },
  ];

  const handleRun = async () => {
    setLoading(true);
    setOutput("Running...");
    try {
      const res = await axios.post("http://localhost:9090/api/code/execute", {
        code,
        language,
        versionIndex: version,
      });
      setOutput(res.data.output || res.data.error || "No output");
    } catch (err) {
      setOutput("Error: Unable to connect to backend");
    }
    setLoading(false);
  };

  useEffect(() => {
    if (outputRef.current) outputRef.current.scrollTop = outputRef.current.scrollHeight;
  }, [output]);

  return (
    <div
      className={`min-h-screen p-6 transition-colors duration-500 ${
        darkMode
          ? "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white"
          : "bg-gradient-to-br from-blue-50 via-indigo-50 to-white text-gray-900"
      }`}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-extrabold text-indigo-600 bg-clip-text">
          CodeNeuron Online Compiler
        </h1>
        <Button
          onClick={() => setDarkMode(!darkMode)}
          className="bg-gradient-to-r from-sky-400 to-indigo-500 text-white px-4 py-2 rounded-lg hover:scale-105 transition-transform"
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Code Editor */}
        <div
          className={`rounded-xl border shadow-lg overflow-hidden ${
            darkMode ? "border-gray-900" : "border-gray-300"
          }`}
        >
          <div
            className={`flex justify-between items-center p-3 backdrop-blur-md ${
              darkMode ? "bg-white/5" : "bg-white/70"
            }`}
          >
            {/* Language Dropdown */}
            <select
              value={language}
              onChange={(e) => {
                const lang = languages.find((l) => l.value === e.target.value);
                setLanguage(lang.value);
                setVersion(lang.versionIndex);
              }}
              className={`p-2 rounded-md border focus:outline-none ${
                darkMode
                  ? "bg-gray-800 text-gray-900 border-gray-300"
                  : "bg-gray-800 text-gray-800 border-gray-700"
              }`}
            >
              {languages.map((lang) => (
                <option
                  key={lang.value}
                  value={lang.value}
                  className={
                    darkMode
                      ? "bg-pink-500 text-gray-100"
                      : "bg-white text-gray-900"
                  }
                >
                  {lang.name}
                </option>
              ))}
            </select>

            {/* Run Button */}
            <Button
              onClick={handleRun}
              disabled={loading}
              className={`flex items-center gap-2 px-5 py-2 rounded-lg font-semibold transition-transform duration-300 ${
                loading ? "opacity-70 cursor-not-allowed" : "hover:scale-105"
              } ${
                darkMode
                  ? "bg-gradient-to-r from-blue-500 to-sky-400 text-white hover:brightness-110"
                  : "bg-gradient-to-r from-blue-400 to-sky-700 text-white hover:brightness-110"
              }`}
            >
              <Play className="w-4 h-4" />
              {loading ? "Running..." : "Run Code"}
            </Button>
          </div>

          <Editor
            height="400px"
            theme={darkMode ? "vs-dark" : "light"}
            language={
              language === "python3"
                ? "python"
                : language === "cpp17"
                ? "cpp"
                : language
            }
            value={code}
            onChange={(value) => setCode(value || "")}
            options={{
              fontSize: 15,
              minimap: { enabled: false },
              scrollBeyondLastLine: false,
            }}
          />
        </div>

        {/* Output Console */}
        <div
          ref={outputRef}
          className={`rounded-xl p-4 border shadow-lg overflow-y-auto font-mono text-sm ${
            darkMode
              ? "bg-gray-900 border-gray-700 text-gray-100"
              : "bg-white border-gray-300 text-gray-900"
          }`}
        >
          <div className="flex items-center gap-2 mb-2">
            <Terminal className="w-5 h-5 text-sky-400" />
            <h2 className="text-lg font-semibold">Output Console</h2>
          </div>
          <pre
            className={`whitespace-pre-wrap leading-relaxed ${
              output
                ? ""
                : darkMode
                ? "text-gray-400 italic"
                : "text-gray-500 italic"
            }`}
          >
            {output || "▶ Run your code to see output here..."}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default CodeLab;
