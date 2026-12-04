export type Stock = {
    symbol: string;
    name: string;
    category: string;
};

export const STOCKS: Stock[] = [
    // Semiconductors
    { symbol: "AMD", name: "Advanced Micro Devices, Inc.", category: "Semiconductors" },
    { symbol: "NVDA", name: "NVIDIA Corporation", category: "Semiconductors" },
    { symbol: "INTC", name: "Intel Corporation", category: "Semiconductors" },
    { symbol: "AVGO", name: "Broadcom Inc.", category: "Semiconductors" },
    { symbol: "TSM", name: "Taiwan Semiconductor Manufacturing Company Limited", category: "Semiconductors" },
    { symbol: "MU", name: "Micron Technology, Inc.", category: "Semiconductors" },
    { symbol: "ARM", name: "Arm Holdings PLC", category: "Semiconductors" },

    // Cloud & Infrastructure
    { symbol: "MSFT", name: "Microsoft Corporation", category: "Cloud & Infrastructure" },
    { symbol: "AMZN", name: "Amazon.com, Inc.", category: "Cloud & Infrastructure" },
    { symbol: "GOOGL", name: "Alphabet Inc.", category: "Cloud & Infrastructure" },
    { symbol: "ORCL", name: "Oracle Corporation", category: "Cloud & Infrastructure" },

    // AI & Software
    { symbol: "ANT", name: "Anthropic, PBC", category: "AI & Software" },
    { symbol: "META", name: "Meta Platforms, Inc.", category: "AI & Software" },

    // Consumer Tech
    { symbol: "AAPL", name: "Apple Inc.", category: "Consumer Tech" },
    { symbol: "TSLA", name: "Tesla, Inc.", category: "Consumer Tech" },
    { symbol: "NFLX", name: "Netflix, Inc.", category: "Consumer Tech" },
];
