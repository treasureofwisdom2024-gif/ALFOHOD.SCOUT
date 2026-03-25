import { defineField, defineType } from 'sanity'
export const productType = defineType({
  name: 'product',
  title: 'Alfohod Scout Products',
  type: 'document',
  fields: [
    defineField({ name: 'name', type: 'string', title: 'Product Name' }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'name' } }),
    defineField({ name: 'price', type: 'number', title: 'Original Price' }),
    defineField({ name: 'discountPrice', type: 'number', title: 'Discounted Price' }),
    defineField({ name: 'mainImage', type: 'image', title: 'Main Product Image' }),
    defineField({ name: 'description', type: 'text', title: 'Product Details' }),
    defineField({ 
      name: 'category', 
      type: 'reference', 
      to: [{ type: 'category' }] 
    }),
  ],
})
