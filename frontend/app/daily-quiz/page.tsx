"use client";




import { useState } from "react";
import Navbar from "../../components/Navbar";
import "./quiz.css";

type ClassName = "10" | "11" | "12";

const subjectsByClass: Record<string, string[]> = {
  "10": ["Mathematics", "Science", "Social Science", "English", "Hindi"],
  "11-PCM": ["Physics", "Chemistry", "Mathematics", "English"],
  "11-PCB": ["Physics", "Chemistry", "Biology", "English"],
  "11-PCMB": ["Physics", "Chemistry", "Mathematics", "Biology", "English"],
  "11-Commerce": ["Accountancy", "Business Studies", "Economics", "English"],
  "11-Arts": ["History", "Geography", "Political Science", "Economics", "English"],
  "12-PCM": ["Physics", "Chemistry", "Mathematics", "English"],
  "12-PCB": ["Physics", "Chemistry", "Biology", "English"],
  "12-PCMB": ["Physics", "Chemistry", "Mathematics", "Biology", "English"],
  "12-Commerce": ["Accountancy", "Business Studies", "Economics", "English"],
  "12-Arts": ["History", "Geography", "Political Science", "Economics", "English"],
};

const streams = [
  { name: "Science PCM", code: "PCM", detail: "Physics, Chemistry, Mathematics" },
  { name: "Science PCB", code: "PCB", detail: "Physics, Chemistry, Biology" },
  { name: "Science PCMB", code: "PCMB", detail: "Maths + Biology" },
  { name: "Commerce", code: "Commerce", detail: "Accounts, Business, Economics" },
  { name: "Arts / Humanities", code: "Arts", detail: "History, Geography, Political Science" },
];

const demoQuestions = [
  {
    question: "Which of the following is the SI unit of force?",
    options: ["Joule", "Newton", "Watt", "Pascal"],
    answer: "Newton",
  },
  {
    question: "What is the chemical formula of water?",
    options: ["CO₂", "O₂", "H₂O", "NaCl"],
    answer: "H₂O",
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Venus"],
    answer: "Mars",
  },
];

