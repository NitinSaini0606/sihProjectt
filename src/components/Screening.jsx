import React, { useState } from "react";
import { phq9Questions, gad7Questions, answerOptions } from "../data/screeningData";

export default function Screening({ onFinish }) {
  const questions = [...phq9Questions, ...gad7Questions];
  const total = questions.length;

  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState(Array(total).fill(null));

  const handleSelect = (value) => {
    const updated = [...answers];
    updated[index] = value;
    setAnswers(updated);
  };

  const next = () => {
    if (index < total - 1) {
      setIndex(index + 1);
    } else {
      // Finished
      const phqScore = answers.slice(0, phq9Questions.length).reduce((a, b) => a + (b ?? 0), 0);
      const gadScore = answers.slice(phq9Questions.length).reduce((a, b) => a + (b ?? 0), 0);
      onFinish({ phqScore, gadScore });
    }
  };

  const prev = () => {
    if (index > 0) setIndex(index - 1);
  };

  return (
    <div className="mcq-container">
      <div className="mcq-header">
        <h2><i className="fas fa-clipboard-list"></i> Mental Health Assessment</h2>
        <p style={{ color: "var(--text-secondary)" }}>
          Answer honestly — your results will remain private
        </p>
      </div>

      {/* Progress */}
      <div className="progress-container">
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${((index + 1) / total) * 100}%` }}
          />
        </div>
        <div className="progress-text">
          Question {index + 1} of {total}
        </div>
      </div>

      {/* Question */}
      <div className="question-card">
        <div className="question-number">Question {index + 1}</div>
        <div className="question-text">{questions[index]}</div>

        <div className="options-grid">
          {answerOptions.map((opt) => (
            <label
              key={opt.value}
              className={`option-card ${answers[index] === opt.value ? "selected" : ""}`}
              onClick={() => handleSelect(opt.value)}
            >
              <span className="option-text">{opt.label}</span>
            </label>
          ))}
        </div>

        <div className="nav-buttons">
          <button className="nav-btn prev-btn" onClick={prev} disabled={index === 0}>
            Previous
          </button>
          <button
            className="nav-btn next-btn"
            onClick={next}
            disabled={answers[index] === null}
          >
            {index === total - 1 ? "Finish" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
}
