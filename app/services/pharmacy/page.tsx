import ServiceDetail, { serviceMetadata } from "@/components/ServiceDetail";

export const metadata = serviceMetadata("pharmacy");

export default function Page() {
  return <ServiceDetail slug="pharmacy" />;
}
