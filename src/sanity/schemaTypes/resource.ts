import { defineType, defineField } from 'sanity';

export const scoutResource = defineType({
  name: 'scoutResource',
  title: 'Scouting Resources',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'localeString',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'localeText',
    }),
    defineField({
      name: 'file',
      title: 'PDF File',
      type: 'file',
      options: {
        accept: '.pdf',
      },
    }),
  ],
});
