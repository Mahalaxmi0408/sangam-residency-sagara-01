export const HOTEL = {
  name: "Sangam Residency",
  tagline: "A Peaceful Stay for Families and Travellers",
  address:
    "Behind HP Petrol Bunk, Bangalore–Honnavar Highway, Sagara, Karnataka 577401",
  phone: "7676393132",
  landline: "08183-355683",
  whatsapp: "9164769438",
  whatsappLink: "https://wa.me/919164769438",
  phoneLink: "tel:+917676393132",
  landlineLink: "tel:+918183355683",
  email: "",
  mapQuery:
    "Behind+HP+Petrol+Bunk,+Bangalore+Honnavar+Highway,+Sagara,+Karnataka+577401",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3862.123!2d75.0234!3d14.1681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sSangam+Residency+Sagara!5e0!3m2!1sen!2sin!4v1700000000000",
  checkIn: "24 Hours",
  checkOut: "24 Hours",
  rating: 4.5,
} as const;

export interface Room {
  id: string;
  name: string;
  price: string;
  priceNote?: string;
  description: string;
  features: string[];
  image: string;
  badge?: string;
}

export const ROOMS: Room[] = [
  {
    id: "standard",
    name: "Standard Room",
    price: "₹1,200 – ₹1,500",
    priceNote: "per night",
    description:
      "Comfortable and well-furnished rooms with all essential amenities for a relaxing stay.",
    features: ["Non AC", "Free WiFi", "Hot Water", "Free Parking"],
    image: "/images/standard/1.jpeg",
    badge: "Value",
  },
  {
    id: "deluxe",
    name: "Deluxe Room",
    price: "₹2,000",
    priceNote: "per night",
    description:
      "Spacious air-conditioned rooms with premium interiors for a truly comfortable experience.",
    features: ["AC", "Free WiFi", "Hot Water", "Free Parking", "Room Service"],
    image: "/images/deluxe/IMG_8914.JPG.jpeg",
    badge: "Popular",
  },
  {
    id: "family",
    name: "Family Room",
    price: "₹1,200 – ₹2,000",
    priceNote: "per night",
    description:
      "Spacious rooms designed for families with ample space and all comforts of home.",
    features: [
      "AC / Non AC",
      "Spacious",
      "Free WiFi",
      "Hot Water",
      "Free Parking",
    ],
    image: "/images/deluxe/IMG_8904.JPG.jpeg",
    badge: "Family",
  },
  {
    id: "suite",
    name: "Suite",
    price: "₹4,000",
    priceNote: "per night",
    description:
      "Our premium suite offering luxury interiors, generous space, and an unforgettable stay experience.",
    features: [
      "AC",
      "Luxury Interior",
      "Free WiFi",
      "Hot Water",
      "Premium Amenities",
    ],
    image: "/images/gallery/IMG_8921.JPG.jpeg",
    badge: "Premium",
  },
  {
    id: "dormitory",
    name: "Dormitory",
    price: "₹500",
    priceNote: "per head",
    description:
      "Air-conditioned dormitory rooms ideal for groups and budget-conscious travellers.",
    features: ["AC", "Group Friendly", "Free WiFi", "Hot Water"],
    image: "/images/standard/3.jpeg",
    badge: "Budget",
  },
];

export interface Amenity {
  icon: string;
  title: string;
  description: string;
}

export const AMENITIES: Amenity[] = [
  {
    icon: "Snowflake",
    title: "AC & Non AC Rooms",
    description: "Choose between air-conditioned and non-AC rooms",
  },
  {
    icon: "Crown",
    title: "Deluxe Rooms",
    description: "Premium rooms with elegant interiors",
  },
  {
    icon: "Users",
    title: "Family Rooms",
    description: "Spacious rooms perfect for families",
  },
  {
    icon: "Gem",
    title: "Suites",
    description: "Luxury suites for a premium experience",
  },
  {
    icon: "BedDouble",
    title: "Dormitory",
    description: "Affordable AC dormitory for groups",
  },
  {
    icon: "PartyPopper",
    title: "Party Hall",
    description: "Event space for celebrations and gatherings",
  },
  {
    icon: "Droplets",
    title: "24×7 Hot Water",
    description: "Round-the-clock hot water supply",
  },
  {
    icon: "Wifi",
    title: "Free WiFi",
    description: "High-speed internet throughout the property",
  },
  {
    icon: "UtensilsCrossed",
    title: "Food Service",
    description: "Delicious meals prepared with care",
  },
  {
    icon: "Car",
    title: "Free Parking",
    description: "Complimentary parking for all guests",
  },
  {
    icon: "LogIn",
    title: "24 Hours Check-In",
    description: "Flexible check-in anytime, day or night",
  },
  {
    icon: "LogOut",
    title: "24 Hours Check-Out",
    description: "Convenient check-out at your own pace",
  },
];

export interface Review {
  name: string;
  rating: number;
  text: string;
  date: string;
  avatar: string;
}

export const REVIEWS: Review[] = [
  {
    name: "Rajesh Kumar",
    rating: 5,
    text: "Excellent stay! The rooms were clean and spacious. The staff was incredibly warm and helpful. The location is perfect – right on the highway. Will definitely come back again.",
    date: "2 weeks ago",
    avatar: "RK",
  },
  {
    name: "Priya Sharma",
    rating: 5,
    text: "We stayed as a family and the experience was wonderful. The family room had more than enough space. Hot water was available 24/7 and the WiFi worked perfectly. Highly recommended!",
    date: "1 month ago",
    avatar: "PS",
  },
  {
    name: "Anand Hegde",
    rating: 4,
    text: "Great value for money. The deluxe AC room was comfortable and well-maintained. Parking was convenient and the staff was courteous. A perfect stopover on the Bangalore-Honnavar route.",
    date: "3 weeks ago",
    avatar: "AH",
  },
  {
    name: "Meera Bhat",
    rating: 5,
    text: "One of the best lodges in Sagara. Clean rooms, peaceful environment, and excellent hospitality. The suite was absolutely gorgeous. Can't wait to visit again during our next trip!",
    date: "1 week ago",
    avatar: "MB",
  },
];

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Rooms", href: "#rooms" },
  { label: "Amenities", href: "#amenities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
] as const;

export const GALLERY_IMAGES = [
  { src: "/images/home/IMG_8902.JPG.jpeg", alt: "Sangam Residency exterior at night" },
  { src: "/images/gallery/IMG_8905.JPG.jpeg", alt: "Hotel lounge area" },
  { src: "/images/gallery/IMG_8907.JPG.jpeg", alt: "Interior view" },
  { src: "/images/deluxe/IMG_8910.JPG.jpeg", alt: "Deluxe room" },
  { src: "/images/gallery/IMG_8921.JPG.jpeg", alt: "Suite interior" },
  { src: "/images/gallery/IMG_8923.JPG.jpeg", alt: "Lobby seating area" },
  { src: "/images/gallery/IMG_8924.JPG.jpeg", alt: "Hotel amenities" },
  { src: "/images/standard/2.jpeg", alt: "Standard room" },
  { src: "/images/deluxe/IMG_8914.JPG.jpeg", alt: "Deluxe room interior" },
  { src: "/images/standard/5.jpeg", alt: "Room interiors" },
  { src: "/images/gallery/IMG_8925.PNG", alt: "Hotel overview" },
  { src: "/images/standard/4.jpeg", alt: "Room details" },
] as const;
