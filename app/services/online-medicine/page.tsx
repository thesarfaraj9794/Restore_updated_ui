import ServicePage, { serviceMetadata } from "@/components/ServicePage";

export const metadata = serviceMetadata("online-medicine");

export default function Page() {
  return <ServicePage slug="online-medicine" />;
}
