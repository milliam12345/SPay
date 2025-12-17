import { useState } from "react";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import MonthlySalesChart from "../../components/ecommerce/MonthlySalesChart";
import MonthlyTarget from "../../components/ecommerce/MonthlyTarget";
import PaymentPage from "../Payment/Payment";
import ProducerPage from "../Producer/Producer";
import ServicesPage from "../Services/Services";
import ComponentCard from "../../components/common/ComponentCard";
import { Button } from "../../components/ui/button";

type Category = "Producer" | "Service" | "Payment";

export default function Report() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("Payment");
  const [selectedStartDate, setSelectedStartDate] = useState("");
  const [selectedEndDate, setSelectedEndDate] = useState("");

  const [appliedCategory, setAppliedCategory] = useState<Category>("Payment");
  const [appliedStartDate, setAppliedStartDate] = useState("");
  const [appliedEndDate, setAppliedEndDate] = useState("");

  const handleFilter = () => {
    setAppliedCategory(selectedCategory);
    setAppliedStartDate(selectedStartDate);
    setAppliedEndDate(selectedEndDate);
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
                { name: "Sales", data: [168, 385, 201, 298, 187, 195, 291] },
              ]} />
          </div>

          <div className="col-span-12 xl:col-span-4">
            <MonthlyTarget
              title="Earnings"
              progress={400000}
              services={3}
              producers={10}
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
            <div className="w-full sm:w-auto">
              <Button onClick={handleFilter} className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white">
                Filter
              </Button>
            </div>
          </div>
        </div>

        <ComponentCard title={`${appliedCategory} Report`}>
          {renderTable()}
        </ComponentCard>

      </div>
    </>
  );
}