import { useParams } from "react-router";

const Quiz = () => {
  const { category } = useParams();

  return (
    <div className="min-h-screen bg-[rgb(24,24,36)] p-8">
      <h1 className="text-3xl font-bold text-white">{category} Quiz</h1>
    </div>
  );
};

export default Quiz;