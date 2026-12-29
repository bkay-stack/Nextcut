"use client";

import { useReducer } from "react";
import type {
  BarberChoice,
  BookingDraft,
  BookingStepId,
  Cents,
  ClientDetails,
  ISODate,
  Service,
  ServiceAddOn,
  TimeOfDay,
} from "@/types";

type Action =
  | { type: "service"; service: Service }
  | { type: "add-on"; addOnId: ServiceAddOn["id"] }
  | { type: "barber"; barber: BarberChoice }
  | { type: "date"; date: ISODate }
  | { type: "time"; time: TimeOfDay }
  | { type: "details"; details: Partial<ClientDetails> }
  | { type: "reset" };

const EMPTY_DRAFT: BookingDraft = {
  service: null,
  addOnIds: [],
  barber: null,
  date: null,
  time: null,
  details: { fullName: "", phone: "", notes: "" },
};

/*
 * Open slots depend on the service length, the barber and the date, so
 * changing any of those clears the chosen time.
 */
function reducer(draft: BookingDraft, action: Action): BookingDraft {
  switch (action.type) {
    case "service":
      if (draft.service?.id === action.service.id) return draft;
      return { ...draft, service: action.service, addOnIds: [], time: null };
    case "add-on": {
      const { addOnId } = action;
      if (!draft.service?.addOns.some(({ id }) => id === addOnId)) return draft;
      return {
        ...draft,
        addOnIds: draft.addOnIds.includes(addOnId)
          ? draft.addOnIds.filter((id) => id !== addOnId)
          : [...draft.addOnIds, addOnId],
      };
    }
    case "barber":
      if (draft.barber === action.barber) return draft;
      return { ...draft, barber: action.barber, time: null };
    case "date":
      if (draft.date === action.date) return draft;
      return { ...draft, date: action.date, time: null };
    case "time":
      return { ...draft, time: action.time };
    case "details":
      return { ...draft, details: { ...draft.details, ...action.details } };
    case "reset":
      return EMPTY_DRAFT;
  }
}

/** Loose on purpose: any country's number, with at least seven digits. */
export function isPhoneNumber(phone: string): boolean {
  return phone.replace(/\D/g, "").length >= 7;
}

function getTotal({ service, addOnIds }: BookingDraft): Cents {
  if (!service) return 0;
  return service.addOns
    .filter(({ id }) => addOnIds.includes(id))
    .reduce((sum, { price }) => sum + price, service.price);
}

/** Holds the choices made in the booking flow, with the running total. */
export function useBookingDraft(initial?: Partial<BookingDraft>) {
  const [draft, dispatch] = useReducer(reducer, {
    ...EMPTY_DRAFT,
    ...initial,
  });

  const completed: Record<BookingStepId, boolean> = {
    service: draft.service !== null,
    barber: draft.barber !== null,
    schedule: draft.date !== null && draft.time !== null,
    details:
      draft.details.fullName.trim() !== "" &&
      isPhoneNumber(draft.details.phone),
  };

  return {
    draft,
    total: getTotal(draft),
    completed,
    isComplete: Object.values(completed).every(Boolean),
    selectService: (service: Service) => dispatch({ type: "service", service }),
    toggleAddOn: (addOnId: ServiceAddOn["id"]) =>
      dispatch({ type: "add-on", addOnId }),
    selectBarber: (barber: BarberChoice) =>
      dispatch({ type: "barber", barber }),
    selectDate: (date: ISODate) => dispatch({ type: "date", date }),
    selectTime: (time: TimeOfDay) => dispatch({ type: "time", time }),
    updateDetails: (details: Partial<ClientDetails>) =>
      dispatch({ type: "details", details }),
    reset: () => dispatch({ type: "reset" }),
  };
}
