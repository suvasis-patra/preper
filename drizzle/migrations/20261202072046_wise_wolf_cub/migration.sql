CREATE TYPE "job_experience_level" AS ENUM('remote', 'in-office', 'hybrid');--> statement-breakpoint
CREATE TYPE "job_listing_status" AS ENUM('draft', 'published', 'delisted');--> statement-breakpoint
CREATE TYPE "job_listing_type" AS ENUM('full-time', 'part-time', 'internship');--> statement-breakpoint
CREATE TYPE "job_location_requirement" AS ENUM('hourly', 'yearly');--> statement-breakpoint
CREATE TYPE "job_listing_wage_interval" AS ENUM('hourly', 'yearly');--> statement-breakpoint
CREATE TYPE "job_listing_application_status" AS ENUM('applied', 'denied', 'hired', 'interested', 'interviewed');--> statement-breakpoint
CREATE TABLE "users" (
	"pk_user" text PRIMARY KEY,
	"user_name" text NOT NULL,
	"user_email" text NOT NULL UNIQUE,
	"user_image_url" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "job_listings" (
	"pk_job_listing" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" uuid NOT NULL,
	"job_title" text NOT NULL,
	"job_description" text NOT NULL,
	"job_wage" integer,
	"job_wage_type" "job_listing_wage_interval",
	"job_state_abbreviation" text,
	"job_city" text,
	"job_is_featured" boolean DEFAULT false NOT NULL,
	"job_location_requirement" "job_location_requirement" NOT NULL,
	"job_experience_level" "job_experience_level" NOT NULL,
	"job_listing_status" "job_listing_status" DEFAULT 'draft'::"job_listing_status" NOT NULL,
	"job_listing_type" "job_listing_type" NOT NULL,
	"posted_at" timestamp,
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "job_listing_application" (
	"pk_job_listing_application" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"applicant_id" text NOT NULL,
	"job_listing_id" uuid NOT NULL,
	"job_listing_application_cover_letter" text,
	"job_listing_application_rating" integer,
	"job_listing_application_status" "job_listing_application_status" DEFAULT 'applied'::"job_listing_application_status" NOT NULL,
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "organizations" (
	"pk_organization" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_name" text NOT NULL,
	"organization_image_url" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "organization_user_settings" (
	"user_id" text,
	"organization_id" uuid,
	"new_application_email_notification" boolean DEFAULT false NOT NULL,
	"minimum_rating" integer,
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now(),
	CONSTRAINT "organization_user_settings_pkey" PRIMARY KEY("user_id","organization_id")
);
--> statement-breakpoint
CREATE TABLE "user_notification_settings" (
	"user_id" text PRIMARY KEY,
	"ai_prompt" text,
	"new_job_email_notification" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "user_resume" (
	"user_id" text PRIMARY KEY,
	"resume_ai_summary" text,
	"resume_file_url" text NOT NULL,
	"resume_file_key" text,
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now()
);
--> statement-breakpoint
ALTER TABLE "job_listings" ADD CONSTRAINT "job_listings_organization_id_organizations_pk_organization_fkey" FOREIGN KEY ("organization_id") REFERENCES "organizations"("pk_organization");--> statement-breakpoint
ALTER TABLE "job_listing_application" ADD CONSTRAINT "job_listing_application_applicant_id_users_pk_user_fkey" FOREIGN KEY ("applicant_id") REFERENCES "users"("pk_user") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "job_listing_application" ADD CONSTRAINT "job_listing_application_AwI3jt15pZcP_fkey" FOREIGN KEY ("job_listing_id") REFERENCES "job_listings"("pk_job_listing") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "organization_user_settings" ADD CONSTRAINT "organization_user_settings_user_id_users_pk_user_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("pk_user");--> statement-breakpoint
ALTER TABLE "organization_user_settings" ADD CONSTRAINT "organization_user_settings_xQgjGV3qk7jI_fkey" FOREIGN KEY ("organization_id") REFERENCES "organizations"("pk_organization");--> statement-breakpoint
ALTER TABLE "user_notification_settings" ADD CONSTRAINT "user_notification_settings_user_id_users_pk_user_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("pk_user");--> statement-breakpoint
ALTER TABLE "user_resume" ADD CONSTRAINT "user_resume_user_id_users_pk_user_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("pk_user");