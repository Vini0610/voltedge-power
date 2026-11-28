import {defineField, defineType} from 'sanity'

export const roadmapStep = defineType({
  name: 'roadmapStep',
  title: 'Roadmap Step',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'ref',
      title: 'Service Reference',
      type: 'reference',
      to: [{type: 'service'}],
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {title: 'title', service: 'ref.title'},
    prepare: ({title, service}) => ({
      title,
      subtitle: service,
    }),
  },
})
