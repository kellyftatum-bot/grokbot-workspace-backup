import type { Contract } from "./types";

export type CalculatorFilters = {
  category: string;
  tool: string;
  seats: number;
  verifiedOnly: boolean;
};

export type PerSeatPoint = {
  county: string;
  seats: number;
  annual: number;
  perSeat: number;
  url: string;
  src: string;
  ver: boolean;
};

export type CalculatorResult =
  | { empty: true }
  | {
      empty: false;
      min: number;
      max: number;
      median: number;
      comparableCount: number;
      excludedCount: number;
      perSeat: PerSeatPoint[];
      extrapolation: { seats: number; lo: number; hi: number; points: number } | null;
      rows: Contract[];
      closest: boolean;
    };

export function calculate(contracts: Contract[], filters: CalculatorFilters): CalculatorResult {
  const matched = contracts.filter(
    (row) =>
      (!filters.category || row.cat === filters.category) &&
      (!filters.tool || row.tool === filters.tool) &&
      (!filters.verifiedOnly || row.ver),
  );
  if (!matched.length) return { empty: true };

  const comparable = matched.filter((row) => row.annual !== null);
  const annuals = comparable.map((row) => row.annual as number).sort((a, b) => a - b);
  const median = annuals.length
    ? annuals.length % 2
      ? annuals[(annuals.length - 1) / 2]
      : (annuals[annuals.length / 2 - 1] + annuals[annuals.length / 2]) / 2
    : 0;
  const perSeat = comparable
    .filter((row) => row.seats)
    .map((row) => ({
      county: row.county,
      seats: row.seats as number,
      annual: row.annual as number,
      perSeat: (row.annual as number) / (row.seats as number),
      url: row.url,
      src: row.src,
      ver: row.ver,
    }));

  let extrapolation: { seats: number; lo: number; hi: number; points: number } | null = null;
  if (perSeat.length && filters.seats) {
    const rates = perSeat.map((row) => row.perSeat);
    extrapolation = {
      seats: filters.seats,
      lo: Math.min(...rates),
      hi: Math.max(...rates),
      points: perSeat.length,
    };
  }

  const rows = matched.slice();
  const seats = filters.seats;
  if (seats) {
    rows.sort(
      (a, b) =>
        Number(a.annual === null) - Number(b.annual === null) ||
        (a.seats ? Math.abs(Math.log(a.seats / seats)) : 99) -
          (b.seats ? Math.abs(Math.log(b.seats / seats)) : 99) ||
        (a.annual ?? 0) - (b.annual ?? 0),
    );
  } else {
    rows.sort(
      (a, b) => Number(a.annual === null) - Number(b.annual === null) || (a.annual ?? 0) - (b.annual ?? 0),
    );
  }

  return {
    empty: false,
    min: annuals[0] ?? 0,
    max: annuals[annuals.length - 1] ?? 0,
    median,
    comparableCount: annuals.length,
    excludedCount: matched.length - annuals.length,
    perSeat,
    extrapolation,
    rows,
    closest: seats > 0,
  };
}
