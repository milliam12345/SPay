import React, { useState, useEffect } from "react";
import EcommerceMetrics from "../../components/ecommerce/EcommerceMetrics";
import MonthlySalesChart from "../../components/ecommerce/MonthlySalesChart";
import StatisticsChart from "../../components/ecommerce/StatisticsChart";
import MonthlyTarget from "../../components/ecommerce/MonthlyTarget";
import PageMeta from "../../components/common/PageMeta";
import { BoxCubeIcon, ListIcon, PageIcon, TableIcon, UserCircleIcon, DollarLineIcon } from "../../icons";
import dashboardService from "../ServicesImpl/dashboardService";

export default function Home() {
  const [servicesCount, setServicesCount] = useState(0);
  const [producersCount, setProducersCount] = useState(0);
  const [todayEarnings, setTodayEarnings] = useState(0);
  const [weeklySalesData, setWeeklySalesData] = useState([168, 385, 201, 298, 187, 195, 291]); // Fallback to hardcoded
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError(null);
        const [servicesRes, producersRes, paymentRes, salesRes] = await Promise.all([
          dashboardService.countServices(),
          dashboardService.countProducer(),
          dashboardService.countPayment(),
          dashboardService.sumSalesByWeek()
        ]);

        // Ensure responses are numbers where expected
        setServicesCount(Number(servicesRes) || 0);
        setProducersCount(Number(producersRes) || 0);
        setTodayEarnings(Number(paymentRes) || 0);

        // Safely map weekly sales data
        let mappedSales = weeklySalesData; // fallback
        if (Array.isArray(salesRes)) {
          mappedSales = salesRes
            .filter((item: any) => Array.isArray(item) && item.length > 1)
            .map((item: any[]) => Number(item[1]) || 0);
          // Pad or truncate to match categories length if needed
          const targetLength = 7;
          if (mappedSales.length !== targetLength) {
            mappedSales = mappedSales.slice(0, targetLength).concat(
              new Array(targetLength - mappedSales.length).fill(0)
            );
          }
        }
        setWeeklySalesData(mappedSales);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
        setError("Failed to load dashboard data. Using fallback values.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return <div className="flex items-center justify-center h-64">Loading...</div>;
  }

  if (error) {
    return <div className="text-red-500 p-4">{error}</div>;
  }

  return (
    <>
      <PageMeta
        title="React.js Ecommerce Dashboard | TailAdmin - React.js Admin Dashboard Template"
        description="This is React.js Ecommerce Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
      />
      <div className="grid grid-cols-12 gap-4 md:gap-6">
        <div className="col-span-12 space-y-6 xl:col-span-7">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6">
            <EcommerceMetrics
              cardIcon={DollarLineIcon}
              cardTitle="Service"
              cardValue={servicesCount.toString()}
              cardColor={"gray"}
            />
            <EcommerceMetrics
              cardIcon={BoxCubeIcon}
              cardTitle="Producer"
              cardValue={producersCount.toString()}
              cardColor={"error"}
            />
          </div>
          <MonthlySalesChart
            title="Sales"
            categories={[
              "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday",
            ]}
            series={[
              { name: "Sales", data: weeklySalesData },
            ]}
          />
        </div>
        <div className="col-span-12 xl:col-span-5">
          <MonthlyTarget
            title="Today Earnings"
            progress={todayEarnings}
            services={servicesCount}
            producers={producersCount}
          />
        </div>
      </div>
    </>
  );
}