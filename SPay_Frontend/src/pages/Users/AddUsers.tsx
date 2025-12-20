import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import ComponentCard from "../../components/common/ComponentCard";
import Input from "../../components/form/input/InputField";
import Label from "../../components/form/Label";
import Button from "../../components/ui/button/Button";
import { ERole, EProvinceState, EDistrictState, ESectorState } from "../../types";
import userService from "../ServicesImpl/userService";
import locationService from "../ServicesImpl/locationService";

const PROVINCES: EProvinceState[] = [
    "KIGALI",
    "WESTERN",
    "EASTERN",
    "NORTHERN",
    "SOUTHERN"
];

export default function AddUsers() {
  const navigate = useNavigate();
  const [names, setNames] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<ERole>("ACCOUNTANT");
  const [province, setProvince] = useState<EProvinceState>("");
  const [district, setDistrict] = useState<EDistrictState>("");
  const [sector, setSector] = useState<ESectorState>("");
  const [cell, setCell] = useState("");
  const [village, setVillage] = useState("");
  const [districts, setDistricts] = useState<EDistrictState[]>([]);
  const [sectors, setSectors] = useState<ESectorState[]>([]);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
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

  const handleSave = async () => {
    if (!names || !email || !phone || !password || !province || !district || !sector || !cell || !village) {
      setError("All fields are required");
      return;
    }
    try {
      setSaving(true);
      setError(null);
      setSaved(false);
      const userData = {
        names,
        email,
        phoneNumber: phone,
        password,
        role,
        location: {
          provinceState: province,
          districtState: district,
          sectorState: sector,
          cell,
          village
        }
      };
      await userService.createUser(userData);
      setSaved(true);
      setTimeout(() => navigate("/users"), 1500);
    } catch (err) {
      setError("Failed to save user");
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const isFormValid = names !== "" && email !== "" && phone !== "" && password !== "" && province !== "" && district !== "" && sector !== "" && cell !== "" && village !== "";

  return (
    <div>
      <PageMeta
        title="Add User | SPay"
        description="Add new user"
      />
      <PageBreadcrumb pageTitle="Add User" />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="space-y-6">
          <ComponentCard
            title="Add User"
            desc="Enter user details"
          >
            {error && <p className="text-red-600 text-sm mb-4">{error}</p>}
            <div className="space-y-5 sm:space-y-6">
              <div>
                <Label>Names</Label>
                <Input
                  type="text"
                  value={names}
                  onChange={(e) => {
                    setNames(e.target.value);
                    setSaved(false);
                    setError(null);
                  }}
                  placeholder="Enter user names"
                />
              </div>
              <div>
                <Label>Email</Label>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setSaved(false);
                    setError(null);
                  }}
                  placeholder="Enter email"
                />
              </div>
              <div>
                <Label>Phone</Label>
                <Input
                  type="text"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    setSaved(false);
                    setError(null);
                  }}
                  placeholder="Enter phone"
                />
              </div>
              <div>
                <Label>Password</Label>
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setSaved(false);
                    setError(null);
                  }}
                  placeholder="Enter password"
                />
              </div>
              <div>
                <Label>Role</Label>
                <div className="relative z-20 bg-transparent dark:bg-form-input">
                  <select
                    value={role}
                    onChange={(e) => {
                      setRole(e.target.value as ERole);
                      setSaved(false);
                      setError(null);
                    }}
                    className="relative z-20 w-full px-5 py-3 transition-all duration-300 bg-transparent border rounded-lg appearance-none outline-none border-gray-200 dark:border-gray-800 text-gray-800 dark:text-white/90 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:focus:border-blue-500"
                  >
                    <option value="ADMIN">Admin</option>
                    <option value="MANAGER">Manager</option>
                    <option value="ACCOUNTANT">Accountant</option>
                  </select>
                </div>
              </div>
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
                  {saving ? "Saving..." : "Save User"}
                </Button>
                {saved && (
                  <p className="text-green-600 text-sm mt-2">
                    User saved successfully!
                  </p>
                )}
                <Button
                  onClick={() => navigate("/users")}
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