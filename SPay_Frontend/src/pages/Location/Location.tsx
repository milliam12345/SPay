import { useState } from "react";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import ComponentCard from "../../components/common/ComponentCard";
import PageMeta from "../../components/common/PageMeta";
import BasicTableOne, { Column } from "../../components/tables/BasicTables/BasicTableOne";
import { Button } from "../../components/ui/button";
import { Location } from "../../types";
import { useNavigate } from "react-router";

const initialLocationData: Location[] = [
  {
    id: 1,
    provinceState: "Kigali",
    districtState: "Gasabo",
    sectorState: "Kacyiru",
    cell: "Kamatamu",
    village: "Kanserege"
  },
  {
    id: 2,
    provinceState: "North",
    districtState: "Musanze",
    sectorState: "Muhoza",
    cell: "Kigombe",
    village: "Ruhengeri"
  },
];

export default function LocationPage() {
  const navigate = useNavigate();
  const [data, setData] = useState<Location[]>(initialLocationData);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  const filteredData = data.filter((item) =>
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

  const handleDelete = (item: Location) => {
    if (confirm("Are you sure?")) {
      setData(data.filter((d) => d.id !== item.id));
    }
  };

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
            {/* Search and Add buttons omitted for brevity in this step but logically similar */}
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
            </div>
            <Button
              onClick={handleAdd}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Add New
            </Button>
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
        </ComponentCard>
      </div>
    </>
  );
}