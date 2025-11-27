"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, Search, TicketPercent } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormEvent, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";

export default function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "");
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  
  useEffect(() => {
    setSearchQuery(searchParams.get("q") || "");
  }, [searchParams]);

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    router.push(`/home?q=${encodeURIComponent(searchQuery)}`);
    if(isSheetOpen) {
      setIsSheetOpen(false);
    }
  };

  const navLinks = [
    { href: "/home", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/categories", label: "Categories" },
    { href: "/settings", label: "Settings" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur-sm supports-[backdrop-filter]:bg-card/90">
      <div className="container flex h-14 items-center px-4 md:px-6">
        <div className="mr-4 hidden md:flex">
          <Link href="/home" className="mr-6 flex items-center space-x-2">
            <TicketPercent className="h-6 w-6 text-primary" />
            <span className="hidden font-bold sm:inline-block">Coupify</span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <Link
              href="/home"
              className={`transition-colors hover:text-foreground/80 ${
                pathname === "/home" ? "text-foreground" : "text-foreground/60"
              }`}
            >
              Home
            </Link>
            <Link
              href="/about"
              className={`transition-colors hover:text-foreground/80 ${
                pathname === "/about" ? "text-foreground" : "text-foreground/60"
              }`}
            >
              About
            </Link>
             <Link
              href="/categories"
              className={`transition-colors hover:text-foreground/80 ${
                pathname === "/categories" ? "text-foreground" : "text-foreground/60"
              }`}
            >
              Categories
            </Link>
          </nav>
        </div>

        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            <div className="flex flex-col space-y-4 pt-6">
                <Link href="/home" className="flex items-center space-x-2 px-2">
                    <TicketPercent className="h-6 w-6 text-primary" />
                    <span className="font-bold">Coupify</span>
                </Link>
                <div className="flex flex-col space-y-2">
                {navLinks.map((link) => (
                    <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsSheetOpen(false)}
                    className={`p-2 rounded-md ${
                        pathname === link.href ? "bg-accent text-accent-foreground" : "hover:bg-accent/50"
                    }`}
                    >
                    {link.label}
                    </Link>
                ))}
                </div>
            </div>
          </SheetContent>
        </Sheet>
        
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            <form onSubmit={handleSearch} className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for codes..."
                className="pl-9"
              />
            </form>
          </div>
          <nav className="hidden md:flex items-center gap-2">
            <Button variant="ghost" asChild className="text-foreground/60 hover:text-foreground/80">
              <Link href="/settings">Settings</Link>
            </Button>
             <Button variant="ghost" asChild className="text-foreground/60 hover:text-foreground/80">
              <Link href="/contact">Contact</Link>
            </Button>
          </nav>
          <div className="flex items-center md:hidden">
            <Link href="/home" className="flex items-center space-x-2">
                <TicketPercent className="h-6 w-6 text-primary" />
                <span className="font-bold sr-only">Coupify</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
