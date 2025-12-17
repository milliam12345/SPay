import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import ComponentCard from "../../components/common/ComponentCard";
import Input from "../../components/form/input/InputField";
import Label from "../../components/form/Label";
import Button from "../../components/ui/button/Button";
import { ERole } from "../../types";

const mockUser = {
  id: 1,
  names: "Admin User",
  email: "admin@spay.com",
  phoneNumber: "0788888888",
  role: "ADMIN",
};

export default function EditUsers() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [names, setNames] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState<ERole>("USER");

  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (id) {
      setNames(mockUser.names);
      setEmail(mockUser.email);
      setPhone(mockUser.phoneNumber);
      setRole(mockUser.role as ERole);
    }
  }, [id]);

  const handleSave = () => {
    if (!names || !email || !phone) return;
    setSaved(true);
    console.log("Updated User", { id, names, email, phone, role });
    // navigate("/users");
  };

  const isFormValid = names !== "" && email !== "" && phone !== "";

  return (
    <div>
      <PageMeta
        title="Edit User | SPay"
        description="Edit user"
      />
      <PageBreadcrumb pageTitle="Edit User" />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="space-y-6">
          <ComponentCard
            title="Edit User"
            desc={`Editing user ID: ${id}`}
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
                  Update User
                </Button>

                {saved && (
                  <p className="text-green-600 text-sm mt-2">
                    User updated successfully!
                  </p>
                )}

                <Button
                  onClick={() => navigate("/users")}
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
