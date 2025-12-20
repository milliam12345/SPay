import { useState, useEffect } from "react";
import { useModal } from "../../hooks/useModal";
import { Modal } from "../ui/modal";
import Button from "../ui/button/Button";
import Input from "../form/input/InputField";
import Label from "../form/Label";
import locationService from "../../pages/ServicesImpl/locationService";
import { EProvinceState, EDistrictState, ESectorState, Location } from "../../types";

const PROVINCES: EProvinceState[] = [
    "KIGALI",
    "WESTERN",
    "EASTERN",
    "NORTHERN",
    "SOUTHERN"
];

interface UserAddressCardProps {
  location: Location;
  onUpdate: (location: Location) => Promise<void>;
}

export default function UserAddressCard({ location, onUpdate }: UserAddressCardProps) {
  const { isOpen, openModal, closeModal } = useModal();
  const [province, setProvince] = useState<EProvinceState>(location.provinceState || "");
  const [district, setDistrict] = useState<EDistrictState>(location.districtState || "");
  const [sector, setSector] = useState<ESectorState>(location.sectorState || "");
  const [cell, setCell] = useState(location.cell || "");
  const [village, setVillage] = useState(location.village || "");
  const [districts, setDistricts] = useState<EDistrictState[]>([]);
  const [sectors, setSectors] = useState<ESectorState[]>([]);
  const [editing, setEditing] = useState(false);
  const [loadingDistricts, setLoadingDistricts] = useState(false);
  const [loadingSectors, setLoadingSectors] = useState(false);

  const fetchDistricts = async (prov: EProvinceState) => {
    if (!prov) return;
    try {
      setLoadingDistricts(true);
      const response = await locationService.getDistrictsByProvince(prov);
      setDistricts(response || []);
    } catch (err) {
      console.error("Failed to fetch districts");
    } finally {
      setLoadingDistricts(false);
    }
  };

  const fetchSectors = async (dist: EDistrictState) => {
    if (!dist) return;
    try {
      setLoadingSectors(true);
      const response = await locationService.getSectorByDistrict(dist);
      setSectors(response || []);
    } catch (err) {
      console.error("Failed to fetch sectors");
    } finally {
      setLoadingSectors(false);
    }
  };

  useEffect(() => {
    setDistricts([]);
    setDistrict("");
    setSectors([]);
    setSector("");
  }, [province]);

  useEffect(() => {
    setSectors([]);
    setSector("");
  }, [district]);

  useEffect(() => {
    if (province) {
      fetchDistricts(province);
    }
  }, [province]);

  useEffect(() => {
    if (district) {
      fetchSectors(district);
    }
  }, [district]);

  useEffect(() => {
    if (province) {
      fetchDistricts(province);
    }
    if (district) {
      fetchSectors(district);
    }
  }, []);

  const handleSave = async () => {
    if (!province || !district || !sector || !cell || !village) return;
    setEditing(true);
    try {
      const updatedLocation: Location = {
        provinceState: province,
        districtState: district,
        sectorState: sector,
        cell,
        village
      };
      await onUpdate(updatedLocation);
      closeModal();
    } catch (err) {
      console.error("Failed to update location");
    } finally {
      setEditing(false);
    }
  };

  return (
    <>
      <div className="p-5 border border-gray-200 rounded-2xl dark:border-gray-800 lg:p-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h4 className="text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-6">
              Address
            </h4>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-7 2xl:gap-x-32">
              <div>
                <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                  Province
                </p>
                <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                  {location.provinceState}
                </p>
              </div>
              <div>
                <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                  District
                </p>
                <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                  {location.districtState}
                </p>
              </div>
              <div>
                <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                  Sector
                </p>
                <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                  {location.sectorState}
                </p>
              </div>
              <div>
                <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                  Cell
                </p>
                <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                  {location.cell}
                </p>
              </div>
              <div className="lg:col-span-2">
                <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                  Village
                </p>
                <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                  {location.village}
                </p>
              </div>
            </div>
          </div>
          <button
            onClick={openModal}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200 lg:inline-flex lg:w-auto"
          >
            <svg
              className="fill-current"
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M15.0911 2.78206C14.2125 1.90338 12.7878 1.90338 11.9092 2.78206L4.57524 10.116C4.26682 10.4244 4.0547 10.8158 3.96468 11.2426L3.31231 14.3352C3.25997 14.5833 3.33653 14.841 3.51583 15.0203C3.69512 15.1996 3.95286 15.2761 4.20096 15.2238L7.29355 14.5714C7.72031 14.4814 8.11172 14.2693 8.42013 13.9609L15.7541 6.62695C16.6327 5.74827 16.6327 4.32365 15.7541 3.44497L15.0911 2.78206ZM12.9698 3.84272C13.2627 3.54982 13.7376 3.54982 14.0305 3.84272L14.6934 4.50563C14.9863 4.79852 14.9863 5.2734 14.6934 5.56629L14.044 6.21573L12.3204 4.49215L12.9698 3.84272ZM11.2597 5.55281L5.6359 11.1766C5.53309 11.2794 5.46238 11.4099 5.43238 11.5522L5.01758 13.5185L6.98394 13.1037C7.1262 13.0737 7.25666 13.003 7.35947 12.9002L12.9833 7.27639L11.2597 5.55281Z"
                fill=""
              />
            </svg>
            Edit
          </button>
        </div>
      </div>
      <Modal isOpen={isOpen} onClose={closeModal} className="max-w-[700px] m-4">
        <div className="relative w-full p-4 overflow-y-auto bg-white no-scrollbar rounded-3xl dark:bg-gray-900 lg:p-11">
          <div className="px-2 pr-14">
            <h4 className="mb-2 text-2xl font-semibold text-gray-800 dark:text-white/90">
              Edit Address
            </h4>
            <p className="mb-6 text-sm text-gray-500 dark:text-gray-400 lg:mb-7">
              Update your location details.
            </p>
          </div>
          <form className="flex flex-col">
            <div className="px-2 overflow-y-auto custom-scrollbar">
              <div className="grid grid-cols-1 gap-x-6 gap-y-5 lg:grid-cols-2">
                <div>
                  <Label>Province</Label>
                  <div className="relative z-20 bg-transparent dark:bg-form-input">
                    <select
                      value={province}
                      onChange={(e) => setProvince(e.target.value as EProvinceState)}
                      className="relative z-20 w-full px-5 py-3 transition-all duration-300 bg-transparent border rounded-lg appearance-none outline-none border-gray-200 dark:border-gray-800 text-gray-800 dark:text-white/90 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:focus:border-blue-500"
                    >
                      <option value="">Select Province</option>
                      {PROVINCES.map((prov) => (
                        <option key={prov} value={prov}>{prov}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <Label>District</Label>
                  <div className="relative z-20 bg-transparent dark:bg-form-input">
                    <select
                      value={district}
                      onChange={(e) => setDistrict(e.target.value as EDistrictState)}
                      disabled={loadingDistricts || !province || districts.length === 0}
                      className="relative z-20 w-full px-5 py-3 transition-all duration-300 bg-transparent border rounded-lg appearance-none outline-none border-gray-200 dark:border-gray-800 text-gray-800 dark:text-white/90 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:focus:border-blue-500 disabled:opacity-50"
                    >
                      <option value="">Select District</option>
                      {districts.map((dist) => (
                        <option key={dist} value={dist}>{dist}</option>
                      ))}
                    </select>
                  </div>
                  {loadingDistricts && <p className="text-blue-500 text-xs mt-1">Loading districts...</p>}
                </div>
                <div>
                  <Label>Sector</Label>
                  <div className="relative z-20 bg-transparent dark:bg-form-input">
                    <select
                      value={sector}
                      onChange={(e) => setSector(e.target.value as ESectorState)}
                      disabled={loadingSectors || !district || sectors.length === 0}
                      className="relative z-20 w-full px-5 py-3 transition-all duration-300 bg-transparent border rounded-lg appearance-none outline-none border-gray-200 dark:border-gray-800 text-gray-800 dark:text-white/90 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:focus:border-blue-500 disabled:opacity-50"
                    >
                      <option value="">Select Sector</option>
                      {sectors.map((sec) => (
                        <option key={sec} value={sec}>{sec}</option>
                      ))}
                    </select>
                  </div>
                  {loadingSectors && <p className="text-blue-500 text-xs mt-1">Loading sectors...</p>}
                </div>
                <div>
                  <Label>Cell</Label>
                  <Input 
                    type="text" 
                    value={cell}
                    onChange={(e) => setCell(e.target.value)}
                  />
                </div>
                <div className="lg:col-span-2">
                  <Label>Village</Label>
                  <Input 
                    type="text" 
                    value={village}
                    onChange={(e) => setVillage(e.target.value)}
                  />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3 px-2 mt-6 lg:justify-end">
              <Button size="sm" variant="outline" onClick={closeModal}>
                Close
              </Button>
              <Button size="sm" onClick={handleSave} disabled={editing}>
                {editing ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </form>
        </div>
      </Modal>
    </>
  );
}