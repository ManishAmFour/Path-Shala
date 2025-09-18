import { useState } from "react";

const articlesData = [
  {
    id: 1,
    title: "AI in College Education",
    author: "Rohit Sharma",
    avatar: "https://i.pravatar.cc/150?img=3",
    date: "Sept 15, 2025",
    content: `Artificial Intelligence (AI) is revolutionizing the world, and its impact on college education is no exception. This technology is fundamentally reshaping how students learn, how professors teach, and how institutions operate. One of the most significant changes is the personalization of learning. Imagine adaptive learning platforms that can analyze a student's performance in real-time, identify their specific weaknesses, and instantly provide curated study materials, practice problems, or even one-on-one AI tutoring sessions tailored to their needs. This moves us away from a one-size-fits-all model to a highly customized educational experience.

Beyond the classroom, AI is transforming administrative tasks. Automated grading for objective assignments and even preliminary feedback on essays can free up educators to focus on more complex, impactful teaching moments. Colleges are also leveraging AI for predictive analytics to identify at-risk students, allowing them to intervene with academic support before a student falls behind. This proactive approach to student success is a game-changer. Furthermore, AI-driven career guidance systems can match students with internships and job opportunities based on their skills, interests, and academic performance, offering a more precise and efficient path to employment.

However, this technological shift isn't without its challenges. The ethical implications are vast. We must address concerns about data privacy, ensuring student information is handled securely and transparently. There are also questions about the potential for algorithmic bias in admissions or grading, which could inadvertently create a less equitable system. Moreover, we must focus on digital inclusivity, ensuring that all students, regardless of their socioeconomic background, have access to the necessary technology and skills to thrive in an AI-integrated educational environment. The future of college education is inextricably linked to AI, and navigating this new landscape responsibly will be key to unlocking its full potential.`,
  },
  {
    id: 2,
    title: "Top Skills for 2025 Tech Jobs",
    author: "Priya Verma",
    avatar: "https://i.pravatar.cc/150?img=5",
    date: "Sept 14, 2025",
    content: `The job market in 2025 is a rapidly evolving landscape, demanding skills that go far beyond traditional coding knowledge. To stay competitive, aspiring tech professionals must focus on a blend of technical expertise and crucial soft skills. On the technical front, key areas of growth include Data Analytics, Cloud Computing, and Cybersecurity. Data is the new currency, and the ability to collect, analyze, and interpret large datasets is invaluable. Cloud platforms like AWS, Azure, and Google Cloud are the backbone of modern infrastructure, making proficiency in them a non-negotiable. With the rise of interconnected systems, cybersecurity skills are in higher demand than ever, protecting companies from an increasing number of threats.

Perhaps the most disruptive new skill set is related to Generative AI and Prompt Engineering. As AI becomes more accessible, the ability to effectively communicate with these models—crafting precise prompts to generate high-quality text, code, or images—is becoming a specialized and highly sought-after talent. This role bridges the gap between technical and creative fields, and is a must-have for the new age of technology.

However, technical prowess alone is not enough. The future workforce requires a mastery of soft skills. Problem-solving, critical thinking, and communication are essential for navigating complex projects and collaborating effectively in a team. Adaptability and continuous learning are also paramount, as the pace of technological change shows no signs of slowing down. Colleges are recognizing this need and are introducing hybrid programs that combine technical specializations with liberal arts curricula to prepare a more well-rounded and resilient generation of professionals.`,
  },
  {
    id: 3,
    title: "My College Admission Journey",
    author: "Ananya Gupta",
    avatar: "https://i.pravatar.cc/150?img=7",
    date: "Sept 12, 2025",
    content: `Applying to college can be an overwhelming, complex, and emotionally charged process. My personal journey was a rollercoaster of highs and lows, filled with moments of self-doubt and unexpected triumphs. I initially struggled with a major dilemma: whether to pursue my passion for engineering or my love for design. To solve this, I researched interdisciplinary programs, talked to college students in both fields, and spent months volunteering at a local design firm to get firsthand experience. This period of self-awareness was crucial, helping me to define my true interests and make a more informed decision.

Once I had a clear goal, I prepared for entrance exams and application essays using a variety of online resources and a strong support network. I sought mentorship from alumni from the colleges I was interested in, which provided invaluable insights into campus culture and academic life. This helped me to craft application essays that were personal and authentic, showcasing my unique story rather than just a list of accomplishments.

Financial planning was another key component of my journey. I spent a lot of time researching scholarships and financial aid options, which made the application process feel less daunting. My advice to anyone going through this is to start early, stay organized, and don't be afraid to ask for help. Most importantly, understand that your college admission journey is about more than just getting into a top school; it's about understanding what you really want to study and finding the environment where you can truly thrive.`,
  },
  {
    id: 4,
    title: "Blockchain Beyond Cryptocurrency",
    author: "Karan Mehta",
    avatar: "https://i.pravatar.cc/150?img=9",
    date: "Sept 10, 2025",
    content: `When most people hear the term "blockchain," they immediately think of Bitcoin and other cryptocurrencies. While this is its most famous application, the underlying technology has a vast range of potential uses, especially in the field of education. Blockchain's decentralized and immutable ledger can bring unprecedented levels of security and transparency to academic records, making it a powerful tool for colleges and universities.

In education, blockchain can enable secure and tamper-proof certificate verification. Instead of relying on physical transcripts or traditional digital records, a student's academic credentials can be stored on a blockchain. This allows employers and other institutions to instantly verify a diploma or certificate, drastically reducing fraud and administrative overhead. Additionally, it can create a permanent and transparent record of a student's academic journey, including courses taken, projects completed, and skills acquired. This "academic passport" could be a new standard for a globalized workforce.

Universities in India and abroad are already experimenting with blockchain-based systems for record-keeping and even for smart contracts. For instance, smart contracts could automate the disbursement of student loans or scholarships once certain academic milestones are met, removing the need for intermediaries and ensuring that funds are released on time. The integration of blockchain into education is still in its early stages, but its potential to create a more secure, efficient, and transparent academic ecosystem is immense.`,
  },
  {
    id: 5,
    title: "Best Coding Practices for Beginners",
    author: "Simran Kaur",
    avatar: "https://i.pravatar.cc/150?img=12",
    date: "Sept 8, 2025",
    content: `Writing clean, efficient, and maintainable code is an art form that goes beyond just making a program run. For beginners, adopting good coding practices from the start can make a world of difference in their development journey. The first and most crucial practice is using meaningful and descriptive variable and function names. A variable named 'x' might make sense to you in the moment, but a variable named 'studentGrade' makes the code self-documenting for anyone who reads it later.

Consistency in formatting is another cornerstone of good code. Whether you prefer spaces or tabs, a consistent style makes your codebase look professional and is easier to read. Tools like Prettier and ESLint can automate this process, ensuring that your code always follows a predefined style guide.

Documentation is often overlooked by beginners but is critical for long-term project health. Writing comments that explain the 'why' behind a piece of code, rather than just the 'what,' helps collaborators (including your future self) understand the logic. For larger projects, version control is essential. Learning Git and platforms like GitHub allows you to track changes, collaborate with others, and revert to previous versions if something goes wrong. Colleges often neglect these practical basics, but they are absolutely crucial for a successful professional software development career. Participating in peer code reviews and contributing to open-source projects can also help in building confidence and learning from experienced developers.`,
  },
  {
    id: 6,
    title: "The Future of Online Learning",
    author: "Arjun Singh",
    avatar: "https://i.pravatar.cc/150?img=15",
    date: "Sept 6, 2025",
    content: `Online learning has moved beyond simple video lectures to become a sophisticated and immersive educational experience. The future is about interactive simulations, virtual reality classrooms, and real-time collaboration that mimics the in-person environment. Emerging platforms are incorporating features like haptic feedback to allow students to "feel" what they are learning in subjects like anatomy or engineering. Personalized learning paths, powered by AI, are a core component, adapting content to a student's pace and learning style, making education more accessible and effective.

The next generation of online learning platforms will also focus on building a strong sense of community. Virtual study groups, mentor-mentee matching, and gamified learning experiences will all contribute to a more engaging and less isolating experience. This shift will require colleges and educators to rethink their curricula and pedagogical approaches, blending the best of traditional teaching with innovative online tools. As technology evolves, so too will our methods of learning and teaching, with online education becoming a cornerstone of the global academic landscape.`,
  },
  {
    id: 7,
    title: "Mental Health in College",
    author: "Rohan Kumar",
    avatar: "https://i.pravatar.cc/150?img=18",
    date: "Sept 4, 2025",
    content: `The pressure to succeed academically, professionally, and socially in college can take a significant toll on a student's mental well-being. It's a critical issue that is gaining much-needed attention, and colleges are responding with a variety of new initiatives. From on-campus counseling services and peer support groups to mental health awareness campaigns, institutions are striving to create a more supportive and open environment.

Newer approaches include integrating mental health resources directly into academic programs, offering workshops on stress management, and creating quiet spaces for meditation and mindfulness. There is a growing understanding that mental health is not separate from academic success; it is a fundamental prerequisite for it. By fostering a culture of empathy and support, colleges can help students navigate the challenges of their academic journey and build a foundation for lifelong wellness. Technology is also playing a role, with apps that offer guided meditation, therapy sessions, and mood tracking, providing accessible support that students can use anytime, anywhere.`,
  },
  {
    id: 8,
    title: "The Rise of Niche Degrees",
    author: "Sneha Reddy",
    avatar: "https://i.pravatar.cc/150?img=20",
    date: "Sept 2, 2025",
    content: `Gone are the days when a broad degree in business or engineering was the only path to a successful career. Today, the job market is rewarding specialized knowledge, leading to a rise in highly niche degree programs. Colleges are now offering majors in fields like "Sustainable Urban Farming," "Esports Management," and "Human-Computer Interaction." These programs are designed to meet the specific needs of emerging industries and provide students with a competitive edge.

This shift is driven by a combination of student demand for more relevant education and the rapid evolution of technology and society. Niche degrees often include hands-on projects, industry partnerships, and a focus on practical skills, making graduates highly attractive to employers. While a specialized degree can be a powerful asset, it's also important for students to ensure the program includes a strong foundation in core skills like critical thinking and communication, which are valuable in any field.`,
  },
  {
    id: 9,
    title: "Student Entrepreneurship",
    author: "Vikram Shah",
    avatar: "https://i.pravatar.cc/150?img=22",
    date: "Aug 30, 2025",
    content: `College campuses have become vibrant hubs of innovation and entrepreneurship. Students are not just attending classes; they are launching startups, developing new products, and building their own ventures. Universities are supporting this entrepreneurial spirit with dedicated incubators, pitch competitions, and mentorship programs that connect students with experienced business leaders. This hands-on approach to learning allows students to apply their academic knowledge to real-world problems and develop skills in leadership, risk-taking, and problem-solving.

Student-led startups are emerging in a wide range of sectors, from sustainable tech to social media and e-commerce. Many of these ventures are focused on addressing social or environmental issues, reflecting the values of the current generation. While not every startup will succeed, the experience of building a business from the ground up is an invaluable part of a student's education, preparing them for a future where adaptability and innovation are key to professional success.`,
  },
  {
    id: 10,
    title: "Mastering the Art of Presentations",
    author: "Ritu Khanna",
    avatar: "https://i.pravatar.cc/150?img=25",
    date: "Aug 28, 2025",
    content: `In an increasingly interconnected world, the ability to communicate ideas effectively is more important than ever. Whether you are presenting a project in class, pitching a business idea, or speaking at a conference, mastering the art of presentations is a skill that will serve you throughout your career. It's about more than just standing in front of an audience; it's about crafting a compelling narrative, designing visually engaging slides, and delivering your message with confidence and clarity.

A great presentation starts with a clear structure. Begin with a powerful hook, present your key points in a logical order, and end with a memorable conclusion. Use simple, clean slides that support your message rather than distracting from it. Practice is key to a smooth delivery. Rehearse your presentation multiple times, and don't be afraid to record yourself to identify areas for improvement. Remember that public speaking anxiety is normal. By focusing on your message and connecting with your audience, you can transform a moment of fear into a powerful opportunity to share your knowledge and passion.`,
  },
];

