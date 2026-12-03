import { defineRelations } from "drizzle-orm";
import {
  jobListings,
  jobListingApplications,
  organizations,
  organizationUserSettings,
  userNotificationSettings,
  userResumes,
  users,
} from "@/drizzle/schema";

export const relations = defineRelations(
  {
    users,
    jobListings,
    jobListingApplications,
    organizations,
    organizationUserSettings,
    userNotificationSettings,
    userResumes,
  },
  (r) => ({
    jobListings: {
      application: r.many.jobListingApplications({
        from: r.jobListings.pkJobListing,
        to: r.jobListingApplications.jobListingId,
      }),
      organization: r.one.organizations({
        from: r.jobListings.organizationId,
        to: r.organizations.pkOrganization,
      }),
    },
    jobListingApplications: {
      applicant: r.one.users({
        from: r.jobListingApplications.applicantId,
        to: r.users.pkUser,
      }),
      jobListing: r.one.jobListings({
        from: r.jobListingApplications.jobListingId,
        to: r.jobListings.pkJobListing,
      }),
    },
    organizations: {
      userSettings: r.many.organizationUserSettings({
        from: r.organizations.pkOrganization,
        to: r.organizationUserSettings.organizationId,
      }),
      jobListings: r.many.jobListings({
        from: r.organizations.pkOrganization,
        to: r.jobListings.organizationId,
      }),
    },
    organizationUserSettings: {
      users: r.one.users({
        from: r.organizationUserSettings.userId,
        to: r.users.pkUser,
      }),
      organizations: r.one.organizations({
        from: r.organizationUserSettings.organizationId,
        to: r.organizations.pkOrganization,
      }),
    },
    users: {
      notification: r.one.userNotificationSettings({
        from: r.users.pkUser,
        to: r.userNotificationSettings.userId,
      }),
      resume: r.one.userResumes({
        from: r.users.pkUser,
        to: r.userResumes.userId,
      }),
      organizationSettings: r.many.organizationUserSettings({
        from: r.users.pkUser,
        to: r.organizationUserSettings.userId,
      }),
    },
    userNotificationSettings: {
      user: r.one.users({
        from: r.userNotificationSettings.userId,
        to: r.users.pkUser,
      }),
    },
    userResumes: {
      user: r.one.users({
        from: r.userResumes.userId,
        to: r.users.pkUser,
      }),
    },
  }),
);
