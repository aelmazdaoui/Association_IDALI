import { Project, TeamMember, NavItem, TranslationStructure } from './types';
import { Pickaxe, Droplets, BookOpen, Warehouse, TreePine, School, Laptop, Hammer } from 'lucide-react';

export const NAV_ITEMS: NavItem[] = [
  { label: { fr: 'Accueil', ar: 'الرئيسية' }, id: 'home' },
  { label: { fr: 'Qui sommes-nous', ar: 'من نحن' }, id: 'about' },
  { label: { fr: 'Nos Projets', ar: 'مشاريعنا' }, id: 'projects' },
  { label: { fr: 'Galerie', ar: 'معرض الصور' }, id: 'gallery' },
  { label: { fr: 'Contact', ar: 'اتصل بنا' }, id: 'contact' },
];

export const TRANSLATIONS: TranslationStructure = {
  hero: {
    title: { 
      fr: "Association IDALI pour le Développement et la Culture", 
      ar: "جمعية إدعلي للتنمية والثقافة" 
    },
    subtitle: { 
      fr: "Unissons nos forces pour valoriser notre patrimoine et améliorer la qualité de vie à Tighdouine Alhaouz.", 
      ar: "نوحد جهودنا لتثمين تراثنا وتحسين جودة الحياة في تغدوين الحوز." 
    },
    cta_more: { fr: "Découvrir notre histoire", ar: "اكتشف تاريخنا" },
    cta_contact: { fr: "Nous soutenir", ar: "ادعمنا" },
  },
  about: {
    title: { fr: "Qui Sommes Nous ?", ar: "من نحن ؟" },
    subtitle: { fr: "Plus qu'une association, une famille au service de la communauté.", ar: "أكثر من مجرد جمعية، عائلة في خدمة المجتمع." },
    text1: { 
      fr: "Fondée le 31 novembre 2017, l'Association IDALI incarne un engagement résolu en faveur du développement culturel et social.", 
      ar: "تأسست جمعية إدعلي في 31 نوفمبر 2017، وهي تجسد التزامًا راسخًا بالتنمية الثقافية والاجتماعية." 
    },
    text2: { 
      fr: "Ancrée au cœur de la région, nous œuvrons chaque jour pour apporter des solutions concrètes aux défis de l'eau et de l'éducation.", 
      ar: "نحن متجذرون في قلب المنطقة، ونعمل كل يوم لتقديم حلول ملموسة لتحديات المياه والتعليم." 
    },
    mission_title: { fr: "Notre Vision", ar: "رؤيتنا" },
    mission_text: { 
      fr: "Construire un avenir où chaque enfant a accès à l'éducation, chaque foyer à l'eau potable.", 
      ar: "بناء مستقبل يحصل فيه كل طفل على التعليم، وكل منزل على مياه صالحة للشرب." 
    },
    team_title: { fr: "Structure de l'association", ar: "هيكل الجمعية" }
  },
  projects: {
    title: { fr: "Nos Réalisations & Projets", ar: "إنجازاتنا ومشاريعنا" },
    subtitle: { fr: "Des actions concrètes visibles sur le terrain.", ar: "أعمال ملموسة واضحة على أرض الواقع." },
    realized_title: { fr: "Ce que nous avons accompli", ar: "ما أنجزناه" },
    future_title: { fr: "Nos Projets Futurs", ar: "مشاريعنا المستقبلية" },
  },
  gallery: {
    title: { fr: "Galerie Photo", ar: "معرض الصور" },
    featured_text: { fr: "Nos événements communautaires", ar: "فعالياتنا المجتمعية" }
  },
  contact: {
    title: { fr: "Restons en Contact", ar: "ابقوا على تواصل" },
    question_title: { fr: "Une question ?", ar: "لديك سؤال؟" },
    question_text: { fr: "N'hésitez pas à nous contacter pour rejoindre nos actions.", ar: "لا تتردد في الاتصال بنا للانضمام إلى أعمالنا." },
    address_label: { fr: "Notre Adresse", ar: "عنواننا" },
    phone_label: { fr: "Appelez-nous", ar: "اتصل بنا" },
    email_label: { fr: "Écrivez-nous", ar: "راسلنا" },
    social_label: { fr: "Réseaux Sociaux", ar: "شبكات التواصل الاجتماعي" },
    form_title: { fr: "Formulaire de contact", ar: "نموذج الاتصال" },
    form_name: { fr: "Nom complet", ar: "الاسم الكامل" },
    form_email: { fr: "Email", ar: "البريد الإلكتروني" },
    form_message: { fr: "Message", ar: "الرسالة" },
    form_submit: { fr: "Envoyer le message", ar: "إرسال الرسالة" },
  },
  footer: {
    rights: { fr: "Tous droits réservés.", ar: "جميع الحقوق محفوظة." },
    slogan: { fr: "Ensemble pour un avenir meilleur.", ar: "معاً من أجل مستقبل أفضل." }
  }
};

