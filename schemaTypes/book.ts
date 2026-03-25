export default {
  name: 'book',
  title: 'الكتب الرقمية',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'عنوان الكتاب',
      type: 'string',
      validation: (Rule: any) => Rule.required().error('العنوان مطلوب')
    },
    {
      name: 'slug',
      title: 'رابط فريد (Slug)',
      type: 'slug',
      options: { source: 'title', maxLength: 96 }
    },
    {
      name: 'price',
      title: 'السعر (ر.س)',
      type: 'number',
      validation: (Rule: any) => Rule.min(0)
    },
    {
      name: 'image',
      title: 'غلاف الكتاب',
      type: 'image',
      options: { hotspot: true }
    },
    {
      name: 'file',
      title: 'ملف الكتاب (PDF)',
      type: 'file',
      options: { accept: '.pdf' }
    },
    {
      name: 'category',
      title: 'التصنيف',
      type: 'string',
      options: {
        list: [
          {title: 'ريادة أعمال', value: 'entrepreneurship'},
          {title: 'تسويق رقمي', value: 'marketing'},
          {title: 'تطوير ذات', value: 'self-development'}
        ]
      }
    }
  ]
}
