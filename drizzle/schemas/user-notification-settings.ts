import { boolean, pgTable, text } from "drizzle-orm/pg-core";
import { users } from "@/drizzle/schemas/user";
import { createdAt, updatedAt } from "@/drizzle/helper";

export const userNotificationSettings = pgTable("user_notification_settings", {
  userId: text("user_id")
    .primaryKey()
    .references(() => users.pkUser),
  aiPrompt: text("ai_prompt"),
  newJobEmailNotification: boolean("new_job_email_notification")
    .notNull()
    .default(false),
  createdAt,
  updatedAt,
});
