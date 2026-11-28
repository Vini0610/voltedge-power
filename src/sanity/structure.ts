import type {StructureBuilder} from 'sanity/structure'

export const structure = (S: StructureBuilder) =>
  S.list()
    .title('Content')
    .items([
      // Singletons: one fixed document each
      S.listItem()
        .title('Home Page')
        .id('homePage')
        .child(S.document().schemaType('homePage').documentId('homePage')),
      S.listItem()
        .title('Site Settings')
        .id('siteSettings')
        .child(S.document().schemaType('siteSettings').documentId('siteSettings')),

      S.divider(),

      // Industries grouped by category: pick a category, see its industries
      S.listItem()
        .title('Industries by category')
        .child(
          S.documentTypeList('industryCategory')
            .title('Categories')
            .child((categoryId) =>
              S.documentList()
                .title('Industries')
                .filter('_type == "industry" && category._ref == $categoryId')
                .params({categoryId}),
            ),
        ),

      // Plain lists of a type (title comes from the schema)
      S.documentTypeListItem('industryCategory').title('Industry Categories'),
      S.documentTypeListItem('industry').title('All Industries'),
      S.documentTypeListItem('service').title('Services'),

      // News with sub-lists
      S.listItem()
        .title('News')
        .child(
          S.list()
            .title('News')
            .items([
              S.listItem()
                .title('All Posts')
                .child(
                  S.documentList()
                    .title('All Posts')
                    .filter('_type == "post"')
                    .defaultOrdering([{field: 'publishedAt', direction: 'desc'}]),
                ),
              S.listItem()
                .title('Featured Posts')
                .child(
                  S.documentList()
                    .title('Featured Posts')
                    .filter('_type == "post" && featured == true')
                    .defaultOrdering([{field: 'publishedAt', direction: 'desc'}]),
                ),
            ]),
        ),

      S.documentTypeListItem('location').title('Locations'),
      S.documentTypeListItem('author').title('Authors'),

      // Read-only list of submissions, newest first
      S.listItem()
        .title('Contact Submissions')
        .child(
          S.documentTypeList('contactSubmission')
            .title('Contact Submissions')
            .defaultOrdering([{field: 'submittedAt', direction: 'desc'}]),
        ),
    ])