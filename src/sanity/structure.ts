import {StructureBuilder} from 'sanity/structure'

export const structure = (S: StructureBuilder) =>
  S.list()
    .title('Content')
    .items([
      S.document()
        .schemaType('homePage')
        .documentId('homePage')
        .title('Home Page')
        .child(
          S.form()
            .schemaType('homePage')
            .documentId('homePage'),
        ),
      S.document()
        .schemaType('siteSettings')
        .documentId('siteSettings')
        .title('Site Settings')
        .child(
          S.form()
            .schemaType('siteSettings')
            .documentId('siteSettings'),
        ),
      S.divider(),
      S.listItem()
        .title('Industries')
        .child(
          S.list()
            .title('Industries by Category')
            .items(async (S) => {
              const categories = await S.documentList().schemaType('industryCategory').getItems()
              return [
                S.listItem()
                  .title('All Industries')
                  .child(
                    S.documentList()
                      .title('All Industries')
                      .schemaType('industry')
                      .defaultOrdering([{field: 'title', direction: 'asc'}]),
                  ),
                S.divider(),
                ...categories.map((cat: any) =>
                  S.listItem()
                    .title(cat.title)
                    .child(
                      S.documentList()
                        .title(cat.title)
                        .schemaType('industry')
                        .filter(`category._ref == $id`)
                        .params({id: cat.id})
                        .defaultOrdering([{field: 'title', direction: 'asc'}]),
                    ),
                ),
              ]
            }),
        ),
      S.documentListItem()
        .schemaType('industryCategory')
        .title('Industry Categories'),
      S.documentListItem()
        .schemaType('service')
        .title('Services'),
      S.listItem()
        .title('News')
        .child(
          S.list()
            .title('News')
            .items([
              S.documentListItem()
                .schemaType('post')
                .title('All Posts')
                .filter('!(_id in path("drafts.**"))')
                .defaultOrdering([{field: 'publishedAt', direction: 'desc'}]),
              S.divider(),
              S.documentListItem()
                .schemaType('post')
                .title('Featured Posts')
                .filter('featured == true && !(_id in path("drafts.**"))')
                .defaultOrdering([{field: 'publishedAt', direction: 'desc'}]),
            ]),
        ),
      S.documentListItem()
        .schemaType('location')
        .title('Locations'),
      S.documentListItem()
        .schemaType('author')
        .title('Authors'),
      S.documentListItem()
        .schemaType('contactSubmission')
        .title('Contact Submissions')
        .defaultOrdering([{field: 'submittedAt', direction: 'desc'}]),
    ])
