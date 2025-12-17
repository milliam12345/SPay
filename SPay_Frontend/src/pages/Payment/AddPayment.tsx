import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import { useState } from "react";
import ComponentCard from "../../components/common/ComponentCard";
import Input from "../../components/form/input/InputField";
import Label from "../../components/form/Label";
import Button from "../../components/ui/button/Button";

export default function AddPayment() {
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [amount, setAmount] = useState("");

  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    if (!clientName || !clientPhone || !amount) return;
    setSaved(true);
    console.log({ clientName, clientPhone, amount });
  };

  const isFormValid = clientName !== "" && clientPhone !== "" && amount !== "";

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

              {/* Producer and Service Selection Placeholders */}
              <div>
                <Label>Service ID (Mock)</Label>
                <Input
                  type="number"
                  placeholder="Enter Service ID"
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
                  Save Payment
                </Button>

                {saved && (
                  <p className="text-green-600 text-sm mt-2">
                    Payment saved successfully!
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
