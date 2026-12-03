import { pgTable, text, uuid } from "drizzle-orm/pg-core";
import { createdAt, updatedAt } from "@/drizzle/helper";

export const organizations = pgTable("organizations", {
  pkOrganization: uuid("pk_organization").primaryKey().defaultRandom(),

  organizationName: text("organization_name").notNull(),
  organizationImageUrl: text("organization_image_url").notNull(),

  organizationCreatedAt: createdAt,
  organizationUpdatedAt: updatedAt,
});
