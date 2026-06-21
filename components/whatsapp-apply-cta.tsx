import Link from "next/link";

type WhatsAppApplyCtaProps = {
  fullName: string;
  phoneNumber: string;
  profession: string;
  experience: string;
  label: string;
  className?: string;
};

export function WhatsAppApplyCta({ fullName, phoneNumber, profession, experience, label, className = "" }: WhatsAppApplyCtaProps) {
  const params = new URLSearchParams({
    fullName,
    phoneNumber,
    profession,
    experience
  });

  return (
    <Link
      href={`/api/whatsapp/apply?${params.toString()}`}
      className={className || "rounded-full bg-white px-5 py-3 text-sm font-semibold text-midnight transition hover:bg-indianOrange hover:text-white"}
      target="_blank"
      rel="noreferrer"
    >
      {label}
    </Link>
  );
}