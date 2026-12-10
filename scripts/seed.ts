// Resets the demo data. Run with: npm run seed
import { resetData, readData } from "../src/lib/db";

resetData();
const data = readData();
console.log(
  `Demo data reset: ${data.shops.length} shops, ${data.customers.length} customers, ${data.events.length} events.`,
);
