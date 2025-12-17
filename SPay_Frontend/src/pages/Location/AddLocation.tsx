import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import { useState } from "react";
import ComponentCard from "../../components/common/ComponentCard";
import Input from "../../components/form/input/InputField";
import Label from "../../components/form/Label";
import Button from "../../components/ui/button/Button";

export default function AddLocation() {
  const [province, setProvince] = useState("");
  const [district, setDistrict] = useState("");
  const [sector, setSector] = useState("");
  const [cell, setCell] = useState("");
  const [village, setVillage] = useState("");

  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    if (!province || !district || !sector) return;
    setSaved(true);
    console.log({ province, district, sector, cell, village });
  };

  const isFormValid = province !== "" && district !== "" && sector !== "";

  return (
    <div>
      <PageMeta
        title="Add Location | SPay"
        description="Add new location"
      />
      <PageBreadcrumb pageTitle="Add Location" />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="space-y-6">
          <ComponentCard
            title="Add Location"
            desc="Enter location details"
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
                  Save Location
                </Button>

                {saved && (
                  <p className="text-green-600 text-sm mt-2">
                    Location saved successfully!
                  </p>
                )}
              </div>
            </div>
          </ComponentCard>
        </div>
      </div>
    </div>
  );
}
