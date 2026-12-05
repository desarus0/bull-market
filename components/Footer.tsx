import Link from "next/link";
import Image from "next/image";
import { FaGithub, FaLinkedin } from "react-icons/fa";

// footer links: data source + credits
const links = [
    { label: "Alpha Vantage", href: "https://www.alphavantage.co" },
    { label: "Bull icons created by Magnific - Flaticon", href: "https://www.flaticon.com/free-icons/bull" },
    { label: "Simple Icons", href: "https://simpleicons.org" },
    { label: "Wikimedia Commons", href: "https://commons.wikimedia.org" },
];

export default function Footer() {
    return (
        <footer className="mt-auto border-t border-white/10">
            <div className="mx-auto flex max-w-300 flex-col gap-8 px-6 py-12 md:flex-row md:items-center md:justify-between">
                {/* big logo on the left */}
                <Link href="/" className="flex items-center gap-4">
                    <Image src="/bull.svg" alt="" width={56} height={56} />
                    <span className="font-heading text-4xl tracking-tight">
                        <span className="text-primary">bull</span>market
                    </span>
                </Link>

                {/* icons, then the small print with credits */}
                <div className="flex flex-col gap-3 md:items-end">
                    <div className="flex items-center gap-5">
                        <a
                            href="https://www.linkedin.com/in/justinguu"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Justin Gu on LinkedIn"
                            className="text-foreground transition hover:text-primary"
                        >
                            <FaLinkedin className="size-5" />
                        </a>
                        <a
                            href="https://github.com/desarus0/bull-market"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="bullmarket on GitHub"
                            className="text-foreground transition hover:text-primary"
                        >
                            <FaGithub className="size-5" />
                        </a>
                    </div>
                    <p className="text-sm text-muted-foreground">Built by Justin Gu for the TensorWave take-home</p>
                    <p className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground md:justify-end">
                        {links.map((l) => (
                            <a
                                key={l.href}
                                href={l.href}
                                title={l.label}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline underline-offset-4 transition hover:text-foreground"
                            >
                                {l.label}
                            </a>
                        ))}
                    </p>
                </div>
            </div>
        </footer>
    );
}
