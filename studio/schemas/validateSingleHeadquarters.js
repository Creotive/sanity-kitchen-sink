import client from 'part:@sanity/base/client'

// Drafts and published versions are separate documents in the dataset, so both
// ids of the edited location are excluded. Other locations count in either
// version: a published headquarters stays live until its change is published.
const otherHeadquartersQuery = `*[
  _type == "location" && isHeadquarters == true && !(_id in [$publishedId, $draftId])
][0]{_id, title}`

export default function validateSingleHeadquarters (isHeadquarters, {document}) {
  if (!isHeadquarters) {
    return true
  }

  const publishedId = document._id.replace(/^drafts\./, '')
  const params = {publishedId, draftId: `drafts.${publishedId}`}

  return client.fetch(otherHeadquartersQuery, params).then(other => {
    if (!other) {
      return true
    }
    const version = other._id.startsWith('drafts.') ? 'Entwurf' : 'veröffentlicht'
    return `„${other.title || 'Ohne Bezeichnung'}“ (${version}) ist bereits als Hauptsitz markiert`
  })
}
