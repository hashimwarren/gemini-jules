import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import { faker } from "@faker-js/faker";
import { employees } from "../src/db/schema";
import * as dotenv from "dotenv";

dotenv.config({ path: ".env" });

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle(sql);

async function main() {
  const data = [];

  for (let i = 0; i < 20; i++) {
    data.push({
      name: faker.person.fullName(),
      email: faker.internet.email(),
      title: faker.person.jobTitle(),
      department: faker.commerce.department(),
      avatar: faker.image.avatar(),
    });
  }

  await db.insert(employees).values(data);
}

main();