import { LinkParent } from '@/sanity/types/link'
import {defineField, defineType} from 'sanity'

export const link = defineType({
  name: 'link',
  title: 'Link',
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
          {title: 'Internal', value: 'internal'},
          {title: 'External', value: 'external'},
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'internalRef',
      title: 'Internal Reference',
      type: 'reference',
      to: [
        {type: 'homePage'},
        {type: 'industry'},
        {type: 'industryCategory'},
        {type: 'service'},
        {type: 'post'},
      ],
      hidden: ({parent}) => parent?.linkType !== 'internal',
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
      title: 'URL or path',
      type: 'string',
      hidden: ({parent}) => parent?.linkType !== 'external',
      validation: (rule) =>
        rule
          .required()
          .custom((value) => {
            if (!value) return true
            const url = value.trim()
            if (url.startsWith('/') || url.startsWith('#')) return true
            if (/^(https?|mailto|tel):/.test(url)) return true
            return 'Must be a full URL (http/https/mailto/tel), a path starting with /, or an anchor starting with #'
          }),
    }),
  ],
  preview: {
    select: {label: 'label', linkType: 'linkType'},
    prepare: ({label, linkType}) => ({
      title: label,
      subtitle: linkType === 'internal' ? 'Internal Link' : 'External Link',
    }),
  },
})