export default function DailyQuizPage() {
  const [selectedClass, setSelectedClass] = useState<ClassName | null>(null);
  const [selectedStream, setSelectedStream] = useState<string | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);

  const [step, setStep] = useState<"class" | "stream" | "subject" | "quiz" | "result">("class");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [answers, setAnswers] = useState<string[]>([]);

  const subjectsKey = selectedClass === "10"
    ? "10"
    : `${selectedClass}-${selectedStream}`;

  const subjects = subjectsByClass[subjectsKey] || [];

  const currentQuestion = demoQuestions[questionIndex];

  const score = answers.reduce((total, answer, index) => {
    return total + (answer === demoQuestions[index]?.answer ? 1 : 0);
  }, 0);

  const cardStyle = {
    background: "#ffffff",
    border: "1px solid #e9e4f5",
    borderRadius: "16px",
    padding: "22px",
    cursor: "pointer",
    textAlign: "left" as const,
    transition: "0.2s",
    color: "#242033",
  };

  const primaryButton = {
    background: "#7046c8",
    color: "white",
    border: "none",
    borderRadius: "10px",
    padding: "12px 22px",
    cursor: "pointer",
    fontWeight: 600,
  };

  function chooseClass(className: ClassName) {
    setSelectedClass(className);
    setSelectedStream(null);
    setSelectedSubject(null);
    setQuestionIndex(0);
    setAnswers([]);
    setSelectedAnswer("");
    setStep(className === "10" ? "subject" : "stream");
  }

  function chooseStream(streamCode: string) {
    setSelectedStream(streamCode);
    setSelectedSubject(null);
    setStep("subject");
  }

  function startQuiz(subject: string) {
    setSelectedSubject(subject);
    setQuestionIndex(0);
    setAnswers([]);
    setSelectedAnswer("");
    setStep("quiz");
  }

  function nextQuestion() {
    if (!selectedAnswer) return;

    const updatedAnswers = [...answers];
    updatedAnswers[questionIndex] = selectedAnswer;
    setAnswers(updatedAnswers);
    setSelectedAnswer("");

    if (questionIndex < demoQuestions.length - 1) {
      setQuestionIndex(questionIndex + 1);
    } else {
      setStep("result");
    }
  }

  function goBack() {
    if (step === "stream") {
      setStep("class");
    } else if (step === "subject") {
      setStep(selectedClass === "10" ? "class" : "stream");
    } else if (step === "quiz") {
      setStep("subject");
    } else if (step === "result") {
      setStep("subject");
    }
  }

  function resetQuiz() {
    setSelectedClass(null);
    setSelectedStream(null);
    setSelectedSubject(null);
    setQuestionIndex(0);
    setSelectedAnswer("");
    setAnswers([]);
    setStep("class");
  }

  return (
    <main className="quiz-page">
      <Navbar />
      <div style={{ maxWidth: "1100px", margin: "auto", padding: "35px 18px" }}>

        {/* PAGE TITLE */}
        <div style={{ marginBottom: "30px" }}>
          <p style={{ color: "#7046c8", fontWeight: 700, marginBottom: "8px" }}>
            UNIVGEEKS LEARNING ZONE
          </p>
          <h1 style={{ fontSize: "clamp(27px, 5vw, 38px)", margin: "0 0 10px" }}>
            Daily Quiz Challenge
          </h1>
          <p style={{ color: "#777387", lineHeight: 1.6 }}>
            Choose your class, select your subject and test your knowledge.
          </p>
        </div>

        {/* PROGRESS */}
        <div style={{
          display: "flex",
          gap: "8px",
          flexWrap: "wrap",
          marginBottom: "28px",
          color: "#777387",
          fontSize: "13px",
        }}>
          <span>Class</span> <span>›</span>
          {selectedClass && <><b>{selectedClass}</b><span>›</span></>}
          {selectedStream && <><b>{selectedStream}</b><span>›</span></>}
          {selectedSubject && <><b>{selectedSubject}</b><span>›</span></>}
          {step === "quiz" && <b>Quiz</b>}
          {step === "result" && <b>Result</b>}
        </div>

        {/* BACK BUTTON */}
        {step !== "class" && (
          <button onClick={goBack} style={{
            border: "1px solid #ded8eb",
            background: "white",
            padding: "9px 16px",
            borderRadius: "9px",
            cursor: "pointer",
            marginBottom: "22px",
            color: "#51466b",
          }}>
            ← Back
          </button>
        )}

        {/* STEP 1: SELECT CLASS */}
        {step === "class" && (
          <section>
            <h2 style={headingStyle}>Select Your Class</h2>
            <p style={descriptionStyle}>Choose your current study class.</p>

            <div style={gridStyle}>
              {(["10", "11", "12"] as ClassName[]).map((item) => (
                <button key={item} onClick={() => chooseClass(item)} style={cardStyle}>
                  <div style={iconStyle}>📚</div>
                  <h2>Class {item}</h2>
                  <p style={descriptionStyle}>
                    {item === "10" ? "Secondary Education" : "Senior Secondary Education"}
                  </p>
                  <span style={{ color: "#7046c8", fontWeight: 700 }}>
                    Explore Subjects →
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* STEP 2: SELECT STREAM */}
        {step === "stream" && (
          <section>
            <h2 style={headingStyle}>Class {selectedClass} – Select Stream</h2>
            <p style={descriptionStyle}>Choose your stream to view available subjects.</p>

            <div style={gridStyle}>
              {streams.map((stream) => (
                <button
                  key={stream.code}
                  onClick={() => chooseStream(stream.code)}
                  style={cardStyle}
                >
                  <div style={iconStyle}>🎓</div>
                  <h3>{stream.name}</h3>
                  <p style={descriptionStyle}>{stream.detail}</p>
                  <span style={{ color: "#7046c8", fontWeight: 700 }}>
                    View Subjects →
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* STEP 3: SELECT SUBJECT */}
        {step === "subject" && (
          <section>
            <h2 style={headingStyle}>Select Your Subject</h2>
            <p style={descriptionStyle}>
              Class {selectedClass}
              {selectedStream ? ` · ${selectedStream}` : ""}
              {" "}– Choose a subject to start the quiz.
            </p>

            <div style={gridStyle}>
              {subjects.map((subject) => (
                <button
                  key={subject}
                  onClick={() => startQuiz(subject)}
                  style={cardStyle}
                >
                  <div style={iconStyle}>📖</div>
                  <h3>{subject}</h3>
                  <p style={descriptionStyle}>Practice questions and improve your score.</p>
                  <span style={{ color: "#7046c8", fontWeight: 700 }}>
                    Start Quiz →
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* STEP 4: QUIZ */}
        {step === "quiz" && currentQuestion && (
          <section style={{
            background: "white",
            padding: "clamp(18px, 4vw, 32px)",
            border: "1px solid #e9e4f5",
            borderRadius: "18px",
            maxWidth: "750px",
          }}>
            <p style={{ color: "#7046c8", fontWeight: 700 }}>
              CLASS {selectedClass} · {selectedSubject}
            </p>

            <div style={{
              display: "flex",
              justifyContent: "space-between",
              gap: "10px",
              color: "#777387",
              fontSize: "14px",
            }}>
              <span>Question {questionIndex + 1} of {demoQuestions.length}</span>
              <span>Demo Quiz</span>
            </div>

            <div style={{
              height: "7px",
              background: "#eeeaf5",
              borderRadius: "10px",
              margin: "14px 0 25px",
              overflow: "hidden",
            }}>
              <div style={{
                height: "100%",
                width: `${((questionIndex + 1) / demoQuestions.length) * 100}%`,
                background: "#7046c8",
              }} />
            </div>

            <h2 style={{ fontSize: "22px", lineHeight: 1.5 }}>
              {currentQuestion.question}
            </h2>

            <div style={{ display: "grid", gap: "12px", margin: "25px 0" }}>
              {currentQuestion.options.map((option, index) => (
                <button
                  key={option}
                  onClick={() => setSelectedAnswer(option)}
                  style={{
                    padding: "15px",
                    textAlign: "left",
                    borderRadius: "11px",
                    border: selectedAnswer === option
                      ? "2px solid #7046c8"
                      : "1px solid #e5e0ee",
                    background: selectedAnswer === option ? "#f3eeff" : "white",
                    color: "#242033",
                    cursor: "pointer",
                    fontSize: "15px",
                  }}
                >
                  <b style={{ marginRight: "12px", color: "#7046c8" }}>
                    {String.fromCharCode(65 + index)}.
                  </b>
                  {option}
                </button>
              ))}
            </div>

            <button
              onClick={nextQuestion}
              disabled={!selectedAnswer}
              style={{
                ...primaryButton,
                opacity: selectedAnswer ? 1 : 0.5,
                cursor: selectedAnswer ? "pointer" : "not-allowed",
              }}
            >
              {questionIndex === demoQuestions.length - 1 ? "Submit Quiz" : "Next Question →"}
            </button>
          </section>
        )}

        {/* STEP 5: RESULT */}
        {step === "result" && (
          <section style={{
            background: "white",
            border: "1px solid #e9e4f5",
            borderRadius: "18px",
            padding: "35px 20px",
            textAlign: "center",
            maxWidth: "600px",
            margin: "auto",
          }}>
            <div style={{ fontSize: "55px" }}>🏆</div>
            <h2>Quiz Completed!</h2>
            <p style={descriptionStyle}>
              Class {selectedClass} · {selectedSubject}
            </p>

            <h1 style={{ color: "#7046c8", fontSize: "42px" }}>
              {score} / {demoQuestions.length}
            </h1>
            <p>Your demo quiz score</p>

            <button onClick={() => startQuiz(selectedSubject!)} style={primaryButton}>
              Try Again
            </button>

            <button onClick={resetQuiz} style={{
              ...primaryButton,
              marginLeft: "10px",
              background: "#eeeaf5",
              color: "#51466b",
            }}>
              Choose Another Class
            </button>
          </section>
        )}

      </div>
    </main>
  );
}

const navStyle = {
  color: "#51466b",
  textDecoration: "none",
  fontSize: "14px",
};

const headingStyle = {
  fontSize: "25px",
  marginBottom: "8px",
};

const descriptionStyle = {
  color: "#777387",
  lineHeight: 1.6,
  fontSize: "14px",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: "18px",
  marginTop: "22px",
};

const iconStyle = {
  fontSize: "32px",
  marginBottom: "12px",
};