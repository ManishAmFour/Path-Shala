import React, { useState, useEffect } from "react";

// Subject-specific questions with correct answers
const questionsData = [
  // Physics Questions
  {
    id: 1,
    subject: "Physics",
    stream: "science",
    question:
      "A train travels at a speed of 90 km/hr. How far will it travel in 10 minutes?",
    options: ["9 km", "15 km", "900 km", "90 km"],
    correct: 1,
  },
  {
    id: 2,
    subject: "Physics",
    stream: "science",
    question:
      "If you push a heavy box with a force of 50 Newtons, but the box doesn't move, what can you conclude about the friction between the box and the floor?",
    options: [
      "Friction is less than 50 Newtons.",
      "Friction is exactly 50 Newtons.",
      "Friction is greater than 50 Newtons.",
      "Friction is zero.",
    ],
    correct: 1,
  },
  // Chemistry Questions
  {
    id: 3,
    subject: "Chemistry",
    stream: "science",
    question:
      "What happens to the particles of a substance when it changes from a solid to a liquid?",
    options: [
      "They stop moving.",
      "They get closer together.",
      "They start moving more freely.",
      "They change their chemical composition.",
    ],
    correct: 2,
  },
  {
    id: 4,
    subject: "Chemistry",
    stream: "science",
    question: "Which of the following is an example of a chemical change?",
    options: [
      "Melting ice.",
      "Boiling water.",
      "Rusting of iron.",
      "Tearing a piece of paper.",
    ],
    correct: 2,
  },
  // Biology Questions
  {
    id: 5,
    subject: "Biology",
    stream: "science",
    question:
      "Which part of a plant is responsible for absorbing water and nutrients from the soil?",
    options: ["Stem", "Leaves", "Roots", "Flowers"],
    correct: 2,
  },
  {
    id: 6,
    subject: "Biology",
    stream: "science",
    question:
      "A person has a fever. The doctor explains that their body is fighting an infection. What is the most likely reason for the fever?",
    options: [
      "The body is trying to produce more energy.",
      "The fever is a symptom of dehydration.",
      "The high temperature helps to kill germs.",
      "The fever is caused by stress.",
    ],
    correct: 2,
  },
  // Commerce Questions
  {
    id: 7,
    subject: "Mathematics",
    stream: "commerce",
    question:
      "A person buys a product for ₹250 and sells it for ₹300. What is their profit percentage?",
    options: ["20%", "25%", "50%", "100%"],
    correct: 0,
  },
  {
    id: 8,
    subject: "Business Studies",
    stream: "commerce",
    question:
      "You are a business owner. Your main goal is to earn profit. To increase your profit, what is a key strategy you should consider?",
    options: [
      "Increase your expenses.",
      "Lower your sales price.",
      "Increase sales or decrease costs.",
      "Buy more products.",
    ],
    correct: 2,
  },
  {
    id: 9,
    subject: "Business Studies",
    stream: "commerce",
    question:
      "You see an advertisement for a new car. The ad focuses on the car's fuel efficiency and low maintenance costs. Which consumer need is the ad trying to appeal to?",
    options: [
      "The need for speed.",
      "The need for luxury.",
      "The need for safety.",
      "The need for value and savings.",
    ],
    correct: 3,
  },
  {
    id: 10,
    subject: "Economics",
    stream: "commerce",
    question:
      "A large company decides to open a new factory in a small town. What is a likely positive effect on the town's economy?",
    options: [
      "Increased traffic and pollution.",
      "A decrease in local business.",
      "Creation of new jobs.",
      "Higher prices for goods.",
    ],
    correct: 2,
  },
  // Arts Questions
  {
    id: 11,
    subject: "History",
    stream: "arts",
    question:
      "A historian is studying the causes of the French Revolution. Which of the following would be the most valuable primary source?",
    options: [
      "A modern documentary about the revolution.",
      "A letter written by a peasant during that time.",
      "A historical novel about a king.",
      "A research paper by a recent student.",
    ],
    correct: 1,
  },
  {
    id: 12,
    subject: "History",
    stream: "arts",
    question:
      "During the British rule in India, Mahatma Gandhi led a movement based on non-violent resistance. What was the main goal of this movement?",
    options: [
      "To gain complete independence.",
      "To form a new government with the British.",
      "To start a war.",
      "To get more trade agreements.",
    ],
    correct: 0,
  },
  {
    id: 13,
    subject: "Geography",
    stream: "arts",
    question:
      "Why are most of the world's major cities located near a river or a coastline?",
    options: [
      "The climate is warmer near water.",
      "Rivers and coastlines provide transportation and resources.",
      "It is easier to build houses near water.",
      "There are fewer natural disasters.",
    ],
    correct: 1,
  },
  {
    id: 14,
    subject: "Political Science",
    stream: "arts",
    question:
      "If the government of a country decides to create a new national park, what would be the main purpose of this decision?",
    options: [
      "To increase tourist revenue.",
      "To protect the environment and wildlife.",
      "To provide more land for farming.",
      "To build more roads.",
    ],
    correct: 1,
  },
  {
    id: 15,
    subject: "English",
    stream: "arts",
    question:
      "Read the following sentence: 'The brave little soldier, despite his fear, moved forward with unwavering resolve.' What does 'unwavering resolve' mean?",
    options: [
      "He was feeling very nervous.",
      "He was very confused.",
      "He had a strong and determined will.",
      "He wanted to give up.",
    ],
    correct: 2,
  },
  {
    id: 16,
    subject: "English",
    stream: "arts",
    question: "Which of the following sentences uses a metaphor?",
    options: [
      "The sun is a bright yellow ball.",
      "The stars are like diamonds in the sky.",
      "Her voice was music to his ears.",
      "He ran as fast as a cheetah.",
    ],
    correct: 2,
  },
];

