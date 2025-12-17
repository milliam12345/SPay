import { useState } from "react";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import ComponentCard from "../../components/common/ComponentCard";
import PageMeta from "../../components/common/PageMeta";
import BasicTableOne, { Column } from "../../components/tables/BasicTables/BasicTableOne";
import { Button } from "../../components/ui/button";
import { Producer } from "../../types";
import { useNavigate } from "react-router";

const initialProducerData: Producer[] = [
  {
    id: 1,
    names: "John Doe",
    email: "john@example.com",
    phoneNumber: "0788888888",
    services: [
      { id: 1, names: "Service 1", price: 100, serviceStatus: true },
      { id: 2, names: "Service 2", price: 200, serviceStatus: false }
    ],
  },
  {
    id: 2,
    names: "Jane Smith",
    email: "jane@example.com",
    phoneNumber: "0788888881",
    services: [
      { id: 1, names: "Service A", price: 100, serviceStatus: true },
    ],
  },
];

interface ProducerPageProps {
  hideActions?: boolean;
  hideAddButton?: boolean;
  startDate?: string;
  endDate?: string;
}

export default function ProducerPage({ hideActions, hideAddButton, startDate, endDate }: ProducerPageProps) {
  const navigate = useNavigate();
  const [data, setData] = useState<Producer[]>(initialProducerData);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  const filteredData = data.filter((item) =>
    item.names.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
    navigate("/producer/add");
  };

  const handleEdit = (item: Producer) => {
    navigate(`/producer/edit/${item.id}`);
  };

  const handleDelete = (item: Producer) => {
    if (confirm("Are you sure?")) {
      setData(data.filter((d) => d.id !== item.id));
    }
  };

  const showingStart = (currentPage - 1) * itemsPerPage + 1;
  const showingEnd = Math.min(currentPage * itemsPerPage, filteredData.length);

  const columns: Column<Producer>[] = [
    {
      header: "Producer Name",
      accessorKey: "names",
      render: (item) => (
        <span className="block font-medium text-gray-800 text-theme-sm dark:text-white/90">
          {item.names}
        </span>
      ),
    },
    {
      header: "Email",
      accessorKey: "email",
      render: (item) => (
        <span className="text-gray-500 text-theme-sm dark:text-gray-400">
          {item.email}
        </span>
      ),
    },
    {
      header: "Phone",
      accessorKey: "phoneNumber",
      render: (item) => (
        <span className="text-gray-500 text-theme-sm dark:text-gray-400">
          {item.phoneNumber}
        </span>
      ),
    },
    {
      header: "Services Count",
      render: (item) => (
        <span className="text-gray-500 text-theme-sm dark:text-gray-400">
          {item.services?.length || 0}
        </span>
      )
    }
  ];

  return (
    <>
      <PageMeta
        title="Producer List | SPay"
        description="Producer List page for SPay"
      />
      <PageBreadcrumb pageTitle="Producer List" />
      <div className="space-y-6">
        <ComponentCard title="Producers">
          <div className="p-5 border-b border-gray-100 dark:border-white/[0.05] flex flex-col sm:flex-row gap-4 sm:gap-0 sm:justify-between sm:items-center">
            <div className="relative w-full sm:w-64">
              <input
                type="text"
                placeholder="Search..."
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
