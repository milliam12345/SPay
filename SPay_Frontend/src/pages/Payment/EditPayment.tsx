import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import ComponentCard from "../../components/common/ComponentCard";
import Input from "../../components/form/input/InputField";
import Label from "../../components/form/Label";
import Button from "../../components/ui/button/Button";

const mockPayment = {
  id: 1,
  clientName: "Alice Wonderland",
  clientPhoneNumber: "0780000001",
  amount: 4500,
};

export default function EditPayment() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [amount, setAmount] = useState("");

  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (id) {
      setClientName(mockPayment.clientName);
      setClientPhone(mockPayment.clientPhoneNumber);
      setAmount(String(mockPayment.amount));
    }
  }, [id]);

  const handleSave = () => {
    if (!clientName || !clientPhone || !amount) return;
    setSaved(true);
    console.log("Updated Payment", { id, clientName, clientPhone, amount });
    // navigate("/payment");
  };

  const isFormValid = clientName !== "" && clientPhone !== "" && amount !== "";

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
            <div className="space-y-5 sm:space-y-6">
              <div>
                <Label>Client Name</Label>
                <Input
                  type="text"
                  value={clientName}
                  onChange={(e) => {
                    setClientName(e.target.value);
                    setSaved(false);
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
                  }}
                  placeholder="Enter phone number"
                />
              </div>

              <div>
                <Label>Amount</Label>
                <Input
                  type="number"
                  value={amount}
                  onChange={(e) => {
                    setAmount(e.target.value);
                    setSaved(false);
                  }}
                  placeholder="Enter amount"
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
                  Update Payment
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
