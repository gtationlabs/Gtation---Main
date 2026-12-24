-- Featured services appear first on the homepage (Pixso Services screen).
ALTER TABLE "Service" ADD COLUMN "isFeatured" BOOLEAN NOT NULL DEFAULT false;
