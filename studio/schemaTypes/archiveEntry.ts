import {defineType, defineField} from 'sanity'

// ARCHIVE section: career highlights, press, significant moments.
export default defineType({
  name: 'archiveEntry',
  title: 'Archive entry',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Title', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'date', title: 'Date', type: 'date'}),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {list: ['Press', 'Milestone', 'Performance', 'Other']},
    }),
    defineField({name: 'description', title: 'Short description', type: 'text', rows: 3}),
    defineField({name: 'image', title: 'Image (optional)', type: 'image'}),
    defineField({name: 'link', title: 'Link (optional)', type: 'url'}),
  ],
  orderings: [{title: 'Newest first', name: 'dateDesc', by: [{field: 'date', direction: 'desc'}]}],
  preview: {select: {title: 'title', subtitle: 'category', media: 'image'}},
})