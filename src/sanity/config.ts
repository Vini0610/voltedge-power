'use client'

import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {presentationTool} from 'sanity/presentation'
import {schemaTypes} from '../../schemaTypes'
import {structure} from './structure'
import {resolve} from './presentation/resolve'

export const config = defineConfig({
  name: 'default',
  title: 'VoltEdge Power',
  basePath: '/studio',

  projectId: '5k5jqw1u',
  dataset: 'production',

  plugins: [
    structureTool({structure}),
    presentationTool({
      resolve,
      previewUrl: {
        initial: 'http://localhost:3000',
        previewMode: {
          enable: '/api/draft-mode/enable',
        },
      },
    }),
    visionTool(),
  ],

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
