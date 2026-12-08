import {defineType, defineField} from 'sanity'

// MUSIC section: one document per album or single.
export default defineType({
  name: 'release',
  title: 'Release',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Title', type: 'string', validation: (r) => r.required()}),
    defineField({
      name: 'kind',
      title: 'Album or single',
      type: 'string',
      options: {list: [{title: 'Album', value: 'album'}, {title: 'Single', value: 'single'}], layout: 'radio'},
      validation: (r) => r.required(),
    }),
    defineField({name: 'cover', title: 'Front cover', type: 'image', validation: (r) => r.required()}),
    defineField({name: 'listenUrl', title: 'Listen link (ffm.to or streaming)', type: 'url'}),
    defineField({name: 'releaseDate', title: 'Release date', type: 'date'}),
  ],
  orderings: [{title: 'Newest first', name: 'dateDesc', by: [{field: 'releaseDate', direction: 'desc'}]}],
  preview: {select: {title: 'title', subtitle: 'kind', media: 'cover'}},
})