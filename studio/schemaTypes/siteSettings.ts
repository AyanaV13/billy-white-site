import {defineType, defineField} from 'sanity'

// One document for page-wide content: the film strip and the 100 DEEP section.
export default defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'filmPhotos',
      title: 'Film photos (top strip)',
      type: 'array',
      of: [{
        type: 'image',
        options: {hotspot: true},
        fields: [defineField({name: 'alt', title: 'Short description', type: 'string'})],
      }],
    }),
    defineField({
      name: 'deepBio',
      title: '100 DEEP bio',
      type: 'text',
      rows: 5,
    }),
    defineField({
      name: 'signupUrl',
      title: '100 DEEP sign-up link (Ghost)',
      type: 'url',
    }),
  ],
  preview: {prepare: () => ({title: 'Site Settings'})},
})