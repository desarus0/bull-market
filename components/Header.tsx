import Link from "next/link";
import Image from "next/image";
import GitHubButton from "@/components/GitHubButton";

export default function Header() {
    return (
        <header className="border-b border-white/10">
            <div className="mx-auto max-w-300 px-6 py-4 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-4">
                    <Image src="/bull.svg" alt="" width={44} height={44} />
                    <span className="font-heading text-2xl tracking-tight">
                        <span className="text-primary">bull</span>market
                    </span>
                </Link>

                {/* link to the source code */}
                <GitHubButton />
            </div>
        </header>
    );
}
