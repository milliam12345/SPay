import { useState } from "react";
import ComponentCard from "../../common/ComponentCard";
import Input from "../input/InputField";
import Label from "../Label";
import Button from "../../ui/button/Button";

export default function InputStates() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const [nameError, setNameError] = useState(true);
  const [phoneError, setPhoneError] = useState(true);
  const [emailError, setEmailError] = useState(true);

  const [saved, setSaved] = useState(false);

  const validateName = (value: string) => {
    const isValid = /^[A-Za-z\s]+$/.test(value);
    setNameError(!isValid);
  };

  const validatePhone = (value: string) => {
    const isValid = /^\d{10}$/.test(value);
    setPhoneError(!isValid);
  };

  const validateEmail = (value: string) => {
    const isValid =
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value);
    setEmailError(!isValid);
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setName(value);
    validateName(value);
    setSaved(false);
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPhone(value);
    validatePhone(value);
    setSaved(false);
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    validateEmail(value);
    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);
    console.log({
      name,
      phone,
      email,
    });
  };

  const isFormValid = !nameError && !phoneError && !emailError;

  return (
    <ComponentCard
      title="Input States"
      desc="Validation for name, phone, and email with independent error handling."
    >
      <div className="space-y-5 sm:space-y-6">
        <div>
          <Label>Name</Label>
          <Input
            type="text"
            value={name}
            error={nameError}
            onChange={handleNameChange}
            placeholder="Enter your name"
            hint={nameError ? "Name must only contain letters." : ""}
          />
        </div>

        <div>
          <Label>Phone Number</Label>
          <Input
            type="number"
            value={phone}
            error={phoneError}
            onChange={handlePhoneChange}
            placeholder="Enter your phone number"
            hint={phoneError ? "Phone number must be exactly 10 digits." : ""}
          />
        </div>

        <div>
          <Label>Email</Label>
          <Input
            type="email"
            value={email}
            error={emailError}
            onChange={handleEmailChange}
            placeholder="Enter your email"
            hint={emailError ? "Invalid email address." : ""}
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
            Save
          </Button>

          {saved && (
            <p className="text-green-600 text-sm mt-2">
              Information saved successfully!
            </p>
          )}
        </div>
      </div>
    </ComponentCard>
  );
}
