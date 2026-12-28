import {projectStatusList} from '../projectStatuses'

// This Studio version supports `initialValue` on documents only, so a new
// section starts without a stored limit. An empty limit means this value, and
// consumers have to apply it, e.g. `coalesce(limit, 6)` in GROQ.
const DEFAULT_LIMIT = 6

export default {
  type: 'object',
  name: 'projectShowcase',
  title: 'Projekte',
  description: 'Spielt Bauprojekte aus — automatisch oder handverlesen',
  fields: [
    {
      name: 'heading',
      type: 'string',
      title: 'Überschrift'
    },
    {
      name: 'intro',
      type: 'simpleBlockContent',
      title: 'Einleitung'
    },
    {
      name: 'mode',
      type: 'string',
      title: 'Auswahl',
      options: {
        list: [
          {value: 'latest', title: 'Automatisch (neueste Projekte)'},
          {value: 'featured', title: 'Automatisch (Referenzprojekte)'},
          {value: 'selected', title: 'Handverlesen'}
        ],
        layout: 'radio'
      }
    },
    {
      name: 'projects',
      type: 'array',
      title: 'Ausgewählte Projekte',
      description: 'Nur relevant bei der Auswahl „Handverlesen“',
      of: [
        {
          type: 'reference',
          to: [{type: 'bauProject'}]
        }
      ],
      validation: Rule => Rule.unique()
    },
    {
      name: 'category',
      type: 'reference',
      title: 'Auf Kategorie einschränken',
      description: 'Nur relevant bei automatischer Auswahl',
      to: [{type: 'projectCategory'}]
    },
    {
      name: 'status',
      type: 'string',
      title: 'Auf Status einschränken',
      description: 'Nur relevant bei automatischer Auswahl',
      options: {
        list: projectStatusList
      }
    },
    {
      name: 'limit',
      type: 'number',
      title: 'Maximale Anzahl',
      description: `Nur relevant bei automatischer Auswahl. Leer lassen für den Standard (${DEFAULT_LIMIT})`,
      placeholder: String(DEFAULT_LIMIT),
      validation: Rule =>
        Rule.integer()
          .min(1)
          .max(24)
    },
    {
      name: 'cta',
      type: 'cta',
      title: 'Call to action'
    }
  ],
  preview: {
    select: {
      title: 'heading',
      mode: 'mode',
      disabled: 'disabled',
      count: 'projects'
    },
    prepare ({title, mode, disabled, count}) {
      const modes = {
        latest: 'neueste',
        featured: 'Referenzen',
        selected: `${(count || []).length} ausgewählt`
      }
      return {
        title: `Projekte: ${disabled ? 'DEAKTIVIERT' : title || 'ohne Überschrift'}`,
        subtitle: modes[mode]
      }
    }
  }
}
