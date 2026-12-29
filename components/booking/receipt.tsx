import { PreviewNotice } from "@/components/site/preview-notice";
import { Button } from "@/components/ui/button";
import { FIRST_AVAILABLE } from "@/constants/booking";
import { formatDate, formatMoney, formatTime } from "@/lib/format";
import type { Barber, BookingDraft, Cents } from "@/types";

/** Text that moves in again each time it is different. */
function Changing({ children }: { children: string }) {
  return (
    <span key={children} className="swap-in inline-block">
      {children}
    </span>
  );
}

function Row({ label, children }: { label: string; children: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-on-surface-variant">{label}</dt>
      <dd className="text-right font-medium tabular-nums">
        <Changing>{children}</Changing>
      </dd>
    </div>
  );
}

export function Receipt({
  draft: { service, addOnIds, barber, date, time },
  barbers,
  total,
}: {
  draft: BookingDraft;
  barbers: Barber[];
  total: Cents;
}) {
  const barberName =
    barber === FIRST_AVAILABLE
      ? "First Available"
      : barbers.find(({ id }) => id === barber)?.name;
  const when = [
    date && formatDate(date, "short"),
    time && formatTime(time),
  ].filter(Boolean);

  return (
    <aside
      aria-labelledby="receipt-heading"
      className="panel space-y-6 rounded-md p-5 md:p-7 lg:sticky lg:top-28 lg:col-span-4"
    >
      <div className="space-y-1 border-b border-outline-variant pb-4">
        <p className="type-label-sm text-on-surface-variant uppercase">
          Appointment Summary
        </p>
        <h2 id="receipt-heading" className="type-headline-md">
          Booking Receipt
        </h2>
      </div>
      <dl className="type-body-md space-y-4">
        <Row label="Service">{service?.name ?? "Not chosen"}</Row>
        <Row label="Barber">{barberName ?? "Not chosen"}</Row>
        <Row label="Date & Time">{when.join(" • ") || "Not chosen"}</Row>
        {service && <Row label="Duration">{`${service.durationMinutes} min`}</Row>}
      </dl>
      <dl className="type-body-sm space-y-2 border-t border-outline-variant pt-4">
        {service && (
          <Row label="Service Subtotal">{formatMoney(service.price)}</Row>
        )}
        {service?.addOns
          .filter(({ id }) => addOnIds.includes(id))
          .map(({ id, name, price }) => (
            <Row key={id} label={name}>
              {formatMoney(price)}
            </Row>
          ))}
        <Row label="Atelier Towel & Tea">Complimentary</Row>
        <div className="type-title-lg flex justify-between gap-4 border-t border-outline-variant pt-3">
          <dt>Total Due at Atelier</dt>
          <dd className="tabular-nums">
            <Changing>{formatMoney(total)}</Changing>
          </dd>
        </div>
      </dl>
      <Button
        type="submit"
        variant="brand"
        size="block"
        className="h-12 w-full text-sm"
      >
        Confirm Appointment
      </Button>
      <PreviewNotice>
        Preview only: bookings are not sent to the shop yet.
      </PreviewNotice>
    </aside>
  );
}
