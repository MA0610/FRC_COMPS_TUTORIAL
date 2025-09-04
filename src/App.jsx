import React, { useState } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Login from "./components/Auth/Login";
import Header from "./components/Common/Header";
import TutorialList from "./components/Tutorial/TutorialList";
import { useProgress } from "./hooks/useProgress";
import ReactMarkdown from "react-markdown";
import "./App.css";

// Quiz Component for Multiple Choice Questions
const QuizView = ({ lesson, onAnswer, userAnswer, isCorrect, showResult }) => {
  const [selectedOption, setSelectedOption] = useState(userAnswer || "");

  const handleSubmit = () => {
    if (selectedOption) {
      onAnswer(selectedOption);
    }
  };

  const getOptionStyle = (optionKey) => {
    const baseStyle = {
      padding: "15px",
      margin: "10px 0",
      border: "2px solid #ddd",
      borderRadius: "8px",
      cursor: "pointer",
      backgroundColor: "white",
      transition: "all 0.2s ease",
    };

    if (!showResult) {
      return {
        ...baseStyle,
        backgroundColor: selectedOption === optionKey ? "#e3f2fd" : "white",
        borderColor: selectedOption === optionKey ? "#2196f3" : "#ddd",
      };
    }

    // Show results
    if (optionKey === lesson.correctAnswer) {
      return {
        ...baseStyle,
        backgroundColor: "#d4edda",
        borderColor: "#28a745",
        color: "#155724",
      };
    }

    if (selectedOption === optionKey && optionKey !== lesson.correctAnswer) {
      return {
        ...baseStyle,
        backgroundColor: "#f8d7da",
        borderColor: "#dc3545",
        color: "#721c24",
      };
    }

    return {
      ...baseStyle,
      opacity: 0.6,
    };
  };

  return (
    <div style={{ padding: "20px" }}>
      <h3>{lesson.title}</h3>

      {/* Use ReactMarkdown for lesson content */}
      <div style={{ marginBottom: "20px", lineHeight: "1.6" }}>
        <ReactMarkdown
          components={{
            a: ({ node, ...props }) => (
              <a
                {...props}
                style={{ color: "blue", textDecoration: "underline" }}
                target="_blank"
                rel="noopener noreferrer"
              />
            ),
            ul: ({ children }) => (
              <ul style={{ paddingLeft: "20px", margin: "10px 0" }}>
                {children}
              </ul>
            ),
            li: ({ children }) => (
              <li
                style={{
                  margin: "6px 0",
                  paddingLeft: "8px",
                  listStyleType: "disc",
                  color: "#555",
                }}
              >
                {children}
              </li>
            ),
            strong: ({ children }) => (
              <strong style={{ color: "#2c3e50", fontWeight: "600" }}>
                {children}
              </strong>
            ),
            p: ({ children }) => (
              <p style={{ margin: "8px 0", lineHeight: "1.6" }}>{children}</p>
            ),
          }}
        >
          {lesson.content}
        </ReactMarkdown>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <h4>Question:</h4>
        <p
          style={{ fontSize: "16px", fontWeight: "500", marginBottom: "20px" }}
        >
          {lesson.question}
        </p>

        <div>
          {Object.entries(lesson.options).map(([key, value]) => (
            <div
              key={key}
              style={getOptionStyle(key)}
              onClick={() => !showResult && setSelectedOption(key)}
            >
              <label
                style={{ cursor: "pointer", display: "block", width: "100%" }}
              >
                <input
                  type="radio"
                  name="quiz-option"
                  value={key}
                  checked={selectedOption === key}
                  onChange={() => !showResult && setSelectedOption(key)}
                  style={{ marginRight: "10px" }}
                  disabled={showResult}
                />
                <strong>{key.toUpperCase()}:</strong> {value}
              </label>
            </div>
          ))}
        </div>
      </div>

      {!showResult && (
        <button
          onClick={handleSubmit}
          disabled={!selectedOption}
          style={{
            padding: "12px 24px",
            backgroundColor: selectedOption ? "#007bff" : "#ccc",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: selectedOption ? "pointer" : "not-allowed",
            fontSize: "16px",
          }}
        >
          Submit Answer
        </button>
      )}

      {showResult && (
        <div style={{ marginTop: "20px" }}>
          {isCorrect ? (
            <div
              style={{
                padding: "15px",
                backgroundColor: "#d4edda",
                color: "#155724",
                borderRadius: "4px",
              }}
            >
              <strong>✅ Correct!</strong> {lesson.explanation}
            </div>
          ) : (
            <div
              style={{
                padding: "15px",
                backgroundColor: "#f8d7da",
                color: "#721c24",
                borderRadius: "4px",
              }}
            >
              <strong>❌ Incorrect.</strong> {lesson.explanation}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// Coding Exercise Component
const CodingView = ({
  lesson,
  userCode,
  setUserCode,
  isCorrect,
  onCheck,
  onRun,
  showHint,
  setShowHint,
}) => {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "20px",
        minHeight: "500px",
      }}
    >
      {/* Instructions Panel */}
      <div
        style={{
          padding: "20px",
          border: "1px solid #ddd",
          borderRadius: "8px",
          backgroundColor: "#f9f9f9",
        }}
      >
        <h3>{lesson.title}</h3>

        {/* Use ReactMarkdown for lesson content */}
        <div style={{ marginBottom: "20px", lineHeight: "1.6" }}>
          <ReactMarkdown
            components={{
              ul: ({ children }) => (
                <ul style={{ paddingLeft: "20px", margin: "10px 0" }}>
                  {children}
                </ul>
              ),
              li: ({ children }) => (
                <li
                  style={{
                    margin: "6px 0",
                    paddingLeft: "8px",
                    listStyleType: "disc",
                    color: "#555",
                  }}
                >
                  {children}
                </li>
              ),
              strong: ({ children }) => (
                <strong style={{ color: "#2c3e50", fontWeight: "600" }}>
                  {children}
                </strong>
              ),
              p: ({ children }) => (
                <p style={{ margin: "8px 0", lineHeight: "1.6" }}>{children}</p>
              ),
            }}
          >
            {lesson.content}
          </ReactMarkdown>
        </div>

        {/* Status Messages */}
        {isCorrect === true && (
          <div
            style={{
              padding: "10px",
              backgroundColor: "#d4edda",
              color: "#155724",
              borderRadius: "4px",
              marginBottom: "15px",
            }}
          >
            ✅ Correct! Great job!
          </div>
        )}
        {isCorrect === false && (
          <div
            style={{
              padding: "10px",
              backgroundColor: "#f8d7da",
              color: "#721c24",
              borderRadius: "4px",
              marginBottom: "15px",
            }}
          >
            ❌ Not quite right. Try again!
          </div>
        )}

        {/* Action Buttons */}
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <button
            onClick={onCheck}
            style={{
              padding: "10px 20px",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Check Code
          </button>
          {/* <button 
            onClick={onRun}
            style={{ 
              padding: '10px 20px', 
              backgroundColor: '#28a745', 
              color: 'white', 
              border: 'none', 
              borderRadius: '4px', 
              cursor: 'pointer' 
            }}
          >
            Run Code
          </button> */}
          <button
            onClick={() => setShowHint(!showHint)}
            style={{
              padding: "10px 20px",
              backgroundColor: "#ffc107",
              color: "black",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            {showHint ? "Hide" : "Show"} Solution
          </button>
        </div>

        {/* Hint/Solution */}
        {showHint && (
          <div
            style={{
              marginTop: "15px",
              padding: "15px",
              backgroundColor: "#fff3cd",
              borderRadius: "4px",
            }}
          >
            <h4>Solution:</h4>
            <pre
              style={{
                backgroundColor: "#f8f9fa",
                padding: "10px",
                borderRadius: "3px",
                overflow: "auto",
              }}
            >
              <code>{lesson.solution}</code>
            </pre>
          </div>
        )}
      </div>

      {/* Code Editor Panel */}
      <div style={{ display: "flex", flexDirection: "column" }}>
        <h3 style={{ marginBottom: "10px" }}>Code Editor</h3>
        <textarea
          value={userCode}
          onChange={(e) => setUserCode(e.target.value)}
          style={{
            flex: 1,
            fontFamily: 'Monaco, Menlo, "Ubuntu Mono", monospace',
            fontSize: "14px",
            padding: "15px",
            border: "1px solid #ddd",
            borderRadius: "4px",
            resize: "none",
            outline: "none",
            backgroundColor: "#f8f9fa",
          }}
          placeholder="Write your code here..."
          spellCheck={false}
        />
      </div>
    </div>
  );
};

// Interactive Tutorial View Component
const TutorialView = ({ tutorial, onBack }) => {
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [userCode, setUserCode] = useState("");
  const [isCorrect, setIsCorrect] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [showQuizResult, setShowQuizResult] = useState(false);
  const { updateProgress, isLessonCompleted } = useProgress();

  const currentLesson = tutorial.lessons[currentLessonIndex];
  const isCompleted = isLessonCompleted(tutorial.id, currentLesson.id);
  const isQuizLesson = currentLesson.type === "quiz";

  const isLectureLesson = currentLesson.type === "lecture";

  // Initialize user code with the lesson's starting code
  React.useEffect(() => {
    if (!isQuizLesson && !isLectureLesson) {
      setUserCode(currentLesson.code || "");
    }
    setIsCorrect(null);
    setShowHint(false);
    setShowQuizResult(false);
  }, [currentLessonIndex, currentLesson.code, isQuizLesson, isLectureLesson]);

  const checkCode = () => {
    // Simple string comparison - you can make this more sophisticated
    const userCodeTrimmed = userCode.trim().replace(/\s+/g, " ");
    const solutionTrimmed = currentLesson.solution.trim().replace(/\s+/g, " ");

    if (userCodeTrimmed === solutionTrimmed) {
      setIsCorrect(true);
      updateProgress(tutorial.id, currentLesson.id);
    } else {
      setIsCorrect(false);
    }
  };

  const handleQuizAnswer = (selectedOption) => {
    const lessonKey = `${tutorial.id}-${currentLesson.id}`;
    setQuizAnswers((prev) => ({
      ...prev,
      [lessonKey]: selectedOption,
    }));

    const correct = selectedOption === currentLesson.correctAnswer;
    setIsCorrect(correct);
    setShowQuizResult(true);

    if (correct) {
      updateProgress(tutorial.id, currentLesson.id);
    }
  };

  const runCode = () => {
    try {
      // Create a safe execution environment
      const originalConsole = console.log;
      const outputs = [];

      // Override console.log to capture output
      console.log = (...args) => {
        outputs.push(args.join(" "));
      };

      // Execute the code
      eval(userCode);

      // Restore original console.log
      console.log = originalConsole;

      // Show the output
      if (outputs.length > 0) {
        alert("Output:\n" + outputs.join("\n"));
      } else {
        alert("Code executed successfully! (No console output)");
      }
    } catch (error) {
      alert("Error: " + error.message);
    }
  };

  const nextLesson = () => {
    if (currentLessonIndex < tutorial.lessons.length - 1) {
      setCurrentLessonIndex(currentLessonIndex + 1);
    }
  };

  const prevLesson = () => {
    if (currentLessonIndex > 0) {
      setCurrentLessonIndex(currentLessonIndex - 1);
    }
  };

  const getLessonTypeIcon = (lesson) => {
    return lesson.type === "quiz" ? "🧠" : "💻";
  };

  // Mark lesson as complete (for lecture)
  const markLectureAsComplete = () => {
    updateProgress(tutorial.id, currentLesson.id);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
      {/* Header */}
      <div
        style={{
          marginBottom: "20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <button
          onClick={onBack}
          style={{ padding: "10px 20px", cursor: "pointer" }}
        >
          ← Back to Tutorials
        </button>
        <div style={{ textAlign: "center" }}>
          <h1>{tutorial.title}</h1>
          <p>
            {getLessonTypeIcon(currentLesson)} Lesson {currentLessonIndex + 1}{" "}
            of {tutorial.lessons.length}
            {isQuizLesson ? " (Quiz)" : " (Coding)"}
          </p>
        </div>
      </div>

      {/* Completion Status */}
      {isCompleted && (
        <div
          style={{
            padding: "10px",
            backgroundColor: "#cce5ff",
            color: "#004085",
            borderRadius: "4px",
            marginBottom: "15px",
            textAlign: "center",
          }}
        >
          🎉 Lesson completed!
        </div>
      )}

      {/* Main Content */}
      <div style={{ marginBottom: "20px" }}>
        {/* Render lecture content if it's a lecture */}
        {isLectureLesson && (
          <div
            style={{
              padding: "20px",
              border: "1px solid #ddd",
              borderRadius: "8px",
              backgroundColor: "#f9f9f9",
              marginBottom: "20px",
            }}
          >
            <h3>{currentLesson.title}</h3>
            <div style={{ lineHeight: "1.6" }}>
              <ReactMarkdown>{currentLesson.content}</ReactMarkdown>
            </div>
            <button
              onClick={markLectureAsComplete}
              style={{
                padding: "10px 20px",
                backgroundColor: "#28a745",
                color: "#fff",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                marginTop: "20px",
              }}
            >
              Mark as Complete
            </button>
          </div>
        )}

        {isQuizLesson ? (
          <QuizView
            lesson={currentLesson}
            onAnswer={handleQuizAnswer}
            userAnswer={quizAnswers[`${tutorial.id}-${currentLesson.id}`]}
            isCorrect={isCorrect}
            showResult={showQuizResult}
          />
        ) : (
          !isLectureLesson && (
            <CodingView
              lesson={currentLesson}
              userCode={userCode}
              setUserCode={setUserCode}
              isCorrect={isCorrect}
              onCheck={checkCode}
              onRun={runCode}
              showHint={showHint}
              setShowHint={setShowHint}
            />
          )
        )}
      </div>

      {/* Navigation */}
      <div
        style={{
          marginTop: "30px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <button
          onClick={prevLesson}
          disabled={currentLessonIndex === 0}
          style={{
            padding: "10px 20px",
            cursor: currentLessonIndex === 0 ? "not-allowed" : "pointer",
            opacity: currentLessonIndex === 0 ? 0.5 : 1,
          }}
        >
          ← Previous Lesson
        </button>

        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          {tutorial.lessons.map((lesson, index) => (
            <div
              key={lesson.id}
              style={{
                padding: "8px 12px",
                backgroundColor:
                  index === currentLessonIndex ? "#007bff" : "#e9ecef",
                color: index === currentLessonIndex ? "white" : "black",
                borderRadius: "4px",
                cursor: "pointer",
                fontSize: "14px",
                border: isLessonCompleted(tutorial.id, lesson.id)
                  ? "2px solid #28a745"
                  : "none",
              }}
              onClick={() => setCurrentLessonIndex(index)}
              title={`${lesson.title} ${
                lesson.type === "quiz" ? "(Quiz)" : "(Coding)"
              }`}
            >
              {getLessonTypeIcon(lesson)} {index + 1}
            </div>
          ))}
        </div>

        <button
          onClick={nextLesson}
          disabled={currentLessonIndex === tutorial.lessons.length - 1}
          style={{
            padding: "10px 20px",
            cursor:
              currentLessonIndex === tutorial.lessons.length - 1
                ? "not-allowed"
                : "pointer",
            opacity:
              currentLessonIndex === tutorial.lessons.length - 1 ? 0.5 : 1,
          }}
        >
          Next Lesson →
        </button>
      </div>
    </div>
  );
};

// Main App Component (inside AuthProvider)
const AppContent = () => {
  const { user } = useAuth();
  const [selectedTutorial, setSelectedTutorial] = useState(null);

  const handleSelectTutorial = (tutorial) => {
    setSelectedTutorial(tutorial);
  };

  const handleBackToTutorials = () => {
    setSelectedTutorial(null);
  };

  // If user is not logged in, show login
  if (!user) {
    return <Login />;
  }

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        {selectedTutorial ? (
          <TutorialView
            tutorial={selectedTutorial}
            onBack={handleBackToTutorials}
          />
        ) : (
          <TutorialList onSelectTutorial={handleSelectTutorial} />
        )}
      </main>
    </div>
  );
};

// Root App Component (wraps with AuthProvider)
const App = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;
