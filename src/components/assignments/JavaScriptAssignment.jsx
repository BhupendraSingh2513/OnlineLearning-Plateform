import React, { useState, useEffect, useContext } from "react";
import { ThemeContext } from "../../contexts/ThemeContext";

export default function JavaScriptAssignment() {
  const { darkMode } = useContext(ThemeContext);
  const [notes, setNotes] = useState("");
  const [files, setFiles] = useState([]);
  const [history, setHistory] = useState([]);
  const [status, setStatus] = useState("Not submitted");
  const [grade, setGrade] = useState(null);
  const [feedback, setFeedback] = useState(null);

  // Due date: 3 days from now
  const DUE_DATE = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);

  const [countdown, setCountdown] = useState("");
  const [progress, setProgress] = useState(0);

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const diff = DUE_DATE - now;

      if (diff <= 0) {
        setCountdown("Due date passed");
        setProgress(100);
        return;
      }

      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const m = Math.floor((diff / (1000 * 60)) % 60);
      const s = Math.floor((diff / 1000) % 60);

      setCountdown(`${d}d ${h}:${m}:${s}`);

      // Progress (assuming 7-day assignment window)
      const total = 7 * 24 * 60 * 60 * 1000;
      const posted = new Date(DUE_DATE.getTime() - total);
      const percent = Math.min(100, ((now - posted) / total) * 100);
      setProgress(percent);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Handle file input
  const handleFileChange = (e) => {
    const newFiles = Array.from(e.target.files);
    setFiles([...files, ...newFiles]);
  };

  const removeFile = (index) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  const submitAssignment = () => {
    if (files.length === 0 && notes.trim().length < 20) {
      alert("Please attach files or write notes before submitting.");
      return;
    }

    const newEntry = {
      id: Date.now(),
      time: new Date().toLocaleString(),
      notes: notes.slice(0, 200),
      fileCount: files.length,
      status: "Submitted",
    };

    const updatedHistory = [newEntry, ...history];
    setHistory(updatedHistory);
    setStatus("Submitted");

    // Fake grading
    setTimeout(() => {
      const g = Math.floor(15 + Math.random() * 15);
      setGrade(`${g}/30`);
      setFeedback(
        g > 25
          ? "Excellent JavaScript logic & implementation!"
          : g > 18
          ? "Good work, but optimize code structure and modularity."
          : "Needs improvement. Work on logic, syntax & clean coding."
      );
    }, 1500);

    setFiles([]);
  };

  const clearDraft = () => {
    setNotes("");
    setFiles([]);
    setStatus("Not submitted");
  };

  return (
    <div className="w-full p-6">
      <div
        className={`shadow-md rounded-xl p-6 ${
          darkMode ? "bg-gray-800" : "bg-white"
        }`}
      >
        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <h2
              className={`text-2xl font-bold ${
                darkMode ? "text-gray-100" : "text-gray-900"
              }`}
            >
              Assignment: JavaScript DOM, Logic & Events
            </h2>

            <p
              className={`text-sm mt-1 ${
                darkMode ? "text-gray-400" : "text-gray-500"
              }`}
            >
              Course: JavaScript Essentials • Instructor: Prof. Sharma
            </p>
          </div>

          <div
            className={`text-right text-sm ${
              darkMode ? "text-gray-400" : "text-gray-500"
            }`}
          >
            <p>Max Marks: 100</p>
            <p>Submission: File / Text</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          {/* LEFT PANEL */}
          <div className="md:col-span-2 space-y-4">
            <div
              className={`p-4 rounded-lg ${
                darkMode ? "bg-gray-700" : "bg-gray-50"
              }`}
            >
              <h3 className="font-semibold text-lg">Instructions</h3>

              <p
                className={`text-sm mt-1 ${
                  darkMode ? "text-gray-300" : "text-gray-600"
                }`}
              >
                Build a dynamic JavaScript mini-project using DOM manipulation,
                event listeners, functions, and clean logic. Submit your project
                folder (ZIP) including HTML, JS files, and README.
              </p>
            </div>

            {/* Notes */}
            <div>
              <label
                className={`font-semibold ${
                  darkMode ? "text-gray-100" : "text-gray-900"
                }`}
              >
                Notes / Code Snippets
              </label>

              <textarea
                className={`w-full border mt-2 p-3 rounded-lg min-h-32 ${
                  darkMode
                    ? "bg-gray-700 border-gray-600 text-gray-100"
                    : "bg-white border-gray-300 text-gray-900"
                }`}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Write JS notes or paste code here..."
              />
            </div>

            {/* File upload */}
            <div>
              <input
                type="file"
                multiple
                onChange={handleFileChange}
                className={`block w-full text-sm ${
                  darkMode ? "text-gray-100" : "text-gray-900"
                }`}
              />

              {files.length > 0 && (
                <div className="mt-3 space-y-2">
                  {files.map((f, i) => (
                    <div
                      key={i}
                      className={`flex justify-between items-center px-3 py-2 rounded ${
                        darkMode ? "bg-gray-700" : "bg-gray-100"
                      }`}
                    >
                      <span
                        className={darkMode ? "text-gray-100" : "text-gray-900"}
                      >
                        {f.name}
                      </span>

                      <button
                        className="text-red-500 text-sm"
                        onClick={() => removeFile(i)}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={submitAssignment}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg"
              >
                Submit
              </button>

              <button
                onClick={clearDraft}
                className={`px-4 py-2 border rounded-lg ${
                  darkMode
                    ? "bg-gray-800 text-gray-100 border-gray-600"
                    : "bg-white text-gray-900 border-gray-300"
                }`}
              >
                Clear
              </button>

              <span
                className={`ml-auto text-sm ${
                  darkMode ? "text-gray-400" : "text-gray-500"
                }`}
              >
                Status: {status}
              </span>
            </div>

            {/* History */}
            <details
              className={`mt-4 p-4 rounded-lg ${
                darkMode ? "bg-gray-700" : "bg-gray-50"
              }`}
            >
              <summary className="cursor-pointer font-medium">
                Submission History
              </summary>

              <div className="mt-3 space-y-3">
                {history.length === 0 ? (
                  <p
                    className={`text-sm ${
                      darkMode ? "text-gray-400" : "text-gray-500"
                    }`}
                  >
                    No submissions yet.
                  </p>
                ) : (
                  history.map((h) => (
                    <div
                      key={h.id}
                      className={`border-b pb-2 ${
                        darkMode ? "border-gray-600" : "border-gray-200"
                      }`}
                    >
                      <p className="font-semibold">{h.status}</p>

                      <p
                        className={`text-xs ${
                          darkMode ? "text-gray-400" : "text-gray-500"
                        }`}
                      >
                        {h.time}
                      </p>

                      <p
                        className={`text-xs ${
                          darkMode ? "text-gray-400" : "text-gray-500"
                        }`}
                      >
                        Files: {h.fileCount} • Preview: {h.notes}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </details>
          </div>

          {/* RIGHT PANEL */}
          <div className="space-y-4">
            <div
              className={`p-4 rounded-lg ${
                darkMode ? "bg-gray-700" : "bg-gray-50"
              }`}
            >
              <p
                className={`text-sm ${
                  darkMode ? "text-gray-400" : "text-gray-500"
                }`}
              >
                Due in
              </p>

              <p
                className={`text-xl font-bold ${
                  darkMode ? "text-gray-100" : "text-gray-900"
                }`}
              >
                {countdown}
              </p>

              <div
                className={`w-full h-2 rounded mt-3 ${
                  darkMode ? "bg-gray-600" : "bg-gray-200"
                }`}
              >
                <div
                  className="h-2 bg-blue-600 rounded"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>

            <div
              className={`p-4 rounded-lg ${
                darkMode ? "bg-gray-700" : "bg-gray-50"
              }`}
            >
              <p
                className={`font-semibold ${
                  darkMode ? "text-gray-100" : "text-gray-900"
                }`}
              >
                Grade: {grade ?? "Not graded"}
              </p>

              <p
                className={`text-sm mt-1 ${
                  darkMode ? "text-gray-400" : "text-gray-500"
                }`}
              >
                {feedback ?? "No feedback yet."}
              </p>
            </div>

            <button
              className={`border px-4 py-2 rounded-lg w-full text-sm ${
                darkMode
                  ? "border-gray-600 text-gray-100"
                  : "border-gray-300 text-gray-900"
              }`}
            >
              Request Extension
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
