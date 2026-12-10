import './StatCard.css'
import React from 'react'

const StatCard = ({ stat }) => {
  const { label, value } = stat;

  return (
    <div className="flex w-56 flex-col gap-2 rounded-2xl border border-[rgb(70,70,120)] bg-[rgb(32,32,54)] p-6 text-center hover:border-[rgb(99,102,241)]">
      <p className="text-sm font-bold text-[rgb(190,190,215)]">{label}</p>
      <h2 className="text-4xl font-bold text-white">{value}</h2>
    </div>
  );
};

export default StatCard;