import type { Translations } from "./types";

const fr: Translations = {
  nav: {
    home: "Accueil",
    services: "Massages",
    about: "À propos",
    faq: "FAQ",
    contact: "Contact",
    book: "Réserver une séance",
    gift: "Bons cadeaux",
  },
  common: {
    bookNow: "Réserver une séance",
    discoverTreatments: "Découvrir mes massages",
    learnMore: "En savoir plus",
    readMore: "Lire la suite",
    viewService: "Voir le massage",
    backToServices: "Retour à tous les massages",
    relatedServices: "D'autres massages qui pourraient vous plaire",
    minutesShort: "min",
    from: "dès",
    skipToContent: "Aller au contenu",
    languageLabel: "Langue",
    specialOfferBadge: "Offre spéciale",
    specialOfferNotice:
      "Offre spéciale — formules et tarifs sujets à modification",
    close: "Fermer",
    navigationLabel: "Navigation principale",
    mobileNavigationLabel: "Navigation mobile",
    footerNavigationLabel: "Navigation de pied de page",
    openMenu: "Ouvrir le menu de navigation",
    closeMenu: "Fermer le menu de navigation",
    toggleMenu: "Afficher ou masquer le menu de navigation",
    breadcrumbLabel: "Fil d’Ariane",
  },
  seo: {
    home: {
      title: "Sophie Massage — Massage balinais, suédois & bien-être à Zurich",
      description:
        "Masseuse indépendante à Zurich proposant massage balinais et massage suédois. Soins calmes et sur mesure — réservez votre séance.",
    },
    services: {
      title: "Massage balinais, suédois & bien-être à Zurich — Sophie Massage",
      description:
        "Découvrez mes massages bien-être à Zurich, dont le massage balinais, le massage suédois et le massage anti-Jetlag — chacun adapté à vos besoins.",
    },
    about: {
      title: "À propos de moi — Sophie Massage",
      description:
        "Masseuse indépendante à Zurich - découvrez la philosophie de Sophie Massage.",
    },
    gift: {
      title: "Réserver un bon cadeau — Sophie Massage",
      description: "Faites découvrir Sophie Massage à vos proches.",
    },
    faq: {
      title: "Questions fréquentes — Sophie Massage",
      description:
        "Réponses aux questions courantes sur la réservation, la préparation et le déroulement d'une séance de massage.",
    },
    contact: {
      title: "Contact — Sophie Massage",
      description:
        "Contactez Sophie Massage à Zurich, ou réservez directement votre séance de massage en ligne.",
    },
    book: {
      title: "Réserver une séance — Sophie Massage",
      description:
        "Réservez votre séance de massage en ligne en quelques clics via ma page de réservation Cal.com.",
    },
    privacy: {
      title: "Politique de confidentialité — Sophie Massage",
      description:
        "Comment Sophie Massage traite et protège les données personnelles.",
    },
    legal: {
      title: "Mentions légales — Sophie Massage",
      description: "Informations légales concernant Sophie Massage.",
    },
    terms: {
      title: "Conditions générales de vente — Sophie Massage",
      description:
        "Conditions générales applicables aux soins de Sophie Massage.",
    },
    healthSafety: {
      title: "Santé, sécurité & hygiène — Sophie Massage",
      description:
        "Pratiques d'hygiène et contre-indications médicales à connaître avant de réserver un massage chez Sophie Massage à Zurich.",
    },
  },
  hero: {
    eyebrow: "Cabinet de massage bien-être · Zurich",
    headline: "Un espace calme pour se ressourcer — un voyage sensoriel.",
    subheadline: "Massage & bien-être",
    intro: "",
    primaryCta: "Prendre rendez-vous",
    secondaryCta: "Découvrir mes massages",
    studioPhotoAlt: "Photo provisoire du studio de massage",
  },
  intro: {
    title: "Un moment pensé entièrement pour vous",
    body: "Chaque séance commence par un échange. Je prends le temps de comprendre comment vous vous sentez avant de choisir la pression, le rythme et la technique adaptés. J'utilise uniquement des huiles naturelles et nourrissantes, adaptées aux peaux sensibles.",
    cta: "A propos de moi",
    therapistPhotoAlt: "Portrait provisoire de la thérapeute",
  },
  featuredServices: {
    title: "Massages signature",
    subtitle: "Une carte de massages restreinte et préparée avec soin.",
    cta: "Voir tous les massages",
  },
  benefits: {
    title: "Pourquoi choisir mon cabinet",
    subtitle: "",
    items: [
      {
        title: "Voyage sensoriel",
        description:
          "Chaque massage est une invitation au voyage, de l'Europe à l'Asie, tout en profitant du confort du studio.",
      },
      {
        title: "Un espace calme et privé",
        description:
          "Un studio discret et à la lumière douce, pensé pour vous aider à vous déconnecter du monde extérieur.",
      },
      {
        title: "Un suivi constant et sans précipitation",
        description:
          "Les séances ne sont jamais bâclées. Vous retrouvez la même thérapeute de confiance à chaque visite.",
      },
      {
        title: "Réservation en ligne simple",
        description:
          "Réservez le créneau de votre choix en quelques clics, avec une confirmation claire et des rappels.",
      },
    ],
  },
  philosophy: {
    title: "Voyage sensoriel",
    body: "Mon approche consiste à faire voyager le monde jusqu'à vous, sans précipitation, pour favoriser une détente complète du corps.",
    quote: "",
    quoteAuthor: "Sophie G.",
  },
  testimonialsSection: {
    title: "Ce que disent les clients",
    subtitle: "Quelques mots de fidèles clients.",
    googleCta: "sur Google",
  },
  gallery: {
    title: "Dans le studio",
    subtitle:
      "Un aperçu de l'espace calme et chaleureux où se déroule chaque séance.",
  },
  locationSection: {
    title: "Où me trouver",
    body: "J'accueille ma clientèle sur rendez-vous dans un studio calme et facilement accessible depuis Zurich et ses environs.",
    transports: [
      {
        title: "En tram",
        description:
          "Tram n° 7, arrêt « Glattwiesen », ou tram n° 9, arrêt « Luegisland ». Le studio se trouve à quelques minutes à pied.",
      },
      {
        title: "En voiture",
        description:
          "Place de parking client n° 11. Adresse GPS : Winterthurerstrasse 650, 8051 Zurich. Des places de stationnement bleues sont également disponibles sur Glattwiesenstrasse.",
      },
      {
        title: "À votre arrivée",
        description: "Sonnez à « Gemeinschaftsräume Glattwiesen ». 1er étage.",
      },
    ],
    cta: "Me contacter",
    venueLogoAlt: "Logo du centre communautaire Gemeinschaftsräume Glattwiesen",
    mapTitle: "Carte indiquant l’emplacement du studio",
  },
  bookingCta: {
    title: "Prêt·e pour un moment rien qu'à vous ?",
    subtitle: "Réservez votre séance en ligne en quelques minutes.",
    cta: "Prendre rendez-vous",
  },
  servicesPage: {
    title: "Massages",
    intro:
      "Vous ne savez pas lequel choisir ? Contactez-moi, je vous aiderai à vous décider.",
  },
  serviceDetail: {
    optionsTitle: "Formules et tarifs",
    specialOfferNotice:
      "Ces formules et tarifs actuels font partie d'une offre spéciale de lancement et sont susceptibles d'évoluer à l'avenir.",
    bookOptionTitle: "Réserver cette formule en ligne",
    suitableForTitle: "Recommandé pour",
    whatToExpectTitle: "À quoi s'attendre",
    aftercareTitle: "Après votre séance",
    aftercareItems: [
      "Buvez suffisamment d'eau dans les heures qui suivent pour aider votre corps à se réhydrater.",
      "Profitez calmement du reste de la journée et évitez les efforts intenses.",
      "Une douche tiède est recommandée ; évitez les bains très chauds ou le sauna pendant quelques heures.",
      "Une légère sensibilité, fatigue ou sensation de vertige est normale — reposez-vous si besoin.",
      "Contactez-moi si quelque chose vous semble anormal ou qu'une gêne persiste au-delà d'un jour ou deux.",
    ],
    relatedTitle: "Vous aimerez aussi",
    ctaTitle: "Prêt·e à réserver ce massage ?",
    ctaBody:
      "Réservez le créneau de votre choix en ligne — cela ne prend qu'une minute.",
  },
  about: {
    title: "À propos de moi",
    intro: "Masseuse indépendante basée à Zurich.",
    biographyTitle: "Mon parcours",
    biography: [
      "Les massages font partie de ma vie depuis mon plus jeune âge. Enfant, je pratiquais déjà des massages pour soulager les maux de dos. J'ai d'abord décidé de suivre une autre voie, guidée par une autre passion, celle des langues et des cultures étrangères. En 2025, j'ai décidé de renouer avec mon intérêt de longue date pour le massage et ai suivi plusieurs formations en massage suédois et balinais.",
      "Aujourd'hui, je suis ravie de pouvoir accueillir des clients dans différentes langues et de leur faire découvrir une variété de techniques de massage traditionnelles.",
      "Ces deux passions se rejoignent pour vous faire voyager à travers l'une des plus anciennes traditions du monde.",
    ],
    philosophyTitle: "Ma philosophie",
    philosophyBody:
      "Un bon massage commence par l'écoute. Avant toute technique, je cherche à comprendre comment vous vous sentez et ce qui vous aiderait à vous sentir mieux — puis j'adapte la séance en conséquence.\nJ'utilise uniquement des huiles naturelles et nourrissantes ainsi qu'un mélange d'huiles essentielles douces pour la peau et apaisantes pour l'esprit.",
    qualificationsTitle: "Formation & qualifications",
    qualificationsNote:
      "CIBTAC (The Confederation of International Beauty Therapy and Cosmetology) forme des diplômés de haut niveau en esthétique, soins complémentaires et spa depuis 1977.\nVTCT (Vocational Training Charitable Trust) est un organisme de certification spécialisé et reconnu au niveau international pour les qualifications en massage et thérapies complémentaires.",
    qualifications: [
      "Massage classique @ École Club Migros, Suisse",
      "Certificat VTCT Skills Niveau 3 en massage suédois @ BISA, Bali",
      "Massage balinais homologué CIBTAC @ BISA, Bali",
    ],
    approachTitle: "Mon approche",
    approachBody:
      "Chaque séance débute par un court échange sur votre état du moment et vos attentes. Je combine ensuite les techniques — des mouvements lents et relaxants à un travail plus ciblé — pour m'adapter à votre corps ce jour-là.",
    cta: "Réserver une séance",
  },
  faqPage: {
    title: "Questions fréquentes",
    intro: "Tout ce qu'il faut savoir avant votre première visite.",
    items: [
      {
        question: "Comment réserver une séance ?",
        answer:
          "Vous pouvez réserver directement en ligne via ma page de réservation, disponible à tout moment. Vous recevrez une confirmation immédiate par email.",
      },
      {
        question: "Combien de temps dure une séance ?",
        answer:
          "Les séances durent généralement entre 30 et 75 minutes selon le soin choisi. Les durées exactes sont indiquées sur chaque page de soin. Merci de prévoir 10 à 15 minutes supplémentaires pour l'échange préalable et les conseils après le soin.",
      },
      {
        question: "Que dois-je apporter ?",
        answer:
          "Rien de particulier. Les linges et tout le nécessaire sont fournis sur place.",
      },
      {
        question: "Que dois-je porter ?",
        answer:
          "Des vêtements confortables pour venir et repartir. Vous vous déshabillez selon votre confort pour le soin et restez couvert·e par un linge ou un drap, sauf la zone travaillée.",
      },
      {
        question: "Combien de temps à l'avance dois-je arriver ?",
        answer:
          "Merci d'arriver environ 10 minutes avant votre rendez-vous afin de vous installer et d'échanger sur votre état avant de commencer.",
      },
      {
        question: "Quelles sont les modes de paiement ?",
        answer:
          "Les paiements en espèces, via TWINT ou par virement bancaire sont acceptés immédiatement après la séance. \nLes factures sont émises uniquement sur demande (paiement dû dans les 14 jours). \nUn rappel de paiement sera envoyé au bout de 14 jours pour les paiements en souffrance.",
      },
      {
        question: "Quelle est la politique d'annulation ?",
        answer:
          "Veuillez annuler vos rendez-vous au moins 24 heures à l'avance par WhatsApp, SMS ou e-mail. \nPour les annulations de dernière minute (<24 heures), le coût total du rendez-vous sera facturé. \nExceptions : maladie avec certificat médical, accident ou deuil.",
      },
      {
        question: "Que se passe-t-il si je suis en retard ?",
        answer:
          "En cas de retard, le montant total du temps initialement réservé sera facturé. \nLes rendez-vous se terminent généralement à l'heure convenue afin que les rendez-vous suivants puissent commencer à l'heure.",
      },
      {
        question: "Où se déroulent les séances ?",
        answer:
          "Les séances ont lieu au centre communautaire Gemeinschaftsräume Glattwiesen à Zurich, dans le quartier de Schwamendingen, Kreis 11. Le lieu est partagé avec des entrepreneuses formidables qui proposent indépendamment du coaching, des massages et des thérapies alternatives.",
      },
    ],
  },
  contactPage: {
    title: "Contact",
    intro:
      "Une question avant de réserver, ou vous préférez me contacter directement ? Voici comment joindre Sophie Massage.",
    emailLabel: "Email",
    phoneLabel: "Natel",
    whatsappLabel: "M'écrire sur WhatsApp",
    addressLabel: "Adresse du studio",
    addressValue: "Glattwiesenstrasse 213, 8051 Zurich, Suisse",
    areaLabel: "Zone de service",
    areaValue: "Zurich et ses environs, Suisse",
    socialLabel: "Me suivre",
    bookAlternative: "Vous préférez réserver tout de suite ?",
  },
  bookPage: {
    title: "Réservez votre séance",
    intro:
      "Choisissez un soin et un horaire qui vous conviennent. Vous recevrez une confirmation immédiate par email.",
    fallbackText: "Si le calendrier de réservation ne s'affiche pas,",
    fallbackCta: "ouvrez directement la page de réservation",
    startOver: "Recommencer",
    contactAlternative:
      "Vous pouvez aussi me contacter directement si vous préférez organiser votre séance par e-mail ou WhatsApp au +41 77 804 44 52.",
  },
  giftPage: {
    title: "Achetez un bon cadeau",
    intro:
      "Offrez à vos proches un massage chez Sophie Massage. Vous serez redirigé vers une boutique de bons cadeaux pour finaliser votre achat.",
    fallbackText: "Si la boutique de bons cadeaux ne s'affiche pas,",
    fallbackCta: "ouvrez directement la page ici,",
    contactAlternative:
      "Vous pouvez aussi me contacter directement si vous préférez acheter un bon cadeau par e-mail ou WhatsApp au +41 77 804 44 52.",
  },
  footer: {
    description:
      "Cabinet de massage indépendant à Zurich, uniquement sur rendez-vous, les mercredis et jeudis.",
    navTitle: "Explorer",
    contactTitle: "Contact",
    followTitle: "Suivre",
    languageTitle: "Langue",
    rightsReserved: "Tous droits réservés.",
    privacy: "Politique de confidentialité",
    legal: "Mentions légales",
    terms: "CGV",
    healthSafety: "Santé & sécurité",
  },
  legalPage: {
    title: "Mentions légales",
    body: [
      "Sophie Massage est exploité par Sophie Goupil en tant que personne privée.",
      "Adresse: Gemeinschaftsräume Glattwiesen, Glattwiesenstrasse 213, 8051 Zurich, Suisse.",
      "E-mail: sophie.g.massage@gmail.com | Téléphone: +41 77 804 44 52",
      "Sophie Massage n'est pas inscrit au registre du commerce et n'est pas assujetti à la TVA.",
    ],
    developerCredit: {
      label: "Développement du site par 0xLSD / Lopez Software Development",
      url: "https://0xlopezsd.github.io/",
    },
  },
  termsPage: {
    title: "Conditions générales de vente",
    body: [
      "Sophie Massage",
      "Date : 15 septembre 2026",
      "Remarque : ce document est un projet. Ces conditions générales doivent être examinées par un juriste spécialisé en droit suisse avant leur publication.",
      "Prestataire : Sophie Goupil, Sophie Massage. Téléphone et WhatsApp : +41 77 804 44 52.",
      "1. Champ d'application",
      "Les présentes conditions générales s'appliquent à tous les soins proposés par Sophie Goupil dans son cabinet de Zurich-Schwamendingen (Glattwiesenstrasse 213, 8051 Zurich). En prenant rendez-vous, vous acceptez les présentes conditions générales.",
      "2. Prestations et tarifs",
      "Des massages de bien-être sont proposés. Ceux-ci ne remplacent pas un traitement médical.",
      "Les prix sont indiqués en CHF sur le site internet. Lors de la première consultation, le paiement est dû avant la séance (en espèces, par TWINT ou par virement bancaire) ; à partir de la deuxième séance, le paiement est dû après la séance.",
      "3. Modification des tarifs",
      "Sophie Goupil se réserve le droit d'adapter ses tarifs. Le prix communiqué au moment de la réservation est le prix applicable.",
      "4. Durée du soin",
      "La durée réservée couvre l'ensemble du rendez-vous (accueil, échange préalable, anamnèse ou clarification de la demande, soin ou consultation, courte période de repos et conclusion), et pas uniquement le temps passé sur la table de massage.",
      "5. Annulation et report des rendez-vous",
      "Les rendez-vous doivent être annulés ou reportés au moins 24 heures à l'avance. Un bref message via WhatsApp à Sophie Goupil au +41 77 804 44 52 suffit. En cas d'annulation moins de 24 heures à l'avance, le montant total du soin ou de la consultation réservé sera facturé. Des exceptions s'appliquent en cas de maladie attestée par un certificat médical, d'accident ou de décès.",
      "6. Retards",
      "En cas d'arrivée tardive, le montant total de la durée initialement réservée sera facturé. Les rendez-vous se terminent toujours à l'heure convenue afin que les rendez-vous suivants puissent commencer à l'heure.",
      "7. Confidentialité et protection des données",
      "Sophie Goupil traite toutes les informations personnelles et relatives à la santé de manière confidentielle. Le traitement des données personnelles est régi par la politique de confidentialité et les dispositions légales applicables.",
      "8. Informations de santé et coopération",
      "Une anamnèse sera effectuée avant le premier soin. Les client·e·s doivent fournir toutes les informations concernant les diagnostics connus, les symptômes actuels, les blessures et opérations antérieures, les problèmes de santé existants, une éventuelle grossesse, les allergies, les médicaments (y compris les médicaments en vente libre ou sans ordonnance), les compléments alimentaires et les remèdes à base de plantes, ainsi que tout risque connu pour leur santé. Toute modification de l'état de santé, tout nouveau diagnostic ou tout nouveau médicament prescrit doit être signalé avant tout nouveau soin.",
      "9. Refus, interruption ou arrêt du soin",
      "Un soin peut être refusé, interrompu ou arrêté en cas de risques pour la santé, d'informations importantes manquantes, si le soin ne semble pas sûr ou professionnellement justifiable, si une évaluation médicale est nécessaire, si la situation sort du champ des compétences professionnelles, si la relation de confiance nécessaire n'est pas établie ou si les conditions convenues ne sont pas respectées. Les client·e·s peuvent interrompre ou arrêter un soin en cours à tout moment.",
      "10. Responsabilité",
      "Aucune responsabilité n'est assumée pour les conséquences découlant des séances. Le ou la client·e assume l'entière responsabilité de sa propre santé.",
      "11. Droit applicable",
      "Le droit suisse est applicable. Le for juridique est Zurich.",
    ],
  },
  privacyPage: {
    title: "Politique de confidentialité",
    body: [
      "Dernière mise à jour : 15.09.2026",
      "Vous trouverez ci-dessous des explications claires sur la manière dont nous traitons les données à caractère personnel.",
      "1. Responsable du traitement",
      "Sophie Goupil\nGemeinschaftsräume Glattwiesen\nGlattwiesenstrasse 213\n8051 Zurich\nSuisse\n\nTéléphone : +41 77 804 44 52\nE-mail : sophie.g.massage@gmail.com",
      "2. En utilisant le service de réservation en ligne, je vous offre la possibilité de prendre rendez-vous chez Sophie Massage. Le service de réservation en ligne est exploité par cal.com. Pour plus d'informations, veuillez consulter : https://cal.com/privacy",
      "3. Réserver un rendez-vous en ligne",
      "Si vous souhaitez utiliser le service de réservation en ligne, vous devrez fournir diverses données personnelles, telles que vos prénom et nom, et éventuellement d'autres informations personnelles comme votre adresse e-mail et votre numéro de natel. Vous pouvez également utiliser librement le champ « Commentaires ».",
      "Les informations que vous fournissez seront traitées afin d'organiser et de gérer votre rendez-vous.",
      "Les champs obligatoires sont nécessaires pour organiser un rendez-vous avec vous. La fourniture volontaire d'informations supplémentaires m'aide à traiter votre demande plus efficacement et me permet de vous fournir des informations plus détaillées.",
      "Les données personnelles ne sont transmises que lorsque cela est nécessaire, notamment à : des services de comptabilité et de fiduciaire.",
      "Vous pouvez vous opposer à ce traitement des données à tout moment. Veuillez envoyer votre opposition à l'adresse e-mail indiquée à la section 1.",
      "4. Cookies et suivi",
      "Le site utilise des cookies ainsi que des fonctions d'analyse et de sécurité.",
      "Les cookies sont de petits fichiers texte enregistrés sur votre appareil. Vous pouvez supprimer ou bloquer les cookies à tout moment dans votre navigateur.",
      "5. Conservation des données",
      "En principe, vos données personnelles sont conservées aussi longtemps que nécessaire aux fins concernées.",
      "Lorsque des obligations légales de conservation s'appliquent, les données personnelles concernées sont conservées pendant toute la durée de l'obligation. À l'expiration de celle-ci, Sophie Massage vérifie s'il existe encore un besoin de traiter les données. Si ce n'est plus le cas, vos données sont supprimées ou anonymisées.",
      "Si vos données sont conservées sur la base d'une relation contractuelle avec vous, elles le restent au moins pendant toute la durée de cette relation et, au plus tard, pendant la durée des délais de prescription applicables aux éventuelles prétentions ou tant que des obligations légales ou contractuelles de conservation sont en vigueur.",
      "Les données personnelles sont conservées pendant les durées prévues par la loi et par les contrats. À l'expiration de ces délais, elles sont supprimées ou anonymisées.",
      "6. Droits des personnes concernées",
      "Vous disposez en principe d'un droit d'accès, de rectification, d'effacement, de limitation du traitement, de portabilité des données, d'opposition au traitement et de retrait de votre consentement concernant vos données personnelles.",
      "Veuillez toutefois noter que je me réserve le droit d'invoquer les restrictions prévues par la loi, notamment lorsque je suis tenue de conserver ou de traiter certaines données, que j'ai un intérêt prépondérant à le faire (dans la mesure où je suis autorisée à l'invoquer) ou que ces données sont nécessaires pour faire valoir des droits.",
      "Veuillez noter que l'exercice de ces droits peut entrer en conflit avec des dispositions contractuelles et avoir des conséquences telles qu'une résiliation anticipée du contrat ou des conséquences financières. Dans de tels cas, je vous en informerai à l'avance, lorsque cela n'est pas déjà prévu dans le contrat.",
      "Si vous estimez que le traitement de vos données personnelles enfreint le droit de la confidentialité, ou que vos droits en matière de protection des données ont été violés d'une autre manière, vous pouvez également déposer une plainte auprès de l'autorité de surveillance compétente. En Suisse, il s'agit du Préposé fédéral à la protection des données et à la transparence (PFPDT).",
      "L'exercice de vos droits en matière de confidentialité nécessite généralement une preuve claire de votre identité (par exemple une copie de votre pièce d'identité si votre identité n'est pas claire ou ne peut pas être vérifiée). Pour exercer vos droits, veuillez me contacter par e-mail à l'adresse indiquée à la section 1.",
      "7. Modifications",
      "La présente politique de confidentialité peut être modifiée à tout moment.",
      "La version actuellement publiée sur notre site s'applique en tout temps.",
    ],
  },
  healthSafetyPage: {
    title: "Santé, sécurité & hygiène",
    intro:
      "Votre bien-être et votre sécurité passent avant tout. Voici les pratiques d'hygiène chez Sophie Massage, ainsi que les situations dans lesquelles le massage peut ne pas être approprié.",
    hygieneTitle: "Pratiques d'hygiène",
    hygieneItems: [
      "Linges et draps propres utilisés pour chaque client·e et changés entre les séances.",
      "Mains lavées et désinfectées avant et après chaque soin.",
      "Outils et surfaces de massage nettoyés et désinfectés entre les séances.",
      "Studio régulièrement aéré et nettoyé.",
      "En cas de symptômes (fièvre, rhume, grippe, maladie contagieuse), merci de reporter votre rendez-vous — pour vous protéger, protéger les autres client·e·s et moi-même.",
    ],
    contraindicationsTitle: "Contre-indications & avertissement médical",
    contraindicationsIntro:
      "Le massage est généralement sûr, mais ne convient pas à toutes les situations. Merci de m'informer avant votre séance si l'un des points suivants vous concerne, afin d'adapter ou de reporter le soin en toute sécurité :",
    contraindicationsItems: [
      "Grossesse, en particulier au premier trimestre",
      "Chirurgie récente, fractures, entorses ou plaies ouvertes",
      "Fièvre, maladie infectieuse ou contagieuse",
      "Thrombose veineuse profonde, troubles de la coagulation ou traitement anticoagulant",
      "Hypertension non contrôlée ou problèmes cardiaques",
      "Affections ou infections cutanées sur les zones à masser",
      "Chimiothérapie ou radiothérapie récente sans accord médical",
    ],
    disclaimerNote:
      "Ces informations sont fournies à titre indicatif et ne remplacent pas un avis médical. Le massage ne se substitue pas à un traitement médical — en cas de problème de santé ou de doute, consultez votre médecin avant de réserver.",
  },
  notFound: {
    title: "Page introuvable",
    body: "La page que vous recherchez n'existe pas ou a été déplacée.",
    cta: "Retour à l'accueil",
  },
  serverError: {
    title: "Une erreur est survenue",
    body: "Merci de réessayer dans un instant, ou de me contacter si le problème persiste.",
    cta: "Retour à l'accueil",
  },
};

export default fr;