export default function OpenLearning() {
  const [selectedArticle, setSelectedArticle] = useState(null);

  const ArticleCard = ({ article, onClick }) => (
    <div
      className="bg-gray-800 p-6 rounded-2xl shadow-xl hover:shadow-2xl cursor-pointer transition-all transform hover:scale-[1.02]"
      onClick={onClick}
    >
      <div className="flex items-center gap-4 mb-3">
        <img
          src={article.avatar}
          alt={article.author}
          className="w-14 h-14 rounded-full border-2 border-blue-500"
        />
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-white">{article.title}</h3>
          <p className="text-sm text-gray-400">
            {article.author} • {article.date}
          </p>
        </div>
      </div>
      <p className="text-gray-300 text-sm line-clamp-3 leading-relaxed">
        {article.content}
      </p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 p-8 font-sans">
      <h1 className="text-4xl sm:text-5xl font-extrabold mb-10 text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">
        📚 Open Learning Hub
      </h1>

      {selectedArticle ? (
        <div className="max-w-4xl mx-auto bg-gray-800 p-8 sm:p-10 rounded-3xl shadow-2xl animate-fade-in">
          <button
            onClick={() => setSelectedArticle(null)}
            className="mb-6 flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-full text-white font-medium transition-transform transform hover:scale-105 shadow-lg"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
            </svg>
            Back to Articles
          </button>

          <h2 className="text-3xl sm:text-4xl font-bold mb-2 text-white">
            {selectedArticle.title}
          </h2>
          <div className="flex items-center gap-4 mb-6">
            <img
              src={selectedArticle.avatar}
              alt={selectedArticle.author}
              className="w-12 h-12 rounded-full border-2 border-blue-500"
            />
            <p className="text-sm text-gray-400">
              {selectedArticle.author} • {selectedArticle.date}
            </p>
          </div>
          <p className="text-lg leading-relaxed text-gray-200 whitespace-pre-line">
            {selectedArticle.content}
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-6 max-w-4xl mx-auto animate-fade-in">
          {articlesData.map((article) => (
            <ArticleCard
              key={article.id}
              article={article}
              onClick={() => setSelectedArticle(article)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
