export default {
  name: 'keyFact',
  type: 'object',
  title: 'Kennzahl',
  description: 'Freie Eckdaten wie „Bruttogrundfläche: 4.200 m²“',
  fields: [
    {
      name: 'label',
      type: 'string',
      title: 'Bezeichnung',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'value',
      type: 'string',
      title: 'Wert',
      validation: (Rule) => Rule.required(),
    },
  ],
  preview: {
    select: {
      title: 'label',
      subtitle: 'value',
    },
  },
}
