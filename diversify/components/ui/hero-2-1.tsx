"use client";

import { useState } from "react";
import { ArrowRight, Menu, X, ChevronDown, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { GlassButton } from "./glass-button";

const Hero2 = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="relative max-h-screen w-full overflow-hidden bg-black flex items-center justify-center">
      {/* Gradient background with grain effect */}
      <div className="flex flex-col items-end absolute -right-60 -top-10 blur-xl z-0 ">
        <div className="h-[10rem] rounded-full w-[60rem] z-1 bg-gradient-to-b blur-[6rem] from-purple-600 to-sky-600"></div>
        <div className="h-[10rem] rounded-full w-[90rem] z-1 bg-gradient-to-b blur-[6rem] from-pink-900 to-yellow-400"></div>
        <div className="h-[10rem] rounded-full w-[60rem] z-1 bg-gradient-to-b blur-[6rem] from-yellow-600 to-sky-500"></div>
      </div>
      <div className="absolute inset-0 z-0 bg-noise opacity-30"></div>

      {/* Content container */}
      <div className="relative z-10 flex flex-col flex-1 justify-center items-center">
        {/* Navigation */}
        <nav className="absolute top-0 left-0 w-full flex items-center justify-between px-4 py-4">
          <div className="flex items-center">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black">
              <Sparkles className="h-5 w-5 text-black" />
            </div>
            <span className="ml-2 text-xl font-bold text-white">Diversify</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {/* <div className="flex items-center space-x-6">
              <NavItem label="How it Works" hasDropdown />
              <NavItem label="Portfolios" hasDropdown />
              <NavItem label="Learn" hasDropdown />
              <NavItem label="AI Quiz" />
            </div> */}
            <div className="flex items-center space-x-3">
              <GlassButton size="default">Connect Wallet</GlassButton>
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="sr-only">Toggle menu</span>
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-white" />
            ) : (
              <Menu className="h-6 w-6 text-white" />
            )}
          </button>
        </nav>

        {/* Mobile Navigation Menu with animation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ y: "-100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-50 flex flex-col p-4 bg-black/95 md:hidden"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black">
                    <Sparkles className="h-5 w-5 text-black" />
                  </div>
                  <span className="ml-2 text-xl font-bold text-white">
                    Diversify
                  </span>
                </div>
                <button onClick={() => setMobileMenuOpen(false)}>
                  <X className="h-6 w-6 text-white" />
                </button>
              </div>
              <div className="mt-8 flex flex-col space-y-6">
                <MobileNavItem label="How it Works" />
                <MobileNavItem label="Portfolios" />
                <MobileNavItem label="Learn" />
                <MobileNavItem label="AI Quiz" />
                <div className="pt-4">
                  <GlassButton className="w-full flex justify-center">Connect Wallet</GlassButton>
                </div>
                <GlassButton className="w-full flex justify-center mt-4">Start AI Risk Quiz</GlassButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Badge */}
        <div className="mx-auto mt-6 flex max-w-fit items-center justify-center space-x-2 rounded-full bg-white/10 px-4 py-2 backdrop-blur-sm cursor-pointer hover:bg-white/20 transition-colors">
          <span className="text-sm font-medium text-white">
            Take the AI Risk Quiz today!
          </span>
          <ArrowRight className="h-4 w-4 text-white" />
        </div>

        {/* Hero section */}
        <div className="container mx-auto mt-12 px-4 text-center">
          <h1 className="mx-auto max-w-4xl text-5xl font-bold leading-tight text-white md:text-6xl lg:text-7xl">
            Personalized On-Chain Portfolios, Powered by AI
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-300">
            Take our AI risk quiz to instantly generate a tailored DeFi portfolio.
            Built on Initia for low-cost deposits and blazing-fast transactions.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
            <GlassButton size="lg">Start AI Risk Quiz</GlassButton>
            <button className="h-12 rounded-full border border-gray-600 px-8 text-base font-medium text-white hover:bg-white/10 transition-colors">
              Explore Initia Infra
            </button>
          </div>

          <div className="relative mx-auto my-20 w-full max-w-6xl">
            <div className="absolute inset-0 rounded shadow-lg bg-white blur-[10rem] bg-grainy opacity-20" />

            {/* Hero Image */}
            {/* <img
              src="https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=2064&auto=format&fit=crop"
              alt="Hero Image"
              className="relative w-full h-auto shadow-md grayscale-100 rounded object-cover"
            /> */}
          </div>
        </div>
      </div>
    </div>
  );
};

function NavItem({
  label,
  hasDropdown,
}: {
  label: string;
  hasDropdown?: boolean;
}) {
  return (
    <div className="flex items-center text-sm text-gray-300 hover:text-white cursor-pointer transition-colors">
      <span>{label}</span>
      {hasDropdown && (
        <ChevronDown className="ml-1 h-4 w-4" />
      )}
    </div>
  );
}

function MobileNavItem({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-between border-b border-gray-800 pb-2 text-lg text-white cursor-pointer hover:text-gray-300 transition-colors">
      <span>{label}</span>
      <ArrowRight className="h-4 w-4 text-gray-400" />
    </div>
  );
}

export { Hero2 };
