"use client";

import { startTransition, useState, type FormEvent } from "react";
import { Clock } from "lucide-react";
import { useRouter } from "next/navigation";
import { BarberPhoto } from "@/components/barbers/barber-photo";
import { Option } from "@/components/booking/option";
import { Receipt } from "@/components/booking/receipt";
import { Step } from "@/components/booking/step";
import { Field, INPUT_CLASS } from "@/components/site/field";
import { BOOKING_STEPS, FIRST_AVAILABLE } from "@/constants/booking";
import { ROUTES } from "@/constants/routes";
import { isPhoneNumber, useBookingDraft } from "@/hooks/use-booking-draft";
import { getOpenSlots } from "@/lib/availability";
import { formatDate, formatPrice, formatTime } from "@/lib/format";
import { saveLastBooking } from "@/lib/last-booking";
import type {
  Barber,
  BookingDraft,
  ISODate,
  Service,
  Shop,
  ShopTime,
} from "@/types";

function createReference(): string {
  const [number] = crypto.getRandomValues(new Uint32Array(1));
  return `NC-${String(number % 1_000_000).padStart(6, "0")}`;
}

export function BookingForm({
  shop,
  services,
  barbers,
  days,
  now,
  initial,
}: {
  shop: Shop;
  services: Service[];
  barbers: Barber[];
  days: ISODate[];
  now: ShopTime;
  initial: Pick<BookingDraft, "service" | "barber" | "addOnIds">;
}) {
  const router = useRouter();
  const booking = useBookingDraft({ ...initial, date: days[0] ?? null });
  const { draft, total, completed } = booking;
  const [showErrors, setShowErrors] = useState(false);

  const slots = draft.date
    ? getOpenSlots({
        shop,
        barberIds:
          draft.barber && draft.barber !== FIRST_AVAILABLE
            ? [draft.barber]
            : barbers.map(({ id }) => id),
        date: draft.date,
        durationMinutes: draft.service?.durationMinutes ?? 0,
        now,
      })
    : [];

  function handleSubmit(event: FormEvent) {
    event.preventDefault();

    const missing = BOOKING_STEPS.find(({ id }) => !completed[id]);
    if (missing) {
      setShowErrors(true);
      const step = document.getElementById(`step-${missing.id}`);
      step?.scrollIntoView({ block: "start" });
      step?.focus({ preventScroll: true });
      return;
    }

    const { service, date, time, addOnIds } = draft;
    const slot = slots.find((slot) => slot.time === time);
    const barber = barbers.find(({ id }) => id === slot?.barberId);
    if (!service || !date || !time || !barber) return;

    saveLastBooking({
      reference: createReference(),
      serviceName: service.name,
      addOnNames: service.addOns
        .filter(({ id }) => addOnIds.includes(id))
        .map(({ name }) => name),
      barber: {
        name: barber.name,
        title: barber.title,
        imageUrl: barber.imageUrl,
      },
      date,
      time,
      durationMinutes: service.durationMinutes,
      total,
    });
    // This page stays in memory after leaving it, so clear it for the next
    // booking. In one transition, so it is not seen empty on the way out.
    startTransition(() => {
      booking.reset();
      setShowErrors(false);
      router.push(ROUTES.bookingConfirmed);
    });
  }

  return (
    <form
      // Keeps the client's details out of the URL if sent before the page is ready
      method="post"
      noValidate
      onSubmit={handleSubmit}
      className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12"
    >
      <div className="stagger space-y-10 lg:col-span-8 lg:space-y-12">
        <Step
          id="service"
          done={completed.service}
          error={showErrors && !completed.service && "Choose a service."}
        >
          <div className="space-y-3">
            {services.map((service) => (
              <Option
                key={service.id}
                name="service"
                value={service.id}
                checked={draft.service?.id === service.id}
                onChange={() => booking.selectService(service)}
                className="flex items-center justify-between gap-4 p-4 md:p-5"
              >
                <span>
                  <span className="type-title-md block">{service.name}</span>
                  <span className="type-body-sm block text-on-surface-variant tabular-nums">
                    {service.durationMinutes} min
                    <span className="hidden md:inline"> • {service.summary}</span>
                  </span>
                </span>
                <span className="type-title-md tabular-nums">
                  {formatPrice(service.price)}
                </span>
              </Option>
            ))}
          </div>
          {draft.service && draft.service.addOns.length > 0 && (
            <fieldset key={draft.service.id} className="swap-in">
              <legend className="type-label-md mb-1">
                Add to your {draft.service.name}
              </legend>
              {draft.service.addOns.map(({ id, name, price }) => (
                <label
                  key={id}
                  className="type-body-md flex cursor-pointer items-center gap-3 py-2"
                >
                  <input
                    type="checkbox"
                    checked={draft.addOnIds.includes(id)}
                    onChange={() => booking.toggleAddOn(id)}
                    className="size-4 accent-primary"
                  />
                  <span className="flex-1">{name}</span>
                  <span className="text-on-surface-variant tabular-nums">
                    +{formatPrice(price)}
                  </span>
                </label>
              ))}
            </fieldset>
          )}
        </Step>

        <Step
          id="barber"
          done={completed.barber}
          error={showErrors && !completed.barber && "Choose a barber."}
        >
          <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
            <Option
              name="barber"
              value={FIRST_AVAILABLE}
              checked={draft.barber === FIRST_AVAILABLE}
              onChange={() => booking.selectBarber(FIRST_AVAILABLE)}
              className="flex max-md:col-span-2 flex-col items-center gap-2 p-4 text-center"
            >
              <span className="flex size-12 items-center justify-center rounded-full bg-surface-container text-primary-text">
                <Clock aria-hidden="true" className="size-5" />
              </span>
              <span className="type-label-md">First Available</span>
              <span className="type-body-sm text-on-surface-variant">
                Any barber
              </span>
            </Option>
            {barbers.map((barber) => (
              <Option
                key={barber.id}
                name="barber"
                value={barber.id}
                checked={draft.barber === barber.id}
                onChange={() => booking.selectBarber(barber.id)}
                className="flex flex-col items-center gap-2 p-4 text-center"
              >
                <BarberPhoto
                  barber={barber}
                  sizes="48px"
                  className="size-12 rounded-full"
                />
                <span className="type-label-md">{barber.name}</span>
                <span className="type-body-sm text-on-surface-variant">
                  {barber.title}
                </span>
              </Option>
            ))}
          </div>
        </Step>

        <Step
          id="schedule"
          done={completed.schedule}
          error={showErrors && !completed.schedule && "Choose a date and time."}
        >
          <div
            role="radiogroup"
            aria-label="Date"
            className="grid grid-cols-3 gap-3 sm:grid-cols-6"
          >
            {days.map((date) => {
              const [weekday, day] = formatDate(date, "short").split(", ");
              return (
                <Option
                  key={date}
                  name="date"
                  value={date}
                  checked={draft.date === date}
                  onChange={() => booking.selectDate(date)}
                  className="px-2 py-3 text-center tabular-nums has-checked:bg-primary has-checked:bg-none has-checked:text-on-primary"
                >
                  <span className="type-label-sm block uppercase">
                    {weekday}
                  </span>
                  <span className="type-title-md block">{day}</span>
                </Option>
              );
            })}
          </div>
          <div
            role="radiogroup"
            aria-label="Time"
            // New choices bring new times, so they come in again
            key={`${draft.date} ${draft.barber} ${draft.service?.id}`}
            className="stagger flex flex-wrap gap-3"
          >
            {slots.map(({ time }) => (
              <Option
                key={time}
                name="time"
                value={time}
                checked={draft.time === time}
                onChange={() => booking.selectTime(time)}
                className="type-label-md rounded-sm px-5 py-2.5 tabular-nums has-checked:bg-primary has-checked:bg-none has-checked:text-on-primary"
              >
                {formatTime(time)}
              </Option>
            ))}
          </div>
          {slots.length === 0 && (
            <p className="type-body-md text-on-surface-variant">
              {draft.date
                ? "No open chairs for these choices. Try another day or barber."
                : "Choose a day to see open times."}
            </p>
          )}
        </Step>

        <Step id="details" done={completed.details}>
          <div className="grid gap-4 md:grid-cols-2 md:gap-6">
            <Field
              id="full-name"
              label="Full Name"
              name="name"
              autoComplete="name"
              value={draft.details.fullName}
              onChange={({ target }) =>
                booking.updateDetails({ fullName: target.value })
              }
              error={
                showErrors && !draft.details.fullName.trim()
                  ? "Enter your name."
                  : undefined
              }
            />
            <Field
              id="phone"
              label="Phone / WhatsApp"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={draft.details.phone}
              onChange={({ target }) =>
                booking.updateDetails({ phone: target.value })
              }
              error={
                showErrors && !isPhoneNumber(draft.details.phone)
                  ? "Enter a phone number we can reach you on."
                  : undefined
              }
            />
            <div className="space-y-2 md:col-span-2">
              <label htmlFor="notes" className="type-label-md block">
                Grooming Notes (Optional)
              </label>
              <textarea
                id="notes"
                name="notes"
                rows={3}
                placeholder="Preferred fade height, sensitive skin notes, or beverage preference"
                value={draft.details.notes}
                onChange={({ target }) =>
                  booking.updateDetails({ notes: target.value })
                }
                className={INPUT_CLASS}
              />
            </div>
          </div>
        </Step>
      </div>

      <Receipt draft={draft} barbers={barbers} total={total} />
    </form>
  );
}
