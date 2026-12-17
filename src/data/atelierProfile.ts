import type { AtelierTimelineEntry } from './atelierTypes';

export const ATELIER_PROFILE = {
  name: 'Lukas Pabst',
  role: {
    en: 'Full Stack Developer',
    de: 'Full Stack Developer',
  },
  base: 'Sissach / Basel Area, Switzerland',
  origin: 'Sondershausen, Germany',
  birth: '23.03.2001',
  company: 'Primeo Energie',
  flagship: 'JourneyLink',
  previousCompany: 'Finanz-Data GmbH (Gotha)',
  degree: 'B.Sc. Business Informatics (DHBW Stuttgart)',
  email: 'lukas.pabst@outlook.de',
  github: 'https://github.com/lukaspabst',
  journeyLinkGithub: 'https://github.com/Journey-Link',
  xing: 'https://www.xing.com/profile/Lukas_Pabst102',
  statement: {
    en: "Hi, I'm Lukas, a Full Stack Developer based in Sissach near Basel. At Primeo Energie, I build Self-Contained Systems with Java and Angular for our customer portal and hold technical ownership for both stacks. Outside of work, I enjoy building my own web projects and testing distributed architecture concepts.",
    de: 'Hi, ich bin Lukas, Full Stack Developer in Sissach bei Basel. Bei Primeo Energie entwickle ich Self-Contained Systems mit Java und Angular für unser Kundenportal und übernehme die Fachverantwortung für beide Stacks. Privat baue ich gerne eigene Web-Projekte und probiere neue Architektur-Konzepte aus.',
  },
} as const;

export const ATELIER_TIMELINE: readonly AtelierTimelineEntry[] = [
  {
    period: { en: '09/2024 – Present', de: '09/2024 – Heute' },
    category: 'experience',
    title: {
      en: 'Full Stack Developer (Technical Ownership Java & Angular)',
      de: 'Full Stack Developer (Fachverantwortung Java & Angular)',
    },
    institution: 'Primeo Energie',
    location: {
      en: 'Münchenstein (Basel Area), CH',
      de: 'Münchenstein (Region Basel), CH',
    },
    summary: {
      en: 'Developing the customer portal in a Self-Contained Systems (SCS) architecture, from solution design to backend and frontend implementation.',
      de: 'Weiterentwicklung des Kundenportals in einer Self-Contained-Systems-Architektur (SCS), vom Solution Design bis zur Umsetzung in Java und Angular.',
    },
    bullets: {
      en: [
        'Developing Self-Contained Systems (SCS) for the customer portal with Angular and Java',
        'Technical ownership for the Java and Angular stacks across the team',
        'Contributing to the technical Solution Design for new portal features',
        'Developing custom CMS apps for Magnolia and custom themes and plugins for Keycloak IDP',
        'Supporting technical coordination and code reviews with nearshoring developers',
      ],
      de: [
        'Entwicklung von Self-Contained Systems (SCS) für das Kundenportal mit Angular und Java',
        'Fachverantwortung für Java und Angular im Team',
        'Unterstützung beim Solution Design für neue Portal-Funktionen',
        'Entwicklung von CMS-Apps für Magnolia sowie eigenen Themes und Plugins für Keycloak IDP',
        'Fachliche Unterstützung bei der Koordination von Nearshoring-Entwicklern',
      ],
    },
    tags: [
      'Java',
      'Angular',
      'Self-Contained Systems (SCS)',
      'Solution Design',
      'Keycloak IDP',
      'Magnolia CMS',
    ],
  },
  {
    period: { en: '01/2023 – 08/2024', de: '01/2023 – 08/2024' },
    category: 'experience',
    title: { en: 'Software Developer', de: 'Software Developer' },
    institution: 'Finanz-Data GmbH',
    location: { en: 'Gotha, Germany', de: 'Gotha, Deutschland' },
    summary: {
      en: 'Java backend development and REST service migration to Spring Boot in the HUK insurance environment, preceded by the two-month BURDA time-tracking project.',
      de: 'Java-Backend-Entwicklung und Migration bestehender REST-Services auf Spring Boot im HUK-Versicherungsumfeld sowie zum Einstieg das zweimonatige BURDA-Projekt.',
    },
    bullets: {
      en: [
        'Developed backend services in Java and migrated legacy REST services to Spring Boot (HUK environment)',
        'Supported daily operations, analyzed functional requirements, and built JUnit/Postman/Jenkins test suites',
        'Implemented the internal BURDA time-tracking web app with HR approval workflow on AWS (01–02/2023)',
      ],
      de: [
        'Backend-Entwicklung in Java und schrittweise Migration bestehender REST-Services auf Spring Boot (HUK-Umfeld)',
        'Betreuung im Tagesgeschäft, Anforderungsanalyse sowie automatisierte Tests mit JUnit, Postman und Jenkins',
        'Umsetzung des internen BURDA-Zeiterfassungs-Tools mit HR-Freigabeprozess auf AWS (01–02/2023)',
      ],
    },
    tags: ['Java', 'Spring Boot', 'REST Services', 'JUnit', 'Jenkins', 'AWS', 'Innovator'],
  },
  {
    period: { en: '10/2019 – 10/2022', de: '10/2019 – 10/2022' },
    category: 'education',
    title: {
      en: 'B.Sc. Business Informatics (Dual Study · Allianz)',
      de: 'Duales Studium Wirtschaftsinformatik (B.Sc. · Allianz)',
    },
    institution: 'DHBW Stuttgart & Allianz',
    location: { en: 'Stuttgart, Germany', de: 'Stuttgart, Deutschland' },
    summary: {
      en: 'Three-year dual bachelor program with 3 years of practical phases as Backend Developer at Allianz and Frontend Developer in academic student projects.',
      de: 'Dreijähriges duales Bachelorstudium mit 3 Jahren Praxisphasen als Backend-Entwickler bei der Allianz sowie als Frontend-Entwickler in Studienprojekten.',
    },
    bullets: {
      en: [
        'Practical phases (3 years): Backend development in enterprise insurance systems at Allianz',
        'Academic study projects: Frontend development and agile software engineering in student teams',
      ],
      de: [
        'Praxisphasen (3 Jahre): Backend-Entwicklung im Enterprise-Versicherungsumfeld bei der Allianz',
        'Studienprojekte an der DHBW: Frontend-Entwicklung und agile Softwareentwicklung im Team',
      ],
    },
    tags: ['Bachelor of Science', 'Allianz (Backend)', 'Frontend Projects', 'Java / Spring', 'SQL & NoSQL', 'Scrum'],
  },
  {
    period: { en: '08/2011 – 06/2019', de: '08/2011 – 06/2019' },
    category: 'education',
    title: { en: 'Abitur (University Entrance Qualification)', de: 'Allgemeine Hochschulreife (Abitur)' },
    institution: 'Staatliches Seiler-Gymnasium Schlotheim',
    location: { en: 'Schlotheim, Germany', de: 'Schlotheim, Deutschland' },
    summary: {
      en: 'General university entrance qualification (Abitur) in Thuringia.',
      de: 'Allgemeine Hochschulreife in Thüringen.',
    },
    tags: ['Abitur'],
  },
];
