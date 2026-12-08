import {defineType, defineField} from 'sanity'

// VISUALS section: one document per YouTube video.
export default defineType({
  name: 'video',
  title: 'Video',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Title', type: 'string', validation: (r) => r.required()}),
    defineField({
      name: 'youtubeUrl',
      title: 'YouTube link',
      type: 'url',
      description: 'Paste the link from YouTube (Share → Copy link).',
      validation: (r) => r.required(),
    }),
    defineField({name: 'publishedAt', title: 'Release date', type: 'date'}),
  ],
  orderings: [{title: 'Newest first', name: 'dateDesc', by: [{field: 'publishedAt', direction: 'desc'}]}],
})