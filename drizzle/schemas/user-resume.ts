import { pgTable, text } from "drizzle-orm/pg-core";
import { users } from "@/drizzle/schemas/user";
import { createdAt, updatedAt } from "@/drizzle/helper";

export const userResumes = pgTable("user_resume", {
  userId: text("user_id")
    .primaryKey()
    .references(() => users.pkUser),
  resumeAiSummary: text("resume_ai_summary"),
  resumeFileUrl: text("resume_file_url").notNull(),
  resumeFileKey: text("resume_file_key"),
  createdAt,
  updatedAt,
});
