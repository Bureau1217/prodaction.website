import type { DsDetailItem, DsIndexItem, DsLink, DsMediaItem, DsOption, DsSocialLink } from '../types/ds'
import portrait from '../assets/img/demo-portrait.jpg'
import stage from '../assets/img/demo-stage.jpg'

/** Contenus repris de la page Figma « Export », pour comparer écran et maquette. */
const base = '/design-system/ecrans'

export const links: (DsLink & { shortLabel?: string })[] = [
  { label: 'Services', to: `${base}/services` },
  { label: 'Artistes accompagné·es', shortLabel: 'Artistes', to: `${base}/artistes` },
  { label: 'À propos', to: `${base}/a-propos` },
  { label: 'Contact', to: `${base}/contact` },
]
export const intranet: DsLink = { label: 'Intranet', to: '#intranet' }
export const social: DsSocialLink[] = [
  { icon: 'at', label: 'Écrire un e-mail', to: '#email' },
  { icon: 'instagram', label: 'Instagram', to: '#instagram' },
  { icon: 'linkedin', label: 'LinkedIn', to: '#linkedin' },
]

export const services: DsIndexItem[] = [
  { id: 'administration', title: 'Administration d’association', meta: 'Dès CHF 80.- / h' },
  { id: 'comptabilite', title: 'Comptabilité & bouclement', meta: 'Forfait annuel' },
  { id: 'budgets', title: 'Budgets & plans de financement', meta: 'Par projet' },
  { id: 'controlling', title: 'Controlling & RH', meta: 'Mensuel' },
  { id: 'fonds', title: 'Recherche de fonds', meta: 'Par dossier' },
  { id: 'diffusion', title: 'Diffusion', meta: 'Par saison' },
  { id: 'conseil', title: 'Accompagnement & conseil', meta: 'Dès CHF 90.- / h' },
]
export const serviceDetail: DsDetailItem[] = [
  { label: 'Format', value: 'Mandat annuel' },
  { label: 'Tarif', value: 'Forfait selon le volume' },
  { label: 'Pour qui', value: 'Compagnies, festivals, associations' },
  { label: 'Interlocuteur', value: 'Lino Eden' },
]

export const artists: DsIndexItem[] = [
  { id: 'aubes', title: 'Compagnie des Aubes', meta: 'Théâtre - Genève' },
  { id: 'vrille', title: 'Collectif Vrille', meta: 'Danse - Lausanne' },
  { id: 'oro', title: 'Ensemble Oro', meta: 'Musique - Genève' },
  { id: 'pli', title: 'Cie Le Pli', meta: 'Théâtre d’objet - Fribourg' },
  { id: 'hors-champ', title: 'Festival Hors-Champ', meta: 'Festival - Genève' },
  { id: 'rossel', title: 'Nadia Rossel', meta: 'Performance - Genève' },
  { id: 'balustres', title: 'Les Balustres', meta: 'Cirque - Neuchâtel' },
  { id: 'ouie', title: 'Compagnie Ouïe', meta: 'Théâtre musical - Vaud' },
]
export const artistPhotos: DsMediaItem[] = Array.from({ length: 6 }, () => ({
  src: stage, alt: 'Deux interprètes sur un plateau sombre', caption: 'Ensemble Oro - Musique - Genève', credit: 'Photo © [crédit]',
}))

export const about: DsIndexItem[] = [
  { id: 'lino', title: 'Lino Eden', meta: 'Admin, finances & RH' },
  { id: 'sophie', title: 'Sophie Fontaine', meta: 'Fundraising & diffusion' },
  { id: 'methode', title: 'Notre façon de travailler', meta: 'Sur mesure' },
  { id: 'association', title: 'L’association', meta: 'Comité & statuts' },
  { id: 'valeurs', title: 'Nos valeurs', meta: 'Transparence' },
]
export const portraitPhoto: DsMediaItem[] = [{ src: portrait, alt: 'Sophie Fontaine, assise sur un canapé', caption: 'Sophie Fontaine - Fundraising & diffusion' }]

export const contacts: DsDetailItem[] = [
  { label: 'Administration, finances & RH', value: 'Lino Eden', isName: true, note: 'lino.eden@prod-action.ch', href: 'mailto:lino.eden@prod-action.ch' },
  { label: 'Fundraising & diffusion', value: 'Sophie Fontaine', isName: true, note: 'sophie.fontaine@prod-action.ch', href: 'mailto:sophie.fontaine@prod-action.ch' },
  { label: 'Adresse', value: ['[Rue et numéro]', '1205 Genève'] },
  { label: 'Horaires', value: ['Mardi - jeudi, 9h - 17h', 'Sur rendez-vous'] },
  { label: 'Instagram', value: '@prodaction.ch' },
]
export const requestTypes: DsOption[] = [
  { value: 'devis', label: 'Demande de devis' },
  { value: 'administration', label: 'Administration & comptabilité' },
  { value: 'budget', label: 'Budget & recherche de fonds' },
  { value: 'diffusion', label: 'Diffusion & tournées' },
  { value: 'conseil', label: 'Accompagnement & conseil' },
  { value: 'intranet', label: 'Accès à l’intranet / notes de frais' },
  { value: 'autre', label: 'Autre demande' },
]
export const slides: (DsMediaItem & { id: string, label: string })[] = [
  { id: 'oro', src: stage, alt: 'Deux interprètes sur un plateau sombre', label: 'Ensemble Oro' },
  { id: 'fontaine', src: portrait, alt: 'Portrait dans un salon', label: 'Portrait' },
]
