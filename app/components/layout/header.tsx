import { Link } from "react-router";
import { WalletMultiButton } from "../wallet/wallet-multi-button";

export function Header() {
  return (
    <header className="sitcky top-0 z-50 w-full border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center space-x-2 flex-shrink-0">
            <span className="font-bold text-xl hidden sm:block">
              Metaplex Uploader
            </span>
          </Link>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-2">
          {/* Wallet */}
          <div className="hidden sm:block">
            <WalletMultiButton variant="outline" />
          </div>
        </div>
      </div>
    </header>
  );
}
