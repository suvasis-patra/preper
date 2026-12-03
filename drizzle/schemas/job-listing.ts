import {
  boolean,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import { organizations } from "@/drizzle/schemas/organization";
import { createdAt, updatedAt } from "@/drizzle/helper";

export const wageIntervals = ["hourly", "yearly"] as const;
export type TWageIntervals = (typeof wageIntervals)[number];
export const wageIntervalEnum = pgEnum(
  "job_listing_wage_interval",
  wageIntervals,
);

export const locationRequirement = ["remote", "in-office", "hybrid"] as const;
export type TLocationRequirement = (typeof locationRequirement)[number];
export const locatioRequirementEnum = pgEnum(
  "job_location_requirement",
  wageIntervals,
);

export const experienceLevel = ["remote", "in-office", "hybrid"] as const;
export type TExperienceLevel = (typeof experienceLevel)[number];
export const experienceLevelEnum = pgEnum(
  "job_experience_level",
  experienceLevel,
);

export const jobListingStatus = ["draft", "published", "delisted"] as const;
export type TJobListingStatus = (typeof jobListingStatus)[number];
export const jobListingStatusEnum = pgEnum(
  "job_listing_status",
  jobListingStatus,
);

export const jobListingType = ["full-time", "part-time", "internship"] as const;
export type TJobListingType = (typeof jobListingType)[number];
export const jobListingTypeEnum = pgEnum("job_listing_type", jobListingType);

export const jobListings = pgTable("job_listings", {
  pkJobListing: uuid("pk_job_listing").primaryKey().defaultRandom(),

  organizationId: uuid("organization_id")
    .notNull()
    .references(() => organizations.pkOrganization),

  jobTitle: text("job_title").notNull(),
  jobDescription: text("job_description").notNull(),
  jobWage: integer("job_wage"),
  jobWageType: wageIntervalEnum("job_wage_type"),
  jobStateAbbreviation: text("job_state_abbreviation"),
  jobCity: text("job_city"),
  jobIsFeatured: boolean("job_is_featured").notNull().default(false),
  jobLocationRequirement: locatioRequirementEnum(
    "job_location_requirement",
  ).notNull(),
  jobExperienceLevel: experienceLevelEnum("job_experience_level").notNull(),
  jobListingStatus: jobListingStatusEnum("job_listing_status")
    .default("draft")
    .notNull(),
  jobListingType: jobListingTypeEnum("job_listing_type").notNull(),
  postedAt: timestamp("posted_at"),

  jobListingCreatedAt: createdAt,
  jobListingUpdatedAt: updatedAt,
});
