import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import ComponentCard from "../../components/common/ComponentCard";
import Input from "../../components/form/input/InputField";
import Label from "../../components/form/Label";
import Button from "../../components/ui/button/Button";

const mockLocation = {
  id: 1,
  provinceState: "Kigali",
  districtState: "Gasabo",
  sectorState: "Kacyiru",
  cell: "Kamatamu",
  village: "Kanserege"
};

export default function EditLocation() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [province, setProvince] = useState("");
  const [district, setDistrict] = useState("");
  const [sector, setSector] = useState("");
  const [cell, setCell] = useState("");
  const [village, setVillage] = useState("");

  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (id) {
      setProvince(mockLocation.provinceState);
      setDistrict(mockLocation.districtState);
      setSector(mockLocation.sectorState);
      setCell(mockLocation.cell);
      setVillage(mockLocation.village);
    }
  }, [id]);

  const handleSave = () => {
    if (!province || !district || !sector) return;
    setSaved(true);
    console.log("Updated Location", { id, province, district, sector, cell, village });
    // navigate("/location");
  };

  const isFormValid = province !== "" && district !== "" && sector !== "";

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
            <div className="space-y-5 sm:space-y-6">
              <div>
                <Label>Province</Label>
                <Input
                  type="text"
                  value={province}
                  onChange={(e) => setProvince(e.target.value)}
                  placeholder="Enter province"
                />
              </div>
              <div>
                <Label>District</Label>
                <Input
                  type="text"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  placeholder="Enter district"
                />
              </div>
              <div>
                <Label>Sector</Label>
                <Input
                  type="text"
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  placeholder="Enter sector"
                />
              </div>
              <div>
                <Label>Cell</Label>
                <Input
                  type="text"
                  value={cell}
                  onChange={(e) => setCell(e.target.value)}
                  placeholder="Enter cell"
                />
              </div>
              <div>
                <Label>Village</Label>
                <Input
                  type="text"
                  value={village}
                  onChange={(e) => setVillage(e.target.value)}
                  placeholder="Enter village"
                />
              </div>

              <div className="pt-4">
                <Button
                  onClick={handleSave}
                  disabled={!isFormValid}
                  variant="primary"
                  size="md"
                  fullWidth
                >
                  Update Location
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
