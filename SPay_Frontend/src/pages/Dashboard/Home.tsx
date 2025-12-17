import EcommerceMetrics from "../../components/ecommerce/EcommerceMetrics";
import MonthlySalesChart from "../../components/ecommerce/MonthlySalesChart";
import StatisticsChart from "../../components/ecommerce/StatisticsChart";
import MonthlyTarget from "../../components/ecommerce/MonthlyTarget";
import PageMeta from "../../components/common/PageMeta";
import { BoxCubeIcon, ListIcon, PageIcon, TableIcon, UserCircleIcon, DollarLineIcon } from "../../icons";

export default function Home() {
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
              cardValue="5"
              cardColor={"gray"}
            />
            <EcommerceMetrics
              cardIcon={BoxCubeIcon}
              cardTitle="Services"
              cardValue="4"
              cardColor={"error"}
            />
          </div>

          <MonthlySalesChart
            title="Sales"
            categories={[
              "Jan", "Feb", "Mar", "Apr", "May", "Jun",
              "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
            ]}
            series={[
              { name: "Sales", data: [168, 385, 201, 298, 187, 195, 291, 110, 215, 390, 280, 112] },
            ]} />
        </div>

        <div className="col-span-12 xl:col-span-5">
          <MonthlyTarget
            title="Today Earnings"
            progress={400000}
            services={32}
            producers={10}
          />

        </div>


      </div>
    </>
  );
}
