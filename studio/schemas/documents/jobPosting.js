import { MdWork } from 'react-icons/lib/md'

const employmentTypes = [
  { value: 'fullTime', title: 'Vollzeit' },
  { value: 'partTime', title: 'Teilzeit' },
  { value: 'apprenticeship', title: 'Ausbildung' },
  { value: 'internship', title: 'Praktikum' },
  { value: 'temporary', title: 'Befristet' },
]

const employmentTypeTitles = employmentTypes.reduce(
  (acc, { value, title }) => ({ ...acc, [value]: title }),
  {}
)

export default {
  name: 'jobPosting',
  type: 'document',
  title: 'Stellenangebot',
  icon: MdWork,
  fields: [
    {
      name: 'title',
      type: 'string',
      title: 'Stellenbezeichnung',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'slug',
      type: 'slug',
      title: 'Slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'employmentType',
      type: 'string',
      title: 'Anstellungsart',
      options: {
        list: employmentTypes,
      },
    },
    {
      name: 'location',
      type: 'reference',
      title: 'Standort',
      to: [{ type: 'location' }],
    },
    {
      name: 'publishedAt',
      type: 'datetime',
      title: 'Veröffentlicht am',
      description: 'Stellen ohne Datum oder mit Datum in der Zukunft gelten als unveröffentlicht',
    },
    {
      name: 'closesAt',
      type: 'date',
      title: 'Bewerbungsfrist',
      description: 'Nach diesem Datum blendet das Frontend die Stelle aus',
    },
    {
      name: 'summary',
      type: 'text',
      title: 'Kurzbeschreibung',
      rows: 3,
    },
    {
      name: 'body',
      type: 'bodyPortableText',
      title: 'Stellenbeschreibung',
    },
    {
      name: 'contact',
      type: 'reference',
      title: 'Ansprechpartner',
      to: [{ type: 'teamMember' }],
    },
  ],
  orderings: [
    {
      name: 'publishedAtDesc',
      title: 'Veröffentlicht neu→alt',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      employmentType: 'employmentType',
      city: 'location.title',
    },
    prepare({ title, employmentType, city }) {
      return {
        title,
        subtitle:
          [employmentTypeTitles[employmentType], city].filter(Boolean).join(' · ') || undefined,
      }
    },
  },
}
