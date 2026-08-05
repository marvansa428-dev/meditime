export function telephoneVersEmailTechnique(telephone) {
  const nettoye = telephone.replace(/[^0-9]/g, '')
  return `tel${nettoye}@meditime-users.com`
}