import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import ComponentCard from "../../components/common/ComponentCard";
import Input from "../../components/form/input/InputField";
import Label from "../../components/form/Label";
import Button from "../../components/ui/button/Button";

const mockProducer = {
  id: 1,
  names: "John Doe",
  email: "john@example.com",
  phoneNumber: "0788888888",
};

export default function EditProducer() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [names, setNames] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (id) {
      setNames(mockProducer.names);
      setEmail(mockProducer.email);
      setPhone(mockProducer.phoneNumber);
    }
  }, [id]);

  const handleSave = () => {
    if (!names || !email || !phone) return;
    setSaved(true);
    console.log("Updated Producer", { id, names, email, phone });
    // navigate("/producer");
  };

  const isFormValid = names !== "" && email !== "" && phone !== "";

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
            <div className="space-y-5 sm:space-y-6">
              <div>
                <Label>Producer Names</Label>
                <Input
                  type="text"
                  value={names}
                  onChange={(e) => {
                    setNames(e.target.value);
                    setSaved(false);
                  }}
                  placeholder="Enter producer names"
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
                  placeholder="Enter phone number"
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
                  Update Producer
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
