import ServicePage, { serviceMetadata } from "@/components/ServicePage";

export const metadata = serviceMetadata("online-doctor-consultation");

export default function Page() {
  return <ServicePage slug="online-doctor-consultation" />;
}
