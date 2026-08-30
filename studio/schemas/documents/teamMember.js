import { MdPerson } from 'react-icons/lib/md'

export default {
  name: 'teamMember',
  type: 'document',
  title: 'Ansprechpartner',
  icon: MdPerson,
  fields: [
    {
      name: 'name',
      type: 'string',
      title: 'Name',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'slug',
      type: 'slug',
      title: 'Slug',
      options: {
        source: 'name',
        maxLength: 96,
      },
    },
    {
      name: 'role',
      type: 'string',
      title: 'Funktion',
      description: 'z. B. Bauleiter, Projektleiterin, Geschäftsführung',
    },
    {
      name: 'image',
      type: 'mainImage',
      title: 'Foto',
    },
    {
      name: 'contact',
      type: 'contactInfo',
      title: 'Kontaktdaten',
    },
    {
      name: 'location',
      type: 'reference',
      title: 'Standort',
      to: [{ type: 'location' }],
    },
    {
      name: 'bio',
      type: 'bioPortableText',
      title: 'Kurzprofil',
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
        { field: 'name', direction: 'asc' },
      ],
    },
  ],
  preview: {
    select: {
      title: 'name',
      role: 'role',
      city: 'location.title',
      media: 'image',
    },
    prepare({ title, role, city, media }) {
      return {
        title,
        subtitle: [role, city].filter(Boolean).join(' · ') || undefined,
        media,
      }
    },
  },
}
