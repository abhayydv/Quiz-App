import React from 'react';
import './CategoryCard.css';
import { useNavigate } from "react-router";


const CategoryCard = ({ data }) => {
  const { title, questions, level, description } = data;
  const navigate = useNavigate();

  function getLevelClass() {
    if (level === "Easy") {
      return "bg-[rgb(20,60,40)] text-[rgb(74,222,128)]";
    }
    if (level === "Medium") {
      return "bg-[rgb(70,60,20)] text-[rgb(250,204,21)]";
    }
    return "bg-[rgb(70,30,30)] text-[rgb(248,113,113)]";
  }

  return (
    <div className="flex w-72 flex-col gap-3 rounded-2xl border border-[rgb(70,70,120)] bg-[rgb(32,32,54)] p-6 hover:border-[rgb(99,102,241)]">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white">{title}</h2>
        <span className={"rounded-full px-3 py-1 text-xs font-bold " + getLevelClass()}>
          {level}
        </span>
      </div>

      <p className="text-[rgb(190,190,215)]">{description}</p>
      <p className="text-sm font-bold text-[rgb(129,140,248)]">{questions} Questions</p>
      <button disabled className="mt-2 cursor-not-allowed rounded-lg bg-[rgb(70,70,120)] py-2 font-bold text-[rgb(190,190,215)]">Coming Soon</button>
    </div>
  );
};

export default CategoryCard;