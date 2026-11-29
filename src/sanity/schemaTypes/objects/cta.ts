import { LinkParent } from '@/sanity/types/link'
import { defineField, defineType } from 'sanity'

export const cta = defineType({
  name: 'cta',
  title: 'CTA',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'linkType',
      title: 'Link Type',
      type: 'string',
      options: {
        list: [
          { title: 'Internal', value: 'internal' },
          { title: 'External', value: 'external' },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'internalRef',
      title: 'Internal Reference',
      type: 'reference',
      to: [
        { type: 'industry' },
        { type: 'service' },
        { type: 'post' },
      ],
      hidden: ({ parent }) => parent?.linkType !== 'internal',
      validation: (rule) =>
        rule.custom((value, context) => {
          const parent = context.parent as LinkParent | undefined

          if (parent?.linkType === 'internal' && !value) {
            return 'Select an internal reference'
          }
          return true
        }),
    }),
    defineField({
      name: 'externalUrl',
      title: 'External URL',
      type: 'url',
      hidden: ({ parent }) => parent?.linkType !== 'external',
      validation: (rule) =>
        rule.custom((value, context) => {
          const parent = context.parent as LinkParent | undefined

          if (parent?.linkType === 'external' && !value) {
            return 'Enter an external URL'
          }
          return true
        }),
    }),
  ],
  preview: {
    select: { label: 'label', linkType: 'linkType' },
    prepare: ({ label, linkType }) => ({
      title: label,
      subtitle: linkType === 'internal' ? 'Internal Link' : 'External Link',
    }),
  },
})
