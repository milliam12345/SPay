import { useState } from "react";
import ComponentCard from "../../common/ComponentCard";
import Button from "../button/Button";
import {
  PlusIcon,
  CheckLineIcon,
  TrashBinIcon,
  ArrowRightIcon,
} from "../../../icons";

export default function ButtonComponents() {
  const [isLoading, setIsLoading] = useState(false);

  const handleLoadingClick = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Variants Section */}
      <ComponentCard title="Button Variants">
        <div className="flex flex-wrap gap-4">
          <Button variant="primary">Primary Button</Button>
          <Button variant="secondary">Secondary Button</Button>
          <Button variant="outline">Outline Button</Button>
          <Button variant="ghost">Ghost Button</Button>
          <Button variant="danger">Danger Button</Button>
        </div>
      </ComponentCard>

      {/* Sizes Section */}
      <ComponentCard title="Button Sizes">
        <div className="flex flex-wrap items-center gap-4">
          <Button size="xs">Extra Small</Button>
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
          <Button size="xl">Extra Large</Button>
        </div>
      </ComponentCard>

      {/* With Icons Section */}
      <ComponentCard title="Button With Icons">
        <div className="flex flex-wrap gap-4">
          <Button startIcon={<PlusIcon />}>Add New</Button>
          <Button endIcon={<ArrowRightIcon />}>Continue</Button>
          <Button
            startIcon={<CheckLineIcon />}
            endIcon={<CheckLineIcon />}
          >
            Confirm
          </Button>
          <Button startIcon={<TrashBinIcon />} variant="danger">
            Delete
          </Button>
        </div>
      </ComponentCard>

      {/* Loading State Section */}
      <ComponentCard title="Button Loading State">
        <div className="flex flex-wrap gap-4">
          <Button isLoading={isLoading} onClick={handleLoadingClick}>
            {isLoading ? "Loading..." : "Click to Load"}
          </Button>
          <Button isLoading variant="secondary">
            Processing...
          </Button>
          <Button isLoading variant="outline">
            Please Wait
          </Button>
        </div>
      </ComponentCard>

      {/* Disabled State Section */}
      <ComponentCard title="Button Disabled State">
        <div className="flex flex-wrap gap-4">
          <Button disabled>Disabled Primary</Button>
          <Button disabled variant="secondary">
            Disabled Secondary
          </Button>
          <Button disabled variant="outline">
            Disabled Outline
          </Button>
          <Button disabled variant="danger">
            Disabled Danger
          </Button>
        </div>
      </ComponentCard>

      {/* Rounded Button Section */}
      <ComponentCard title="Rounded Buttons">
        <div className="flex flex-wrap gap-4">
          <Button isRounded size="sm">
            Rounded SM
          </Button>
          <Button isRounded size="md">
            Rounded MD
          </Button>
          <Button isRounded size="lg">
            Rounded LG
          </Button>
          <Button isRounded variant="outline">
            Outline Rounded
          </Button>
        </div>
      </ComponentCard>

      {/* Full Width Section */}
      <ComponentCard title="Full Width Button">
        <div className="space-y-3">
          <Button fullWidth>Full Width Button</Button>
          <Button fullWidth variant="outline">
            Full Width Outline
          </Button>
          <Button fullWidth variant="secondary">
            Full Width Secondary
          </Button>
        </div>
      </ComponentCard>

      {/* Complex Examples Section */}
      <ComponentCard title="Complex Examples">
        <div className="space-y-4">
          {/* Form Action Buttons */}
          <div>
            <h4 className="mb-3 text-sm font-semibold text-gray-900 dark:text-white">
              Form Actions
            </h4>
            <div className="flex gap-3">
              <Button variant="primary">Save Changes</Button>
              <Button variant="outline">Cancel</Button>
            </div>
          </div>

          {/* Call to Action */}
          <div>
            <h4 className="mb-3 text-sm font-semibold text-gray-900 dark:text-white">
              Call to Action
            </h4>
            <Button
              size="lg"
              fullWidth
              startIcon={<PlusIcon />}
              endIcon={<ArrowRightIcon />}
            >
              Get Started Now
            </Button>
          </div>

          {/* Danger Actions */}
          <div>
            <h4 className="mb-3 text-sm font-semibold text-gray-900 dark:text-white">
              Destructive Actions
            </h4>
            <div className="flex gap-3">
              <Button variant="danger" startIcon={<TrashBinIcon />}>
                Delete Account
              </Button>
              <Button variant="outline">Keep Account</Button>
            </div>
          </div>
        </div>
      </ComponentCard>

      {/* All Variants with Sizes */}
      <ComponentCard title="All Variants Matrix">
        <div className="space-y-4">
          {(["primary", "secondary", "outline", "ghost", "danger"] as const).map(
            (variant) => (
              <div key={variant}>
                <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
                  {variant}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {(["xs", "sm", "md", "lg", "xl"] as const).map((size) => (
                    <Button key={`${variant}-${size}`} variant={variant} size={size}>
                      {size.toUpperCase()}
                    </Button>
                  ))}
                </div>
              </div>
            )
          )}
        </div>
      </ComponentCard>
    </div>
  );
}
