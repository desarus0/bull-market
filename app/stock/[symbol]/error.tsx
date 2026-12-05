"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect } from "react";
import { Button, buttonVariants } from "@/components/ui/button";

export default function StockError({ error, retry }: { error: unknown; retry: () => void }) {
    // log error
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <main className="mx-auto flex w-full max-w-300 flex-col items-center px-6 py-32 text-center">
            <Image src="/bull.svg" alt="" width={72} height={72} className="opacity-30" />
            <h1 className="mt-6 text-3xl font-light tracking-tight">{"Couldn't load this stock"}</h1>
            <p className="mt-3 max-w-md text-muted-foreground">
                {"AlphaAdvantage daily limit may have been reached, or it had a temporary issue. Try again in a moment."}
            </p>
            <div className="mt-8 flex gap-3">
                <Button size="lg" onClick={() => retry()}>Try again</Button>
                <Link href="/" className={buttonVariants({ variant: "outline", size: "lg" })}>
                    Back to all stocks
                </Link>
            </div>
        </main>
    );
}