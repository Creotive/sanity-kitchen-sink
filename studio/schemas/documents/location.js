import {MdLocationOn} from 'react-icons/lib/md'
import validateSingleHeadquarters from '../validateSingleHeadquarters'

export default {
  name: 'location',
  type: 'document',
  title: 'Standort',
  icon: MdLocationOn,
  initialValue: {
    isHeadquarters: false
  },
  fields: [
    {
      name: 'title',
      type: 'string',
      title: 'Bezeichnung',
      description: 'z. B. „Niederlassung Köln“',
      validation: Rule => Rule.required()
    },
    {
      name: 'slug',
      type: 'slug',
      title: 'Slug',
      options: {
        source: 'title',
        maxLength: 96
      }
    },
    {
      name: 'isHeadquarters',
      type: 'boolean',
      title: 'Hauptsitz',
      description: 'Nur ein Standort kann als Hauptsitz markiert sein',
      validation: Rule => Rule.custom(validateSingleHeadquarters)
    },
    {
      name: 'address',
      type: 'address',
      title: 'Adresse'
    },
    {
      name: 'contact',
      type: 'contactInfo',
      title: 'Kontaktdaten'
    },
    {
      name: 'openingHours',
      type: 'text',
      title: 'Öffnungszeiten',
      rows: 3,
      description: 'Eine Zeile pro Eintrag, z. B. „Mo–Do 7:30–16:30“'
    },
    {
      name: 'image',
      type: 'mainImage',
      title: 'Bild'
    }
  ],
  preview: {
    select: {
      title: 'title',
      city: 'address.city',
      isHeadquarters: 'isHeadquarters',
      media: 'image'
    },
    prepare ({title, city, isHeadquarters, media}) {
      return {
        title: isHeadquarters ? `${title} (Hauptsitz)` : title,
        subtitle: city,
        media
      }
    }
  }
}
