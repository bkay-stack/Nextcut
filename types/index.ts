import type {
  APPOINTMENT_STATUSES,
  BOOKING_STEPS,
  FIRST_AVAILABLE,
  LOOKBOOK_CATEGORIES,
  SERVICE_CATEGORIES,
} from "@/constants/booking";

export type NavItem = {
  label: string;
  href: string;
};

/** Money is always whole cents, so $65 is 6500. */
export type Cents = number;

/** Calendar date in the shop's time zone, as "YYYY-MM-DD". */
export type ISODate = string;

/** 24-hour time in the shop's time zone, as "HH:mm". */
export type TimeOfDay = string;

export type ServiceCategory = (typeof SERVICE_CATEGORIES)[number]["id"];

export type ServiceAddOn = {
  id: string;
  name: string;
  price: Cents;
};

export type Service = {
  id: string;
  name: string;
  /** One line for menus. */
  summary: string;
  description: string;
  category: ServiceCategory;
  price: Cents;
  durationMinutes: number;
  addOns: ServiceAddOn[];
  /** What comes free with the service, if anything. */
  included?: string;
};

export type OpeningHours = {
  label: string;
  /** Days of the week, where 0 is Sunday. */
  days: readonly number[];
  /** Missing when the shop is closed on those days. */
  open?: { from: TimeOfDay; to: TimeOfDay };
};

export type Shop = {
  name: string;
  street: string;
  city: string;
  phone: string;
  /** IANA name, such as "America/New_York". */
  timeZone: string;
  /** Average from 0 to 5. */
  rating: number;
  hours: readonly OpeningHours[];
};

/** A date and time in the shop's time zone. */
export type ShopTime = { date: ISODate; time: TimeOfDay };

export type Barber = {
  id: string;
  name: string;
  title: string;
  specialty: string;
  bio: string;
  yearsExperience: number;
  /** Average from 0 to 5. */
  rating: number;
  imageUrl: string;
};

export type LookbookCategory = (typeof LOOKBOOK_CATEGORIES)[number]["id"];

export type LookbookItem = {
  id: string;
  title: string;
  category: LookbookCategory;
  imageUrl: string;
  /** Missing for photos of the space rather than a cut. */
  barberId?: Barber["id"];
};

export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  role: string;
  /** Whole stars from 1 to 5. */
  rating: number;
};

export type ClientDetails = {
  fullName: string;
  phone: string;
  notes: string;
};

/** One recorded preference, such as "Sharp Cheek Contour" with a note on the finish. */
export type FormulaNote = {
  value: string;
  detail: string;
};

/** A client's recorded preferences, shown on the dashboard. */
export type GroomingFormula = {
  crownAndTop: FormulaNote;
  fadeAndTaper: FormulaNote;
  beardAndLineUp: FormulaNote;
  botanicalFinish: FormulaNote;
};

export type BookingStepId = (typeof BOOKING_STEPS)[number]["id"];

export type BarberChoice = Barber["id"] | typeof FIRST_AVAILABLE;

/** What a client has picked so far in the booking flow. */
export type BookingDraft = {
  service: Service | null;
  addOnIds: ServiceAddOn["id"][];
  barber: BarberChoice | null;
  date: ISODate | null;
  time: TimeOfDay | null;
  details: ClientDetails;
};

export type AppointmentStatus = (typeof APPOINTMENT_STATUSES)[number];

export type Appointment = {
  id: string;
  /** Reference shown to the client, such as "KC-8492-SOHO". */
  reference: string;
  status: AppointmentStatus;
  serviceId: Service["id"];
  addOnIds: ServiceAddOn["id"][];
  barberId: Barber["id"];
  date: ISODate;
  time: TimeOfDay;
  durationMinutes: number;
  total: Cents;
  client: ClientDetails;
};

/** An appointment with the names and photo needed to show it. */
export type AppointmentSummary = Pick<
  Appointment,
  "id" | "date" | "time" | "durationMinutes" | "total"
> & {
  serviceName: string;
  barber: Pick<Barber, "name" | "title" | "imageUrl">;
  chair: string;
};

/** What the confirmation page shows. Leaves out the client's contact details. */
export type BookingReceipt = Pick<
  Appointment,
  "reference" | "date" | "time" | "durationMinutes" | "total"
> & {
  serviceName: string;
  addOnNames: string[];
  barber: Pick<Barber, "name" | "title" | "imageUrl">;
};

export type Dashboard = {
  client: {
    firstName: string;
    tier: string;
    credit: Cents;
    perk: string;
    visitsThisYear: number;
    cadenceDays: number;
  };
  shop: {
    name: string;
    address: string;
  };
  preferredBarber: Barber & { nextOpen: { date: ISODate; time: TimeOfDay } };
  upcoming: AppointmentSummary | null;
  /** Newest first. */
  recentVisits: AppointmentSummary[];
  formula: GroomingFormula;
  savedLooks: LookbookItem[];
};
