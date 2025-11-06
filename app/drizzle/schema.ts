import { boolean, integer, pgTable, text, timestamp, unique, uuid, varchar } from "drizzle-orm/pg-core";



export const entryTable = pgTable("entry", {
  id: uuid("id").defaultRandom().primaryKey(),
  firstname: varchar("firstname",{ length: 255 }).notNull(),
  lastname: varchar("lastname", { length: 255 }).notNull(),
  email: varchar("email",{ length: 255 }).notNull().unique(),
  phonenumber: varchar("phonenumber", { length: 255 }).notNull().unique(),
  tvYear: varchar("tvYear", { length: 255 }).notNull(),
  tvStatus: boolean("tvStatus").notNull(),
  imageUrl: varchar("imageUrl", { length: 255 }).notNull(),
  myStory: text("myStory").notNull(),
  nostalgicPoint: integer("nostalgicPoint").notNull(),
  familyPoint: integer("familyPoint").notNull(),
  emotionalPoint: integer("emotionalPoint").notNull(),
  totalPoint: integer("totalPoint").notNull(),
  feedback: text("feedback").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});