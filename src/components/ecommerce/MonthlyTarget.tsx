import Chart from "react-apexcharts";
import { ApexOptions } from "apexcharts";
import { useEffect, useState } from "react";
import { Dropdown } from "../ui/dropdown/Dropdown";
import { DropdownItem } from "../ui/dropdown/DropdownItem";
import { MoreDotIcon } from "../../icons";

export default function MonthlyTarget() {
  const [percentage, setPercentage] = useState(
    Number(localStorage.getItem("monthlyTarget")) || 75.55
  );

  // ✅ Only load from localStorage (NO LOGIN API)
  useEffect(() => {
    const value = Number(localStorage.getItem("monthlyTarget"));
    if (value) {
      setPercentage(value);
    }
  }, []);

  const series = [percentage];

  const options: ApexOptions = {
    chart: {
      fontFamily: "Outfit, sans-serif",
      type: "radialBar",
      height: 330,
      sparkline: { enabled: true },
    },

    plotOptions: {
      radialBar: {
        startAngle: -90,
        endAngle: 90,
        hollow: { size: "80%" },

        track: {
          background: "#FFE4E6",
          margin: 4,
        },

        dataLabels: {
          name: { show: false },
          value: {
            fontSize: "34px",
            fontWeight: 600,
            offsetY: -25,
            color: "#EC4899",
            formatter: (v) => `${v}%`,
          },
        },
      },
    },

    fill: {
      type: "gradient",
      gradient: {
        type: "horizontal",
        shadeIntensity: 0.5,
        gradientToColors: ["#F97316", "#EAB308"],
        inverseColors: false,
        stops: [0, 50, 100],
        colorStops: [
          { offset: 0, color: "#EC4899" },
          { offset: 50, color: "#F97316" },
          { offset: 100, color: "#EAB308" },
        ],
      },
    },

    stroke: { lineCap: "round" },
  };

  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="rounded-2xl border border-gray-200 bg-gray-100 dark:border-gray-800 dark:bg-white/[0.03]">
      <div className="px-5 pt-5 bg-white shadow-default rounded-2xl pb-11 dark:bg-gray-900 sm:px-6 sm:pt-6">

        {/* Header */}
        <div className="flex justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
              Monthly Target
            </h3>
            <p className="mt-1 text-gray-500 text-theme-sm dark:text-gray-400">
              Target you’ve set for each month
            </p>
          </div>

          <div className="relative inline-block">
            <button onClick={() => setIsOpen(!isOpen)}>
              <MoreDotIcon className="size-6 text-gray-400 hover:text-gray-700" />
            </button>

            <Dropdown isOpen={isOpen} onClose={() => setIsOpen(false)} className="w-40 p-2">
              <DropdownItem onItemClick={() => setIsOpen(false)}>
                View More
              </DropdownItem>
              <DropdownItem onItemClick={() => setIsOpen(false)}>
                Delete
              </DropdownItem>
            </Dropdown>
          </div>
        </div>

        {/* Chart */}
        <div className="relative">
          <Chart options={options} series={series} type="radialBar" height={330} />

          <span className="absolute left-1/2 top-full -translate-x-1/2 -translate-y-[95%] rounded-full bg-success-50 px-3 py-1 text-xs font-medium text-success-600">
            +10%
          </span>
        </div>

        <p className="mx-auto mt-10 text-center text-sm text-gray-500">
          You earn $3287 today, it's higher than last month. Keep up your good work!
        </p>
      </div>
    </div>
  );
}
