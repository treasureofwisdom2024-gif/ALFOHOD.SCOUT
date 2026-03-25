import { Product } from "@/types/product";
export const SCOUT_PRODUCTS: Product[] = [
  { 
    id: 1, 
    title: "Official Lion Scout Uniform", 
    reviews: 128, 
    price: 50, 
    discountedPrice: 35,
    imgs: {
      thumbnails: ["/img/t1.jpg", "/img/t2.jpg"],
      previews: ["/img/p1.jpg", "/img/p2.jpg"]
    }
  },
  { 
    id: 2, 
    title: "Professional Camping Tent", 
    reviews: 45, 
    price: 150, 
    discountedPrice: 120,
    imgs: {
      thumbnails: ["/img/t3.jpg"],
      previews: ["/img/p3.jpg"]
    }
  }
];
