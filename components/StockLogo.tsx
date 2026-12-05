import Image from "next/image";

export default function StockLogo({ symbol }: { symbol: string }) {
  return (
    <div className="flex size-11 items-center justify-center rounded-xl bg-white p-2">
        <Image src={`/logos/${symbol}.svg`} alt={`${symbol} logo`} width={28} height={28} className="size-full object-contain" />
    </div>
  );
}