const CareerAptitudeTest = () => {
  const [currentScreen, setCurrentScreen] = useState("welcome");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [results, setResults] = useState({});
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Apply dark mode to document
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleAnswerSelect = (optionIndex) => {
    setAnswers({
      ...answers,
      [questionsData[currentQuestion].id]: optionIndex,
    });
  };

  const calculateResults = () => {
    const subjectScores = {
      science: {
        Physics: { correct: 0, total: 0 },
        Chemistry: { correct: 0, total: 0 },
        Biology: { correct: 0, total: 0 },
      },
      commerce: {
        Mathematics: { correct: 0, total: 0 },
        "Business Studies": { correct: 0, total: 0 },
        Economics: { correct: 0, total: 0 },
      },
      arts: {
        History: { correct: 0, total: 0 },
        Geography: { correct: 0, total: 0 },
        "Political Science": { correct: 0, total: 0 },
        English: { correct: 0, total: 0 },
      },
    };

    questionsData.forEach((question) => {
      const userAnswer = answers[question.id];
      const isCorrect = userAnswer === question.correct;

      if (
        subjectScores[question.stream] &&
        subjectScores[question.stream][question.subject]
      ) {
        subjectScores[question.stream][question.subject].total += 1;
        if (isCorrect) {
          subjectScores[question.stream][question.subject].correct += 1;
        }
      }
    });

    const streamResults = {};
    Object.keys(subjectScores).forEach((stream) => {
      let totalCorrect = 0;
      let totalQuestions = 0;

      Object.values(subjectScores[stream]).forEach((subject) => {
        totalCorrect += subject.correct;
        totalQuestions += subject.total;
      });

      streamResults[stream] = {
        percentage:
          totalQuestions > 0
            ? Math.round((totalCorrect / totalQuestions) * 100)
            : 0,
        subjects: {},
      };

      Object.entries(subjectScores[stream]).forEach(([subjectName, scores]) => {
        streamResults[stream].subjects[subjectName] = {
          percentage:
            scores.total > 0
              ? Math.round((scores.correct / scores.total) * 100)
              : 0,
          correct: scores.correct,
          total: scores.total,
        };
      });
    });

    setResults(streamResults);
  };

  const handleNext = () => {
    if (currentQuestion < questionsData.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateResults();
      setCurrentScreen("results");
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const startTest = () => {
    setCurrentScreen("test");
    setCurrentQuestion(0);
    setAnswers({});
  };

  const restartTest = () => {
    setCurrentScreen("welcome");
    setCurrentQuestion(0);
    setAnswers({});
    setResults({});
  };

  const getRecommendedStream = () => {
    if (!results || Object.keys(results).length === 0) return null;

    const streams = [
      { name: "Science", percentage: results.science?.percentage || 0 },
      { name: "Commerce", percentage: results.commerce?.percentage || 0 },
      { name: "Arts", percentage: results.arts?.percentage || 0 },
    ];

    return streams.reduce((max, stream) =>
      stream.percentage > max.percentage ? stream : max
    );
  };

  // Welcome Screen
  if (currentScreen === "welcome") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 dark:from-gray-900 dark:to-gray-700 flex items-center justify-center p-5 transition-all duration-500">
        <button
          onClick={toggleDarkMode}
          className="fixed top-4 right-4 p-3 bg-white dark:bg-gray-800 text-gray-800 dark:text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-50 border border-gray-200 dark:border-gray-700"
          title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {isDarkMode ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2" />
              <path d="M12 20v2" />
              <path d="m4.93 4.93 1.41 1.41" />
              <path d="m17.66 17.66 1.41 1.41" />
              <path d="M2 12h2" />
              <path d="M20 12h2" />
              <path d="m4.93 19.07 1.41-1.41" />
              <path d="m17.66 6.34 1.41-1.41" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z" />
            </svg>
          )}
        </button>
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-12 text-center max-w-2xl w-full transform hover:scale-105 transition-transform duration-300">
          <div className="text-blue-500 dark:text-blue-400 mb-8 flex justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="64"
              height="64"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-6">
            Career Aptitude Test
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
            Discover your academic strengths across Science, Commerce, and Arts
            streams. This test evaluates your knowledge in specific subjects to
            help guide your educational and career choices.
          </p>
          <div className="bg-gray-50 dark:bg-gray-700 rounded-2xl p-6 mb-10">
            <p className="font-semibold text-gray-800 dark:text-white mb-4">
              <strong>16 Questions</strong> • <strong>Subject-specific</strong>{" "}
              • <strong>Detailed Results</strong>
            </p>
            <div className="space-y-2 text-left">
              <div className="text-gray-600 dark:text-gray-300">
                <strong>Science:</strong> Physics, Chemistry, Biology
              </div>
              <div className="text-gray-600 dark:text-gray-300">
                <strong>Commerce:</strong> Mathematics, Business, Economics
              </div>
              <div className="text-gray-600 dark:text-gray-300">
                <strong>Arts:</strong> History, Geography, Political Science,
                English
              </div>
            </div>
          </div>
          <button
            onClick={startTest}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-full text-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg flex items-center justify-center gap-3 mx-auto min-w-48"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <circle cx="12" cy="12" r="6" />
              <circle cx="12" cy="12" r="2" />
            </svg>
            Start Test
          </button>
        </div>
      </div>
    );
  }

  // Test Screen
  if (currentScreen === "test") {
    const currentQ = questionsData[currentQuestion];
    const progress = ((currentQuestion + 1) / questionsData.length) * 100;
    const selectedAnswer = answers[currentQ.id];

    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-300 dark:from-gray-900 dark:to-gray-800 p-5 flex items-center justify-center transition-all duration-500">
        <button
          onClick={toggleDarkMode}
          className="fixed top-4 right-4 p-3 bg-white dark:bg-gray-800 text-gray-800 dark:text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-50 border border-gray-200 dark:border-gray-700"
          title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {isDarkMode ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2" />
              <path d="M12 20v2" />
              <path d="m4.93 4.93 1.41 1.41" />
              <path d="m17.66 17.66 1.41 1.41" />
              <path d="M2 12h2" />
              <path d="M20 12h2" />
              <path d="m4.93 19.07 1.41-1.41" />
              <path d="m17.66 6.34 1.41-1.41" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z" />
            </svg>
          )}
        </button>
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-10 max-w-4xl w-full">
          {/* Progress Section */}
          <div className="mb-10">
            <div className="text-center text-gray-600 dark:text-gray-300 mb-4 flex items-center justify-center gap-4 flex-wrap">
              <span className="font-medium">
                Question {currentQuestion + 1} of {questionsData.length}
              </span>
              <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                {currentQ.subject}
              </span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Question Section */}
          <div className="mb-10">
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-white text-center mb-8 leading-relaxed">
              {currentQ.question}
            </h2>

            <div className="space-y-4">
              {currentQ.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  className={`w-full flex items-center p-5 border-2 rounded-xl transition-all duration-300 text-left hover:transform hover:scale-[1.02] ${
                    selectedAnswer === index
                      ? "border-blue-500 bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
                      : "border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 hover:border-blue-300 dark:hover:border-blue-500 hover:bg-gray-50 dark:hover:bg-gray-600"
                  }`}
                >
                  <span
                    className={`flex items-center justify-center w-8 h-8 rounded-full mr-4 font-semibold text-sm ${
                      selectedAnswer === index
                        ? "bg-white bg-opacity-20 text-white"
                        : "bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300"
                    }`}
                  >
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span
                    className={`text-base ${
                      selectedAnswer === index
                        ? "text-white"
                        : "text-gray-800 dark:text-gray-200"
                    }`}
                  >
                    {option}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Navigation Section */}
          <div className="flex justify-between gap-4">
            <button
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="flex items-center gap-2 px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-semibold transition-all duration-300 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 12H5" />
                <path d="m12 19-7-7 7-7" />
              </svg>
              Previous
            </button>

            <button
              onClick={handleNext}
              disabled={selectedAnswer === undefined}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold transition-all duration-300 hover:from-blue-600 hover:to-purple-700 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {currentQuestion === questionsData.length - 1
                ? "View Results"
                : "Next Question"}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Results Screen
  if (currentScreen === "results") {
    const recommendedStream = getRecommendedStream();

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 dark:from-gray-900 dark:to-gray-700 p-5 transition-all duration-500">
        <button
          onClick={toggleDarkMode}
          className="fixed top-4 right-4 p-3 bg-white dark:bg-gray-800 text-gray-800 dark:text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-50 border border-gray-200 dark:border-gray-700"
          title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {isDarkMode ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2" />
              <path d="M12 20v2" />
              <path d="m4.93 4.93 1.41 1.41" />
              <path d="m17.66 17.66 1.41 1.41" />
              <path d="M2 12h2" />
              <path d="M20 12h2" />
              <path d="m4.93 19.07 1.41-1.41" />
              <path d="m17.66 6.34 1.41-1.41" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z" />
            </svg>
          )}
        </button>
        <div className="max-w-6xl mx-auto">
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-10">
            {/* Header */}
            <div className="text-center mb-10">
              <div className="text-yellow-500 dark:text-yellow-400 mb-6 flex justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 21a9 9 0 0 0 9-9V6H3v6a9 9 0 0 0 9 9z" />
                  <path d="M7.5 10a7.5 7.5 0 0 1 1.5-6h2a2 2 0 0 1 2 2v3h-6z" />
                  <path d="M16.5 10a7.5 7.5 0 0 0-1.5-6h-2a2 2 0 0 0-2 2v3h6z" />
                </svg>
              </div>
              <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-4">
                Your Test Results
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                Subject-wise performance analysis
              </p>
            </div>

            {/* Recommendation Card */}
            <div className="mb-10">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-2xl p-8 text-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-12 h-12 mx-auto mb-4"
                >
                  <path d="m15 5 2 2L9 14 7 12l8-8z" />
                  <circle cx="12" cy="12" r="10" />
                  <path d="M15 5l2 2" />
                </svg>
                <h2 className="text-2xl font-semibold mb-3">
                  Recommended Stream
                </h2>
                <div className="text-4xl font-bold mb-2">
                  {recommendedStream?.name}
                </div>
                <div className="text-xl opacity-90 mb-4">
                  {recommendedStream?.percentage}% Score
                </div>
                <p className="opacity-90 leading-relaxed">
                  Based on your performance,{" "}
                  {recommendedStream?.name.toLowerCase()} stream appears to be
                  your strongest area. Consider exploring this field further!
                </p>
              </div>
            </div>

            {/* Detailed Results */}
            <div className="space-y-8 mb-10">
              {Object.entries(results).map(([streamName, streamData]) => (
                <div
                  key={streamName}
                  className="bg-gray-50 dark:bg-gray-700 rounded-2xl p-6"
                >
                  <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
                    <h3 className="text-2xl font-semibold text-gray-800 dark:text-white">
                      {streamName.charAt(0).toUpperCase() + streamName.slice(1)}{" "}
                      Stream
                    </h3>
                    <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                      {streamData.percentage}%
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {Object.entries(streamData.subjects).map(
                      ([subjectName, subjectData]) => (
                        <div
                          key={subjectName}
                          className="bg-white dark:bg-gray-800 rounded-xl p-5 border-2 border-gray-200 dark:border-gray-600 hover:border-blue-300 dark:hover:border-blue-500 transition-all duration-300 hover:transform hover:scale-105"
                        >
                          <div className="text-base font-semibold text-gray-800 dark:text-white mb-2">
                            {subjectName}
                          </div>
                          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-1">
                            {subjectData.percentage}%
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                            {subjectData.correct}/{subjectData.total} correct
                          </div>
                          <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                            <div
                              className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-1000 delay-500"
                              style={{ width: `${subjectData.percentage}%` }}
                            />
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Action Button */}
            <div className="text-center">
              <button
                onClick={restartTest}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
              >
                Take Test Again
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default CareerAptitudeTest;
