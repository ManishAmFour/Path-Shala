export default function UserDashboard() {
  // Dummy data (this would come from quiz/test + profile later)
  const user = {
    name: "Rahul Verma",
    age: 17,
    class: "12th",
    recommendedStream: "Science",
    careerOptions: [
      "Engineering",
      "Medicine",
      "Research",
      "Defence (NDA)",
      "Data Science",
    ],
    studyLinks: [
      { title: "NCERT Physics Notes", url: "https://ncert.nic.in/" },
      {
        title: "Introduction to Python",
        url: "https://www.w3schools.com/python/",
      },
      { title: "Khan Academy Math", url: "https://www.khanacademy.org/math" },
      {
        title: "AI for Beginners",
        url: "https://www.coursera.org/specializations/ai-for-everyone",
      },
    ],
    nearbyColleges: [
      { name: "Govt. Degree College, Lucknow", distance: "2.5 km" },
      { name: "Govt. PG College, Kanpur", distance: "12 km" },
      { name: "Govt. Science College, Varanasi", distance: "50 km" },
    ],
    tip: "Stay consistent! Dedicate at least 1 hour daily to revision before your entrance exams.",
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-8">
      <h1 className="text-4xl font-bold mb-8 text-center">
        🎯 Personalized Dashboard
      </h1>

      {/* Profile Section */}
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
        {/* Recommended Stream */}
        <div className="bg-gray-800 p-6 rounded-2xl shadow-md">
          <h2 className="flex items-center gap-2 text-2xl font-semibold mb-4">
            🎓 Recommended Stream
          </h2>
          <p className="text-xl font-bold text-green-400">
            {user.recommendedStream}
          </p>
          <p className="text-sm text-gray-400 mt-2">
            Based on your aptitude and interest test, Science is the best fit
            for your strengths.
          </p>
        </div>

        {/* Career Options */}
        <div className="bg-gray-800 p-6 rounded-2xl shadow-md">
          <h2 className="flex items-center gap-2 text-2xl font-semibold mb-4">
            💼 Career Options
          </h2>
          <ul className="list-disc list-inside space-y-1 text-gray-300">
            {user.careerOptions.map((career, idx) => (
              <li key={idx}>{career}</li>
            ))}
          </ul>
        </div>

        {/* Study Materials */}
        <div className="bg-gray-800 p-6 rounded-2xl shadow-md md:col-span-2">
          <h2 className="flex items-center gap-2 text-2xl font-semibold mb-4">
            📘 Study Materials
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            {user.studyLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-gray-700 p-4 rounded-xl hover:bg-gray-600 transition"
              >
                <p className="font-semibold">{link.title}</p>
              </a>
            ))}
          </div>
        </div>

        {/* Nearby Colleges */}
        <div className="bg-gray-800 p-6 rounded-2xl shadow-md md:col-span-2">
          <h2 className="flex items-center gap-2 text-2xl font-semibold mb-4">
            🏫 Nearby Government Colleges
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {user.nearbyColleges.map((college, idx) => (
              <div key={idx} className="bg-gray-700 p-4 rounded-xl">
                <h3 className="font-semibold">{college.name}</h3>
                <p className="text-sm text-gray-400">{college.distance} away</p>
              </div>
            ))}
          </div>
        </div>

        {/* Motivational Tip */}
        <div className="bg-gray-800 p-6 rounded-2xl shadow-md md:col-span-2">
          <h2 className="flex items-center gap-2 text-2xl font-semibold mb-4">
            💡 Tip of the Day
          </h2>
          <p className="text-lg italic">{user.tip}</p>
        </div>
      </div>
    </div>
  );
}
