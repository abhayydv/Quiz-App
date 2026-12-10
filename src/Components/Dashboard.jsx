import StatCard from "./StatCard";
import CategoryCard from "./CategoryCard";

const stats = [
  { id: 1, label: "Quizzes Played", value: "12" },
  { id: 2, label: "Best Score", value: "5/5" },
  { id: 3, label: "Average Score", value: "3.8/5" },
];

const categories = [
  { id: 1, title: "React", questions: 10, level: "Medium", description: "Hooks, state and components" },
  { id: 2, title: "Java", questions: 10, level: "Easy", description: "Core Java and OOP basics" },
  { id: 3, title: "DSA", questions: 15, level: "Hard", description: "Arrays, stacks and trees" },
  { id: 4, title: "JavaScript", questions: 10, level: "Medium", description: "ES6, arrays and functions" },
];

const Dashboard = ({ userName }) => {
  return (
    <div className="min-h-screen bg-[rgb(24,24,36)] p-8">
      <h1 className="text-3xl font-bold text-white">Welcome back, {userName}</h1>
      <p className="mb-8 text-[rgb(190,190,215)]">Ready for today's quiz?</p>

      <div className="mb-10 flex flex-wrap gap-6">
        {stats.map((item) => (
          <StatCard key={item.id} stat={item} />
        ))}
      </div>

      <h2 className="mb-4 text-2xl font-bold text-white">Choose a Category</h2>
      <div className="flex flex-wrap gap-6">
        {categories.map((item) => (
          <CategoryCard key={item.id} data={item} />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;