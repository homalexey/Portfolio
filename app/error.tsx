"use client";
import { Button } from "@/components/ui/button";

export default function Error({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <div className="wrap py-28 md:py-40">
      <h1 className="display text-5xl">Страница не загрузилась</h1>
      <p className="mt-6 mb-8 text-lg text-muted-foreground">Попробуйте ещё раз через пару секунд.</p>
      <Button size="xl" onClick={() => retry()}>Повторить</Button>
    </div>
  );
}
