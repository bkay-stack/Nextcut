# Nextcut

Online booking for barbershops. Clients pick a service, a barber and a time, and book without creating an account.

**[See the live preview](https://nextcut-xi.vercel.app)**

![The Nextcut home page, with a quick booking form beside a photo of a barber at work](docs/screenshots/landing.jpg)

> [!NOTE]
> Nextcut is a preview. Bookings are not saved or sent to a shop yet, and the shop details are samples. See [Project status](#project-status).

## Features

- **Booking in four steps:** service and add-ons, barber, date and time, then contact details, with a running total. Clients can also choose whichever barber is free first.
- **Open times that follow the rules:** only times that fit the shop's opening hours, the length of the service and the barber's other bookings are offered, in the shop's own time zone.
- **Calendar file:** the confirmation page offers the appointment as a file for any calendar app.
- **Services, barbers and lookbook pages:** service and lookbook choices carry over into the booking form.
- **Customer dashboard:** next appointment, past visits, saved looks and grooming preferences, shown with sample data.
- **Motion that can be turned off:** animations respect the visitor's reduced motion setting.

![The booking page, with the list of services beside a receipt that shows the total](docs/screenshots/booking.jpg)

## Getting started

You need [Node.js](https://nodejs.org) 22, the version the automated checks use, and npm.

```bash
git clone https://github.com/bkay-stack/Nextcut.git
cd Nextcut
npm ci
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). There are no environment variables to set and no database to run.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Type-checks the app and builds it for production |
| `npm start` | Serves the production build |
| `npm run lint` | Runs ESLint |
| `npm test` | Runs the tests once |

## Project status

| Area | Today | Still needed |
| --- | --- | --- |
| Booking | The full flow works in the browser. The last booking is kept in that tab only. | A database, and a way to notify the shop |
| Open times | Worked out from the opening hours and a fixed list of sample bookings | Real appointments |
| Accounts | The sign-in page is a design, with its buttons turned off | A sign-in service |
| Dashboard | Shows one sample client and is open to anyone | Real client data, behind sign-in |
| Shop details | The barbers' names are real. The address, phone number, prices, hours and rating are samples. | The shop's own details |

The booking, confirmation and sign-in pages say on screen that they are not connected yet, through the `PreviewNotice` component. Remove each notice when its feature becomes real.

## Built with

- [Next.js 16](https://nextjs.org) (App Router) and [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS 4](https://tailwindcss.com) and [shadcn/ui](https://ui.shadcn.com) on [Base UI](https://base-ui.com)
- [Vitest](https://vitest.dev) and [Testing Library](https://testing-library.com)

## Project structure

```text
app/          Pages and layouts, plus the global styles and motion.css
components/   Interface parts, grouped by feature; ui/ holds the shared basics
constants/    Site name, routes, booking steps and categories
hooks/        Booking form state and media queries
lib/          Open times, prices, dates and calendar files
lib/data/     Sample shop and dashboard data
types/        Shared TypeScript types
__tests__/    Tests
```

Good places to start:

- **Shop details, services and barbers:** [`lib/data/shop.ts`](lib/data/shop.ts). Pages read it through async functions such as `getServices()`, so a database can replace the samples there.
- **Open times:** [`lib/availability.ts`](lib/availability.ts)
- **Colors and type:** [`app/globals.css`](app/globals.css)
- **Animations:** [`app/motion.css`](app/motion.css)

## Automated checks

[GitHub Actions](.github/workflows/ci.yml) runs these on every pull request, on every push to `main` and once a week:

- lint, type check and production build
- tests
- a scan for dependencies with known high or critical vulnerabilities
- a scan of the Git history for leaked secrets

Run `npm run lint`, `npm test` and `npm run build` before you open a pull request.

## Photo credits

Photos of people that link to Unsplash below are free to use. The owner chose the others and says the site may use them. None are of the shop or its barbers. Replace them with the shop's own when there are some.

| Photo | Shown on | By |
| --- | --- | --- |
| `hero-haircut.jpg` | Home | [Ato Aikins](https://unsplash.com/photos/9ORXOd7g01s) |
| `fresh-fade.jpg` | About | [Glen Anthony](https://unsplash.com/photos/Rx3IDTaKVnM) |
| `curly-fade.jpg` | Lookbook, sign-in | [Obi](https://unsplash.com/photos/-sRVfY0f2d8) |
| `clipper-line-up.jpg` | Lookbook | [Rinald Rolle](https://unsplash.com/photos/_49_L5KmMq4) |
| `skin-fade.jpg` | Lookbook, dashboard | [Ibrahim Nkrumah-Boateng](https://unsplash.com/photos/2ceeRTLilCg) |
| `flat-top-afro.jpg` | Lookbook, dashboard | [Joshua hansome Adroit](https://unsplash.com/photos/5RgtC-H85xY) |
| `beard-sculpt.jpg` | Lookbook | [Osheen Turnbull](https://unsplash.com/photos/85rUAzBoRSo) |
| `low-fade-waves.jpg` | Lookbook | Found on [Pinterest](https://www.pinterest.com/tjaeshingles/waves/), photographer not recorded. The owner says the site may use it |
| `drop-fade-waves.jpg` | Lookbook | Found on [Pinterest](https://www.pinterest.com/ideas/wave-fade-haircut/924672530939/), photographer not recorded. The owner says the site may use it |
| `high-fade.jpg` | Lookbook | Found on [Pinterest](https://www.pinterest.com/ideas/high-top-fade-hairstyle-for-black-men/954371437861/), photographer not recorded. The owner says the site may use it |
| `low-fade-sponge-roll.jpg` | Lookbook | Found on [Pinterest](https://www.pinterest.com/pin/42854633947817372/), photographer not recorded. The owner says the site may use it |
| `mohawk.jpg` | Lookbook | Found on [Pinterest](https://www.pinterest.com/ideas/black-mens-mohawks-hairstyles/925923606790/), photographer not recorded. The owner says the site may use it |
| `low-fade-twist-roll.jpg` | Lookbook | Found on [Pinterest](https://www.pinterest.com/pin/1055599900333008/), photographer not recorded. The owner says the site may use it |
| `brush-fade-coils.jpg` | Lookbook | Found on [Pinterest](https://www.pinterest.com/ideas/finger-coils-taper-fade/924714305474/), photographer not recorded. The owner says the site may use it |
| `taper-fade.jpg` | Lookbook | Found on [Pinterest](https://www.pinterest.com/ideas/short-taper-black/934283267205/), photographer not recorded. The owner says the site may use it |
| `buzz-cut-photo.jpg` | Lookbook | Supplied by the owner, who says the site may use it |
| `low-fade.jpg` | Lookbook | From [Pinterest](https://www.pinterest.com/pin/420312577749024557/), linked to VAGA men's magazine. The owner says the site may use it |
| `high-taper-fade-beard.jpg` | Lookbook | Supplied by the owner, who says the site may use it |
| `waves.jpg` | Lookbook | [Kingsley Osei-Abrah](https://unsplash.com/photos/9KmzY22Tz-4) |

`sample/map.jpg` is a placeholder whose source is not recorded, so replace it before launch and do not reuse it.
