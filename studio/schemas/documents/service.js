import { MdBuild } from 'react-icons/lib/md'

export default {
  name: 'service',
  type: 'document',
  title: 'Leistung',
  icon: MdBuild,
  fields: [
    {
      name: 'title',
      type: 'string',
      title: 'Titel',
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
      name: 'summary',
      type: 'text',
      title: 'Kurzbeschreibung',
      rows: 3,
      description: 'Erscheint in Übersichten und Teasern. Zwei bis drei Sätze.',
      validation: (Rule) => Rule.max(300),
    },
    {
      name: 'mainImage',
      type: 'mainImage',
      title: 'Hauptbild',
    },
    {
      name: 'body',
      type: 'bodyPortableText',
      title: 'Beschreibung',
    },
    {
      name: 'categories',
      type: 'array',
      title: 'Zugehörige Kategorien',
      description: 'Verknüpft die Leistung mit Projektkategorien',
      of: [
        {
          type: 'reference',
          to: [{ type: 'projectCategory' }],
        },
      ],
    },
    {
      name: 'contact',
      type: 'reference',
      title: 'Ansprechpartner',
      to: [{ type: 'teamMember' }],
    },
    {
      name: 'order',
      type: 'number',
      title: 'Sortierung',
      description: 'Kleinere Zahlen erscheinen zuerst. Leer lassen für alphabetische Sortierung.',
    },
  ],
  orderings: [
    {
      name: 'manualOrder',
      title: 'Manuelle Sortierung',
      by: [
        { field: 'order', direction: 'asc' },
        { field: 'title', direction: 'asc' },
      ],
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'summary',
      media: 'mainImage',
    },
  },
}
