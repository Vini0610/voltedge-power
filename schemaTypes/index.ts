import {seo} from '../src/sanity/schemaTypes/objects/seo'
import {cta} from '../src/sanity/schemaTypes/objects/cta'
import {link} from '../src/sanity/schemaTypes/objects/link'
import {portableText, callout, ctaBlock} from '../src/sanity/schemaTypes/objects/portableText'
import {hero} from '../src/sanity/schemaTypes/objects/hero'
import {allInOne} from '../src/sanity/schemaTypes/objects/allInOne'
import {roadmapStep} from '../src/sanity/schemaTypes/objects/roadmapStep'
import {contactBand} from '../src/sanity/schemaTypes/objects/contactBand'
import {hours} from '../src/sanity/schemaTypes/objects/hours'
import {industryCategory} from '../src/sanity/schemaTypes/documents/industryCategory'
import {industry} from '../src/sanity/schemaTypes/documents/industry'
import {service} from '../src/sanity/schemaTypes/documents/service'
import {author} from '../src/sanity/schemaTypes/documents/author'
import {post} from '../src/sanity/schemaTypes/documents/post'
import {location} from '../src/sanity/schemaTypes/documents/location'
import {contactSubmission} from '../src/sanity/schemaTypes/documents/contactSubmission'
import {siteSettings} from '../src/sanity/schemaTypes/documents/siteSettings'
import {homePage} from '../src/sanity/schemaTypes/documents/homePage'

export const schemaTypes = [
  seo,
  cta,
  link,
  callout,
  ctaBlock,
  hero,
  allInOne,
  roadmapStep,
  contactBand,
  hours,
  industryCategory,
  industry,
  service,
  author,
  post,
  location,
  contactSubmission,
  siteSettings,
  homePage,
]