export const REALIZED_PROJECTS: Project[] = [
  {
    id: 1,
    title: { fr: "Siège de l'association", ar: "مقر الجمعية" },
    description: { 
      fr: "Construction et aménagement du siège officiel pour centraliser nos activités.", 
      ar: "بناء وتجهيز المقر الرسمي لتركيز أنشطتنا." 
    },
    category: 'realized',
    icon: 'Warehouse',
    image: 'siege.jpeg'
  },
  {
    id: 2,
    title: { fr: "Réservoir d'Eau Potable", ar: "خزان المياه الصالحة للشرب" },
    description: { 
      fr: "Construction de réservoirs pour assurer le stockage hygiénique de l'eau pour le village.", 
      ar: "بناء خزانات لضمان التخزين الصحي للمياه للقرية." 
    },
    category: 'realized',
    icon: 'Warehouse',
    image: 'reservoire.jpeg'
  },
  {
    id: 3,
    title: { fr: "Bibliothèque & Culture", ar: "مكتبة وثقافة" },
    description: { 
      fr: "Espace dédié à la lecture et à l'apprentissage du Coran et des sciences.", 
      ar: "فضاء مخصص للقراءة وتعلم القرآن والعلوم." 
    },
    category: 'realized',
    icon: 'BookOpen',
    image: 'coran.jpeg'
  },
  {
    id: 4,
    title: { fr: "Activités culturelles", ar: "الأنشطة الثقافية" },
    description: { 
      fr: "Organisation de caravanes culturelles et éducatives pour les enfants (Caravane El Khair).", 
      ar: "تنظيم قوافل ثقافية وتعليمية للأطفال (قافلة الخير)." 
    },
    category: 'realized',
    icon: 'BookOpen',
    image: 'enfants_clown.jpeg'
  },
  {
    id: 5,
    title: { fr: "Infrastructures & Solidarité", ar: "البنية التحتية والتضامن" },
    description: { 
      fr: "Travaux de construction (ponts, rénovations) réalisés grâce à la solidarité locale.", 
      ar: "أعمال البناء (الجسور والترميمات) التي أنجزت بفضل التضامن المحلي." 
    },
    category: 'realized',
    icon: 'Pickaxe',
    image: 'toit_construction.jpeg'
  }
];

export const FUTURE_PROJECTS: Project[] = [
  {
    id: 6,
    title: { fr: "Creuser un Puits", ar: "حفر بئر للمياه" },
    description: { 
      fr: "Projet vital : Creuser un puit pour assurer l'accès durable à l'eau potable pour tous les habitants.", 
      ar: "مشروع حيوي: حفر بئر لضمان الوصول المستدام للمياه الصالحة للشرب لجميع السكان." 
    },
    category: 'future',
    icon: 'Droplets',
    image: 'appuie.jpeg'
  },
  {
    id: 7,
    title: { fr: "Éducation Préscolaire", ar: "التعليم الأولي" },
    description: { 
      fr: "Soutien à la scolarisation avec des salles de classe équipées pour les plus petits.", 
      ar: "دعم التمدرس من خلال فصول دراسية مجهزة للصغار." 
    },
    category: 'future',
    icon: 'School',
    image: 'classe.jpeg'
  },
  {
    id: 8,
    title: { fr: "Plantation Durable", ar: "الزراعة المستدامة" },
    description: { 
      fr: "Campagnes de plantation d'oliviers et caroubiers pour l'environnement.", 
      ar: "حملات غرس أشجار الزيتون والخروب من أجل البيئة." 
    },
    category: 'future',
    icon: 'TreePine',
    image: 'plants.jpeg'
  },
  {
    id: 9,
    title: { fr: "Réhabilitation de la Route", ar: "إصلاح طريق الدوار" },
    description: { 
      fr: "Rénovation urgente de la route menant au Douar qui est actuellement en très mauvais état.", 
      ar: "تجديد عاجل للطريق المؤدي إلى الدوار الذي يوجد حالياً في حالة سيئة للغاية." 
    },
    category: 'future',
    icon: 'Hammer',
    image: 'route.jpeg'
  }
];

export const TEAM: TeamMember[] = [
  { 
    name: { fr: "Abderrahim Fadel", ar: "عبد الرحيم فاضل" }, 
    role: { fr: "Président", ar: "رئيس الجمعية" }
  },
  { 
    name: { fr: "Abdelhakim Elmazdaoui", ar: "عبد الحكيم المزداوي" }, 
    role: { fr: "Écrivain et chercheur (Investisseurs)", ar: "كاتب وباحث في مجال الاستثمار" }
  },
  { 
    name: { fr: "Hicham Blihi", ar: "هشام بليهي" }, 
    role: { fr: "Vice-Président", ar: "نائب الرئيس" }
  },
  { 
    name: { fr: "Abdelwahab Fadel", ar: "عبد الوهاب فاضل" }, 
    role: { fr: "Trésorier", ar: "أمين المال" }
  },
  { 
    name: { fr: "Mohammed Fadel Ibn Al-Hussain", ar: "محمد فاضل ابن الحسين" }, 
    role: { fr: "Membre actif", ar: "عضو ناشط" }
  },
  { 
    name: { fr: "Fadel Mohammed Ben Al-Hassan", ar: "فاضل محمد بن الحسن" }, 
    role: { fr: "Ancien Président", ar: "رئيس سابق" }
  },
];