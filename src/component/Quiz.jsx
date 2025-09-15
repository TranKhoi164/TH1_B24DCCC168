import React, { useState } from "react";

const questions = [
  {
    question: "React là thư viện của ngôn ngữ nào?",
    answers: ["Python", "C++", "JavaScript", "Java"],
    correctAnswer: 2,
  },
  {
    question: "useState trong React dùng để làm gì?",
    answers: [
      "Quản lý side effect",
      "Lưu state trong function component",
      "Kết nối API",
      "Styling component",
    ],
    correctAnswer: 1,
  },
  {
    question: "Khi nào React re-render component?",
    answers: [
      "Khi props hoặc state thay đổi",
      "Khi component được mount lần đầu",
      "Khi user click vào button",
      "Tất cả các trường hợp trên",
    ],
    correctAnswer: 3,
  },
];

function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showAnswerResult, setShowAnswerResult] = useState(false);
  const [answerResult, setAnswerResult] = useState("");
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const handleAnswer = (index) => {
    if (showAnswerResult) {
      // return if already selected
      return;
    }
    const isCorrect = index === questions[currentQuestion].correctAnswer;
    if (isCorrect) {
      setScore(score + 1);
      setAnswerResult("Đúng");
    } else {
      setAnswerResult("Sai");
    }
    setShowAnswerResult(true);
  };

  const handleNext = () => {
    const next = currentQuestion + 1;
    if (next < questions.length) {
      setCurrentQuestion(next);
      setShowAnswerResult(false);
      setAnswerResult("");
    } else {
      setFinished(true);
    }
  };

  return (
    <div>
      <h2>Bài 5</h2>

      {finished ? (
        <div>
          <p>
            Tổng số câu đúng: {score} / {questions.length}
          </p>
        </div>
      ) : (
        <div>
          <div>
            <p>{questions[currentQuestion].question}</p>
          </div>

          <div style={{ marginTop: 20 }}>
            {questions[currentQuestion].answers.map((ans, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(idx)}
                style={{
                  cursor: showAnswerResult ? "default" : "pointer",
                }}
              >
                {ans}
              </button>
            ))}
          </div>

          {showAnswerResult && (
            <div style={{ marginTop: 20 }}>
              <p>{answerResult}!</p>
              <button onClick={handleNext}>Câu tiếp theo</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Quiz;
