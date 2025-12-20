import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import ComponentCard from "../../components/common/ComponentCard";
import Input from "../../components/form/input/InputField";
import Label from "../../components/form/Label";
import Button from "../../components/ui/button/Button";
import servicesService, {Service} from "../ServicesImpl/servicesService";
 
 
export default function EditService() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [names, setNames] = useState("");
  const [price, setPrice] = useState("");
  const [status, setStatus] = useState(true);

  const [namesError, setNamesError] = useState(false);
  const [priceError, setPriceError] = useState(false);

  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serviceLoading, setServiceLoading] = useState(false);

  useEffect(() => { 
    if (id) { 
      fetchService();
    }
  }, [id]);

  const fetchService = async () => {
    if (!id) return;
    setServiceLoading(true);
    try {
      const service = await servicesService.getServiceById(id!);
      setNames(service.names);
      setPrice(String(service.price));
      setStatus(service.serviceStatus);
    } catch (error) {
      console.error("Failed to fetch service:", error);
      navigate("/services");
    } finally {
      setServiceLoading(false);
    }
  };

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

  const handleSave = async() => {
    if (namesError || priceError || !names || !price) {
      return;
    }

    setLoading(true);
    try {
      await servicesService.updateService(id!, {
        names,
        price: Number(price),
        serviceStatus: status,
      });
      setSaved(true);
    } catch (error) {
      console.error("Failed to update service:", error);
    } finally {
      setLoading(false);
    }

  };

  const isFormValid = !namesError && !priceError && names !== "" && price !== "";

  if (serviceLoading) {
    return <div>Loading service...</div>;
  }

  return (
    <div>
      <PageMeta
        title="Edit Service | SPay"
        description="Edit service"
      />
      <PageBreadcrumb pageTitle="Edit Service" />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="space-y-6">
          <ComponentCard
            title="Edit Service"
            desc={`Editing service ID: ${id}`}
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
                >
                  Update Service
                </Button> &nbsp;&nbsp;

                {saved && (
                  <p className="text-green-600 text-sm mt-2">
                    Service updated successfully!
                  </p>
                )}

                <Button
                  onClick={() => navigate("/services")}
                  variant="outline"
                  size="md" 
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
