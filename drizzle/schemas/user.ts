import { pgTable, text } from "drizzle-orm/pg-core";
import { createdAt, updatedAt } from "@/drizzle/helper";

export const users = pgTable("users", {
  pkUser: text("pk_user").primaryKey(),

  userName: text("user_name").notNull(),
  userEmail: text("user_email").notNull().unique(),
  userImageUrl: text("user_image_url").notNull(),

  userCreatedAt: createdAt,
  userUpdatedAt: updatedAt,
});
