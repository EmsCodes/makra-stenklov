import { defineArrayMember, defineField, defineType } from "sanity"

export const project = defineType({
  name: "project",
  title: "Prosjekt",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Tittel",
      type: "string",
      validation: (rule) => rule.required().max(80),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "summary",
      title: "Kort beskrivelse",
      type: "text",
      rows: 3,
      validation: (rule) => rule.max(240),
    }),
    defineField({
      name: "categories",
      title: "Kategorier",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: {
        list: [
          { title: "Frontend", value: "frontend" },
          { title: "UX/UI", value: "ux-ui" },
          { title: "Webdesign", value: "webdesign" },
          { title: "KI", value: "ki" },
        ],
        layout: "grid",
      },
    }),
    defineField({
      name: "tags",
      title: "Teknologier og verktøy",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
    }),
    defineField({
      name: "coverImage",
      title: "Forsidebilde",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alternativ tekst",
          type: "string",
          description: "Beskriv bildet for skjermlesere.",
        }),
      ],
    }),
    defineField({ name: "liveUrl", title: "Lenke til prosjektet", type: "url" }),
    defineField({ name: "repoUrl", title: "Lenke til kildekode", type: "url" }),
    defineField({
      name: "publishedAt",
      title: "Dato",
      type: "date",
    }),
    defineField({
      name: "order",
      title: "Rekkefølge",
      type: "number",
      description: "Lavere tall vises først. Tomt felt havner sist.",
    }),
  ],
  orderings: [
    {
      title: "Rekkefølge",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "title", subtitle: "summary", media: "coverImage" },
  },
})
