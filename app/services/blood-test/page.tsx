import ServicePage, { serviceMetadata } from "@/components/ServicePage";

export const metadata = serviceMetadata("blood-test");

export default function Page() {
  return <ServicePage slug="blood-test" />;
}
