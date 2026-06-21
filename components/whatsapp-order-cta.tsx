import Link from "next/link";

type WhatsAppOrderCtaProps = {
  name: string;
  phoneNumber: string;
  fuelType: string;
  quantity: string;
  deliveryLocation: string;
  label: string;
  className?: string;
};

export function WhatsAppOrderCta({ name, phoneNumber, fuelType, quantity, deliveryLocation, label, className = "" }: WhatsAppOrderCtaProps) {
  const params = new URLSearchParams({
    name,
    phoneNumber,
    fuelType,
    quantity,
    deliveryLocation
  });

  return (
    <Link
      href={`/api/whatsapp/order?${params.toString()}`}
      className={className || "rounded-full bg-indianOrange px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#ff8d3c]"}
      target="_blank"
      rel="noreferrer"
    >
      {label}
    </Link>
  );
}