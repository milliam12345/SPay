import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import ComponentCard from "../../components/common/ComponentCard";
import Input from "../../components/form/input/InputField";
import Label from "../../components/form/Label";
import Button from "../../components/ui/button/Button";
import { EPayment } from "../../types";
import paymentService from "../ServicesImpl/paymentService";
import producerService from "../ServicesImpl/producerService"; // Adjust path as needed
import { Producer, Services } from "../../types";

export default function AddPayment() {
  const navigate = useNavigate();
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [producerId, setProducerId] = useState("");
  const [serviceId, setServiceId] = useState("");
  const [price, setPrice] = useState(0);
  const [nbrServices, setNbrServices] = useState(1);
  const [amount, setAmount] = useState(0);
  const [paymentStatus, setPaymentStatus] = useState<EPayment>("UNPAID");
  const [producers, setProducers] = useState<Producer[]>([]);
  const [services, setServices] = useState<Services[]>([]);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadingProducers, setLoadingProducers] = useState(false);
  const [loadingServices, setLoadingServices] = useState(false);

  useEffect(() => {
    fetchProducers();
  }, []);

  useEffect(() => {
    if (serviceId && price > 0 && nbrServices > 0) {
      setAmount(price * nbrServices);
    }
  }, [price, nbrServices]);

  const fetchProducers = async () => {
    try {
      setLoadingProducers(true);
      const response = await producerService.getAllProducer();
      setProducers(response || []);
    } catch (err) {
      console.error("Failed to fetch producers");
    } finally {
      setLoadingProducers(false);
    }
  };

  useEffect(() => {
    if (producerId) {
      fetchServices(producerId);
    } else {
      setServices([]);
      setServiceId("");
      setPrice(0);
    }
  }, [producerId]);

  const fetchServices = async (prodId: string) => {
    if (!prodId) return;
    try {
      setLoadingServices(true);
      const response = await paymentService.getServicesByProducerId(prodId);
      setServices(response || []);
    } catch (err) {
      console.error("Failed to fetch services");
    } finally {
      setLoadingServices(false);
    }
  };

  useEffect(() => {
    if (serviceId) {
      const selectedService = services.find(s => s.id === serviceId);
      if (selectedService) {
        setPrice(selectedService.price);
      }
    } else {
      setPrice(0);
    }
  }, [serviceId, services]);

  const handleSave = async () => {
    if (!clientName || !clientPhone || !producerId || !serviceId || amount <= 0 || !paymentStatus) {
      setError("All fields are required");
      return;
    }
    try {
      setSaving(true);
      setError(null);
      setSaved(false);
      const paymentData = {
        clientName,
        clientPhoneNumber: clientPhone,
        producer: { id: producerId },
        services: { id: serviceId },
        nbrServices: parseInt(nbrServices.toString(), 10),
        amount,
        paymentStatus,
        paymentDate: new Date().toISOString(),
      };
      await paymentService.createPayment(paymentData);
      setSaved(true);
      setTimeout(() => navigate("/payment"), 1500);
    } catch (err) {
      setError("Failed to save payment");
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const isFormValid = clientName !== "" && clientPhone !== "" && producerId !== "" && serviceId !== "" && amount > 0 && paymentStatus !== "";

  return (
    <div>
      <PageMeta
        title="Add Payment | SPay"
        description="Add new payment"
      />
      <PageBreadcrumb pageTitle="Add Payment" />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="space-y-6">
          <ComponentCard
            title="Add Payment"
            desc="Enter payment details"
          >
            {error && <p className="text-red-600 text-sm mb-4">{error}</p>}
            <div className="space-y-5 sm:space-y-6">
              <div>
                <Label>Client Name</Label>
                <Input
                  type="text"
                  value={clientName}
                  onChange={(e) => {
                    setClientName(e.target.value);
                    setSaved(false);
                    setError(null);
                  }}
                  placeholder="Enter client name"
                />
              </div>
              <div>
                <Label>Client Phone</Label>
                <Input
                  type="text"
                  value={clientPhone}
                  onChange={(e) => {
                    setClientPhone(e.target.value);
                    setSaved(false);
                    setError(null);
                  }}
                  placeholder="Enter phone number"
                />
              </div>
              <div>
                <Label>Producer</Label>
                <div className="relative z-20 bg-transparent dark:bg-form-input">
                  <select
                    value={producerId}
                    onChange={(e) => {
                      setProducerId(e.target.value);
                      setSaved(false);
                      setError(null);
                    }}
                    disabled={loadingProducers}
                    className="relative z-20 w-full px-5 py-3 transition-all duration-300 bg-transparent border rounded-lg appearance-none outline-none border-gray-200 dark:border-gray-800 text-gray-800 dark:text-white/90 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:focus:border-blue-500 disabled:opacity-50"
                  >
                    <option value="">Select Producer</option>
                    {producers.map((prod) => (
                      <option key={prod.id} value={prod.id}>{prod.names}</option>
                    ))}
                  </select>
                </div>
                {loadingProducers && <p className="text-blue-500 text-xs mt-1">Loading producers...</p>}
              </div>
              <div>
                <Label>Service</Label>
                <div className="relative z-20 bg-transparent dark:bg-form-input">
                  <select
                    value={serviceId}
                    onChange={(e) => {
                      setServiceId(e.target.value);
                      setSaved(false);
                      setError(null);
                    }}
                    disabled={loadingServices || !producerId || services.length === 0}
                    className="relative z-20 w-full px-5 py-3 transition-all duration-300 bg-transparent border rounded-lg appearance-none outline-none border-gray-200 dark:border-gray-800 text-gray-800 dark:text-white/90 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:focus:border-blue-500 disabled:opacity-50"
                  >
                    <option value="">Select Service</option>
                    {services.map((serv) => (
                      <option key={serv.id} value={serv.id}>{serv.names}</option>
                    ))}
                  </select>
                </div>
                {loadingServices && <p className="text-blue-500 text-xs mt-1">Loading services...</p>}
              </div>
              <div>
                <Label>Price</Label>
                <Input
                  type="number"
                  value={price}
                  readOnly
                  placeholder="Price will be set automatically"
                />
              </div>
              <div>
                <Label>Nbr Services</Label>
                <Input
                  type="number"
                  value={nbrServices}
                  onChange={(e) => {
                    setNbrServices(parseInt(e.target.value, 10) || 1);
                    setSaved(false);
                    setError(null);
                  }}
                  min={1}
                  placeholder="Enter number of services"
                />
              </div>
              <div>
                <Label>Amount</Label>
                <Input
                  type="number"
                  value={amount}
                  readOnly
                  placeholder="Amount will be calculated automatically"
                />
              </div>
              <div>
                <Label>Payment Status</Label>
                <div className="relative z-20 bg-transparent dark:bg-form-input">
                  <select
                    value={paymentStatus}
                    onChange={(e) => {
                      setPaymentStatus(e.target.value as EPayment);
                      setSaved(false);
                      setError(null);
                    }}
                    className="relative z-20 w-full px-5 py-3 transition-all duration-300 bg-transparent border rounded-lg appearance-none outline-none border-gray-200 dark:border-gray-800 text-gray-800 dark:text-white/90 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:focus:border-blue-500"
                  >
                    <option value="UNPAID">Unpaid</option>
                    <option value="PAID">Paid</option>
                    <option value="CANCELED">Canceled</option>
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
                  {saving ? "Saving..." : "Save Payment"}
                </Button>
                {saved && (
                  <p className="text-green-600 text-sm mt-2">
                    Payment saved successfully!
                  </p>
                )}
                <Button
                  onClick={() => navigate("/payment")}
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