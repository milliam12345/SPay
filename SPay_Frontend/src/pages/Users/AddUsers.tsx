import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import { useState } from "react";
import ComponentCard from "../../components/common/ComponentCard";
import Input from "../../components/form/input/InputField";
import Label from "../../components/form/Label";
import Button from "../../components/ui/button/Button";
import { ERole } from "../../types";

export default function AddUsers() {
  const [names, setNames] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<ERole>("USER");

  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    if (!names || !email || !phone || !password) return;
    setSaved(true);
    console.log({ names, email, phone, password, role });
  };

  const isFormValid = names !== "" && email !== "" && phone !== "" && password !== "";

  return (
    <div>
      <PageMeta
        title="Add User | SPay"
        description="Add new user"
      />
      <PageBreadcrumb pageTitle="Add User" />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="space-y-6">
          <ComponentCard
            title="Add User"
            desc="Enter user details"
          >
            <div className="space-y-5 sm:space-y-6">
              <div>
                <Label>Names</Label>
                <Input
                  type="text"
                  value={names}
                  onChange={(e) => {
                    setNames(e.target.value);
                    setSaved(false);
                  }}
                  placeholder="Enter user names"
                />
              </div>

              <div>
                <Label>Email</Label>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setSaved(false);
                  }}
                  placeholder="Enter email"
                />
              </div>

              <div>
                <Label>Phone</Label>
                <Input
                  type="text"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    setSaved(false);
                  }}
                  placeholder="Enter phone"
                />
              </div>

              <div>
                <Label>Password</Label>
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setSaved(false);
                  }}
                  placeholder="Enter password"
                />
              </div>

              <div>
                <Label>Role</Label>
                <div className="relative z-20 bg-transparent dark:bg-form-input">
                  <select
                    value={role}
                    onChange={(e) => {
                      setRole(e.target.value as ERole);
                      setSaved(false);
                    }}
                    className="relative z-20 w-full px-5 py-3 transition-all duration-300 bg-transparent border rounded-lg appearance-none outline-none border-gray-200 dark:border-gray-800 text-gray-800 dark:text-white/90 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:focus:border-blue-500"
                  >
                    <option value="USER">User</option>
                    <option value="ADMIN">Admin</option>
                    <option value="PRODUCER">Producer</option>
                  </select>
                </div>
              </div>

              <div className="pt-4">
                <Button
                  onClick={handleSave}
                  disabled={!isFormValid}
                  variant="primary"
                  size="md"
                  fullWidth
                >
                  Save User
                </Button>

                {saved && (
                  <p className="text-green-600 text-sm mt-2">
                    User saved successfully!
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
