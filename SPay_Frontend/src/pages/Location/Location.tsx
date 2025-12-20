import { useState, useEffect } from "react";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import ComponentCard from "../../components/common/ComponentCard";
import PageMeta from "../../components/common/PageMeta";
import BasicTableOne, { Column } from "../../components/tables/BasicTables/BasicTableOne";
import { Button } from "../../components/ui/button";
import { Location } from "../../types";
import { useNavigate } from "react-router";
import locationService from "../ServicesImpl/locationService";

export default function LocationPage() {
  const navigate = useNavigate();
  const [data, setData] = useState<Location[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  useEffect(() => {
    fetchLocations();
  }, []);

  const fetchLocations = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await locationService.getAllLocations();
      setData(response || []);
    } catch (err) {
      setError("Failed to fetch locations");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredData = data.filter((item) =>
    item.provinceState.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.districtState.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.sectorState.toLowerCase().includes(searchTerm.toLowerCase())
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
    navigate("/location/add");
  };

  const handleEdit = (item: Location) => {
    navigate(`/location/edit/${item.id}`);
  };

  const handleDelete = async (item: Location) => {
    if (confirm("Are you sure?")) {
      try {
        await locationService.deleteLocation(item.id!.toString());
        setData(data.filter((d) => d.id !== item.id));
      } catch (err) {
        alert("Failed to delete location");
        console.error(err);
      }
    }
  };

  const showingStart = (currentPage - 1) * itemsPerPage + 1;
  const showingEnd = Math.min(currentPage * itemsPerPage, filteredData.length);

  const columns: Column<Location>[] = [
    {
      header: "Province",
      accessorKey: "provinceState",
      render: (item) => (
        <span className="text-gray-500 text-theme-sm dark:text-gray-400">
          {item.provinceState}
        </span>
      ),
    },
    {
      header: "District",
      accessorKey: "districtState",
      render: (item) => (
        <span className="text-gray-500 text-theme-sm dark:text-gray-400">
          {item.districtState}
        </span>
      ),
    },
    {
      header: "Sector",
      accessorKey: "sectorState",
      render: (item) => (
        <span className="text-gray-500 text-theme-sm dark:text-gray-400">
          {item.sectorState}
        </span>
      ),
    },
    {
      header: "Cell",
      accessorKey: "cell",
      render: (item) => (
        <span className="text-gray-500 text-theme-sm dark:text-gray-400">
          {item.cell}
        </span>
      ),
    },
    {
      header: "Village",
      accessorKey: "village",
      render: (item) => (
        <span className="text-gray-500 text-theme-sm dark:text-gray-400">
          {item.village}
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
        title="Location List | SPay"
        description="Location List page for SPay"
      />
      <PageBreadcrumb pageTitle="Location List" />
      <div className="space-y-6">
        <ComponentCard title="Locations">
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
              <Button
                onClick={handleAdd}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Add New
              </Button>
            </div>
          </div>
          <BasicTableOne
            data={paginatedData}
            columns={columns}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            onEdit={handleEdit}
            onDelete={handleDelete}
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