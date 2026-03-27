import { useState } from "react";

const ChartTab: React.FC = () => {
  const [selected, setSelected] = useState<
    "optionOne" | "optionTwo" | "optionThree"
  >("optionOne");

  const activeStyle = `
    px-6 py-2 font-semibold rounded-lg text-white 
    bg-gradient-to-r from-pink-500 via-orange-500 to-yellow-500
    shadow-md transition-all duration-300 hover:opacity-90
  `;

  const inactiveStyle = `
    px-6 py-2 rounded-lg font-medium
    text-gray-600 dark:text-gray-400
    hover:text-gray-900 dark:hover:text-white
    transition-all duration-300
  `;

  const getButtonClass = (option: any) =>
    selected === option ? activeStyle : inactiveStyle;

  return (
    <div className="flex items-center gap-3 bg-gray-100 dark:bg-gray-900 p-2 rounded-xl">
      <button
        onClick={() => setSelected("optionOne")}
        className={getButtonClass("optionOne")}
      >
        Monthly
      </button>

      <button
        onClick={() => setSelected("optionTwo")}
        className={getButtonClass("optionTwo")}
      >
        Quarterly
      </button>

      <button
        onClick={() => setSelected("optionThree")}
        className={getButtonClass("optionThree")}
      >
        Annually
      </button>
    </div>
  );
};

export default ChartTab;
