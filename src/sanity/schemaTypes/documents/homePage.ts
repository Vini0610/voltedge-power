import {defineField, defineType} from 'sanity'

export const homePage = defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  fields: [
    defineField({
      name: 'hero',
      title: 'Hero',
      type: 'hero',
      group: 'hero',
    }),
    defineField({
      name: 'allInOne',
      title: 'All In One Section',
      type: 'allInOne',
      group: 'sections',
    }),
    defineField({
      name: 'roadmapSteps',
      title: 'Roadmap Steps',
      type: 'array',
      of: [{type: 'roadmapStep'}],
      group: 'sections',
    }),
    defineField({
      name: 'categories',
      title: 'Featured Categories',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'industryCategory'}]}],
      options: {
        layout: 'tags',
      },
      group: 'sections',
    }),
    defineField({
      name: 'featuredNews',
      title: 'Featured News',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'post'}]}],
      options: {
        layout: 'tags',
      },
      validation: (rule) =>
        rule.custom((value) => {
          if (value && value.length > 3) {
            return 'Maximum 3 featured posts'
          }
          if (value && new Set(value).size !== value.length) {
            return 'Duplicate posts not allowed'
          }
          return true
        }),
      group: 'sections',
    }),
    defineField({
      name: 'contactBand',
      title: 'Contact Band',
      type: 'contactBand',
      group: 'sections',
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
      group: 'seo',
    }),
  ],
  groups: [
    {name: 'hero', title: 'Hero'},
    {name: 'sections', title: 'Sections'},
    {name: 'seo', title: 'SEO'},
  ],
  preview: {
    select: {title: 'hero.headline'},
    prepare: ({title}) => ({
      title: title || 'Home Page',
      subtitle: 'Homepage',
    }),
  },
})
