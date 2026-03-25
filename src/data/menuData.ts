import { Menu } from "@/types/menu";
const menuData: Menu[] = [
  { id: 1, title: "Home", path: "/", newTab: false },
  { id: 2, title: "Shop", path: "/shop", newTab: false, 
    submenu: [
      { id: 21, title: "Uniforms", path: "/shop/uniforms", newTab: false },
      { id: 22, title: "Camping Gear", path: "/shop/camping", newTab: false },
      { id: 23, title: "Badges", path: "/shop/badges", newTab: false },
    ]
  },
  { id: 3, title: "Library", path: "/studio", newTab: true },
];
export default menuData;
