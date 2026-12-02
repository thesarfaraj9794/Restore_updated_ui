import ServicePage, { serviceMetadata } from "@/components/ServicePage";

export const metadata = serviceMetadata("hospicase");

export default function Page() {
  return <ServicePage slug="hospicase" />;
}
