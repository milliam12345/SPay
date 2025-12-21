import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import ComponentCard from "../../components/common/ComponentCard";
import Input from "../../components/form/input/InputField";
import Label from "../../components/form/Label";
import Button from "../../components/ui/button/Button";
import producerService from "../ServicesImpl/producerService";
import serviceFoProducer from "../ServicesImpl/servicesService";
import { Producer, Services } from "../../types";

export default function EditProducer() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [names, setNames] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [allServices, setAllServices] = useState<Services[]>([]);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [namesError, setNamesError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [phoneError, setPhoneError] = useState(false);
  const [servicesError, setServicesError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAllServices = async () => {
      try {
        const services = await serviceFoProducer.getAllServices();
        setAllServices(services || []);
      } catch (err) {
        console.error("Failed to fetch services");
      }
    };
    fetchAllServices();
  }, []);

  useEffect(() => {
    if (id) {
      fetchProducer();
    }
  }, [id]);

  const fetchProducer = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await producerService.getProducerById(id!);
      if (response) {
        setNames(response.names || "");
        setEmail(response.email || "");
        setPhone(response.phoneNumber || "");
        const producerServices = response.services || [];
        setSelectedServices(producerServices.map((s: Services) => s.id));
        setServicesError(producerServices.length === 0);
      }
    } catch (err) {
      setError("Failed to fetch producer");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const validateNames = (value: string) => {
    setNamesError(value.trim().length === 0);
  };

  const validateEmail = (value: string) => {
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    setEmailError(!isValid);
  };

  const validatePhone = (value: string) => {
    const isValid = /^\+?250\d{9}$/.test(value.replace(/\s/g, ''));
    setPhoneError(!isValid);
  };

  const handleSave = async () => {
    if (namesError || emailError || phoneError || servicesError || !names || !email || !phone || selectedServices.length === 0) {
      setError("Please fix the errors in the form");
      return;
    }
    try {
      setSaving(true);
      setError(null);
      setSaved(false);
      const producerData = {
        names: names.trim(),
        email: email.trim(),
        phoneNumber: phone.trim(),
        services: selectedServices.map(serviceId => ({ id: serviceId }))
      };
      await producerService.updateProducer(id!, producerData);
      setSaved(true);
      setTimeout(() => navigate("/producer"), 1500);
    } catch (err) {
      setError("Failed to update producer");
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const isFormValid = !namesError && !emailError && !phoneError && !servicesError && names !== "" && email !== "" && phone !== "" && selectedServices.length > 0;

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <PageMeta
        title="Edit Producer | SPay"
        description="Edit producer"
      />
      <PageBreadcrumb pageTitle="Edit Producer" />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="space-y-6">
          <ComponentCard
            title="Edit Producer"
            desc={`Editing producer ID: ${id}`}
          >
            {error && <p className="text-red-600 text-sm mb-4">{error}</p>}
            <div className="space-y-5 sm:space-y-6">
              <div>
                <Label>Producer Names</Label>
                <Input
                  type="text"
                  value={names}
                  error={namesError}
                  onChange={(e) => {
                    setNames(e.target.value);
                    validateNames(e.target.value);
                    setSaved(false);
                    setError(null);
                  }}
                  placeholder="Enter producer names"
                  hint={namesError ? "Name is required." : ""}
                />
              </div>
              <div>
                <Label>Email</Label>
                <Input
                  type="email"
                  value={email}
                  error={emailError}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    validateEmail(e.target.value);
                    setSaved(false);
                    setError(null);
                  }}
                  placeholder="Enter email"
                  hint={emailError ? "Enter a valid email." : ""}
                />
              </div>
              <div>
                <Label>Phone</Label>
                <Input
                  type="text"
                  value={phone}
                  error={phoneError}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    validatePhone(e.target.value);
                    setSaved(false);
                    setError(null);
                  }}
                  placeholder="Enter phone number"
                  hint={phoneError ? "Enter a valid phone number (e.g., +250780000999)." : ""}
                />
              </div>
              <div>
                <Label>Services</Label>
                <div className="relative z-20 bg-transparent dark:bg-form-input">
                  <select
                    multiple
                    value={selectedServices}
                    onChange={(e) => {
                      const options = Array.from(e.target.selectedOptions, (option: HTMLOptionElement) => option.value);
                      setSelectedServices(options);
                      setServicesError(options.length === 0);
                      setSaved(false);
                      setError(null);
                    }}
                    className="relative z-20 w-full px-5 py-3 transition-all duration-300 bg-transparent border rounded-lg appearance-none outline-none border-gray-200 dark:border-gray-800 text-gray-800 dark:text-white/90 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:focus:border-blue-500 h-32"
                  >
                    {allServices.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.names}
                      </option>
                    ))}
                  </select>
                </div>
                {servicesError && <p className="text-red-500 text-xs mt-1">At least one service is required.</p>}
              </div>
              <div className="pt-4">
                <Button
                  onClick={handleSave}
                  disabled={!isFormValid || saving}
                  variant="primary"
                  size="md"
                  fullWidth
                >
                  {saving ? "Saving..." : "Update Producer"}
                </Button>
                {saved && (
                  <p className="text-green-600 text-sm mt-2">
                    Producer updated successfully!
                  </p>
                )}
                <Button
                  onClick={() => navigate("/producer")}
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