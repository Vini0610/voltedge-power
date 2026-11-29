'use client'

import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from '../../schemaTypes'
import {structure} from './structure'

export const config = defineConfig({
  name: 'default',
  title: 'VoltEdge Power',
  basePath: '/studio',

  projectId: '5k5jqw1u',
  dataset: 'production',

  plugins: [structureTool({structure}), visionTool()],

  schema: {
    types: schemaTypes,
    templates: (templates) =>
      templates.filter(
        ({schemaType}) => !['homePage', 'siteSettings', 'contactSubmission'].includes(schemaType),
      ),
  },

  document: {
    actions: (input, {schemaType}) => {
      if (['homePage', 'siteSettings'].includes(schemaType)) {
        return input.filter(({action}) => !['delete', 'duplicate'].includes(action || ''))
      }
      return input
    },
  },
})
