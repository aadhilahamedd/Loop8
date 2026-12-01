"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  Gamepad2,
  MessageCircle,
  Phone,
  RotateCcw,
  User,
} from "lucide-react";
import { BookingGameKey, SITE_CONFIG } from "@/lib/site-config";
import {
  addDaysToISODate,
  BookingRequestPayload,
  buildWhatsAppBookingUrl,
  formatDisplayDate,
  formatHour12,
  getAvailableHourlySlots,
  getDateChipParts,
  getShopNow,
} from "@/lib/booking-utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface FormErrors {
  date?: string;
  slot?: string;
  name?: string;
  phone?: string;
}

interface BookingSectionProps {
  standalone?: boolean;
}

interface UnitOption {
  id: string;
  label: string;
  summaryLabel: string;
  count: number;
}

export function BookingSection({ standalone = false }: BookingSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { booking, contact } = SITE_CONFIG;

  const [referenceNow, setReferenceNow] = useState<Date | null>(null);
  const [gameKey, setGameKey] = useState<BookingGameKey>("pool");
  const [selectedUnitId, setSelectedUnitId] = useState<string>("0");
  const [ps5Players, setPs5Players] = useState<number>(1);
  const [customDate, setCustomDate] = useState<string | null>(null);
  const [selectedStartHour, setSelectedStartHour] = useState<number | null>(null);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRequest, setSubmittedRequest] =
    useState<BookingRequestPayload | null>(null);

  useEffect(() => {
    const syncClock = () => setReferenceNow(new Date());
    const initTimer = window.setTimeout(syncClock, 0);
    const minuteInterval = window.setInterval(syncClock, 60_000);
    return () => {
      window.clearTimeout(initTimer);
      window.clearInterval(minuteInterval);
    };
  }, []);

  const shopTodayISO = useMemo(
    () => (referenceNow ? getShopNow(booking.timezone, referenceNow).dateISO : ""),
    [booking.timezone, referenceNow]
  );

  const defaultDateISO = useMemo(() => {
    if (!shopTodayISO || !referenceNow) return "";
    const todaySlots = getAvailableHourlySlots(shopTodayISO, booking, referenceNow);
    return todaySlots.length > 0
      ? shopTodayISO
      : addDaysToISODate(shopTodayISO, 1);
  }, [shopTodayISO, booking, referenceNow]);

  const selectedDate = customDate ?? defaultDateISO;

  const maxDateISO = useMemo(
    () =>
      shopTodayISO ? addDaysToISODate(shopTodayISO, booking.maxAdvanceDays) : "",
    [shopTodayISO, booking.maxAdvanceDays]
  );

  const quickDates = useMemo(() => {
    if (!defaultDateISO) return [];
    return Array.from({ length: 7 }, (_, i) =>
      addDaysToISODate(defaultDateISO, i)
    );
  }, [defaultDateISO]);

  const activeCategory = booking.categories[gameKey];

  const unitOptions = useMemo<UnitOption[]>(() => {
    const [first, second] = activeCategory.units;
    const base: UnitOption[] = [
      { id: "0", label: first, summaryLabel: first, count: 1 },
      { id: "1", label: second, summaryLabel: second, count: 1 },
    ];
    if (gameKey === "pool") {
      base.push({
        id: "both",
        label: `Both Tables (${first} & ${second})`,
        summaryLabel: `${first} & ${second} (2 Tables)`,
        count: 2,
      });
    }
    return base;
  }, [activeCategory.units, gameKey]);

  const activeUnitOption =
    unitOptions.find((u) => u.id === selectedUnitId) ?? unitOptions[0];

  const activePs5Tier =
    booking.ps5PlayerTiers.find((t) => t.players === ps5Players) ??
    booking.ps5PlayerTiers[0];

  const unitPricePerHour =
    gameKey === "ps5"
      ? activePs5Tier.pricePerHour
      : activeCategory.pricePerHour;

  const totalAmount = unitPricePerHour * activeUnitOption.count;

  const availableSlots = useMemo(() => {
    if (!selectedDate || !referenceNow) return [];
    return getAvailableHourlySlots(selectedDate, booking, referenceNow);
  }, [selectedDate, booking, referenceNow]);

  const activeSlot = useMemo(
    () => availableSlots.find((s) => s.startHour === selectedStartHour) ?? null,
    [availableSlots, selectedStartHour]
  );

  const whatsappConfigured = Boolean(
    contact.whatsappNumber && contact.whatsappNumber.replace(/\D/g, "").length >= 8
  );

  useGSAP(
    () => {
      if (!sectionRef.current || standalone) return;
      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.fromTo(
        ".booking-reveal",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.07,
          ease: "power2.out",
          force3D: true,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 86%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [standalone] }
  );

  const handleCategoryChange = (nextKey: BookingGameKey) => {
    setGameKey(nextKey);
    setSelectedUnitId("0");
  };

  const handleDateChange = (nextDate: string) => {
    if (!nextDate) return;
    setCustomDate(nextDate);
    setSelectedStartHour(null);
    setErrors((prev) => ({ ...prev, date: undefined, slot: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    if (!selectedDate || (shopTodayISO && selectedDate < shopTodayISO)) {
      nextErrors.date = "Please choose today or a future date.";
    }

    if (!activeSlot) {
      nextErrors.slot = "Please select a valid 1-hour time slot.";
    }

    const trimmedName = customerName.trim();
    if (trimmedName.length < 2) {
      nextErrors.name = "Please enter your name.";
    }

    const cleanedPhone = customerPhone.trim();
    const digitsCount = cleanedPhone.replace(/\D/g, "").length;
    if (digitsCount < 8 || digitsCount > 15) {
      nextErrors.phone = "Please enter a valid phone number.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});

    const payload: BookingRequestPayload = {
      customerName: trimmedName,
      customerPhone: cleanedPhone,
      gameKey,
      gameLabel: activeCategory.label,
      unit: activeUnitOption.summaryLabel,
      unitCount: activeUnitOption.count,
      playersLabel: gameKey === "ps5" ? activePs5Tier.label : undefined,
      dateISO: selectedDate,
      dateFormatted: formatDisplayDate(selectedDate),
      startTime: activeSlot!.startLabel,
      endTime: activeSlot!.endLabel,
      durationHours: booking.durationHours,
      totalAmount,
      currency: activeCategory.currency,
    };

    setSubmittedRequest(payload);
  };

  const whatsappUrl = useMemo(() => {
    if (!submittedRequest) return null;
    return buildWhatsAppBookingUrl(contact.whatsappNumber, submittedRequest);
  }, [contact.whatsappNumber, submittedRequest]);

  return (
    <section
      id="booking"
      ref={sectionRef}
      className={`relative w-full overflow-x-clip border-y border-[#23150F]/10 bg-[#EFE9DF] ${
        standalone ? "py-10 sm:py-16 lg:py-24" : "py-16 sm:py-24 lg:py-32"
      }`}
    >
      {/* Subtle warm crema radial highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_35%_at_50%_0%,rgba(200,157,112,0.18),transparent_65%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        {standalone && (
          <div className="mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#746257] transition-colors hover:text-[#23150F]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to LOOP 8</span>
            </Link>
          </div>
        )}

        {/* Header */}
        <div className="mb-8 sm:mb-14 flex flex-col justify-between gap-4 sm:gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="booking-reveal mb-2.5 sm:mb-4 font-mono text-xs uppercase tracking-[0.22em] text-[#6B442E]">
              RESERVE YOUR SESSION
            </p>
            {standalone ? (
              <h1 className="booking-reveal text-[2.25rem] sm:text-5xl lg:text-6xl font-bold uppercase leading-[0.96] tracking-[-0.035em] text-[#23150F]">
                BOOK YOUR
                <br />
                NEXT HOUR.
              </h1>
            ) : (
              <h2 className="booking-reveal text-[2.25rem] sm:text-5xl lg:text-6xl font-bold uppercase leading-[0.96] tracking-[-0.035em] text-[#23150F]">
                BOOK YOUR
                <br />
                NEXT HOUR.
              </h2>
            )}
          </div>

          <div className="booking-reveal max-w-md space-y-2">
            <p className="text-[15px] sm:text-base lg:text-lg leading-relaxed text-[#746257]">
              Reserve an 8-Ball Pool table or a PS5 console — single or both
              together — for a full 1-hour session.
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#746257]/90">
              HOURS ({booking.timezoneLabel}):{" "}
              {formatHour12(booking.openingHour)} –{" "}
              {formatHour12(booking.closingHour)}
              {!booking.hoursConfirmed && " · SUBJECT TO CONFIRMATION"}
            </p>
            {!standalone && (
              <Link
                href="/booking"
                className="inline-flex items-center gap-1.5 pt-1 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-[#6B442E] hover:underline"
              >
                <span>Open Full Booking Page</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </div>

        {/* Main Booking Card (Crisp Cream Surface + Deep Coffee Summary Column) */}
        <div className="booking-reveal mx-auto rounded-2xl sm:rounded-3xl border border-[#23150F]/12 bg-[#FCF9F4] p-4 sm:p-8 lg:p-12 shadow-[0_24px_60px_rgba(35,21,15,0.08)]">
          <AnimatePresence mode="wait">
            {!submittedRequest ? (
              <motion.form
                key="booking-form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                onSubmit={handleSubmit}
                noValidate
                className="grid gap-7 sm:gap-10 lg:grid-cols-12"
              >
                {/* Left Column: Game, Table/Console, Date, Time */}
                <div className="lg:col-span-7 min-w-0 space-y-6 sm:space-y-8">
                  {/* 1. Select Game Category */}
                  <div>
                    <label className="mb-2.5 sm:mb-3 block font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#6B442E]">
                      01 · SELECT GAME
                    </label>
                    <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
                      {(["pool", "ps5"] as BookingGameKey[]).map((key) => {
                        const cat = booking.categories[key];
                        const active = gameKey === key;
                        return (
                          <motion.button
                            key={key}
                            type="button"
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleCategoryChange(key)}
                            className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-2xl border p-3.5 sm:p-5 text-left transition-all ${
                              active
                                ? "border-[#23150F] bg-[#23150F] text-[#F6F2EB] shadow-[0_10px_24px_rgba(35,21,15,0.2)]"
                                : "border-[#23150F]/14 bg-[#F6F2EB] text-[#23150F] hover:border-[#6B442E]/50"
                            }`}
                          >
                            <div className="min-w-0">
                              <span
                                className={`block text-[15px] sm:text-lg font-semibold ${
                                  active ? "text-[#F6F2EB]" : "text-[#23150F]"
                                }`}
                              >
                                {cat.label}
                              </span>
                              <span
                                className={`mt-1 block font-mono text-[13px] ${
                                  active ? "text-[#D9B48A]" : "text-[#6B442E]"
                                }`}
                              >
                                {key === "ps5"
                                  ? `From ${cat.currency}${cat.pricePerHour} / hr`
                                  : `${cat.currency}${cat.pricePerHour} / hr`}
                              </span>
                            </div>
                            <span
                              className={`flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border ${
                                active
                                  ? "border-[#D9B48A] bg-[#D9B48A]/15 text-[#D9B48A]"
                                  : "border-[#23150F]/20 text-[#6B442E]"
                              }`}
                            >
                              {key === "pool" ? (
                                <span className="font-mono text-xs sm:text-sm font-bold">
                                  8
                                </span>
                              ) : (
                                <Gamepad2 className="h-4 w-4" />
                              )}
                            </span>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 2. Select Table or Console */}
                  <div>
                    <label className="mb-2.5 sm:mb-3 block font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#6B442E]">
                      02 · {activeCategory.unitLabel.toUpperCase()}
                    </label>
                    <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                      {unitOptions.map((opt) => {
                        const active = activeUnitOption.id === opt.id;
                        const isBoth = opt.count === 2;
                        return (
                          <motion.button
                            key={opt.id}
                            type="button"
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setSelectedUnitId(opt.id)}
                            className={`flex min-h-[50px] items-center justify-between gap-2 rounded-xl border px-3.5 py-3 text-left text-[13.5px] sm:text-sm font-semibold transition-all ${
                              isBoth ? "col-span-2" : ""
                            } ${
                              active
                                ? "border-[#23150F] bg-[#23150F] text-[#F6F2EB]"
                                : "border-[#23150F]/14 bg-[#F6F2EB] text-[#23150F] hover:border-[#6B442E]/50"
                            }`}
                          >
                            <span>{opt.label}</span>
                            <span
                              className={`shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[11px] ${
                                active
                                  ? "bg-[#D9B48A]/20 text-[#D9B48A]"
                                  : "bg-[#23150F]/8 text-[#6B442E]"
                              }`}
                            >
                              {activeCategory.currency}
                              {unitPricePerHour * opt.count}
                            </span>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  {/* PS5 Per-Player Pricing Selector (1, 2, 3, or 4 Players playing together) */}
                  {gameKey === "ps5" && (
                    <div>
                      <div className="mb-2.5 sm:mb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <label className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#6B442E]">
                          PLAYERS PLAYING TOGETHER (1 HOUR)
                        </label>
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#746257]">
                          1P ₹150 · 2P ₹200 · 3–4P ₹300
                        </span>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {booking.ps5PlayerTiers.map((tier) => {
                          const active = ps5Players === tier.players;
                          return (
                            <motion.button
                              key={tier.players}
                              type="button"
                              whileTap={{ scale: 0.97 }}
                              onClick={() => setPs5Players(tier.players)}
                              className={`flex min-h-[54px] flex-col items-center justify-center rounded-xl border px-3 py-2.5 text-center transition-all ${
                                active
                                  ? "border-[#23150F] bg-[#23150F] text-[#F6F2EB]"
                                  : "border-[#23150F]/14 bg-[#F6F2EB] text-[#23150F] hover:border-[#6B442E]/50"
                              }`}
                            >
                              <span className="text-[13.5px] font-semibold">
                                {tier.label}
                              </span>
                              <span
                                className={`mt-0.5 font-mono text-[11px] ${
                                  active ? "text-[#D9B48A]" : "text-[#6B442E]"
                                }`}
                              >
                                {activeCategory.currency}
                                {tier.pricePerHour} / hr
                              </span>
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* 3. Select Booking Date */}
                  <div className="min-w-0">
                    <label
                      htmlFor="booking-date"
                      className="mb-2.5 sm:mb-3 block font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#6B442E]"
                    >
                      03 · SELECT DATE
                    </label>

                    {quickDates.length > 0 && shopTodayISO && (
                      <div className="mb-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                        {quickDates.map((iso) => {
                          const chip = getDateChipParts(iso, shopTodayISO);
                          const isSelected = selectedDate === iso;
                          return (
                            <button
                              key={iso}
                              type="button"
                              onClick={() => handleDateChange(iso)}
                              className={`flex min-w-[74px] shrink-0 flex-col items-center justify-center rounded-xl border px-2.5 py-2.5 text-center transition-all ${
                                isSelected
                                  ? "border-[#23150F] bg-[#23150F] text-[#F6F2EB]"
                                  : "border-[#23150F]/14 bg-[#F6F2EB] text-[#746257] hover:border-[#6B442E]/50 hover:text-[#23150F]"
                              }`}
                            >
                              <span
                                className={`font-mono text-[9px] uppercase tracking-[0.12em] ${
                                  isSelected ? "text-[#D9B48A]" : "text-[#746257]"
                                }`}
                              >
                                {chip.badge}
                              </span>
                              <span
                                className={`mt-0.5 text-base font-bold leading-tight ${
                                  isSelected ? "text-[#F6F2EB]" : "text-[#23150F]"
                                }`}
                              >
                                {chip.dayNum}
                              </span>
                              <span
                                className={`font-mono text-[10px] uppercase ${
                                  isSelected
                                    ? "text-[#F6F2EB]/75"
                                    : "text-[#746257]"
                                }`}
                              >
                                {chip.month}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    <div className="relative flex h-12 w-full items-center overflow-hidden rounded-xl border border-[#23150F]/18 bg-[#F6F2EB] px-3.5 focus-within:border-[#23150F]">
                      <Calendar className="mr-2.5 h-4 w-4 shrink-0 text-[#6B442E]" />
                      <span className="flex-1 truncate text-sm font-medium text-[#23150F]">
                        {selectedDate
                          ? formatDisplayDate(selectedDate)
                          : "Choose a date"}
                      </span>
                      <span className="ml-2 shrink-0 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6B442E]">
                        Change
                      </span>
                      <input
                        id="booking-date"
                        type="date"
                        min={shopTodayISO}
                        max={maxDateISO}
                        value={selectedDate}
                        onChange={(e) => handleDateChange(e.target.value)}
                        aria-label="Choose booking date"
                        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                      />
                    </div>
                    {errors.date && (
                      <p className="mt-2 text-xs text-red-700">{errors.date}</p>
                    )}
                  </div>

                  {/* 4. Hourly Time Slot Selector */}
                  <div>
                    <div className="mb-2.5 sm:mb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <label className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#6B442E]">
                        04 · SELECT START TIME (1 HOUR)
                      </label>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#746257]">
                        PENDING SHOP CONFIRMATION
                      </span>
                    </div>

                    {availableSlots.length > 0 ? (
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-2.5">
                        {availableSlots.map((slot) => {
                          const selected =
                            selectedStartHour === slot.startHour;
                          return (
                            <motion.button
                              key={slot.startHour}
                              type="button"
                              whileTap={{ scale: 0.96 }}
                              onClick={() => {
                                setSelectedStartHour(slot.startHour);
                                setErrors((prev) => ({
                                  ...prev,
                                  slot: undefined,
                                }));
                              }}
                              className={`flex min-h-[56px] flex-col items-center justify-center rounded-xl border px-2 py-2.5 text-center transition-all ${
                                selected
                                  ? "border-[#23150F] bg-[#23150F] text-[#F6F2EB]"
                                  : "border-[#23150F]/14 bg-[#F6F2EB] text-[#23150F] hover:border-[#6B442E]/60"
                              }`}
                            >
                              <span className="font-mono text-[13px] font-semibold">
                                {slot.startLabel}
                              </span>
                              <span
                                className={`mt-0.5 font-mono text-[11px] ${
                                  selected
                                    ? "text-[#D9B48A]"
                                    : "text-[#746257]"
                                }`}
                              >
                                to {slot.endLabel}
                              </span>
                            </motion.button>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="rounded-2xl border border-[#23150F]/12 bg-[#F6F2EB] p-4 text-xs sm:text-sm text-[#746257]">
                        {selectedDate ? (
                          <>
                            No remaining 1-hour slots are left for{" "}
                            <span className="font-medium text-[#23150F]">
                              {formatDisplayDate(selectedDate)}
                            </span>{" "}
                            within club hours. Please choose tomorrow or a future
                            date.
                          </>
                        ) : (
                          "Loading available hourly slots..."
                        )}
                      </div>
                    )}
                    {errors.slot && (
                      <p className="mt-2 text-xs text-red-700">{errors.slot}</p>
                    )}
                  </div>
                </div>

                {/* Right Column: Deep Coffee Customer Info, Summary & Submit */}
                <div className="lg:col-span-5 min-w-0 flex flex-col justify-between rounded-2xl bg-[#23150F] p-5 sm:p-7 text-[#F6F2EB]">
                  <div className="space-y-4 sm:space-y-5">
                    <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#D9B48A]">
                      05 · YOUR DETAILS
                    </p>

                    {/* Customer Name */}
                    <div className="min-w-0">
                      <label
                        htmlFor="customer-name"
                        className="mb-1.5 block text-[13px] font-medium text-[#F6F2EB]/85"
                      >
                        Full Name
                      </label>
                      <div className="relative w-full">
                        <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B8A89B]" />
                        <input
                          id="customer-name"
                          type="text"
                          autoComplete="name"
                          placeholder="Enter your name"
                          value={customerName}
                          onChange={(e) => {
                            setCustomerName(e.target.value);
                            setErrors((prev) => ({ ...prev, name: undefined }));
                          }}
                          className="box-border h-12 w-full max-w-full min-w-0 appearance-none rounded-xl border border-[#F6F2EB]/18 bg-[#2E1C14] pl-10 pr-4 text-base sm:text-sm text-[#F6F2EB] placeholder:text-[#B8A89B]/70 focus:border-[#D9B48A] focus:outline-none"
                        />
                      </div>
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-[#FCA5A5]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Customer Phone */}
                    <div className="min-w-0">
                      <label
                        htmlFor="customer-phone"
                        className="mb-1.5 block text-[13px] font-medium text-[#F6F2EB]/85"
                      >
                        Phone Number
                      </label>
                      <div className="relative w-full">
                        <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B8A89B]" />
                        <input
                          id="customer-phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          placeholder="Enter your phone number"
                          value={customerPhone}
                          onChange={(e) => {
                            setCustomerPhone(e.target.value);
                            setErrors((prev) => ({ ...prev, phone: undefined }));
                          }}
                          className="box-border h-12 w-full max-w-full min-w-0 appearance-none rounded-xl border border-[#F6F2EB]/18 bg-[#2E1C14] pl-10 pr-4 text-base sm:text-sm text-[#F6F2EB] placeholder:text-[#B8A89B]/70 focus:border-[#D9B48A] focus:outline-none"
                        />
                      </div>
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-[#FCA5A5]">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* Live Booking Summary */}
                    <div className="mt-4 rounded-2xl border border-[#C89D70]/25 bg-[#1A0F0A] p-4 sm:p-5 space-y-2.5">
                      <div className="flex items-center justify-between gap-2 text-[13px] text-[#B8A89B]">
                        <span className="shrink-0">Game</span>
                        <span className="font-medium text-right text-[#F6F2EB]">
                          {activeCategory.label}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 text-[13px] text-[#B8A89B]">
                        <span className="shrink-0">Setup</span>
                        <span className="font-medium text-right text-[#F6F2EB]">
                          {activeUnitOption.summaryLabel}
                        </span>
                      </div>
                      {gameKey === "ps5" && (
                        <div className="flex items-center justify-between gap-2 text-[13px] text-[#B8A89B]">
                          <span className="shrink-0">Players</span>
                          <span className="font-medium text-right text-[#F6F2EB]">
                            {activePs5Tier.label} ({activeCategory.currency}
                            {activePs5Tier.pricePerHour}/hr)
                          </span>
                        </div>
                      )}
                      <div className="flex items-center justify-between gap-2 text-[13px] text-[#B8A89B]">
                        <span className="shrink-0">Date</span>
                        <span className="font-medium text-right text-[#F6F2EB]">
                          {selectedDate
                            ? formatDisplayDate(selectedDate)
                            : "Select date"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 text-[13px] text-[#B8A89B]">
                        <span className="inline-flex items-center gap-1.5 shrink-0">
                          <Clock className="h-3.5 w-3.5 text-[#D9B48A]" />
                          Time Slot
                        </span>
                        <span className="font-mono font-medium text-right text-[#F6F2EB]">
                          {activeSlot
                            ? `${activeSlot.startLabel} – ${activeSlot.endLabel}`
                            : "Select a slot"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 text-[13px] text-[#B8A89B]">
                        <span className="shrink-0">Duration</span>
                        <span className="font-medium text-[#F6F2EB]">
                          {booking.durationHours} Hour
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between border-t border-[#F6F2EB]/12 pt-3">
                        <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#F6F2EB]/85">
                          TOTAL AMOUNT
                        </span>
                        <span className="font-mono text-2xl font-bold text-[#D9B48A]">
                          {activeCategory.currency}
                          {totalAmount}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Submit & Notice */}
                  <div className="mt-5 sm:mt-6 space-y-3">
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#F6F2EB] px-5 py-3 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] text-[#23150F] transition-colors hover:bg-[#D9B48A]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>BOOK VIA WHATSAPP</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </motion.button>

                    <p className="text-center text-xs leading-relaxed text-[#B8A89B]">
                      Your booking request will be sent to LOOP 8. Our team will
                      confirm your selected slot through WhatsApp.
                    </p>
                  </div>
                </div>
              </motion.form>
            ) : (
              /* ============================================================
                 BOOKING CONFIRMATION-PENDING SCREEN
                 ============================================================ */
              <motion.div
                key="booking-pending"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto max-w-2xl py-2 sm:py-4 text-center"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full border border-[#6B442E]/35 bg-[#EFE9DF] text-[#6B442E]">
                  <CheckCircle2 className="h-6 w-6 sm:h-7 sm:w-7" />
                </div>

                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#6B442E]">
                  PENDING CONFIRMATION
                </p>
                <h3 className="mt-2 text-2xl sm:text-4xl font-bold uppercase tracking-[-0.03em] text-[#23150F]">
                  REQUEST SENT
                </h3>
                <p className="mx-auto mt-2.5 max-w-lg text-sm sm:text-base leading-relaxed text-[#746257]">
                  Your booking request is ready. Please send the message on
                  WhatsApp and wait for LOOP 8 to confirm your slot.
                </p>

                <div className="mt-6 rounded-2xl border border-[#23150F]/14 bg-[#F6F2EB] p-4 sm:p-6 text-left">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#746257]">
                        CUSTOMER
                      </span>
                      <span className="mt-1 block font-semibold text-[#23150F]">
                        {submittedRequest.customerName}
                      </span>
                      <span className="block text-xs text-[#746257]">
                        {submittedRequest.customerPhone}
                      </span>
                    </div>
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#746257]">
                        GAME &amp; SETUP
                      </span>
                      <span className="mt-1 block font-semibold text-[#23150F]">
                        {submittedRequest.gameLabel} · {submittedRequest.unit}
                      </span>
                      {submittedRequest.playersLabel && (
                        <span className="block text-xs text-[#6B442E]">
                          {submittedRequest.playersLabel}
                        </span>
                      )}
                    </div>
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#746257]">
                        DATE &amp; TIME
                      </span>
                      <span className="mt-1 block font-semibold text-[#23150F]">
                        {submittedRequest.dateFormatted}
                      </span>
                      <span className="block font-mono text-xs text-[#6B442E]">
                        {submittedRequest.startTime} – {submittedRequest.endTime}{" "}
                        ({submittedRequest.durationHours} Hour)
                      </span>
                    </div>
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#746257]">
                        TOTAL &amp; STATUS
                      </span>
                      <span className="mt-1 block font-mono text-lg font-bold text-[#23150F]">
                        {submittedRequest.currency}
                        {submittedRequest.totalAmount}
                      </span>
                      <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#6B442E]">
                        Pending Confirmation
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 sm:mt-8 flex flex-col items-center gap-4">
                  {whatsappConfigured && whatsappUrl ? (
                    <motion.a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#23150F] px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-[#F6F2EB] transition-colors hover:bg-[#6B442E]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>CONTINUE TO WHATSAPP</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </motion.a>
                  ) : (
                    <div className="flex w-full items-start gap-3 rounded-2xl border border-[#6B442E]/30 bg-[#EFE9DF] p-4 text-left text-xs sm:text-sm text-[#23150F]">
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#6B442E]" />
                      <div>
                        <p className="font-semibold text-[#23150F]">
                          WhatsApp number not configured yet
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#746257]">
                          Administrator: please set{" "}
                          <code className="rounded bg-[#FCF9F4] px-1.5 py-0.5 font-mono text-[#6B442E]">
                            contact.whatsappNumber
                          </code>{" "}
                          in{" "}
                          <code className="rounded bg-[#FCF9F4] px-1.5 py-0.5 font-mono text-[#6B442E]">
                            lib/site-config.ts
                          </code>{" "}
                          to enable direct WhatsApp booking dispatch.
                        </p>
                      </div>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setSubmittedRequest(null)}
                    className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#746257] transition-colors hover:text-[#23150F]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Edit Booking Request</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
