export function formatPrice(value: number): string {
    return value.toLocaleString("en-US", { style: "currency", currency: "USD"});
}

export function formatVolume(value: number): string {
    return value.toLocaleString("en-US", { notation: "compact", maximumFractionDigits: 1});
}

export function formatPercent(value: number | null): string {
    if (value === null) return "N/A";
    const sign = value > 0 ? "+" : "";

    return `${sign}${value.toFixed(2)}%`;
}

export function changeColor(value: number | null): string {
    if (value === null) return "text-muted-foreground"; // no applicable value to compare to
    if (value > 0) return "text-gain"; // positive change in %
    if (value < 0) return "text-loss"; // negative change in %

    return "text-muted-foreground"; // no change in %
}

export function displayValue(value: string | undefined): string {
    if (value === undefined || value === "" || value === "None" || value === "-") return "N/A";

    return value;
}

export function formatMarketCap(value: string | undefined): string {
    const num = Number(value);
    if (Number.isNaN(num) || num === 0) return "N/A";

    return num.toLocaleString("en-US", { style: "currency", currency: "USD", notation: "compact", maximumFractionDigits: 1 });
}

export function formatPriceChange(value: number | null): string {
    if (value === null) return "N/A";
    return value.toLocaleString("en-US", { style: "currency", currency: "USD", signDisplay: "exceptZero" });
}