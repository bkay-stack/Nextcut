import { SITE } from "@/constants/site";

export default function Home() {
  return (
    <main>
      <h1>{SITE.name}</h1>
      <p>{SITE.description}</p>
    </main>
  );
}
