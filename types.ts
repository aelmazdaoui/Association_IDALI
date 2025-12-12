export type Language = 'fr' | 'ar';

export interface LocalizedString {
  fr: string;
  ar: string;
}

export interface Project {
  id: number;
  title: LocalizedString;
  description: LocalizedString;
  category: 'realized' | 'future';
  icon?: string;
  image?: string;
}

export interface TeamMember {
  name: LocalizedString;
  role: LocalizedString;
  phone?: string;
}

export interface NavItem {
  label: LocalizedString;
  id: string;
}

export interface TranslationStructure {
  hero: {
    title: LocalizedString;
    subtitle: LocalizedString;
    cta_more: LocalizedString;
    cta_contact: LocalizedString;
  };
  about: {
    title: LocalizedString;
    subtitle: LocalizedString;
    text1: LocalizedString;
    text2: LocalizedString;
    mission_title: LocalizedString;
    mission_text: LocalizedString;
    team_title: LocalizedString;
  };
  projects: {
    title: LocalizedString;
    subtitle: LocalizedString;
    realized_title: LocalizedString;
    future_title: LocalizedString;
  };
  gallery: {
    title: LocalizedString;
    featured_text: LocalizedString;
  };
  contact: {
    title: LocalizedString;
    question_title: LocalizedString;
    question_text: LocalizedString;
    address_label: LocalizedString;
    phone_label: LocalizedString;
    email_label: LocalizedString;
    social_label: LocalizedString;
    form_title: LocalizedString;
    form_name: LocalizedString;
    form_email: LocalizedString;
    form_message: LocalizedString;
    form_submit: LocalizedString;
  };
  footer: {
    rights: LocalizedString;
    slogan: LocalizedString;
  }
}