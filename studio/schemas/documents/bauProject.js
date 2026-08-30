import { MdDomain } from 'react-icons/lib/md'
import { projectStatusList, projectStatusTitles } from '../projectStatuses'

export default {
  name: 'bauProject',
  type: 'document',
  title: 'Bauprojekt',
  icon: MdDomain,
  initialValue: {
    status: 'planning',
    featured: false,
  },
  fieldsets: [
    {
      name: 'schedule',
      title: 'Zeitraum',
      options: { collapsible: true, collapsed: false },
    },
    {
      name: 'client',
      title: 'Bauherr',
      options: { collapsible: true, collapsed: true },
    },
  ],
  fields: [
    {
      name: 'title',
      type: 'string',
      title: 'Projektname',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'slug',
      type: 'slug',
      title: 'Slug',
      description: 'Bildet den Pfad unter /projekte/',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'status',
      type: 'string',
      title: 'Status',
      options: {
        list: projectStatusList,
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'featured',
      type: 'boolean',
      title: 'Referenzprojekt',
      description: 'Wird auf der Startseite und in Referenz-Modulen bevorzugt ausgespielt',
    },
    {
      name: 'categories',
      type: 'array',
      title: 'Kategorien',
      of: [
        {
          type: 'reference',
          to: [{ type: 'projectCategory' }],
        },
      ],
      validation: (Rule) => Rule.unique(),
    },
    {
      name: 'services',
      type: 'array',
      title: 'Erbrachte Leistungen',
      of: [
        {
          type: 'reference',
          to: [{ type: 'service' }],
        },
      ],
      validation: (Rule) => Rule.unique(),
    },
    {
      name: 'address',
      type: 'address',
      title: 'Bauort',
    },
    {
      name: 'startedAt',
      type: 'date',
      title: 'Baubeginn',
      fieldset: 'schedule',
    },
    {
      name: 'completedAt',
      type: 'date',
      title: 'Fertigstellung',
      fieldset: 'schedule',
      description: 'Bei laufenden Projekten das geplante Datum eintragen',
      validation: (Rule) =>
        Rule.custom((completedAt, context) => {
          // `context` is only supplied by newer validation APIs — degrade to
          // "no cross-field check" rather than throwing on older Studio builds.
          const startedAt = context && context.document && context.document.startedAt
          if (!completedAt || !startedAt) {
            return true
          }
          return completedAt >= startedAt ? true : 'Fertigstellung liegt vor dem Baubeginn'
        }),
    },
    {
      name: 'clientName',
      type: 'string',
      title: 'Bauherr',
      fieldset: 'client',
    },
    {
      name: 'clientLogo',
      type: 'image',
      title: 'Logo des Bauherrn',
      fieldset: 'client',
      options: { hotspot: false },
    },
    {
      name: 'projectLead',
      type: 'reference',
      title: 'Projektleitung',
      to: [{ type: 'teamMember' }],
    },
    {
      name: 'team',
      type: 'array',
      title: 'Weiteres Projektteam',
      of: [
        {
          type: 'reference',
          to: [{ type: 'teamMember' }],
        },
      ],
      validation: (Rule) => Rule.unique(),
    },
    {
      name: 'keyFacts',
      type: 'array',
      title: 'Kennzahlen',
      description: 'Bauvolumen, Grundfläche, Bauzeit und andere Eckdaten',
      of: [{ type: 'keyFact' }],
    },
    {
      name: 'mainImage',
      type: 'mainImage',
      title: 'Hauptbild',
    },
    {
      name: 'gallery',
      type: 'array',
      title: 'Bildergalerie',
      of: [{ type: 'mainImage' }],
      options: { layout: 'grid' },
    },
    {
      name: 'excerpt',
      type: 'excerptPortableText',
      title: 'Kurzbeschreibung',
      description: 'Erscheint in der Projektübersicht und beim Teilen in sozialen Medien',
    },
    {
      name: 'body',
      type: 'bodyPortableText',
      title: 'Projektbeschreibung',
    },
  ],
  orderings: [
    {
      name: 'completedAtDesc',
      title: 'Fertigstellung neu→alt',
      by: [
        { field: 'completedAt', direction: 'desc' },
        { field: 'title', direction: 'asc' },
      ],
    },
    {
      name: 'startedAtDesc',
      title: 'Baubeginn neu→alt',
      by: [
        { field: 'startedAt', direction: 'desc' },
        { field: 'title', direction: 'asc' },
      ],
    },
    {
      name: 'titleAsc',
      title: 'Projektname A→Z',
      by: [{ field: 'title', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      status: 'status',
      city: 'address.city',
      featured: 'featured',
      media: 'mainImage',
    },
    prepare({ title, status, city, featured, media }) {
      const subtitle = [projectStatusTitles[status], city].filter(Boolean).join(' · ')
      return {
        title: featured ? `★ ${title}` : title,
        subtitle: subtitle || undefined,
        media,
      }
    },
  },
}
