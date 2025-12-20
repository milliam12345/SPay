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
import html2pdf from 'html2pdf.js'; // Assuming html2pdf.js is installed: npm install html2pdf.js

type Category = "Producer" | "Service" | "Payment";

export default function Report() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("Payment");
  const [selectedStartDate, setSelectedStartDate] = useState("");
  const [selectedEndDate, setSelectedEndDate] = useState("");
  const [appliedCategory, setAppliedCategory] = useState<Category>("Payment");
  const [appliedStartDate, setAppliedStartDate] = useState("");
  const [appliedEndDate, setAppliedEndDate] = useState("");
  const [earnings, setEarnings] = useState(400000);
  const [servicesCount, setServicesCount] = useState(3);
  const [producersCount, setProducersCount] = useState(10);
  const [salesData, setSalesData] = useState([168, 385, 201, 298, 187, 195, 291]);
  const [loading, setLoading] = useState(false);
  const reportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchReportData = async () => {
      if (!appliedStartDate || !appliedEndDate) {
        return; // Skip fetch if no dates applied, keep initial values
      }

      try {
        setLoading(true);
        const start = new Date(appliedStartDate);
        const end = new Date(appliedEndDate);
        const [salesRes, amountRes, serviceRes, producerRes] = await Promise.all([
          reportService.sumSalesByDateRange(start, end),
          reportService.sumAmountByDateRange(start, end),
          reportService.findServiceReportDate(start, end),
          reportService.findProducerReportDate(start, end),
        ]);

        // Assuming sumSalesByDateRange returns List<Object[]> like [[date, amount], ...]
        setSalesData(salesRes.map((item: any[]) => Number(item[1] || 0)));

        // Assuming sumAmountByDateRange returns double
        setEarnings(amountRes || 0);

        // Assuming findServiceReportDate returns List<Object[]> grouped by service, length = unique services
        setServicesCount(serviceRes?.length || 0);

        // Assuming findProducerReportDate returns List<Object[]> grouped by producer, length = unique producers
        setProducersCount(producerRes?.length || 0);
      } catch (error) {
        console.error("Error fetching report data:", error);
        // Keep current values on error
      } finally {
        setLoading(false);
      }
    };

    fetchReportData();
  }, [appliedStartDate, appliedEndDate]);

  const handleFilter = () => {
    setAppliedCategory(selectedCategory);
    setAppliedStartDate(selectedStartDate);
    setAppliedEndDate(selectedEndDate);
  };

  const handleDownloadPDF = () => {
    if (reportRef.current) {
      const opt = {
        margin: 1,
        filename: `${appliedCategory}_Report_${new Date().toISOString().split('T')[0]}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
      };
      html2pdf().set(opt).from(reportRef.current).save();
    }
  };

  const renderTable = () => {
    switch (appliedCategory) {
      case "Producer":
        return <ProducerPage hideActions hideAddButton startDate={appliedStartDate} endDate={appliedEndDate} />;
      case "Service":
        return <ServicesPage hideActions hideAddButton startDate={appliedStartDate} endDate={appliedEndDate} />;
      case "Payment":
        return <PaymentPage hideActions hideAddButton startDate={appliedStartDate} endDate={appliedEndDate} />;
      default:
        return <PaymentPage hideActions hideAddButton startDate={appliedStartDate} endDate={appliedEndDate} />;
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64">Loading...</div>;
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
              categories={[
                "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday",
              ]}
              series={[
                { name: "Sales", data: salesData },
              ]} />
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
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-white/[0.03] dark:border-white/[0.05] dark:text-white"
              />
            </div>
            <div className="flex flex-col gap-1 w-full sm:w-1/4">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">End Date</label>
              <input
                type="date"
                value={selectedEndDate}
                onChange={(e) => setSelectedEndDate(e.target.value)}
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
        </div>
        <div ref={reportRef}>
          <ComponentCard title={`${appliedCategory} Report`}>
            {renderTable()}
          </ComponentCard>
        </div>
      </div>
    </>
  );
}