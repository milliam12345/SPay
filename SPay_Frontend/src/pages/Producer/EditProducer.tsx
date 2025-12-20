import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import ComponentCard from "../../components/common/ComponentCard";
import Input from "../../components/form/input/InputField";
import Label from "../../components/form/Label";
import Button from "../../components/ui/button/Button";
import producerService from "../ServicesImpl/producerService";
import { Producer } from "../../types";

export default function EditProducer() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [names, setNames] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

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
      }
    } catch (err) {
      setError("Failed to fetch producer");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!names || !email || !phone) {
      setError("All fields are required");
      return;
    }
    try {
      setSaving(true);
      setError(null);
      setSaved(false);
      const producerData = { names, email, phoneNumber: phone };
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

  const isFormValid = names !== "" && email !== "" && phone !== "";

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
                  onChange={(e) => {
                    setNames(e.target.value);
                    setSaved(false);
                    setError(null);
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
                    setError(null);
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
                    setError(null);
                  }}
                  placeholder="Enter phone number"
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