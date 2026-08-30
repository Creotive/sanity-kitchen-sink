export default {
  type: 'object',
  name: 'serviceGrid',
  title: 'Leistungen',
  description: 'Raster mit den angebotenen Leistungen',
  fields: [
    {
      name: 'heading',
      type: 'string',
      title: 'Überschrift',
    },
    {
      name: 'intro',
      type: 'simpleBlockContent',
      title: 'Einleitung',
    },
    {
      name: 'services',
      type: 'array',
      title: 'Leistungen',
      description: 'Leer lassen, um alle Leistungen in ihrer Sortierung auszuspielen',
      of: [
        {
          type: 'reference',
          to: [{ type: 'service' }],
        },
      ],
      validation: (Rule) => Rule.unique(),
    },
    {
      name: 'columns',
      type: 'number',
      title: 'Spalten',
      description: 'Spalten auf großen Bildschirmen. Standard: 3',
      validation: (Rule) => Rule.min(2).max(4),
    },
    {
      name: 'cta',
      type: 'cta',
      title: 'Call to action',
    },
  ],
  preview: {
    select: {
      title: 'heading',
      disabled: 'disabled',
      services: 'services',
    },
    prepare({ title, disabled, services }) {
      const count = (services || []).length
      return {
        title: `Leistungen: ${disabled ? 'DEAKTIVIERT' : title || 'ohne Überschrift'}`,
        subtitle: count ? `${count} ausgewählt` : 'alle Leistungen',
      }
    },
  },
}
