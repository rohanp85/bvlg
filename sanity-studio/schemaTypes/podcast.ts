
import { defineField, defineType } from "sanity";

export const podcast = defineType({
  name: "podcast",
  title: "Podcasts",
  type: "document",

  fields: [
    defineField({
      name: "title",
      title: "Podcast Title",
      type: "string",
      validation: (Rule) => Rule.required().max(120),
    }),

    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "youtubeUrl",
      title: "YouTube Video URL",
      type: "url",
      description:
        "Paste the full YouTube video URL, for example https://www.youtube.com/watch?v=VIDEO_ID",
      validation: (Rule) =>
        Rule.required()
          .uri({ scheme: ["https"] })
          .custom((value) => {
            if (!value) return true;

            try {
              const url = new URL(value);
              const allowedHosts = [
                "youtube.com",
                "www.youtube.com",
                "m.youtube.com",
                "youtu.be",
                "www.youtube-nocookie.com",
              ];

              return allowedHosts.includes(url.hostname)
                ? true
                : "Please enter a valid YouTube URL.";
            } catch {
              return "Please enter a valid YouTube URL.";
            }
          }),
    }),

    defineField({
      name: "thumbnail",
      title: "Podcast Thumbnail (Optional)",
      type: "image",
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: "alt",
          title: "Alternative Text",
          type: "string",
        }),
      ],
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
        "Turn this off to hide the podcast from the website without deleting it.",
      initialValue: true,
    }),
  ],

  orderings: [
    {
      title: "Newest First",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],

  preview: {
    select: {
      title: "title",
      subtitle: "publishedAt",
      media: "thumbnail",
    },
  },
});
