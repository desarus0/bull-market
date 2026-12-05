"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function StockError({ error, retry }: { error: unknown; retry: () => void }) {
    // log error
    useEffect(() => {
        console.error(error)
    }, [error]);

    return (
        <main>
            <h1>{"Couldn't load this stock"}</h1>
            <p>{"This could be the server's API daily limit being hit or a temporary problem."}</p>
            <button onClick={() => retry()}>Try again</button>
            <Link href="/">Return to home</Link>
        </main>
    );
}