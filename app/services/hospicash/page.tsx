import ServiceDetail, { serviceMetadata } from "@/components/ServiceDetail";

export const metadata = serviceMetadata("hospicash");

export default function Page() {
  return <ServiceDetail slug="hospicash" />;
}
