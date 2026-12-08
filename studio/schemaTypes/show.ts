import {defineType, defineField} from 'sanity'

// TOUR section: city + date, linking to tickets.
export default defineType({
  name: 'show',
  title: 'Show',
  type: 'document',
  fields: [
    defineField({name: 'city', title: 'City', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'date', title: 'Date', type: 'date', validation: (r) => r.required()}),
    defineField({name: 'ticketUrl', title: 'Ticket / Posh link', type: 'url', validation: (r) => r.required()}),
    defineField({name: 'venue', title: 'Venue (optional)', type: 'string'}),
  ],
  orderings: [{title: 'Soonest first', name: 'dateAsc', by: [{field: 'date', direction: 'asc'}]}],
  preview: {select: {title: 'city', subtitle: 'date'}},
})
