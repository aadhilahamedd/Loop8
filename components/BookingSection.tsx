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
  const [customDate, setCustomDate] = useState<string | null>(null);
  const [selectedStartHour, setSelectedStartHour] = useState<number | null>(null);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRequest, setSubmittedRequest] =
    useState<BookingRequestPayload | null>(null);

  // Sync live shop clock via timer subscription (Next.js 16 Cache Components & React 19 safe)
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

  // Quick-select upcoming 7 days (starting from today if slots remain, else tomorrow)
  const quickDates = useMemo(() => {
    if (!defaultDateISO) return [];
    return Array.from({ length: 7 }, (_, i) =>
      addDaysToISODate(defaultDateISO, i)
    );
  }, [defaultDateISO]);

  const activeCategory = booking.categories[gameKey];

  // Unit options: single table/console OR both together
  const unitOptions = useMemo<UnitOption[]>(() => {
    const [first, second] = activeCategory.units;
    const plural = gameKey === "pool" ? "Tables" : "Consoles";
    return [
      { id: "0", label: first, summaryLabel: first, count: 1 },
      { id: "1", label: second, summaryLabel: second, count: 1 },
      {
        id: "both",
        label: `Both ${plural} (${first} & ${second})`,
        summaryLabel: `${first} & ${second} (2 ${plural})`,
        count: 2,
      },
    ];
  }, [activeCategory.units, gameKey]);

  const activeUnitOption =
    unitOptions.find((u) => u.id === selectedUnitId) ?? unitOptions[0];

  const totalAmount = activeCategory.pricePerHour * activeUnitOption.count;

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
      className={`relative w-full overflow-x-clip border-y border-[#2B9B62]/20 bg-[#080F0B] felt-texture ${
        standalone ? "py-10 sm:py-16 lg:py-24" : "py-16 sm:py-24 lg:py-32"
      }`}
    >
      {/* Pure radial gradient ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_35%_at_50%_0%,rgba(23,107,69,0.22),transparent_65%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        {standalone && (
          <div className="mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#8B918A] transition-colors hover:text-[#A6FF6B]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to LOOP 8</span>
            </Link>
          </div>
        )}

        {/* Header */}
        <div className="mb-8 sm:mb-14 flex flex-col justify-between gap-4 sm:gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="booking-reveal mb-2.5 sm:mb-4 font-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#A6FF6B]">
              RESERVE YOUR SESSION
            </p>
            {standalone ? (
              <h1 className="booking-reveal text-3xl sm:text-5xl lg:text-6xl font-bold uppercase leading-[0.96] tracking-[-0.035em] text-[#F3F2E9]">
                BOOK YOUR
                <br />
                NEXT HOUR.
              </h1>
            ) : (
              <h2 className="booking-reveal text-3xl sm:text-5xl lg:text-6xl font-bold uppercase leading-[0.96] tracking-[-0.035em] text-[#F3F2E9]">
                BOOK YOUR
                <br />
                NEXT HOUR.
              </h2>
            )}
          </div>

          <div className="booking-reveal max-w-md space-y-2">
            <p className="text-sm sm:text-base lg:text-lg leading-relaxed text-[#F3F2E9]/76">
              Reserve an 8-Ball Pool table or a PS5 console — single or both
              together — for a full 1-hour session.
            </p>
            <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#8B918A]">
              HOURS ({booking.timezoneLabel}):{" "}
              {formatHour12(booking.openingHour)} –{" "}
              {formatHour12(booking.closingHour)}
              {!booking.hoursConfirmed && " · SUBJECT TO CONFIRMATION"}
            </p>
            {!standalone && (
              <Link
                href="/booking"
                className="inline-flex items-center gap-1.5 pt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#A6FF6B] hover:underline"
              >
                <span>Open Full Booking Page</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </div>

        {/* Main Booking Card */}
        <div className="booking-reveal mx-auto rounded-2xl sm:rounded-3xl border border-[#2B9B62]/30 bg-[#0B110D] p-4 sm:p-8 lg:p-12 shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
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
                    <label className="mb-2.5 sm:mb-3 block font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#A6FF6B]">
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
                                ? "border-[#A6FF6B]/60 bg-[#176B45]/28 text-[#F3F2E9]"
                                : "border-[#F3F2E9]/12 bg-[#080A08]/80 text-[#8B918A] hover:border-[#2B9B62]/50 hover:text-[#F3F2E9]"
                            }`}
                          >
                            <div className="min-w-0">
                              <span className="block text-sm sm:text-lg font-semibold text-[#F3F2E9]">
                                {cat.label}
                              </span>
                              <span className="mt-1 block font-mono text-xs text-[#A6FF6B]">
                                {cat.currency}
                                {cat.pricePerHour} / hr
                              </span>
                            </div>
                            <span
                              className={`flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border ${
                                active
                                  ? "border-[#A6FF6B] bg-[#A6FF6B]/15 text-[#A6FF6B]"
                                  : "border-[#F3F2E9]/15 text-[#8B918A]"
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

                  {/* 2. Select Table or Console (Single or Both Together!) */}
                  <div>
                    <label className="mb-2.5 sm:mb-3 block font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#A6FF6B]">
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
                            className={`flex min-h-[48px] items-center justify-between gap-2 rounded-xl border px-3.5 py-3 text-left text-xs sm:text-sm font-semibold transition-all ${
                              isBoth ? "col-span-2" : ""
                            } ${
                              active
                                ? "border-[#2B9B62] bg-[#2B9B62] text-[#080A08]"
                                : "border-[#F3F2E9]/12 bg-[#080A08]/80 text-[#F3F2E9]/85 hover:border-[#2B9B62]/50"
                            }`}
                          >
                            <span>{opt.label}</span>
                            <span
                              className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] ${
                                active
                                  ? "bg-[#080A08]/20 text-[#080A08]"
                                  : "bg-[#176B45]/30 text-[#A6FF6B]"
                              }`}
                            >
                              {activeCategory.currency}
                              {activeCategory.pricePerHour * opt.count}
                            </span>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 3. Select Booking Date (Mobile-First Quick Chips + Rock-Solid Date Input) */}
                  <div className="min-w-0">
                    <label
                      htmlFor="booking-date"
                      className="mb-2.5 sm:mb-3 block font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#A6FF6B]"
                    >
                      03 · SELECT DATE
                    </label>

                    {/* Tactile Horizontal Date Chips */}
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
                                  ? "border-[#A6FF6B] bg-[#176B45] text-[#F3F2E9]"
                                  : "border-[#F3F2E9]/12 bg-[#080A08]/80 text-[#8B918A] hover:border-[#2B9B62]/50 hover:text-[#F3F2E9]"
                              }`}
                            >
                              <span
                                className={`font-mono text-[9px] uppercase tracking-[0.12em] ${
                                  isSelected ? "text-[#A6FF6B]" : "text-[#8B918A]"
                                }`}
                              >
                                {chip.badge}
                              </span>
                              <span className="mt-0.5 text-base font-bold leading-tight text-[#F3F2E9]">
                                {chip.dayNum}
                              </span>
                              <span className="font-mono text-[10px] uppercase text-[#F3F2E9]/70">
                                {chip.month}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* Clean Custom-Framed Native Date Picker (No iOS/Android Overflow) */}
                    <div className="relative flex h-12 w-full items-center overflow-hidden rounded-xl border border-[#F3F2E9]/15 bg-[#080A08] px-3.5 focus-within:border-[#A6FF6B]">
                      <Calendar className="mr-2.5 h-4 w-4 shrink-0 text-[#2B9B62]" />
                      <span className="flex-1 truncate text-sm text-[#F3F2E9]">
                        {selectedDate
                          ? formatDisplayDate(selectedDate)
                          : "Choose a date"}
                      </span>
                      <span className="ml-2 shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-[#A6FF6B]">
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
                        className="absolute inset-0 h-full w-full cursor-pointer opacity-0 [color-scheme:dark]"
                      />
                    </div>
                    {errors.date && (
                      <p className="mt-2 text-xs text-red-400">{errors.date}</p>
                    )}
                  </div>

                  {/* 4. Hourly Time Slot Selector */}
                  <div>
                    <div className="mb-2.5 sm:mb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <label className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#A6FF6B]">
                        04 · SELECT START TIME (1 HOUR)
                      </label>
                      <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.14em] text-[#8B918A]">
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
                              className={`flex min-h-[54px] flex-col items-center justify-center rounded-xl border px-2 py-2.5 text-center transition-all ${
                                selected
                                  ? "border-[#A6FF6B] bg-[#176B45] text-[#F3F2E9]"
                                  : "border-[#F3F2E9]/12 bg-[#080A08]/80 text-[#F3F2E9]/85 hover:border-[#2B9B62]/60"
                              }`}
                            >
                              <span className="font-mono text-xs font-semibold">
                                {slot.startLabel}
                              </span>
                              <span
                                className={`mt-0.5 font-mono text-[10px] ${
                                  selected
                                    ? "text-[#A6FF6B]"
                                    : "text-[#8B918A]"
                                }`}
                              >
                                to {slot.endLabel}
                              </span>
                            </motion.button>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="rounded-2xl border border-[#F3F2E9]/10 bg-[#080A08]/75 p-4 text-xs sm:text-sm text-[#8B918A]">
                        {selectedDate ? (
                          <>
                            No remaining 1-hour slots are left for{" "}
                            <span className="text-[#F3F2E9]">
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
                      <p className="mt-2 text-xs text-red-400">{errors.slot}</p>
                    )}
                  </div>
                </div>

                {/* Right Column: Customer Info, Summary & Submit */}
                <div className="lg:col-span-5 min-w-0 flex flex-col justify-between rounded-2xl border border-[#F3F2E9]/10 bg-[#080A08]/85 p-4 sm:p-7">
                  <div className="space-y-4 sm:space-y-5">
                    <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#A6FF6B]">
                      05 · YOUR DETAILS
                    </p>

                    {/* Customer Name */}
                    <div className="min-w-0">
                      <label
                        htmlFor="customer-name"
                        className="mb-1.5 block text-xs font-medium text-[#F3F2E9]/80"
                      >
                        Full Name
                      </label>
                      <div className="relative w-full">
                        <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8B918A]" />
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
                          className="box-border h-12 w-full max-w-full min-w-0 appearance-none rounded-xl border border-[#F3F2E9]/14 bg-[#111511] pl-10 pr-4 text-base sm:text-sm text-[#F3F2E9] placeholder:text-[#8B918A]/70 focus:border-[#A6FF6B] focus:outline-none"
                        />
                      </div>
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-400">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Customer Phone */}
                    <div className="min-w-0">
                      <label
                        htmlFor="customer-phone"
                        className="mb-1.5 block text-xs font-medium text-[#F3F2E9]/80"
                      >
                        Phone Number
                      </label>
                      <div className="relative w-full">
                        <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8B918A]" />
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
                          className="box-border h-12 w-full max-w-full min-w-0 appearance-none rounded-xl border border-[#F3F2E9]/14 bg-[#111511] pl-10 pr-4 text-base sm:text-sm text-[#F3F2E9] placeholder:text-[#8B918A]/70 focus:border-[#A6FF6B] focus:outline-none"
                        />
                      </div>
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-400">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* Live Booking Summary */}
                    <div className="mt-4 rounded-2xl border border-[#2B9B62]/25 bg-[#0E1812] p-4 sm:p-5 space-y-2.5">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#8B918A]">
                        <span className="shrink-0">Game</span>
                        <span className="font-medium text-right text-[#F3F2E9]">
                          {activeCategory.label}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#8B918A]">
                        <span className="shrink-0">Setup</span>
                        <span className="font-medium text-right text-[#F3F2E9]">
                          {activeUnitOption.summaryLabel}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#8B918A]">
                        <span className="shrink-0">Date</span>
                        <span className="font-medium text-right text-[#F3F2E9]">
                          {selectedDate
                            ? formatDisplayDate(selectedDate)
                            : "Select date"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#8B918A]">
                        <span className="inline-flex items-center gap-1.5 shrink-0">
                          <Clock className="h-3.5 w-3.5 text-[#2B9B62]" />
                          Time Slot
                        </span>
                        <span className="font-mono font-medium text-right text-[#F3F2E9]">
                          {activeSlot
                            ? `${activeSlot.startLabel} – ${activeSlot.endLabel}`
                            : "Select a slot"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#8B918A]">
                        <span className="shrink-0">Duration</span>
                        <span className="font-medium text-[#F3F2E9]">
                          {booking.durationHours} Hour
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between border-t border-[#F3F2E9]/10 pt-3">
                        <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#F3F2E9]/80">
                          TOTAL AMOUNT
                        </span>
                        <span className="font-mono text-2xl font-bold text-[#A6FF6B]">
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
                      className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#2B9B62] px-5 py-3 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.15em] text-[#080A08] shadow-[0_0_24px_rgba(43,155,98,0.3)] transition-colors hover:bg-[#A6FF6B]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>BOOK VIA WHATSAPP</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </motion.button>

                    <p className="text-center text-[11px] sm:text-xs leading-relaxed text-[#8B918A]">
                      Your booking request will be sent to LOOP 8. Our team will
                      confirm your selected slot through WhatsApp.
                    </p>
                  </div>
                </div>
              </motion.form>
            ) : (
              /* ============================================================
                 BOOKING CONFIRMATION-PENDING SCREEN (NOT AUTO-CONFIRMED)
                 ============================================================ */
              <motion.div
                key="booking-pending"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto max-w-2xl py-2 sm:py-4 text-center"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full border border-[#A6FF6B]/40 bg-[#176B45]/30 text-[#A6FF6B]">
                  <CheckCircle2 className="h-6 w-6 sm:h-7 sm:w-7" />
                </div>

                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#A6FF6B]">
                  PENDING CONFIRMATION
                </p>
                <h3 className="mt-2 text-2xl sm:text-4xl font-bold uppercase tracking-[-0.03em] text-[#F3F2E9]">
                  REQUEST SENT
                </h3>
                <p className="mx-auto mt-2.5 max-w-lg text-sm sm:text-base leading-relaxed text-[#F3F2E9]/78">
                  Your booking request is ready. Please send the message on
                  WhatsApp and wait for LOOP 8 to confirm your slot.
                </p>

                {/* Preserved Request Details */}
                <div className="mt-6 rounded-2xl border border-[#2B9B62]/30 bg-[#080A08]/85 p-4 sm:p-6 text-left">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#8B918A]">
                        CUSTOMER
                      </span>
                      <span className="mt-1 block font-medium text-[#F3F2E9]">
                        {submittedRequest.customerName}
                      </span>
                      <span className="block text-xs text-[#8B918A]">
                        {submittedRequest.customerPhone}
                      </span>
                    </div>
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#8B918A]">
                        GAME &amp; SETUP
                      </span>
                      <span className="mt-1 block font-medium text-[#F3F2E9]">
                        {submittedRequest.gameLabel} · {submittedRequest.unit}
                      </span>
                    </div>
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#8B918A]">
                        DATE &amp; TIME
                      </span>
                      <span className="mt-1 block font-medium text-[#F3F2E9]">
                        {submittedRequest.dateFormatted}
                      </span>
                      <span className="block font-mono text-xs text-[#A6FF6B]">
                        {submittedRequest.startTime} – {submittedRequest.endTime}{" "}
                        ({submittedRequest.durationHours} Hour)
                      </span>
                    </div>
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#8B918A]">
                        TOTAL &amp; STATUS
                      </span>
                      <span className="mt-1 block font-mono text-lg font-bold text-[#A6FF6B]">
                        {submittedRequest.currency}
                        {submittedRequest.totalAmount}
                      </span>
                      <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#C89B54]">
                        Pending Confirmation
                      </span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons or Missing WhatsApp Config Notice */}
                <div className="mt-6 sm:mt-8 flex flex-col items-center gap-4">
                  {whatsappConfigured && whatsappUrl ? (
                    <motion.a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#A6FF6B] px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-[#080A08] transition-colors hover:bg-[#F3F2E9]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>CONTINUE TO WHATSAPP</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </motion.a>
                  ) : (
                    <div className="flex w-full items-start gap-3 rounded-2xl border border-[#C89B54]/40 bg-[#C89B54]/10 p-4 text-left text-xs sm:text-sm text-[#F3F2E9]/90">
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#C89B54]" />
                      <div>
                        <p className="font-semibold text-[#F3F2E9]">
                          WhatsApp number not configured yet
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#F3F2E9]/75">
                          Administrator: please set{" "}
                          <code className="rounded bg-[#080A08] px-1.5 py-0.5 font-mono text-[#A6FF6B]">
                            contact.whatsappNumber
                          </code>{" "}
                          in{" "}
                          <code className="rounded bg-[#080A08] px-1.5 py-0.5 font-mono text-[#A6FF6B]">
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
                    className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#8B918A] transition-colors hover:text-[#F3F2E9]"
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
