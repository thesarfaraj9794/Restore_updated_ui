import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center py-20">
      <div className="container-x text-center">
        <p className="text-7xl font-extrabold text-brand md:text-9xl dark:text-gold">404</p>
        <h1 className="mt-4 text-2xl font-extrabold text-fg md:text-3xl">We couldn&apos;t find that page</h1>
        <p className="mx-auto mt-3 max-w-md text-muted">It may have moved. Try the search bar above, or head back home.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/">Back to home</Button>
          <Button href="/services" variant="outline">
            Browse services
          </Button>
        </div>
      </div>
    </section>
  );
}
