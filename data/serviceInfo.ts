export const FREE_SHIPPING_THRESHOLD_MAD = 1000;

export const CALL_CENTERS: { mall: string; phones: string[] }[] = [
  { mall: "Aeria Mall", phones: ["080 989 9063", "080 988 4471"] },
  { mall: "Anfa Place", phones: ["05 22 79 77 22"] },
  { mall: "M Avenue", phones: ["05 24 44 68 94"] },
  { mall: "Carroussel", phones: ["05 37 79 96 31"] },
  { mall: "Marina Mall", phones: ["05 22 20 88 22"] },
  { mall: "Sella Gallery", phones: ["05 37 91 01 86"] },
];

export const DELIVERY_LEAD_TIME = "Jusqu'à 5 jours ouvrables maximum à compter de la date de votre commande";

export interface SocialLink {
  brand: string;
  instagram?: string;
  facebook?: string;
}

export const BRAND_SOCIAL_LINKS: SocialLink[] = [
  {
    brand: "Cortefiel",
    instagram: "https://www.instagram.com/cortefiel_morocco/",
    facebook: "https://www.facebook.com/profile.php?id=100095044399713",
  },
  {
    brand: "Women'secret",
    instagram: "https://www.instagram.com/womensecret_morocco/",
    facebook: "https://www.facebook.com/WomensecretMorocco/?brand_redir=20624864244",
  },
  {
    brand: "Springfield",
    instagram: "https://www.instagram.com/springfield_morocco/",
    facebook: "https://www.facebook.com/profile.php?id=61551594636001",
  },
];
