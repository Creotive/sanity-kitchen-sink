export default {
  name: 'contactInfo',
  type: 'object',
  title: 'Kontaktdaten',
  fields: [
    {
      name: 'phone',
      type: 'string',
      title: 'Telefon',
    },
    {
      name: 'email',
      type: 'string',
      title: 'E-Mail',
      validation: (Rule) =>
        Rule.custom((email) => {
          if (!email) {
            return true
          }
          return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ? true : 'Keine gültige E-Mail-Adresse'
        }),
    },
    {
      name: 'website',
      type: 'url',
      title: 'Website',
    },
  ],
  preview: {
    select: {
      title: 'email',
      subtitle: 'phone',
    },
  },
}
