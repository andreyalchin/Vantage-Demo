import { ShieldCheck } from "lucide-react";
import { Topbar } from "@/components/layout/topbar";
import { PermissionToggle } from "@/components/permissions/permission-toggle";
import { permissionSettings } from "@/lib/mock/permissions";
import { getAffectedThreats } from "@/lib/policy";

export default function PermissionsPage() {
  return (
    <>
      <Topbar
        title="My AI Usage Preferences"
        description="Set how your identity and content can be used, by category."
      />

      <main className="flex-1 overflow-y-auto px-6 py-6 lg:px-8 lg:py-8">
        <div className="mx-auto flex max-w-3xl flex-col gap-4">
          <div className="flex items-start gap-3 rounded-lg border border-border-subtle bg-evidence-subtle p-4">
            <ShieldCheck size={18} className="mt-0.5 shrink-0 text-evidence-foreground" />
            <p className="text-sm text-ink-secondary">
              These preferences drive how Vantage scores and recommends action on new detections.
              Usage outside an allowed category is escalated for your review automatically —
              changes here apply to future detections, not cases already in your feed.
            </p>
          </div>

          {permissionSettings.map((setting) => (
            <PermissionToggle
              key={setting.id}
              setting={setting}
              affectedCount={getAffectedThreats(setting.id).length}
            />
          ))}
        </div>
      </main>
    </>
  );
}
