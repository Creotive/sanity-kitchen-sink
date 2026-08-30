import S from '@sanity/desk-tool/structure-builder'
import {
  MdDomain as ProjectIcon,
  MdStar as FeaturedIcon,
  MdBuild as ServiceIcon,
  MdLocationOn as LocationIcon,
  MdPerson as TeamIcon,
  MdWork as JobIcon,
  MdLabel as CategoryIcon,
  MdViewList as AllIcon
} from 'react-icons/lib/md'

import projectStatuses from '../../schemas/projectStatuses'

// One list item per lifecycle status, derived from the same list the schema
// validates against — adding a status in projectStatuses.js is enough.
const projectsByStatus = projectStatuses.map(({value, title}) =>
  S.listItem()
    .id(`projects-${value}`)
    .title(title)
    .icon(ProjectIcon)
    .child(
      S.documentList(`projects-${value}-list`)
        .title(title)
        .menuItems(S.documentTypeList('bauProject').getMenuItems())
        .filter('_type == "bauProject" && status == $status')
        .params({status: value})
    )
)

const projects = S.listItem()
  .title('Projekte')
  .icon(ProjectIcon)
  .child(
    S.list()
      .title('Bauprojekte')
      .items([
        S.documentTypeListItem('bauProject')
          .title('Alle Projekte')
          .icon(AllIcon),
        S.listItem()
          .id('projects-featured')
          .title('Referenzprojekte')
          .icon(FeaturedIcon)
          .child(
            S.documentList('projects-featured-list')
              .title('Referenzprojekte')
              .menuItems(S.documentTypeList('bauProject').getMenuItems())
              .filter('_type == "bauProject" && featured == true')
          ),
        S.divider(),
        ...projectsByStatus,
        S.divider(),
        S.listItem()
          .id('projects-by-category')
          .title('Projekte nach Kategorie')
          .icon(CategoryIcon)
          .child(
            S.documentTypeList('projectCategory')
              .title('Projekte nach Kategorie')
              .child(categoryId =>
                S.documentList()
                  .schemaType('bauProject')
                  .title('Projekte')
                  .filter('_type == "bauProject" && $categoryId in categories[]._ref')
                  .params({categoryId})
              )
          )
      ])
  )

const bauport = S.listItem()
  .title('Bauport')
  .icon(ProjectIcon)
  .child(
    S.list()
      .title('Bauport')
      .items([
        projects,
        S.divider(),
        S.documentTypeListItem('service')
          .title('Leistungen')
          .icon(ServiceIcon),
        S.documentTypeListItem('location')
          .title('Standorte')
          .icon(LocationIcon),
        S.documentTypeListItem('teamMember')
          .title('Ansprechpartner')
          .icon(TeamIcon),
        S.documentTypeListItem('jobPosting')
          .title('Stellenangebote')
          .icon(JobIcon),
        S.divider(),
        S.documentTypeListItem('projectCategory')
          .title('Projektkategorien')
          .icon(CategoryIcon)
      ])
  )

export default bauport
