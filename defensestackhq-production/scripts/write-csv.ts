import { writeFileSync } from "node:fs";
import { data } from "../lib/data";
import { contractsToCsv } from "../lib/csv";

const target = new URL("../public/county-prices.csv", import.meta.url);
writeFileSync(target, contractsToCsv(data.contracts));
console.log(`Wrote ${data.contracts.length} contracts to ${target.pathname}`);
