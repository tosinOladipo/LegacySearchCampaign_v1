'use server'

import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { entryTable } from '@/app/drizzle/schema';
import { createAndEditEntrySchema, CreateAndEditEntryType } from "@/utils/schema";
import { eq, sql } from "drizzle-orm";

const db = drizzle(process.env.DATABASE_URL!);

export async function createEntryAction(
  values: CreateAndEditEntryType
){
  try {
    // Validate the values on the backend;
    createAndEditEntrySchema.parse(values);

    const [user] = await db.insert(entryTable).values(values).returning()
    return user
    
  } catch (error) {
    console.error(error);
    return null;
  }
}



export async function getEntriesAction(page = 1, limit = 10) {
  try {
    const offset = (page - 1) * limit;

    // Fetch paginated entries
    const entries = await db
      .select()
      .from(entryTable)
      .limit(limit)
      .offset(offset);

    // Get total count
    const [countResult] = await db
      .select({ count: sql<number>`count(*)` })
      .from(entryTable);

    const total = Number(countResult.count);
    const totalPages = Math.ceil(total / limit);

    return {
      data: entries,
      meta: {
        total,
        page,
        limit,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
        nextPage: page < totalPages ? page + 1 : null,
        prevPage: page > 1 ? page - 1 : null,
      },
    };
  } catch (err) {
    console.error("Error fetching entries:", err);
    return { data: [], meta: null };
  }
}