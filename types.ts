
export interface HeroData {
  headline: string;
  subhead: string;
  cta: string;
}

export interface ServicePackage {
  name: string;
  features: string[];
  outcome: string;
  price: string;
  cta: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  company: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FinalCta {
  headline: string;
  cta: string;
}

export interface HomepageData {
  hero: HeroData;
  testimonials: Testimonial[];
  faqs: FaqItem[];
  finalCta: FinalCta;
}

export interface AboutData {
    text: string;
}

export interface ServicesPageData {
    packages: ServicePackage[];
}

export interface SeoData {
    title: string;
    description: string;
}

export interface FormAutoReplyData {
    text: string;
}

export interface PersonalInfo {
    name: string;
    email: string;
    phone: string;
    linkedin: string;
}


export interface PortfolioData {
  homepage: HomepageData;
  aboutPage: AboutData;
  servicesPage: ServicesPageData;
  seo: SeoData;
  formAutoReply: FormAutoReplyData;
  personalInfo: PersonalInfo;
}
