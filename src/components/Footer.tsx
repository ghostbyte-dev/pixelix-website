import { GithubIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import Link from "next/link";
import MastodonIcon from "./icons/MastodonIcon";

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-20 pb-3">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between gap-12 mb-16">
          {/* Brand column */}
          <div className="md:w-1/3">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-linear-to-br from-primary to-lime-600 rounded-xl flex items-center justify-center text-black font-bold text-xl">
                <Image
                  src="/logo_dark.svg"
                  height={22}
                  width={22}
                  alt="Pixelix logo"
                />
              </div>
              <h3 className="text-3xl font-bold">Pixelix</h3>
            </div>
            <p className="mb-8 text-zinc-400 text-lg">
              An open-source Android, iOS and web client for Pixelfed and
              Vernissage.
            </p>
            <div className="flex gap-4">
              <Link
                href="https://github.com/ghostbyte-dev/pixelix"
                className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center text-primary hover:bg-primary hover:text-black transition-colors"
              >
                <HugeiconsIcon icon={GithubIcon} className="h-6 w-6" />
              </Link>

              <Link
                href="https://mastodon.social/@pixelix"
                target="_blank"
                className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center text-primary hover:bg-primary hover:text-black transition-colors"
                rel="noopener noreferrer me"
              >
                <div className="w-5 h-5 relative">
                  <MastodonIcon />
                </div>
              </Link>
            </div>
          </div>

          {/* Links columns */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-10 md:w-2/3">
            <div>
              <h3 className="text-xl font-bold mb-6 text-primary">
                Navigation
              </h3>
              <ul className="space-y-4">
                <li>
                  <Link
                    href="/#features"
                    className="text-zinc-400 hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    Features
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#download"
                    className="text-zinc-400 hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    Download
                  </Link>
                </li>
                <li>
                  <Link
                    href="https://web.pixelix.social"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-400 hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    Web App
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-6 text-primary">Legal</h3>
              <ul className="space-y-4">
                <li>
                  <Link
                    href="/privacy"
                    className="text-zinc-400 hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/imprint"
                    className="text-zinc-400 hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    Imprint
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-6 text-primary">Resources</h3>
              <ul className="space-y-4">
                <li>
                  <Link
                    href="https://pixelfed.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-400 hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    Pixelfed Official
                  </Link>
                </li>
                <li>
                  <Link
                    href="https://github.com/ghostbyte-dev/pixelix"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-400 hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    Source Code
                  </Link>
                </li>
                <li>
                  <Link
                    href="https://github.com/ghostbyte-dev/pixelix/issues"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-400 hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    Report an Issue
                  </Link>
                </li>

                <li>
                  <Link
                    href="https://plausible.ghostbyte.dev/app.pixelix.social"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-400 hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    Page Analytics
                  </Link>
                </li>

                <li>
                  <Link
                    href="https://github-release-stats.ghostbyte.dev/ghostbyte-dev/pixelix"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-400 hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    Github Release Stats
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="w-full flex justify-center">
          <div className="font-semibold">
            A{" "}
            <Link
              href="https://ghostbyte.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline text-primary font-semibold"
            >
              Ghostbyte
            </Link>{" "}
            Production
          </div>
        </div>
      </div>
    </footer>
  );
}
