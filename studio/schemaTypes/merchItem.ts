import {defineType, defineField} from 'sanity'

// SHOP section: thumbnail + link to the product on Shopify.
// Skip this type if you pull products straight from Shopify instead.
export default defineType({
  name: 'merchItem',
  title: 'Merch item',
  type: 'document',
  fields: [
    defineField({name: 'name', title: 'Name', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'image', title: 'Thumbnail', type: 'image', validation: (r) => r.required()}),
    defineField({
      name: 'shopUrl',
      title: 'Shopify product link',
      type: 'url',
      validation: (r) => r.required(),
    }),
    defineField({name: 'order', title: 'Order (1 = first)', type: 'number'}),
  ],
  orderings: [{title: 'Display order', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'name', media: 'image'}},
})