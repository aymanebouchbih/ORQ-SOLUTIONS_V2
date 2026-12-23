import book from './book.json';
import type { Locale } from '@/config/site';

export const copy = book;
const fr = {
  home:'Accueil', expertise:'Expertises', about:'À propos', contact:'Contact', legal:'Mentions légales', privacy:'Confidentialité',
  project:'Parlons de votre projet', navigation:'Navigation principale', jump:'Aller au contenu', menu:'Menu', close:'Fermer',
  company:'Entreprise technologique B2B', language:'Choisir la langue', explore:'Découvrir',
  notFound:['Page introuvable','Cette page n’existe pas ou a changé d’adresse.','Retour à l’accueil'],
  problems:['Tâches répétitives','Informations dispersées','Outils inadaptés','Processus manuels','Manque de visibilité sur les activités'],
  steps:['Comprendre','Cadrer','Construire'],
  stepDescriptions:['Clarifier le besoin','Examiner les options','Définir une réponse adaptée'],
  examples:['Explorer l’aide au tri de demandes entrantes','Étudier un outil interne pour centraliser des informations','Étudier l’automatisation de la saisie entre outils','Explorer un tableau de bord pour visualiser une activité'],
  example:'Exemple d’usage', optional:'facultatif', select:'Sélectionner un type de besoin',
  fields:['Nom complet','Adresse email','Organisation','Type de besoin','Votre message'],
  categories:['Intelligence artificielle','Logiciel','Transformation et automatisation','Data & Analytics','Autre'],
  pending:'Envoi en cours…', success:'Votre demande a été enregistrée. Merci de nous avoir contactés.',
  failure:'L’envoi n’a pas abouti. Réessayez ou écrivez à', unavailable:'Le service d’envoi est indisponible. Écrivez à',
  invalid:'Vérifiez les champs signalés.', limit:'Trop de demandes. Réessayez plus tard ou écrivez à',
  fieldError:'Vérifiez ce champ.',
  review:'Informations en cours de validation.',
  legalTitle:'Mentions légales', legalDescription:'Informations sur l’éditeur et l’hébergement.',
  legalIntro:'Ce site est édité par ORQ SOLUTIONS. Pour toute question :',
  legalSections:['Éditeur','Statut et immatriculation','Siège','Hébergeur','Propriété intellectuelle'],
  privacyTitle:'Politique de confidentialité', privacyDescription:'Informations sur le traitement de vos données.',
  privacyIntro:'Lorsque vous nous contactez, les informations transmises sont utilisées pour examiner et traiter votre demande.',
  privacySections:['Responsable','Finalités','Données','Destinataires','Conservation','Droits','Cookies','Contact'],
};
const en: typeof fr = {
  home:'Home', expertise:'Expertise', about:'About', contact:'Contact', legal:'Legal notice', privacy:'Privacy policy',
  project:'Discuss your project', navigation:'Main navigation', jump:'Skip to content', menu:'Menu', close:'Close',
  company:'B2B technology company', language:'Choose language', explore:'Explore',
  notFound:['Page not found','This page does not exist or has moved.','Back to home'],
  problems:['Repetitive work','Scattered information','Tools that no longer fit','Manual processes','Limited visibility into operations'],
  steps:['Understand','Define','Build'],
  stepDescriptions:['Clarify the need','Examine options','Define an appropriate response'],
  examples:['Explore ways to help sort incoming requests','Consider an internal tool to bring information together','Explore automating duplicate entry across tools','Explore a dashboard for visibility into operations'],
  example:'Illustrative use case', optional:'optional', select:'Select a type of enquiry',
  fields:['Full name','Email address','Organisation','Type of enquiry','Your message'],
  categories:['Artificial intelligence','Software','Transformation & automation','Data & Analytics','Other'],
  pending:'Sending…', success:'Your enquiry has been received. Thank you for contacting us.',
  failure:'Your message could not be sent. Please try again or email', unavailable:'The message service is unavailable. Please email',
  invalid:'Check the highlighted fields.', limit:'Too many requests. Try again later or email',
  fieldError:'Check this field.',
  review:'Information is under review.',
  legalTitle:'Legal notice', legalDescription:'Information about the publisher and hosting.',
  legalIntro:'This website is published by ORQ SOLUTIONS. For questions:',
  legalSections:['Publisher','Legal status and registration','Registered office','Hosting','Intellectual property'],
  privacyTitle:'Privacy policy', privacyDescription:'Information about how your data is handled.',
  privacyIntro:'When you contact us, the information you provide is used to review and respond to your enquiry.',
  privacySections:['Controller','Purposes','Data','Recipients','Retention','Rights','Cookies','Contact'],
};
export const ui: Record<Locale, typeof fr> = {fr,en};
export const expertiseIds = ['ai','software','transformation','data'] as const;
export const anchors = {fr:['ia','logiciel','transformation','data'],en:expertiseIds};
