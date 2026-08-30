import { MdLabel } from 'react-icons/lib/md'

export default {
  name: 'projectCategory',
  type: 'document',
  title: 'Projektkategorie',
  icon: MdLabel,
  description: 'Gewerke und Projektarten, z. B. Hochbau, Tiefbau, Sanierung',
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
      description: 'Wird für die Filter-URLs der Projektübersicht verwendet',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'description',
      type: 'text',
      title: 'Beschreibung',
      rows: 3,
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'slug.current',
    },
  },
}
