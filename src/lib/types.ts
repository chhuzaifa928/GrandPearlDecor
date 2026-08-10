export type DecorStatus = "available" | "out_of_stock";
export type BookingStatus = "pending" | "approved" | "rejected" | "completed";

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  image_url: string | null;
  sort_order: number;
}

export interface DecorImage {
  id: string;
  decor_package_id: string;
  url: string;
  sort_order: number;
  is_cover: boolean;
}

export interface DecorPackage {
  id: string;
  category_id: string;
  slug: string;
  title: string;
  description: string | null;
  inclusions: string[];
  customization_options: string[];
  base_price: number | null;
  status: DecorStatus;
  created_at: string;
  updated_at: string;
  category?: Category;
  decor_images?: DecorImage[];
}

export interface Booking {
  id: string;
  decor_package_id: string | null;
  client_name: string;
  client_email: string;
  client_phone: string | null;
  event_date: string;
  event_time: string | null;
  event_details: string | null;
  status: BookingStatus;
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
  decor_package?: Pick<DecorPackage, "id" | "title" | "slug">;
}

export interface Testimonial {
  id: string;
  client_name: string;
  event_category_id: string | null;
  booking_id: string | null;
  content: string;
  rating: number | null;
  is_featured: boolean;
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
  sort_order: number;
}

export interface SiteContent {
  key: string;
  value: Record<string, unknown> | string | null;
}
