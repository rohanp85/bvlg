
import { defineType, defineField, defineArrayMember } from "sanity";
import { VacademyCourseInput } from "../components/VacademyCourseInput";

export const homeFeaturedCourses = defineType({
  name: "homeFeaturedCourses",
  title: "Homepage Featured Courses",
  type: "document",

  fields: [
    defineField({
      name: "title",
      title: "Section Title",
      type: "string",
      initialValue: "Start Learning",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "courses",
      title: "Featured Courses",
      description:
        "Select up to 4 Vacademy courses. Drag and drop to change their display order.",
      type: "array",

      of: [
        defineArrayMember({
          name: "featuredCourse",
          title: "Featured Course",
          type: "object",

          fields: [
            defineField({
              name: "courseId",
              title: "Vacademy Course",
              type: "string",
              components: {
                input: VacademyCourseInput,
              },
              validation: (Rule) => Rule.required(),
            }),

            defineField({
              name: "isActive",
              title: "Show on Homepage",
              type: "boolean",
              initialValue: true,
            }),

            defineField({
              name: "customTitle",
              title: "Custom Title",
              type: "string",
              description:
                "Optional. Leave empty to use the Vacademy course title.",
            }),

            defineField({
              name: "customDescription",
              title: "Custom Description",
              type: "text",
              rows: 3,
              description:
                "Optional. Leave empty to use the Vacademy course description.",
            }),

            defineField({
              name: "customThumbnail",
              title: "Custom Thumbnail",
              type: "image",
              options: {
                hotspot: true,
              },
              description:
                "Optional. Leave empty to use the Vacademy course image.",
            }),
          ],

          preview: {
            select: {
              title: "customTitle",
              courseId: "courseId",
              media: "customThumbnail",
              isActive: "isActive",
            },

            prepare({ title, courseId, media, isActive }) {
              return {
                title: title || courseId || "New featured course",
                subtitle:
                  isActive === false
                    ? "Hidden on homepage"
                    : "Visible on homepage",
                media,
              };
            },
          },
        }),
      ],

      validation: (Rule) =>
        Rule.max(4).error("You can add a maximum of 4 featured courses."),
    }),
  ],

  preview: {
    select: {
      title: "title",
      courses: "courses",
    },

    prepare({ title, courses }) {
      const count = Array.isArray(courses) ? courses.length : 0;

      return {
        title: title || "Homepage Featured Courses",
        subtitle: `${count}/4 courses selected`,
      };
    },
  },
});
