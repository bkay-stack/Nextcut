export function Rating({ value }: { value: number }) {
  return (
    <p className="type-label-md shrink-0 tabular-nums">
      <span className="sr-only">Rated </span>
      {value.toFixed(1)} <span aria-hidden="true">★</span>
      <span className="sr-only">out of 5</span>
    </p>
  );
}
