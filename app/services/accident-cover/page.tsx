import ServiceDetail, { serviceMetadata } from "@/components/ServiceDetail";

export const metadata = serviceMetadata("accident-cover");

export default function Page() {
  return <ServiceDetail slug="accident-cover" />;
}
