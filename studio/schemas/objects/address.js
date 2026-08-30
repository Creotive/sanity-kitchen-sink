export default {
  name: 'address',
  type: 'object',
  title: 'Adresse',
  fields: [
    {
      name: 'street',
      type: 'string',
      title: 'Straße und Hausnummer',
    },
    {
      name: 'postalCode',
      type: 'string',
      title: 'PLZ',
    },
    {
      name: 'city',
      type: 'string',
      title: 'Ort',
    },
    {
      name: 'country',
      type: 'string',
      title: 'Land',
      description: 'Nur ausfüllen, wenn es nicht Deutschland ist',
    },
    {
      name: 'geo',
      type: 'geopoint',
      title: 'Koordinaten',
      description: 'Für Kartendarstellung und Umkreissuche im Frontend',
    },
  ],
  preview: {
    select: {
      street: 'street',
      postalCode: 'postalCode',
      city: 'city',
    },
    prepare({ street, postalCode, city }) {
      const place = [postalCode, city].filter(Boolean).join(' ')
      return {
        title: street || place || 'Adresse unvollständig',
        subtitle: street ? place : undefined,
      }
    },
  },
}
