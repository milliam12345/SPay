import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import ComponentCard from "../../components/common/ComponentCard";
import Input from "../../components/form/input/InputField";
import Label from "../../components/form/Label";
import Button from "../../components/ui/button/Button";
import locationService from "../ServicesImpl/locationService";
import { EProvinceState, EDistrictState, ESectorState, Location } from "../../types";

const PROVINCES: EProvinceState[] = [
    "KIGALI",
    "WESTERN",
    "EASTERN",
    "NORTHERN",
    "SOUTHERN"
];

export default function EditLocation() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [province, setProvince] = useState<EProvinceState>("");
  const [district, setDistrict] = useState<EDistrictState>("");
  const [sector, setSector] = useState<ESectorState>("");
  const [cell, setCell] = useState("");
  const [village, setVillage] = useState("");
  const [districts, setDistricts] = useState<EDistrictState[]>([]);
  const [sectors, setSectors] = useState<ESectorState[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadingDistricts, setLoadingDistricts] = useState(false);
  const [loadingSectors, setLoadingSectors] = useState(false);

  useEffect(() => {
    if (id) {
      fetchLocation();
    }
  }, [id]);

  const fetchLocation = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await locationService.getLocationById(id!);
      if (response) {
        setProvince(response.provinceState || "");
        setDistrict(response.districtState || "");
        setSector(response.sectorState || "");
        setCell(response.cell || "");
        setVillage(response.village || ""); 

        if (response.provinceState) {
          await fetchDistricts(response.provinceState); 
          if (response.districtState && !districts.includes(response.districtState)) { 
          }
        }
      }
    } catch (err) {
      setError("Failed to fetch location");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setDistrict("");
    setDistricts([]);
    setSector("");
    setSectors([]);
  }, [province]);

  useEffect(() => {
    setSector("");
    setSectors([]);
  }, [district]);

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
    if (province) {
      fetchDistricts(province);
    }
  }, [province]);

  useEffect(() => {
    if (district) {
      fetchSectors(district);
    }
  }, [district]);

  const handleSave = async () => {
    if (!province || !district || !sector) {
      setError("Province, District, and Sector are required");
      return;
    }
    try {
      setSaving(true);
      setError(null);
      setSaved(false);
      const locationData = { provinceState: province, districtState: district, sectorState: sector, cell, village };
      await locationService.updateLocation(id!, locationData);
      setSaved(true);
      setTimeout(() => navigate("/location"), 1500);
    } catch (err) {
      setError("Failed to update location");
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const isFormValid = province !== "" && district !== "" && sector !== "";

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <PageMeta
        title="Edit Location | SPay"
        description="Edit location"
      />
      <PageBreadcrumb pageTitle="Edit Location" />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="space-y-6">
          <ComponentCard
            title="Edit Location"
            desc={`Editing location ID: ${id}`}
          >
            {error && <p className="text-red-600 text-sm mb-4">{error}</p>}
            <div className="space-y-5 sm:space-y-6">
              <div>
                <Label>Province</Label>
                <div className="relative z-20 bg-transparent dark:bg-form-input">
                  <select
                    value={province}
                    onChange={(e) => {
                      const val = e.target.value as EProvinceState;
                      setProvince(val);
                      setSaved(false);
                      setError(null);
                    }}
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
                    onChange={(e) => {
                      const val = e.target.value as EDistrictState;
                      setDistrict(val);
                      setSaved(false);
                      setError(null);
                    }}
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
                    onChange={(e) => {
                      const val = e.target.value as ESectorState;
                      setSector(val);
                      setSaved(false);
                      setError(null);
                    }}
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
                  onChange={(e) => {
                    setCell(e.target.value);
                    setSaved(false);
                    setError(null);
                  }}
                  placeholder="Enter cell"
                />
              </div>
              <div>
                <Label>Village</Label>
                <Input
                  type="text"
                  value={village}
                  onChange={(e) => {
                    setVillage(e.target.value);
                    setSaved(false);
                    setError(null);
                  }}
                  placeholder="Enter village"
                />
              </div>
              <div className="pt-4">
                <Button
                  onClick={handleSave}
                  disabled={!isFormValid || saving}
                  variant="primary"
                  size="md"
                  fullWidth
                >
                  {saving ? "Saving..." : "Update Location"}
                </Button>
                {saved && (
                  <p className="text-green-600 text-sm mt-2">
                    Location updated successfully!
                  </p>
                )}
                <Button
                  onClick={() => navigate("/location")}
                  variant="outline"
                  size="md"
                  fullWidth
                  className="mt-2"
                  disabled={saving}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </ComponentCard>
        </div>
      </div>
    </div>
  );
}