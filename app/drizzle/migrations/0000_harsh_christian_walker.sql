CREATE TABLE "entry" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"firstname" varchar(255) NOT NULL,
	"lastname" varchar(255) NOT NULL,
	"email" varchar(255) NOT NULL,
	"phonenumber" varchar(255) NOT NULL,
	"tvYear" varchar(255) NOT NULL,
	"tvStatus" boolean NOT NULL,
	"imageUrl" varchar(255) NOT NULL,
	"myStory" text NOT NULL,
	"nostalgicPoint" integer NOT NULL,
	"familyPoint" integer NOT NULL,
	"emotionalPoint" integer NOT NULL,
	"totalPoint" integer NOT NULL,
	"feedback" text NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "entry_email_unique" UNIQUE("email"),
	CONSTRAINT "entry_phonenumber_unique" UNIQUE("phonenumber")
);
