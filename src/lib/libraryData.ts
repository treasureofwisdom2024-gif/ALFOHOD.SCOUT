export interface Library {
  id: string;
  name: string;
  county: string;
  address: string;
  checkouts: string;
  image: string;
  isOpen: boolean;
}
export const libraries: Library[] = [
  {
    id: "1",
    name: "Central Capital Library",
    county: "Franklin",
    address: "100 Main St, Capital City",
    checkouts: "1.2M",
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=800&q=80",
    isOpen: true,
  },
  {
    id: "2",
    name: "North County Branch",
    county: "Jefferson",
    address: "500 Oak Ave, Northville",
    checkouts: "450K",
    image:
      "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80",
    isOpen: false,
  },
];
