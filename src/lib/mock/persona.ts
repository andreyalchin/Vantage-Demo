export interface ProtectedAsset {
  label: string;
  status: "Verified" | "Connected";
}

export const persona = {
  name: "Aria Voss",
  initials: "AV",
  title: "Independent Recording Artist",
  agency: "Northlight Management",
  protectedAssets: [
    { label: "Voice", status: "Verified" },
    { label: "Face", status: "Verified" },
    { label: "Music Catalog", status: "Connected" },
    { label: "Brand Identity", status: "Verified" },
  ] satisfies ProtectedAsset[],
};
