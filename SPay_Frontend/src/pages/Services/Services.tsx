import { useEffect, useState } from "react";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import ComponentCard from "../../components/common/ComponentCard";
import PageMeta from "../../components/common/PageMeta";
import BasicTableOne, { Column } from "../../components/tables/BasicTables/BasicTableOne";
import { Button } from "../../components/ui/button";
import { Services } from "../../types";
import Badge from "../../components/ui/badge/Badge";
import { useNavigate } from "react-router";
import servicesService from "../ServicesImpl/servicesService";

interface ServicesPageProps {
  hideActions?: boolean;
  hideAddButton?: boolean;
  startDate?: string;
  endDate?: string;
}

export default function ServicesPage({ hideActions, hideAddButton, startDate, endDate }: ServicesPageProps) {
  const navigate = useNavigate();
  const [data, setData] = useState<Services[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    setLoading(true);
    try {
      const services = await servicesService.getAllServices(); 
      setData(Array.isArray(services) ? services : []);
    } catch (error) {
      console.error("Error fetching services:", error); 
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredData = data.filter((service) =>
    service.names.toLowerCase().includes(searchTerm.toLowerCase())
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
    navigate("/services/add");
  };

  const handleEdit = (item: Services) => {
    navigate(`/services/edit/${item.id}`);
  };

  const handleDelete = async (item: Services) => {
    if (confirm("Are you sure?")) {
      try {
        await servicesService.deleteService(item.id);
        await fetchServices();
        if (paginatedData.length === 1 && currentPage > 1) {
          setCurrentPage(currentPage - 1);
        }
      } catch (error) {
        console.error("Error deleting service:", error);
      }
    }
  };

  const showingStart = (currentPage - 1) * itemsPerPage + 1;
  const showingEnd = Math.min(currentPage * itemsPerPage, filteredData.length);

  const columns: Column<Services>[] = [
    {
      header: "Service Name",
      accessorKey: "names",
      render: (item) => (
        <span className="block font-medium text-gray-800 text-theme-sm dark:text-white/90">
          {item.names}
        </span>
      ),
    },
    {
      header: "Price",
      accessorKey: "price",
      render: (item) => (
        <span className="text-gray-500 text-theme-sm dark:text-gray-400">
          {item.price.toLocaleString()}
        </span>
      ),
    },
    {
      header: "Status",
      accessorKey: "serviceStatus",
      render: (item) => (
        <Badge
          size="sm"
          color={item.serviceStatus ? "success" : "warning"}
        >
          {item.serviceStatus ? "Active" : "Inactive"}
        </Badge>
      ),
    },
  ];

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <PageMeta
        title="Services List | SPay"
        description="Services List page for SPay"
      />
      <PageBreadcrumb pageTitle="Services List" />
      <div className="space-y-6">
        <ComponentCard title="Services">
          {/* Controls Header in Page */}
          <div className="p-5 border-b border-gray-100 dark:border-white/[0.05] flex flex-col sm:flex-row gap-4 sm:gap-0 sm:justify-between sm:items-center">
            <div className="relative w-full sm:w-64">
              <input
                type="text"
                placeholder="Search by name..."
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
          {/* Table Component */}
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
          {/* Results Summary in Page */}
          <div className="p-5 text-gray-500 text-theme-xs dark:text-gray-400 text-center">
            Showing {showingStart} to {showingEnd} of {filteredData.length} results
          </div>
        </ComponentCard>
      </div>
    </>
  );
}