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
    if (value === null) return "text-gray-500"; // no applicable value to compare to
    if (value > 0) return "text-green-500"; // positive change in %
    if (value < 0) return "text-red-500"; // negative change in %
    return "text-gray-500"; // no change in %
}