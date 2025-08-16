declare module "*.module.css" {
  const classes: { readonly [key: string]: string };
  export default classes;
}

declare module "stingray-icons" {
  import { ComponentType } from "react";
  
  export const Home: ComponentType<any>;
  export const Next: ComponentType<any>;
  export const Add: ComponentType<any>;
  export const Back: ComponentType<any>;
  export const Play: ComponentType<any>;
  export const Pause: ComponentType<any>;
  export const Stop: ComponentType<any>;
  export const Like: ComponentType<any>;
  export const Share: ComponentType<any>;
  export const Download: ComponentType<any>;
  export const Upload: ComponentType<any>;
  export const Search: ComponentType<any>;
  export const Settings: ComponentType<any>;
  export const User: ComponentType<any>;
  export const Close: ComponentType<any>;
  export const Menu: ComponentType<any>;
  export const Check: ComponentType<any>;
  export const Warning: ComponentType<any>;
  export const Info: ComponentType<any>;
  export const Star: ComponentType<any>;
  export const Heart: ComponentType<any>;
  
  // Add more icons as needed
  const icons: { [key: string]: ComponentType<any> };
  export default icons;
}
