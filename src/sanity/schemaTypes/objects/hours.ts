import {defineField, defineType} from 'sanity'

export const hours = defineType({
  name: 'hours',
  title: 'Hours',
  type: 'object',
  fields: [
    defineField({
      name: 'day',
      title: 'Day',
      type: 'string',
      options: {
        list: [
          {title: 'Monday', value: 'monday'},
          {title: 'Tuesday', value: 'tuesday'},
          {title: 'Wednesday', value: 'wednesday'},
          {title: 'Thursday', value: 'thursday'},
          {title: 'Friday', value: 'friday'},
          {title: 'Saturday', value: 'saturday'},
          {title: 'Sunday', value: 'sunday'},
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'open',
      title: 'Open Time',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'close',
      title: 'Close Time',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {day: 'day', open: 'open', close: 'close'},
    prepare: ({day, open, close}) => ({
      title: day,
      subtitle: `${open} - ${close}`,
    }),
  },
})
