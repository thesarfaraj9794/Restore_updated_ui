import ServicePage, { serviceMetadata } from "@/components/ServicePage";

export const metadata = serviceMetadata("personal-accident-covered");

export default function Page() {
  return <ServicePage slug="personal-accident-covered" />;
}
