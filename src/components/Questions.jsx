import React, { useState } from "react";

const questionsData = [
  { id: 1, text: "How often do you feel stressed lately?" },
  { id: 2, text: "Do you find it hard to focus or relax?" },
  { id: 3, text: "Have you experienced anxiety in the past week?" },
  { id: 4, text: "Are you sleeping well at night?" },
];

export default function Questions() {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(null);
  const [state, setState] = useState("");

  const handleSelect = (qid, value) => {
    setAnswers({ ...answers, [qid]: value });
  };

  const handleSubmit = () => {
    const total = Object.values(answers).reduce((a, b) => a + Number(b), 0);
    const percentage = (total / (questionsData.length * 5)) * 100;
    setScore(percentage);

    let status = "Balanced";
    if (percentage < 40) status = "Mild Stress";
    else if (percentage < 70) status = "Moderate Stress";
    else status = "High Stress";

    setState(status);
    setSubmitted(true);

    // ✅ Save progress to local storage (simulate dashboard sync)
    const prevData = JSON.parse(localStorage.getItem("progress")) || [];
    const newEntry = { date: new Date().toLocaleDateString(), score: percentage, state: status };
    localStorage.setItem("progress", JSON.stringify([...prevData, newEntry]));
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-100 flex items-center justify-center font-[Poppins]">
      <div className="bg-white/80 backdrop-blur-md shadow-xl rounded-3xl p-8 w-full max-w-2xl">
        <h2 className="text-3xl font-bold text-emerald-800 mb-6 text-center">
          Mental Health Assessment
        </h2>

        {!submitted ? (
          <>
            {questionsData.map((q) => (
              <div key={q.id} className="mb-6">
                <p className="font-semibold text-gray-800 mb-3">{q.text}</p>
                <div className="flex justify-between">
                  {[1, 2, 3, 4, 5].map((val) => (
                    <button
                      key={val}
                      onClick={() => handleSelect(q.id, val)}
                      className={`w-10 h-10 rounded-full border-2 font-medium ${
                        answers[q.id] === val
                          ? "bg-emerald-500 text-white border-emerald-500"
                          : "border-gray-300 hover:border-emerald-400"
                      }`}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <div className="flex justify-center mt-8">
              <button
                onClick={handleSubmit}
                disabled={Object.keys(answers).length < questionsData.length}
                className="bg-emerald-600 text-white py-3 px-8 rounded-xl shadow-md hover:bg-emerald-700 disabled:bg-gray-400 transition-all"
              >
                Submit
              </button>
            </div>
          </>
        ) : (
          <div className="text-center space-y-4">
            <h3 className="text-2xl font-semibold text-gray-800">
              Your Result: <span className="text-emerald-700">{state}</span>
            </h3>
            <p className="text-lg text-gray-600">
              Overall Score: <strong>{Math.round(score)}%</strong>
            </p>
            <div className="mt-6">
              {state === "High Stress" && (
                <p className="text-red-600 font-medium">
                  Recommendation: Try meditation, talk to a counselor, and take short breaks.
                </p>
              )}
              {state === "Moderate Stress" && (
                <p className="text-yellow-600 font-medium">
                  Recommendation: Practice mindfulness and reduce screen time.
                </p>
              )}
              {state === "Mild Stress" && (
                <p className="text-green-600 font-medium">
                  Recommendation: Keep a healthy routine and regular exercise.
                </p>
              )}
              {state === "Balanced" && (
                <p className="text-emerald-600 font-medium">
                  Recommendation: Maintain your current balance — great work!
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
