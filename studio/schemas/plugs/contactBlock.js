export default {
  type: 'object',
  name: 'contactBlock',
  title: 'Kontakt',
  description: 'Standort und Ansprechpartner mit Call to action',
  fields: [
    {
      name: 'heading',
      type: 'string',
      title: 'Überschrift',
    },
    {
      name: 'text',
      type: 'simpleBlockContent',
      title: 'Text',
    },
    {
      name: 'location',
      type: 'reference',
      title: 'Standort',
      description: 'Leer lassen, um den Hauptsitz zu verwenden',
      to: [{ type: 'location' }],
    },
    {
      name: 'contactPerson',
      type: 'reference',
      title: 'Ansprechpartner',
      to: [{ type: 'teamMember' }],
    },
    {
      name: 'showMap',
      type: 'boolean',
      title: 'Karte anzeigen',
      description: 'Benötigt Koordinaten am Standort',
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
      location: 'location.title',
      person: 'contactPerson.name',
    },
    prepare({ title, disabled, location, person }) {
      return {
        title: `Kontakt: ${disabled ? 'DEAKTIVIERT' : title || 'ohne Überschrift'}`,
        subtitle: [location || 'Hauptsitz', person].filter(Boolean).join(' · '),
      }
    },
  },
}
