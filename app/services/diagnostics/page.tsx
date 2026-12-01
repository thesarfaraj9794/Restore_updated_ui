import ServiceDetail, { serviceMetadata } from "@/components/ServiceDetail";

export const metadata = serviceMetadata("diagnostics");

export default function Page() {
  return <ServiceDetail slug="diagnostics" />;
}
