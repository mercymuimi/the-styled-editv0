"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, User, ShoppingBag, Menu, X } from "lucide-react";

import Container from "./Container";

const links = [
  { label: "Home", href: "/" },
  { label: "Edit", href: "/edit" },
  { label: "Styling", href: "/styling" },
  { label: "Journal", href: "/journal" },
  { label: "Lifestyle", href: "/lifestyle" },
  { label: "Our Story", href: "/about" },
];

const actions = [
  { label: "Search", href: "/search", Icon: Search },
  { label: "Profile", href: "/profile", Icon: User },
  { label: "Bag", href: "/cart", Icon: ShoppingBag },
];

// Crimson to plum to navy, taken from the logo
const gradient = "bg-linear-to-r from-[#a3124f] via-[#721048] to-[#292874]";

function Logo() {
  return (
    <div className="flex items-center gap-3">
      <Image
        src="/images/logo1.jpg"
        alt=""
        width={44}
        height={44}
        priority
        className="h-11 w-11 rounded-full object-cover ring-1 ring-(--primary)/40"
      />
      <span className="font-(--font-playfair) text-[1.65rem] italic leading-none tracking-tight text-(--foreground)">
        TSE
      </span>
    </div>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  // Stop the page scrolling behind the open mobile menu
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-(--border) bg-(--background)/90 backdrop-blur-xl">
      {/* Brand colour strip */}
      <div aria-hidden="true" className={`h-1 ${gradient}`} />

      <Container>
        <nav
          className="flex h-20 items-center justify-between lg:h-22"
          aria-label="Main navigation"
        >
          <Link
            href="/"
            onClick={close}
            aria-label="The Styled Edit, home"
            className="shrink-0"
          >
            <Logo />
          </Link>

          {/* Desktop links */}
          <div className="hidden items-center gap-8 lg:flex xl:gap-10">
            {links.map((link) => {
              const active = isActive(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`group relative whitespace-nowrap py-2 text-[12px] uppercase tracking-[0.18em] transition-colors duration-300 hover:text-(--primary) ${
                    active ? "text-(--foreground)" : "text-(--muted)"
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 h-0.5 ${gradient} transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Desktop actions */}
          <div className="hidden items-center lg:flex">
            <Link
              href="/community"
              className={`${gradient} whitespace-nowrap rounded-full px-6 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-white shadow-(--shadow-soft) transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90`}
            >
              Join Community
            </Link>

            <div className="ml-6 flex items-center gap-3 xl:ml-8 xl:gap-5">
              {actions.map(({ label, href, Icon }) => (
                <Link
                  key={href}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center text-(--foreground) transition-colors duration-300 hover:text-(--primary)"
                >
                  <Icon size={18} strokeWidth={1.5} />
                </Link>
              ))}
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="flex h-11 w-11 items-center justify-center text-(--foreground) hover:text-(--primary) lg:hidden"
          >
            {open ? (
              <X size={22} strokeWidth={1.5} />
            ) : (
              <Menu size={22} strokeWidth={1.5} />
            )}
          </button>
        </nav>
      </Container>

      {/* Mobile menu */}
      <div
        id="mobile-navigation"
        className={`overflow-hidden bg-(--background) transition-all duration-300 ease-out lg:hidden ${
          open
            ? "visible max-h-[calc(100dvh-84px)] border-t border-(--border) opacity-100"
            : "invisible max-h-0 opacity-0"
        }`}
      >
        <div className="max-h-[calc(100dvh-84px)] overflow-y-auto">
          <Container>
            <div className="flex flex-col py-7">
              {links.map((link) => {
                const active = isActive(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={close}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between border-b border-(--border) py-4 text-sm uppercase tracking-[0.18em] ${
                      active ? "text-(--primary)" : "text-(--muted)"
                    }`}
                  >
                    {link.label}
                    {active && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-(--primary)"
                      />
                    )}
                  </Link>
                );
              })}

              <Link
                href="/community"
                onClick={close}
                className={`mt-7 ${gradient} rounded-full px-5 py-4 text-center text-xs font-medium uppercase tracking-[0.2em] text-white`}
              >
                Join Community
              </Link>

              <div className="mt-7 grid grid-cols-3 border-t border-(--border) pt-6">
                {actions.map(({ label, href, Icon }) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={close}
                    className="flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.12em] text-(--muted) hover:text-(--primary)"
                  >
                    <Icon size={17} strokeWidth={1.5} />
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          </Container>
        </div>
      </div>
    </header>
  );
}