import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import ComponentCard from "../../components/common/ComponentCard";
import Input from "../../components/form/input/InputField";
import Label from "../../components/form/Label";
import Button from "../../components/ui/button/Button";
import { ERole, EProvinceState, EDistrictState, ESectorState, Users } from "../../types";
import userService from "../ServicesImpl/userService";

const PROVINCES: EProvinceState[] = ["KIGALI", "SOUTHERN"];

const districtsByProvince: Record<EProvinceState, EDistrictState[]> = {
  KIGALI: ["GASABO", "KICUKIRO"],
  SOUTHERN: ["HUYE"],
};

const sectorsByProvinceDistrict: Record<string, ESectorState[]> = {
  "KIGALI-KICUKIRO": ["NIBOYE"],
  "KIGALI-GASABO": ["NDERA", "RUSORORO"],
  "SOUTHERN-HUYE": ["HUY_NGOMA", "SIMBI"],
};

const cellsByProvinceDistrictSector: Record<string, string[]> = {
  "KIGALI-KICUKIRO-NIBOYE": ["KAGARAMA"],
  "KIGALI-GASABO-NDERA": ["MASORO"],
  "KIGALI-GASABO-RUSORORO": ["KABUYE"],
  "SOUTHERN-HUYE-HUY_NGOMA": ["NGOMA1"],
  "SOUTHERN-HUYE-SIMBI": ["Simbi 1"],
};

const villagesByProvinceDistrictSectorCell: Record<string, string[]> = {
  "KIGALI-KICUKIRO-NIBOYE-KAGARAMA": ["KAMABUYE"],
  "KIGALI-GASABO-NDERA-MASORO": ["MASORO"],
  "KIGALI-GASABO-RUSORORO-KABUYE": ["MABUYE"],
  "SOUTHERN-HUYE-HUY_NGOMA-NGOMA1": ["NGOMA2"],
  "SOUTHERN-HUYE-SIMBI-Simbi 1": ["Simbi 1"],
};

const locations = [
  {
    id: "0fa1ee23-9a8a-47ca-9b97-92a6c8faad05",
    provinceState: "KIGALI",
    districtState: "KICUKIRO",
    sectorState: "NIBOYE",
    cell: "KAGARAMA",
    village: "KAMABUYE",
  },
  {
    id: "24fb1303-d6ee-4815-90b8-570b74061841",
    provinceState: "SOUTHERN",
    districtState: "HUYE",
    sectorState: "HUY_NGOMA",
    cell: "NGOMA1",
    village: "NGOMA2",
  },
  {
    id: "b871cc4b-7b5a-427e-9bdd-2cb9ece6e596",
    provinceState: "KIGALI",
    districtState: "GASABO",
    sectorState: "NDERA",
    cell: "MASORO",
    village: "MASORO",
  },
  {
    id: "dc6be33b-9308-475b-bf9c-6743ead3fd67",
    provinceState: "KIGALI",
    districtState: "GASABO",
    sectorState: "RUSORORO",
    cell: "KABUYE",
    village: "MABUYE",
  },
  {
    id: "ef7d6bc4-0304-4fc8-910d-d38640b5d84a",
    provinceState: "SOUTHERN",
    districtState: "HUYE",
    sectorState: "SIMBI",
    cell: "Simbi 1",
    village: "Simbi 1",
  },
];

