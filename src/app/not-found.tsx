import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Container
      size="narrow"
      className="flex min-h-[60vh] flex-col items-start justify-center py-24"
    >
      <p className="eyebrow">404 · Not found</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
        This route doesn’t resolve.
      </h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        The page you’re looking for doesn’t exist or may have moved.
      </p>
      <Button asChild variant="outline" className="mt-8">
        <Link href="/">
          <ArrowLeft aria-hidden />
          Back to home
        </Link>
      </Button>
    </Container>
  );
}
