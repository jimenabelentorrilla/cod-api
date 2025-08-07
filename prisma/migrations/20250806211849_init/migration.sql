-- CreateTable
CREATE TABLE "public"."Loadout" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "primary_weapon" TEXT NOT NULL,
    "secondary_weapon" TEXT NOT NULL,
    "perks" TEXT[],

    CONSTRAINT "Loadout_pkey" PRIMARY KEY ("id")
);