export default function EditUsers() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [names, setNames] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState<ERole>("ACCOUNTANT");
  const [province, setProvince] = useState<EProvinceState>("");
  const [district, setDistrict] = useState<EDistrictState>("");
  const [sector, setSector] = useState<ESectorState>("");
  const [cell, setCell] = useState<string>("");
  const [village, setVillage] = useState<string>("");
  const [districts, setDistricts] = useState<EDistrictState[]>([]);
  const [sectors, setSectors] = useState<ESectorState[]>([]);
  const [cells, setCells] = useState<string[]>([]);
  const [villages, setVillages] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      fetchUser();
    }
  }, [id]);

  const fetchUser = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await userService.getUserById(id!);
      if (response) {
        setNames(response.names || "");
        setEmail(response.email || "");
        setPhone(response.phoneNumber || "");
        setRole(response.role || "ACCOUNTANT");
        const loc = response.location;
        if (loc) {
          setProvince(loc.provinceState || "");
          setDistrict(loc.districtState || "");
          setSector(loc.sectorState || "");
          setCell(loc.cell || "");
          setVillage(loc.village || "");
        }
      }
    } catch (err) {
      setError("Failed to fetch user");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setDistricts([]);
    setDistrict("");
    setSectors([]);
    setSector("");
    setCells([]);
    setCell("");
    setVillages([]);
    setVillage("");
  }, [province]);

  useEffect(() => {
    setSectors([]);
    setSector("");
    setCells([]);
    setCell("");
    setVillages([]);
    setVillage("");
  }, [district]);

  useEffect(() => {
    setCells([]);
    setCell("");
    setVillages([]);
    setVillage("");
  }, [sector]);

  useEffect(() => {
    setVillages([]);
    setVillage("");
  }, [cell]);

  useEffect(() => {
    if (province) {
      setDistricts(districtsByProvince[province] || []);
    }
  }, [province]);

  useEffect(() => {
    if (district && province) {
      const key = `${province}-${district}`;
      setSectors(sectorsByProvinceDistrict[key] || []);
    }
  }, [district, province]);

  useEffect(() => {
    if (sector && district && province) {
      const key = `${province}-${district}-${sector}`;
      setCells(cellsByProvinceDistrictSector[key] || []);
    }
  }, [sector, district, province]);

  useEffect(() => {
    if (cell && sector && district && province) {
      const key = `${province}-${district}-${sector}-${cell}`;
      setVillages(villagesByProvinceDistrictSectorCell[key] || []);
    }
  }, [cell, sector, district, province]);

  const handleSave = async () => {
    if (!names || !email || !phone || !role || !province || !district || !sector || !cell || !village) {
      setError("All fields are required");
      return;
    }
    const selectedLocation = locations.find(
      (loc) =>
        loc.provinceState === province &&
        loc.districtState === district &&
        loc.sectorState === sector &&
        loc.cell === cell &&
        loc.village === village
    );
    if (!selectedLocation) {
      setError("Invalid location selection");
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
        role,
        location: {
          id: selectedLocation.id,
        },
      };
      await userService.updateUser(id!, userData);
      setSaved(true);
      setTimeout(() => navigate("/users"), 1500);
    } catch (err) {
      setError("Failed to update user");
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const isFormValid =
    names !== "" &&
    email !== "" &&
    phone !== "" &&
    role !== "" &&
    province !== "" &&
    district !== "" &&
    sector !== "" &&
    cell !== "" &&
    village !== "";

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <PageMeta
        title="Edit User | SPay"
        description="Edit user"
      />
      <PageBreadcrumb pageTitle="Edit User" />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="space-y-6">
          <ComponentCard
            title="Edit User"
            desc={`Editing user ID: ${id}`}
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
                    <option value="ACCOUNTANT">Accountant</option>
                    <option value="MANAGER">Manager</option>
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
                    disabled={!province || districts.length === 0}
                    className="relative z-20 w-full px-5 py-3 transition-all duration-300 bg-transparent border rounded-lg appearance-none outline-none border-gray-200 dark:border-gray-800 text-gray-800 dark:text-white/90 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:focus:border-blue-500 disabled:opacity-50"
                  >
                    <option value="">Select District</option>
                    {districts.map((dist) => (
                      <option key={dist} value={dist}>{dist}</option>
                    ))}
                  </select>
                </div>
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
                    disabled={!district || sectors.length === 0}
                    className="relative z-20 w-full px-5 py-3 transition-all duration-300 bg-transparent border rounded-lg appearance-none outline-none border-gray-200 dark:border-gray-800 text-gray-800 dark:text-white/90 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:focus:border-blue-500 disabled:opacity-50"
                  >
                    <option value="">Select Sector</option>
                    {sectors.map((sec) => (
                      <option key={sec} value={sec}>{sec}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <Label>Cell</Label>
                <div className="relative z-20 bg-transparent dark:bg-form-input">
                  <select
                    value={cell}
                    onChange={(e) => {
                      const val = e.target.value;
                      setCell(val);
                      setSaved(false);
                      setError(null);
                    }}
                    disabled={!sector || cells.length === 0}
                    className="relative z-20 w-full px-5 py-3 transition-all duration-300 bg-transparent border rounded-lg appearance-none outline-none border-gray-200 dark:border-gray-800 text-gray-800 dark:text-white/90 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:focus:border-blue-500 disabled:opacity-50"
                  >
                    <option value="">Select Cell</option>
                    {cells.map((cel) => (
                      <option key={cel} value={cel}>{cel}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <Label>Village</Label>
                <div className="relative z-20 bg-transparent dark:bg-form-input">
                  <select
                    value={village}
                    onChange={(e) => {
                      const val = e.target.value;
                      setVillage(val);
                      setSaved(false);
                      setError(null);
                    }}
                    disabled={!cell || villages.length === 0}
                    className="relative z-20 w-full px-5 py-3 transition-all duration-300 bg-transparent border rounded-lg appearance-none outline-none border-gray-200 dark:border-gray-800 text-gray-800 dark:text-white/90 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:focus:border-blue-500 disabled:opacity-50"
                  >
                    <option value="">Select Village</option>
                    {villages.map((vil) => (
                      <option key={vil} value={vil}>{vil}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="pt-4">
                <Button
                  onClick={handleSave}
                  disabled={!isFormValid || saving}
                  variant="primary"
                  size="md"
                  fullWidth
                >
                  {saving ? "Saving..." : "Update User"}
                </Button>
                {saved && (
                  <p className="text-green-600 text-sm mt-2">
                    User updated successfully!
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