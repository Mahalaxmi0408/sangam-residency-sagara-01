import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateWhatsAppUrl(params: {
  roomType?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  name?: string;
}) {
  const { roomType, checkIn, checkOut, guests, name } = params;

  let message = "Hello! I would like to enquire about booking";

  if (roomType) {
    message += ` a *${roomType}*`;
  } else {
    message += " a room";
  }

  message += " at Sangam Residency.";

  if (checkIn) message += `\n📅 Check-in: ${checkIn}`;
  if (checkOut) message += `\n📅 Check-out: ${checkOut}`;
  if (guests) message += `\n👥 Guests: ${guests}`;
  if (name) message += `\n👤 Name: ${name}`;

  message += "\n\nPlease share availability and rates. Thank you!";

  return `https://wa.me/919164769438?text=${encodeURIComponent(message)}`;
}
