import Chart from "react-apexcharts";
import { ApexOptions } from "apexcharts";
import { Dropdown } from "../ui/dropdown/Dropdown";
import { DropdownItem } from "../ui/dropdown/DropdownItem";
import { MoreDotIcon } from "../../icons";
import { useState } from "react";

export default function MonthlySalesChart() {
  // 🔥 Gradient (button theme)
  const gradient = {
    type: "gradient",
    gradientToColors: ["#FFA500", "#FFD700"],
    inverseColors: false,
    stops: [0, 50, 100],
    colorStops: [
      { offset: 0, color: "#EC4899" },   // pink-500
      { offset: 50, color: "#FB923C" },  // orange-400
      { offset: 100, color: "#FACC15" }, // yellow-400
    ],
  };

const options: ApexOptions = {
  chart: {
    fontFamily: "Outfit, sans-serif",
    type: "bar",
    height: 200,
    toolbar: { show: false },
    animations: {
      enabled: true,
      easing: "easeout",
      speed: 700,
    },
  },

  plotOptions: {
    bar: {
      columnWidth: "26%",      // 👈 slim & classy
      borderRadius: 8,
      borderRadiusApplication: "end",
    },
  },

  dataLabels: {
    enabled: false,
  },

  stroke: {
    show: false,
  },

  // 🌤️ SOFT PREMIUM GRADIENT (NOT FLASHY)
  fill: {
    type: "gradient",
    gradient: {
      type: "vertical",
      shadeIntensity: 0.25,
      opacityFrom: 0.9,
      opacityTo: 1,
      stops: [0, 100],
      colorStops: [
        { offset: 0, color: "#FB7185" }, // soft rose
        { offset: 100, color: "#F59E0B" }, // soft amber
      ],
    },
  },

  xaxis: {
    categories: [
      "Jan","Feb","Mar","Apr","May","Jun",
      "Jul","Aug","Sep","Oct","Nov","Dec",
    ],
    axisBorder: { show: false },
    axisTicks: { show: false },
    labels: {
      style: {
        colors: "#6B7280",
        fontSize: "12px",
      },
    },
  },

  yaxis: {
    labels: {
      style: {
        colors: "#9CA3AF",
        fontSize: "12px",
      },
    },
  },

  grid: {
    borderColor: "#F1F5F9",
    strokeDashArray: 3,
    yaxis: { lines: { show: true } },
    xaxis: { lines: { show: false } },
  },

  tooltip: {
    theme: "light",
    style: {
      fontSize: "13px",
      fontFamily: "Outfit, sans-serif",
    },
    y: {
      formatter: (val: number) => `₹ ${val.toLocaleString()}`,
    },
  },
};




  const series = [
    {
      name: "Sales",
      data: [168, 385, 201, 298, 187, 195, 291, 110, 215, 390, 280, 112],
    },
  ];

  const [isOpen, setIsOpen] = useState(false);

  function toggleDropdown() {
    setIsOpen(!isOpen);
  }

  function closeDropdown() {
    setIsOpen(false);
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-5 pt-5 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6 sm:pt-6">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
          Monthly Sales
        </h3>

        <div className="relative inline-block">
          <button 
            className="dropdown-toggle rounded-lg p-1 hover:bg-gradient-to-r hover:from-pink-500 hover:via-orange-500 hover:to-yellow-500 hover:text-white transition"
            onClick={toggleDropdown}
          >
            <MoreDotIcon className="text-gray-400 dark:hover:text-gray-300 size-6" />
          </button>

          <Dropdown isOpen={isOpen} onClose={closeDropdown} className="w-40 p-2">
            <DropdownItem
              onItemClick={closeDropdown}
              className="flex w-full font-normal text-left text-gray-500 rounded-lg hover:bg-gradient-to-r hover:from-pink-500 hover:via-orange-500 hover:to-yellow-500 hover:text-white transition dark:text-gray-400"
            >
              View More
            </DropdownItem>

            <DropdownItem
              onItemClick={closeDropdown}
              className="flex w-full font-normal text-left text-gray-500 rounded-lg hover:bg-gradient-to-r hover:from-pink-500 hover:via-orange-500 hover:to-yellow-500 hover:text-white transition dark:text-gray-400"
            >
              Delete
            </DropdownItem>
          </Dropdown>
        </div>
      </div>

      {/* CHART */}
      <div className="max-w-full overflow-x-auto custom-scrollbar">
        <div className="-ml-5 min-w-[650px] xl:min-w-full pl-2">
          <Chart options={options} series={series} type="bar" height={180} />
        </div>
      </div>
    </div>
  );
}
