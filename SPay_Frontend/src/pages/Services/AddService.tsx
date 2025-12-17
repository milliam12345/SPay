import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import { useState } from "react";
import ComponentCard from "../../components/common/ComponentCard";
import Input from "../../components/form/input/InputField";
import Label from "../../components/form/Label";
import Button from "../../components/ui/button/Button";

export default function AddService() {
  const [names, setNames] = useState("");
  const [price, setPrice] = useState("");
  const [status, setStatus] = useState(true);

  const [namesError, setNamesError] = useState(false);
  const [priceError, setPriceError] = useState(false);

  const [saved, setSaved] = useState(false);

  const validateNames = (value: string) => { 
    const isValid = value.trim().length > 0;
    setNamesError(!isValid);
  };

  const validatePrice = (value: string) => {
    const isValid = !isNaN(Number(value)) && Number(value) >= 0 && value.trim() !== "";
    setPriceError(!isValid);
  };

  const handleNamesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setNames(value);
    validateNames(value);
    setSaved(false);
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPrice(value);
    validatePrice(value);
    setSaved(false);
  };

  const handleSave = () => {
    if (namesError || priceError || !names || !price) {
      return;
    }
    setSaved(true);
    console.log({
      names,
      price: Number(price),
      serviceStatus: status,
    });
  };

  const isFormValid = !namesError && !priceError && names !== "" && price !== "";

  return (
    <div>
      <PageMeta
        title="Add Service | SPay"
        description="Add new service"
      />
      <PageBreadcrumb pageTitle="Add Service" />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="space-y-6">
          <ComponentCard
            title="Add Service"
            desc="Fill in the service details below"
          >
            <div className="space-y-5 sm:space-y-6">
              <div>
                <Label>Service Name</Label>
                <Input
                  type="text"
                  value={names}
                  error={namesError}
                  onChange={handleNamesChange}
                  placeholder="Enter service name"
                  hint={namesError ? "Name is required." : ""}
                />
              </div>

              <div>
                <Label>Price</Label>
                <Input
                  type="number"
                  value={price}
                  error={priceError}
                  onChange={handlePriceChange}
                  placeholder="Enter service price"
                  hint={priceError ? "Enter a valid price." : ""}
                />
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="status"
                  checked={status}
                  onChange={(e) => setStatus(e.target.checked)}
                  className="w-5 h-5 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                />
                <Label htmlFor="status">Active</Label>
              </div>

              <div className="pt-4">
                <Button
                  onClick={handleSave}
                  disabled={!isFormValid}
                  variant="primary"
                  size="md"
                  fullWidth
                >
                  Save Service
                </Button>

                {saved && (
                  <p className="text-green-600 text-sm mt-2">
                    Service saved successfully!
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
