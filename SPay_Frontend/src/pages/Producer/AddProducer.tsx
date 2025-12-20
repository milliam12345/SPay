import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import { useState } from "react";
import { useNavigate } from "react-router";
import ComponentCard from "../../components/common/ComponentCard";
import Input from "../../components/form/input/InputField";
import Label from "../../components/form/Label";
import Button from "../../components/ui/button/Button";
import producerService from "../ServicesImpl/producerService";


export default function AddProducer() {
  const navigate = useNavigate();
  const [names, setNames] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [namesError, setNamesError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [phoneError, setPhoneError] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateNames = (value: string) => {
    setNamesError(value.trim().length === 0);
  };

  const validateEmail = (value: string) => {
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    setEmailError(!isValid);
  };

  const validatePhone = (value: string) => {
    const isValid = /^\d{10}$/.test(value);
    setPhoneError(!isValid);
  };

  const handleSave = async () => {
    if (namesError || emailError || phoneError || !names || !email || !phone) {
      setError("Please fix the errors in the form");
      return;
    }
    try {
      setSaving(true);
      setError(null);
      setSaved(false);
      const producerData = { names: names.trim(), email: email.trim(), phoneNumber: phone.trim() };
      await producerService.createProducer(producerData);
      setSaved(true); 
      setTimeout(() => navigate("/producer"), 1500);
    } catch (err) {
      setError("Failed to save producer");
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const isFormValid = !namesError && !emailError && !phoneError && names !== "" && email !== "" && phone !== "";

  return (
    <div>
      <PageMeta
        title="Add Producer | SPay"
        description="Add new producer"
      />
      <PageBreadcrumb pageTitle="Add Producer" />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="space-y-6">
          <ComponentCard
            title="Add Producer"
            desc="Fill in the producer details below"
          >
            {error && <p className="text-red-600 text-sm mb-4">{error}</p>}
            <div className="space-y-5 sm:space-y-6">
              <div>
                <Label>Names</Label>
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
                  placeholder="Enter producer email"
                  hint={emailError ? "Enter a valid email." : ""}
                />
              </div>
              <div>
                <Label>Phone Number</Label>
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
                  hint={phoneError ? "Enter a valid phone number (10 digits)." : ""}
                />
              </div>
              <div className="pt-4">
                <Button
                  onClick={handleSave}
                  disabled={!isFormValid || saving}
                  variant="primary"
                  size="md"
                  fullWidth
                >
                  {saving ? "Saving..." : "Save Producer"}
                </Button>
                {saved && (
                  <p className="text-green-600 text-sm mt-2">
                    Producer saved successfully!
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