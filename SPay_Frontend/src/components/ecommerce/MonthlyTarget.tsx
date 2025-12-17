import Chart from "react-apexcharts";
import { ApexOptions } from "apexcharts";

type Props = {
  title?: string;
  progress: number;      // money collected
  services: number;
  producers: number;
};

export default function MonthlyTarget({
  title = "Today Sales",
  progress,
  services,
  producers,
}: Props) {
  const series = [100]; // Full radial bar, we don't show % anymore

  const options: ApexOptions = {
    colors: ["#465FFF"],
    chart: {
      fontFamily: "Outfit, sans-serif",
      type: "radialBar",
      height: 330,
      sparkline: { enabled: true },
    },
    plotOptions: {
      radialBar: {
        startAngle: -85,
        endAngle: 85,
        hollow: { size: "80%" },
        track: {
          background: "#E4E7EC",
          strokeWidth: "100%",
          margin: 5,
        },
        dataLabels: {
          name: { show: false },
          value: {
            fontSize: "28px",
            fontWeight: "700",
            offsetY: -40,
            color: "#1D2939",
            formatter: () => `${progress.toLocaleString()} RWF`,
          },
        },
      },
    },
    stroke: {
      lineCap: "round",
    },
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-gray-100 dark:border-gray-800 dark:bg-white/[0.03]">
      <div className="px-5 pt-5 bg-white shadow-default rounded-2xl pb-11 dark:bg-gray-900 sm:px-6 sm:pt-6">
        <div className="flex justify-between">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
            {title}
          </h3>
        </div>

        <div className="relative">
          <div className="max-h-[330px]">
            <Chart options={options} series={series} type="radialBar" height={330} />
          </div>
        </div>
      </div>

      {/* BOTTOM SECTION — Services and Producers */}
      <div className="flex items-center justify-center gap-10 px-6 py-4 sm:gap-16 sm:py-6">
        <div>
          <p className="mb-1 text-center text-gray-500 text-sm">Services</p>
          <p className="text-xl font-bold text-gray-900 dark:text-white/90">
            {services}
          </p>
        </div>

        <div className="w-px bg-gray-300 h-8 dark:bg-gray-700"></div>

        <div>
          <p className="mb-1 text-center text-gray-500 text-sm">Producers</p>
          <p className="text-xl font-bold text-gray-900 dark:text-white/90">
            {producers}
          </p>
        </div>
      </div>
    </div>
  );
}
