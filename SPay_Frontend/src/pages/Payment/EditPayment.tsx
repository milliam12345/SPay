import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import ComponentCard from "../../components/common/ComponentCard";
import Input from "../../components/form/input/InputField";
import Label from "../../components/form/Label";
import Button from "../../components/ui/button/Button";
import { EPayment } from "../../types";
import paymentService from "../ServicesImpl/paymentService";
import producerService from "../ServicesImpl/producerService";  
import { Payment, Producer, Services } from "../../types";

export default function EditPayment() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [fullPayment, setFullPayment] = useState<Payment | null>(null);
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [producerId, setProducerId] = useState("");
  const [producerName, setProducerName] = useState("");
  const [serviceId, setServiceId] = useState("");
  const [serviceName, setServiceName] = useState("");
  const [price, setPrice] = useState(0);
  const [nbrServices, setNbrServices] = useState(1);
  const [amount, setAmount] = useState(0);
  const [paymentStatus, setPaymentStatus] = useState<EPayment>("UNPAID");
  const [producers, setProducers] = useState<Producer[]>([]);
  const [services, setServices] = useState<Services[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadingProducers, setLoadingProducers] = useState(false);
  const [loadingServices, setLoadingServices] = useState(false);

  useEffect(() => {
    if (id) {
      fetchPayment();
    }
  }, [id]);

  const fetchPayment = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await paymentService.getPaymentById(id!);
      if (response) {
        setFullPayment(response);
        setClientName(response.clientName || "");
        setClientPhone(response.clientPhoneNumber || "");
        setProducerId(response.producer?.id || "");
        setProducerName(response.producer?.names || "");
        setServiceId(response.services?.id || "");
        setServiceName(response.services?.names || "");
        setPrice(response.services?.price || 0);
        setNbrServices(response.nbrServices || 1);
        setAmount(response.amount || 0);
        setPaymentStatus(response.paymentStatus || "UNPAID");
        // Fetch producers and services for display
        await fetchProducers();
        if (response.producer?.id) {
          await fetchServices(response.producer.id);
        }
      }
    } catch (err) {
      setError("Failed to fetch payment");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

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

  const handleSave = async () => {
    if (!paymentStatus || !fullPayment) {
      setError("Payment status is required");
      return;
    }
    try {
      setSaving(true);
      setError(null);
      setSaved(false);
      const paymentData = { ...fullPayment, paymentStatus };
      await paymentService.updatePayment(id!, paymentData);
      setSaved(true);
      setTimeout(() => navigate("/payment"), 1500);
    } catch (err) {
      setError("Failed to update payment");
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const isFormValid = paymentStatus !== "";

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <PageMeta
        title="Edit Payment | SPay"
        description="Edit payment"
      />
      <PageBreadcrumb pageTitle="Edit Payment" />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="space-y-6">
          <ComponentCard
            title="Edit Payment"
            desc={`Editing payment ID: ${id}`}
          >
            {error && <p className="text-red-600 text-sm mb-4">{error}</p>}
            <div className="space-y-5 sm:space-y-6">
              <div>
                <Label>Client Name</Label>
                <Input
                  type="text"
                  value={clientName}
                  onChange={() => {}}
                  readOnly
                  placeholder="Enter client name"
                />
              </div>
              <div>
                <Label>Client Phone</Label>
                <Input
                  type="text"
                  value={clientPhone}
                  onChange={() => {}}
                  readOnly
                  placeholder="Enter phone number"
                />
              </div>
              <div>
                <Label>Producer</Label>
                <Input
                  type="text"
                  value={producerName}
                  onChange={() => {}}
                  readOnly
                  placeholder="Producer name"
                />
              </div>
              <div>
                <Label>Service</Label>
                <Input
                  type="text"
                  value={serviceName}
                  onChange={() => {}}
                  readOnly
                  placeholder="Service name"
                />
              </div>
              <div>
                <Label>Price</Label>
                <Input
                  type="number"
                  value={price}
                  onChange={() => {}}
                  readOnly
                  placeholder="Price"
                />
              </div>
              <div>
                <Label>Nbr Services</Label>
                <Input
                  type="number"
                  value={nbrServices}
                  onChange={() => {}}
                  readOnly
                  placeholder="Number of services"
                />
              </div>
              <div>
                <Label>Amount</Label>
                <Input
                  type="number"
                  value={amount}
                  onChange={() => {}}
                  readOnly
                  placeholder="Amount"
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
                  {saving ? "Saving..." : "Update Payment"}
                </Button>
                {saved && (
                  <p className="text-green-600 text-sm mt-2">
                    Payment updated successfully!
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