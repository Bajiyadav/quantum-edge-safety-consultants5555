interface SectionLabelProps {
  index: string;
  label: string;
  align?: "left" | "center";
}

export default function SectionLabel({
  index,
  label,
  align = "left",
}: SectionLabelProps) {
  return (
    <div
      className={`flex items-center gap-3 ${
        align === "center" ? "justify-center" : "justify-start"
      }`}
    >
      <span className="text-readout text-sm text-orange">{`// ${index}`}</span>
      <span className="eyebrow">{label}</span>
    </div>
  );
}
