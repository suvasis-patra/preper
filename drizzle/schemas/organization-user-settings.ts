import {
  boolean,
  integer,
  pgTable,
  primaryKey,
  text,
  uuid,
} from "drizzle-orm/pg-core";
import { users } from "@/drizzle/schemas/user";
import { organizations } from "@/drizzle/schemas/organization";
import { createdAt, updatedAt } from "@/drizzle/helper";

export const organizationUserSettings = pgTable(
  "organization_user_settings",
  {
    userId: text("user_id")
      .notNull()
      .references(() => users.pkUser),
    organizationId: uuid("organization_id")
      .notNull()
      .references(() => organizations.pkOrganization),
    newApplicationEmailNotification: boolean(
      "new_application_email_notification",
    )
      .notNull()
      .default(false),
    minimumRating: integer("minimum_rating"),
    createdAt,
    updatedAt,
  },
  (table) => [primaryKey({ columns: [table.userId, table.organizationId] })],
);
