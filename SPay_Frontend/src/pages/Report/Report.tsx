import { useState, useEffect, useRef } from "react";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import MonthlySalesChart from "../../components/ecommerce/MonthlySalesChart";
import MonthlyTarget from "../../components/ecommerce/MonthlyTarget";
import PaymentPage from "../Payment/Payment";
import ProducerPage from "../Producer/Producer";
import ServicesPage from "../Services/Services";
import ComponentCard from "../../components/common/ComponentCard";
import { Button } from "../../components/ui/button";
import reportService from "../ServicesImpl/reportService";
import { Services, Producer } from "../../types";
import html2pdf from 'html2pdf.js';

type Category = "Producer" | "Service" | "Payment";

const getWeekAgo = (): string => {
  const d = new Date();
  d.setDate(d.getDate() - 6); // 7-day range
  return d.toISOString().split('T')[0];
};

const getToday = (): string => {
  return new Date().toISOString().split('T')[0];
};

export default function Report() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("Payment");
  const [selectedStartDate, setSelectedStartDate] = useState(getWeekAgo());
  const [selectedEndDate, setSelectedEndDate] = useState(getToday());
  const [appliedCategory, setAppliedCategory] = useState<Category>("Payment");
  const [appliedStartDate, setAppliedStartDate] = useState(getWeekAgo());
  const [appliedEndDate, setAppliedEndDate] = useState(getToday());
  const [earnings, setEarnings] = useState(0);
  const [servicesCount, setServicesCount] = useState(0);
  const [producersCount, setProducersCount] = useState(0);
  const [salesData, setSalesData] = useState<number[]>([]);
  const [chartCategories, setChartCategories] = useState([
    "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday",
  ]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const reportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchReportData = async () => {
      if (!appliedStartDate || !appliedEndDate) {
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        setError(null);
        const [salesRes, amountRes, serviceRes, producerRes] = await Promise.all([
          reportService.sumSalesByDateRange(appliedStartDate, appliedEndDate),
          reportService.sumAmountByDateRange(appliedStartDate, appliedEndDate),
          reportService.findServiceReportDate(appliedStartDate, appliedEndDate),
          reportService.findProducerReportDate(appliedStartDate, appliedEndDate),
        ]);

        // Handle sales data and dynamic categories
        let newSalesData: number[] = [];
        let newCategories: string[] = [];
        if (Array.isArray(salesRes) && salesRes.length > 0) {
          newCategories = salesRes
            .filter((item: any[]) => item && item.length >= 2 && item[0])
            .map((item: any[]) => {
              // item[0] is likely a Date object or string from FUNCTION('DATE', ...)
              const date = new Date(item[0]);
              return date.toLocaleDateString('en-US', { weekday: 'long' });
            });
          newSalesData = salesRes
            .filter((item: any[]) => item && item.length >= 2)
            .map((item: any[]) => Number(item[1]) || 0);
        }
        // Fallback if no data
        if (newCategories.length === 0) {
          newCategories = chartCategories;
          newSalesData = new Array(7).fill(0);
        }
        setSalesData(newSalesData);
        setChartCategories(newCategories);

        // Handle earnings
        setEarnings(Number(amountRes) || 0);

        // Handle counts
        setServicesCount(Array.isArray(serviceRes) ? serviceRes.length : 0);
        setProducersCount(Array.isArray(producerRes) ? producerRes.length : 0);
      } catch (err) {
        console.error("Error fetching report data:", err);
        setError("Failed to load report data. Please check the date range and try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchReportData();
  }, [appliedStartDate, appliedEndDate]);

  const handleFilter = () => {
    if (selectedStartDate > selectedEndDate) {
      setError("Start date must be before end date.");
      return;
    }
    setAppliedCategory(selectedCategory);
    setAppliedStartDate(selectedStartDate);
    setAppliedEndDate(selectedEndDate);
    setError(null);
  };

  const handleDownloadPDF = () => {
    if (reportRef.current && appliedStartDate && appliedEndDate) {
      const opt = {
        margin: 1,
        filename: `${appliedCategory}_Report_${appliedStartDate}_to_${appliedEndDate}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
      };
      html2pdf().set(opt).from(reportRef.current).save();
    }
  };

  const renderTable = () => {
    const props = { hideActions: true, hideAddButton: true, startDate: appliedStartDate, endDate: appliedEndDate };
    switch (appliedCategory) {
      case "Producer":
        return <ProducerPage {...props} />;
      case "Service":
        return <ServicesPage {...props} />;
      case "Payment":
        return <PaymentPage {...props} />;
      default:
        return <PaymentPage {...props} />;
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64">Loading...</div>;
  }

  if (error) {
    return <div className="flex items-center justify-center h-64 text-red-500">{error}</div>;
  }

  return (
    <>
      <PageMeta
        title="Report | SPay"
        description="Report Dashboard"
      />
      <PageBreadcrumb pageTitle="Report" />
      <div className="space-y-6">
        <div className="grid grid-cols-12 gap-4 md:gap-6 2xl:gap-7.5">
          <div className="col-span-12 xl:col-span-8">
            <MonthlySalesChart
              title="Sales"
              categories={chartCategories}
              series={[
                { name: "Sales", data: salesData },
              ]}
            />
          </div>
          <div className="col-span-12 xl:col-span-4">
            <MonthlyTarget
              title="Earnings"
              progress={earnings}
              services={servicesCount}
              producers={producersCount}
            />
          </div>
        </div>
        {/* Filter Panel */}
        <div className="p-5 bg-white border border-gray-200 rounded-2xl dark:bg-white/[0.03] dark:border-white/[0.05]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
            <div className="flex flex-col gap-1 w-full sm:w-1/4">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Category</label>
              <div className="relative">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value as Category)}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-white/[0.03] dark:border-white/[0.05] dark:text-white appearance-none"
                >
                  <option value="Producer">Producer</option>
                  <option value="Service">Service</option>
                  <option value="Payment">Payment</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                  <svg className="w-4 h-4 text-gray-500 fill-current" viewBox="0 0 20 20">
                    <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" fillRule="evenodd"></path>
                  </svg>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-1 w-full sm:w-1/4">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Start Date</label>
              <input
                type="date"
                value={selectedStartDate}
                onChange={(e) => setSelectedStartDate(e.target.value)}
                max={selectedEndDate || getToday()}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-white/[0.03] dark:border-white/[0.05] dark:text-white"
              />
            </div>
            <div className="flex flex-col gap-1 w-full sm:w-1/4">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">End Date</label>
              <input
                type="date"
                value={selectedEndDate}
                onChange={(e) => setSelectedEndDate(e.target.value)}
                min={selectedStartDate || getWeekAgo()}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-white/[0.03] dark:border-white/[0.05] dark:text-white"
              />
            </div>
            <div className="flex gap-2 w-full sm:w-auto">
              <Button onClick={handleFilter} className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white">
                Filter
              </Button>
              <Button
                onClick={handleDownloadPDF}
                className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white"
                disabled={!appliedStartDate || !appliedEndDate}
              >
                Download PDF
              </Button>
            </div>
          </div>
          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
        </div>
        <div ref={reportRef}>
          <ComponentCard title={`${appliedCategory} Report (${appliedStartDate} to ${appliedEndDate})`}>
            {renderTable()}
          </ComponentCard>
        </div>
      </div>
    </>
  );
}