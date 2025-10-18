import { motion } from "framer-motion";
import { Mic, Calendar, Clock, Users, Star, Play, Pause, RotateCcw } from "lucide-react";
import { useState, useContext } from "react";
import { ThemeContext } from "../../contexts/ThemeContext";

export default function MockInterview() {
  const { darkMode } = useContext(ThemeContext);
  const [isRecording, setIsRecording] = useState(false);
  const [interviewStarted, setInterviewStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);

  const questions = [
    "Tell me about yourself and your background.",
    "What are your strengths and weaknesses?",
    "Why do you want to work for our company?",
    "Describe a challenging project you worked on.",
    "How do you handle stress and pressure?",
    "Where do you see yourself in 5 years?",
    "What is your greatest achievement?",
    "How do you work in a team environment?"
  ];

  const startInterview = () => {
    setInterviewStarted(true);
    setIsRecording(true);
  };

  const stopInterview = () => {
    setIsRecording(false);
  };

  const resetInterview = () => {
    setInterviewStarted(false);
    setIsRecording(false);
    setCurrentQuestion(0);
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"
    }`}>
      <div className="max-w-4xl mx-auto p-6">
        <div className="mb-8">
          <h1 className={`text-3xl font-bold mb-2 ${
            darkMode ? "text-gray-100" : "text-gray-900"
          }`}>
            Mock Interview
          </h1>
          <p className={`${
            darkMode ? "text-gray-400" : "text-gray-600"
          }`}>
            Practice your interview skills with AI-powered mock interviews
          </p>
        </div>

        {!interviewStarted ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`rounded-2xl shadow-lg p-8 ${
              darkMode ? "bg-gray-800" : "bg-white"
            }`}
          >
            <div className="text-center">
              <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 ${
                darkMode ? "bg-indigo-900" : "bg-indigo-100"
              }`}>
                <Mic className={`w-10 h-10 ${
                  darkMode ? "text-indigo-400" : "text-indigo-600"
                }`} />
              </div>
              <h2 className={`text-2xl font-semibold mb-4 ${
                darkMode ? "text-gray-100" : "text-gray-900"
              }`}>
                Ready for Your Mock Interview?
              </h2>
              <p className={`mb-8 max-w-md mx-auto ${
                darkMode ? "text-gray-400" : "text-gray-600"
              }`}>
                Practice with common interview questions and get instant feedback on your responses.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-3 ${
                    darkMode ? "bg-blue-900" : "bg-blue-100"
                  }`}>
                    <Calendar className={`w-6 h-6 ${
                      darkMode ? "text-blue-400" : "text-blue-600"
                    }`} />
                  </div>
                  <h3 className={`font-semibold mb-1 ${
                    darkMode ? "text-gray-100" : "text-gray-900"
                  }`}>
                    {questions.length} Questions
                  </h3>
                  <p className={`text-sm ${
                    darkMode ? "text-gray-400" : "text-gray-600"
                  }`}>
                    Common interview questions
                  </p>
                </div>
                <div className="text-center">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-3 ${
                    darkMode ? "bg-green-900" : "bg-green-100"
                  }`}>
                    <Clock className={`w-6 h-6 ${
                      darkMode ? "text-green-400" : "text-green-600"
                    }`} />
                  </div>
                  <h3 className={`font-semibold mb-1 ${
                    darkMode ? "text-gray-100" : "text-gray-900"
                  }`}>
                    30-45 Minutes
                  </h3>
                  <p className={`text-sm ${
                    darkMode ? "text-gray-400" : "text-gray-600"
                  }`}>
                    Typical duration
                  </p>
                </div>
                <div className="text-center">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-3 ${
                    darkMode ? "bg-purple-900" : "bg-purple-100"
                  }`}>
                    <Star className={`w-6 h-6 ${
                      darkMode ? "text-purple-400" : "text-purple-600"
                    }`} />
                  </div>
                  <h3 className={`font-semibold mb-1 ${
                    darkMode ? "text-gray-100" : "text-gray-900"
                  }`}>
                    AI Feedback
                  </h3>
                  <p className={`text-sm ${
                    darkMode ? "text-gray-400" : "text-gray-600"
                  }`}>
                    Instant analysis
                  </p>
                </div>
              </div>

              <button
                onClick={startInterview}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-lg font-medium transition-colors flex items-center gap-2 mx-auto"
              >
                <Play className="w-5 h-5" />
                Start Mock Interview
              </button>
            </div>
          </motion.div>
        ) : (
          <div className="space-y-6">
            {/* Interview Controls */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`rounded-2xl shadow-lg p-6 ${
                darkMode ? "bg-gray-800" : "bg-white"
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${isRecording ? 'bg-red-500 animate-pulse' : 'bg-gray-400'}`} />
                  <span className={`text-sm font-medium ${
                    darkMode ? "text-gray-400" : "text-gray-600"
                  }`}>
                    {isRecording ? 'Recording...' : 'Paused'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={isRecording ? stopInterview : () => setIsRecording(true)}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      isRecording
                        ? 'bg-red-500 hover:bg-red-600 text-white'
                        : 'bg-green-500 hover:bg-green-600 text-white'
                    }`}
                  >
                    {isRecording ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    {isRecording ? 'Pause' : 'Resume'}
                  </button>
                  <button
                    onClick={resetInterview}
                    className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className={`rounded-lg p-4 ${
                darkMode ? "bg-gray-700" : "bg-gray-50"
              }`}>
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-sm font-medium ${
                    darkMode ? "text-gray-400" : "text-gray-600"
                  }`}>
                    Question {currentQuestion + 1} of {questions.length}
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={prevQuestion}
                      disabled={currentQuestion === 0}
                      className={`px-3 py-1 text-sm border rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed ${
                        darkMode 
                          ? "border-gray-600 text-gray-300 hover:bg-gray-700" 
                          : "border-gray-300 text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      Previous
                    </button>
                    <button
                      onClick={nextQuestion}
                      disabled={currentQuestion === questions.length - 1}
                      className={`px-3 py-1 text-sm border rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed ${
                        darkMode 
                          ? "border-gray-600 text-gray-300 hover:bg-gray-700" 
                          : "border-gray-300 text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      Next
                    </button>
                  </div>
                </div>
                <h3 className={`text-lg font-semibold ${
                  darkMode ? "text-gray-100" : "text-gray-900"
                }`}>
                  {questions[currentQuestion]}
                </h3>
              </div>
            </motion.div>

            {/* Recording Area */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`rounded-2xl shadow-lg p-6 ${
                darkMode ? "bg-gray-800" : "bg-white"
              }`}
            >
              <h3 className={`text-lg font-semibold mb-4 ${
                darkMode ? "text-gray-100" : "text-gray-900"
              }`}>
                Your Response
              </h3>
              <div className={`rounded-lg p-6 min-h-48 flex items-center justify-center ${
                darkMode ? "bg-gray-700" : "bg-gray-50"
              }`}>
                <div className="text-center">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
                    isRecording 
                      ? darkMode ? "bg-red-900" : "bg-red-100"
                      : darkMode ? "bg-gray-600" : "bg-gray-100"
                  }`}>
                    <Mic className={`w-8 h-8 ${
                      isRecording 
                        ? darkMode ? "text-red-400" : "text-red-600"
                        : "text-gray-400"
                    }`} />
                  </div>
                  <p className={`${
                    darkMode ? "text-gray-400" : "text-gray-600"
                  }`}>
                    {isRecording ? 'Speak your answer...' : 'Click Resume to start recording your answer'}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Progress */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`rounded-2xl shadow-lg p-6 ${
                darkMode ? "bg-gray-800" : "bg-white"
              }`}
            >
              <h3 className={`text-lg font-semibold mb-4 ${
                darkMode ? "text-gray-100" : "text-gray-900"
              }`}>
                Interview Progress
              </h3>
              <div className="space-y-3">
                {questions.map((question, index) => (
                  <div
                    key={index}
                    className={`flex items-center gap-3 p-3 rounded-lg ${
                      index === currentQuestion
                        ? darkMode 
                          ? 'bg-indigo-900/20 border border-indigo-800'
                          : 'bg-indigo-50 border border-indigo-200'
                        : index < currentQuestion
                        ? darkMode 
                          ? 'bg-green-900/20'
                          : 'bg-green-50'
                        : darkMode 
                        ? 'bg-gray-700'
                        : 'bg-gray-50'
                    }`}
                  >
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                      index === currentQuestion
                        ? 'bg-indigo-600 text-white'
                        : index < currentQuestion
                        ? 'bg-green-600 text-white'
                        : darkMode 
                        ? 'bg-gray-600 text-gray-400'
                        : 'bg-gray-300 text-gray-600'
                    }`}>
                      {index < currentQuestion ? '✓' : index + 1}
                    </div>
                    <span className={`text-sm ${
                      index === currentQuestion
                        ? darkMode 
                          ? 'text-indigo-300 font-medium'
                          : 'text-indigo-700 font-medium'
                        : index < currentQuestion
                        ? darkMode 
                          ? 'text-green-300'
                          : 'text-green-700'
                        : darkMode 
                        ? 'text-gray-400'
                        : 'text-gray-600'
                    }`}>
                      {question}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
