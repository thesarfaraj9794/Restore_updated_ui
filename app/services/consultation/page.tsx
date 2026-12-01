import ServiceDetail, { serviceMetadata } from "@/components/ServiceDetail";

export const metadata = serviceMetadata("consultation");

export default function Page() {
  return <ServiceDetail slug="consultation" />;
}
