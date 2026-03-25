import { defineField, defineType } from 'sanity'
export const categoryType = defineType({
  name: 'category',
  title: '√ﬁ”«„ «·„ Ã—',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', title: '«”„ «·ﬁ”„ („À·«: «·ﬂ‘«›… «·»Õ—Ì…)' }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'title' } }),
    defineField({ name: 'image', type: 'image', title: '√ÌﬁÊ‰… «·ﬁ”„' }),
    defineField({ 
      name: 'parent', 
      type: 'string', 
      title: '«·‰Ê⁄ «·—∆Ì”Ì',
      options: {
        list: [
          {title: '—”„Ì (› Ì«‰/»Õ—Ì…/ÃÊÌ…)', value: 'official'},
          {title: '„—‘œ« ', value: 'guides'},
          {title: '„·«»” ⁄«„…', value: 'casual'},
          {title: ' ŒÌÌ„ Ê„”«»ﬁ« ', value: 'camping'},
          {title: ' ﬂ‰Ê·ÊÃÌ«', value: 'tech'}
        ]
      }
    }),
  ],
})
