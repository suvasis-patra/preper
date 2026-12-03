import { integer, pgEnum, pgTable, text, uuid } from "drizzle-orm/pg-core";
import { users } from "@/drizzle/schemas/user";
import { jobListings } from "@/drizzle/schemas/job-listing";
import { createdAt, updatedAt } from "@/drizzle/helper";

export const jobListingApplicationStatus = [
  "applied",
  "denied",
  "hired",
  "interested",
  "interviewed",
] as const;
export type TJobListingApplicationStatus =
  (typeof jobListingApplicationStatus)[number];
export const jobListingApplicationStatusEnum = pgEnum(
  "job_listing_application_status",
  jobListingApplicationStatus,
);

export const jobListingApplications = pgTable("job_listing_application", {
  pkJobListingApplication: uuid("pk_job_listing_application")
    .primaryKey()
    .defaultRandom(),

  applicantId: text("applicant_id")
    .notNull()
    .references(() => users.pkUser, { onDelete: "cascade" }),
  jobListingId: uuid("job_listing_id")
    .notNull()
    .references(() => jobListings.pkJobListing, { onDelete: "cascade" }),

  jobListingApplicationCoverLetter: text(
    "job_listing_application_cover_letter",
  ),
  jobListingApplicationRating: integer("job_listing_application_rating"),
  jobListingApplicationStatus: jobListingApplicationStatusEnum(
    "job_listing_application_status",
  )
    .notNull()
    .default("applied"),

  jobListingApplicationCreatedAt: createdAt,
  jobListingApplicationUpdatedAt: updatedAt,
});
