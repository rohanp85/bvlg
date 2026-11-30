
import { defineField, defineType } from "sanity";

export const liveSession = defineType({
  name: "liveSession",
  title: "Live Sessions",
  type: "document",

  fields: [
    defineField({
      name: "title",
      title: "Session Title",
      type: "string",
      validation: (Rule) => Rule.required().max(140),
    }),

    defineField({
      name: "description",
      title: "Short Description",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.max(300),
    }),

    defineField({
      name: "category",
      title: "Category / Stream",
      type: "string",
      description:
        "Example: HEALTH | AYURVEDA or SCRIPTURES | TEXTS",
      validation: (Rule) => Rule.required().max(80),
    }),

    defineField({
      name: "sessionDate",
      title: "Session Date",
      type: "string",
      description:
        "Enter a display date such as 27 June 2027 or TBA.",
      initialValue: "TBA",
      validation: (Rule) =>
        Rule.required().max(60),
    }),

    defineField({
      name: "language",
      title: "Language",
      type: "string",
      options: {
        list: [
          { title: "English", value: "English" },
          { title: "Hindi", value: "Hindi" },
          {
            title: "Hindi & English",
            value: "Hindi & English",
          },
        ],
        layout: "dropdown",
      },
      initialValue: "English",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "priceInr",
      title: "Price (INR)",
      type: "number",
      initialValue: 0,
      validation: (Rule) =>
        Rule.required().min(0).precision(2),
    }),

    defineField({
      name: "detailsUrl",
      title: "Details / Registration URL",
      type: "url",
      description:
        "This URL will open when visitors click View details.",
      validation: (Rule) =>
        Rule.required()
          .uri({
            scheme: ["https"],
          })
          .custom((value) => {
            if (!value) return true;

            try {
              const url = new URL(value);

              return url.hostname
                ? true
                : "Please enter a valid URL.";
            } catch {
              return "Please enter a valid HTTPS URL.";
            }
          }),
    }),

    defineField({
      name: "publishedAt",
      title: "Publish Date",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "isActive",
      title: "Show on website",
      type: "boolean",
      description:
        "Turn off to hide this session from the website without deleting it.",
      initialValue: true,
    }),
  ],

  orderings: [
    {
      title: "Newest First",
      name: "publishedAtDesc",
      by: [
        {
          field: "publishedAt",
          direction: "desc",
        },
      ],
    },
  ],

  preview: {
    select: {
      title: "title",
      subtitle: "category",
    },
  },
});
