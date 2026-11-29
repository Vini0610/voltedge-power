import {defineField, defineType} from 'sanity'

const callout = defineType({
  name: 'callout',
  title: 'Callout',
  type: 'object',
  fields: [
    defineField({
      name: 'tone',
      title: 'Tone',
      type: 'string',
      options: {
        list: [
          {title: 'Info', value: 'info'},
          {title: 'Warning', value: 'warning'},
          {title: 'Success', value: 'success'},
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'text',
      title: 'Text',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {tone: 'tone', text: 'text'},
    prepare: ({tone, text}) => ({
      title: `Callout (${tone})`,
      subtitle: text,
    }),
  },
})

const ctaBlock = defineType({
  name: 'ctaBlock',
  title: 'CTA Block',
  type: 'object',
  fields: [
    defineField({
      name: 'cta',
      title: 'Call to Action',
      type: 'cta',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {label: 'cta.label'},
    prepare: ({label}) => ({
      title: 'CTA Block',
      subtitle: label,
    }),
  },
})

export const portableText = {
  name: 'portableText',
  title: 'Portable Text',
  type: 'array',
  of: [
    {
      type: 'block',
      styles: [
        {title: 'Normal', value: 'normal'},
        {title: 'Heading 2', value: 'h2'},
        {title: 'Heading 3', value: 'h3'},
        {title: 'Blockquote', value: 'blockquote'},
      ],
      lists: [
        {title: 'Bullet', value: 'bullet'},
        {title: 'Numbered', value: 'number'},
      ],
      marks: {
        decorators: [
          {title: 'Strong', value: 'strong'},
          {title: 'Emphasis', value: 'em'},
          {title: 'Code', value: 'code'},
        ],
        annotations: [
          {
            name: 'link',
            type: 'object',
            title: 'Link',
            fields: [
              {
                name: 'href',
                type: 'string',
                title: 'URL or path',
                validation: (rule: any) =>
                  rule
                    .required()
                    .custom((value: string) => {
                      if (!value) return true
                      const url = value.trim()
                      if (url.startsWith('/') || url.startsWith('#')) return true
                      if (/^(https?|mailto|tel):/.test(url)) return true
                      return 'Must be a full URL (http/https/mailto/tel), a path starting with /, or an anchor starting with #'
                    }),
              },
            ],
          },
        ],
      },
    },
    {
      type: 'image',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          type: 'string',
          title: 'Alt Text',
        }),
        defineField({
          name: 'caption',
          type: 'string',
          title: 'Caption',
        }),
      ],
    },
    callout,
    ctaBlock,
  ],
}

export {callout, ctaBlock}
