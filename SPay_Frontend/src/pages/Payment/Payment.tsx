import { useState, useEffect } from "react";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import ComponentCard from "../../components/common/ComponentCard";
import PageMeta from "../../components/common/PageMeta";
import BasicTableOne, { Column } from "../../components/tables/BasicTables/BasicTableOne";
import { Button } from "../../components/ui/button";
import { Payment } from "../../types";
import Badge from "../../components/ui/badge/Badge";
import { useNavigate } from "react-router";
import paymentService from "../ServicesImpl/paymentService";
import producerService from "../ServicesImpl/producerService";  

interface PaymentPageProps {
  hideActions?: boolean;
  hideAddButton?: boolean;
  startDate?: string;
  endDate?: string;
}

export default function PaymentPage({ hideActions, hideAddButton, startDate, endDate }: PaymentPageProps) {
  const navigate = useNavigate();
  const [data, setData] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await paymentService.getAllPayments();
      setData(response.content || []);
    } catch (err) {
      setError("Failed to fetch payments");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredData = data.filter((item) => {
    const matchesSearch =
      item.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.clientPhoneNumber.includes(searchTerm);
    let matchesDate = true;
    if (startDate) {
      matchesDate = matchesDate && new Date(item.paymentDate) >= new Date(startDate);
    }
    if (endDate) {
      matchesDate = matchesDate && new Date(item.paymentDate) <= new Date(endDate);
    }
    return matchesSearch && matchesDate;
  });

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleItemsPerPageChange = (newValue: number) => {
    setItemsPerPage(newValue);
    setCurrentPage(1);
  };

  const handleAdd = () => {
    navigate("/payment/add");
  };

  const handleEdit = (item: Payment) => {
    navigate(`/payment/edit/${item.id}`);
  };

  const handleDelete = async (item: Payment) => {
    if (confirm("Are you sure?")) {
      try {
        await paymentService.deletePayment(item.id);
        setData(data.filter((d) => d.id !== item.id));
      } catch (err) {
        alert("Failed to delete payment");
        console.error(err);
      }
    }
  };

  const showingStart = (currentPage - 1) * itemsPerPage + 1;
  const showingEnd = Math.min(currentPage * itemsPerPage, filteredData.length);

  const columns: Column<Payment>[] = [
    {
      header: "Client",
      render: (item) => (
        <div>
          <span className="block font-medium text-gray-800 text-theme-sm dark:text-white/90">
            {item.clientName}
          </span>
          <span className="block text-gray-500 text-theme-xs dark:text-gray-400">
            {item.clientPhoneNumber}
          </span>
        </div>
      ),
    },
    {
      header: "Service",
      render: (item) => (
        <span className="text-gray-500 text-theme-sm dark:text-gray-400">
          {item.services?.names}
        </span>
      ),
    },
    {
      header: "Nbr Services",
      render: (item) => (
        <span className="text-gray-500 text-theme-sm dark:text-gray-400">
          {item.nbrServices}
        </span>
      ),
    },
    {
      header: "Amount",
      accessorKey: "amount",
      render: (item) => (
        <span className="text-gray-500 text-theme-sm dark:text-gray-400">
          {item.amount.toLocaleString()}
        </span>
      ),
    },
    {
      header: "Status",
      accessorKey: "paymentStatus",
      render: (item) => (
        <Badge
          size="sm"
          color={
            item.paymentStatus === "PAID"
              ? "success"
              : item.paymentStatus === "UNPAID"
                ? "warning"
                : "error"
          }
        >
          {item.paymentStatus}
        </Badge>
      ),
    },
    {
      header: "Date",
      accessorKey: "paymentDate",
      render: (item) => (
        <span className="text-gray-500 text-theme-sm dark:text-gray-400">
          {item.paymentDate}
        </span>
      ),
    },
  ];

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <>
      <PageMeta
        title="Payment List | SPay"
        description="Payment List page for SPay"
      />
      <PageBreadcrumb pageTitle="Payment List" />
      <div className="space-y-6">
        <ComponentCard title="Payments">
          <div className="p-5 border-b border-gray-100 dark:border-white/[0.05] flex flex-col sm:flex-row gap-4 sm:gap-0 sm:justify-between sm:items-center">
            <div className="relative w-full sm:w-64">
              <input
                type="text"
                placeholder="Search Client..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full px-4 py-2 pl-10 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-white/[0.03] dark:border-white/[0.05] dark:text-white"
              />
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                🔍
              </span>
            </div>
            <div className="flex items-center gap-4 flex-wrap">
              {!hideAddButton && (
                <Button
                  onClick={handleAdd}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Add New
                </Button>
              )}
            </div>
          </div>
          <BasicTableOne
            data={paginatedData}
            columns={columns}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            onEdit={hideActions ? undefined : handleEdit}
            onDelete={hideActions ? undefined : handleDelete}
            itemsPerPage={itemsPerPage}
            onItemsPerPageChange={handleItemsPerPageChange}
          />
          <div className="p-5 text-gray-500 text-theme-xs dark:text-gray-400 text-center">
            Showing {showingStart} to {showingEnd} of {filteredData.length} results
          </div>
        </ComponentCard>
      </div>
    </>
  );
}