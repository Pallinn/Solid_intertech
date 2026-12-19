import { services } from "./src/constants/content";
import type { NextConfig } from "next";
const config: NextConfig = {
  outputFileTracingRoot: process.cwd(),
  async rewrites() {
    return [{ source: "/favicon.ico", destination: "/solid-13.webp" }];
  },
  experimental: { cpus: 2 },
  async redirects() {
    return [
      ...services.flatMap(({id,slug})=>['/'+slug,'/services/'+id].map(source=>({
        source,destination:'/services?service='+id,permanent:false
      }))),
      ...Object.entries({
        "/quotation": "/contact?quote=1#form",
        "/projects": "/about#projects",
        "/products/category/pumps": "/products?group=pumps",
        "/products/category/floats": "/products?group=control",
        "/products/category/blowers": "/products?group=aeration",
        "/products/category/diffusers": "/products?group=aeration",
        "/products/category/:slug": "/products",
        "/products/centrifugal": "/product-3",
        "/products/roots": "/product-2",
        "/products/disc": "/product-4",
        "/products/media": "/product-5",
        "/products/float": "/product-6",
        "/products/:slug": "/products",
        "/blog/:slug": "/:slug",
      }).map(([source, destination]) => ({
        source,
        destination,
        permanent: false,
      })),
      { source: "/index.html", destination: "/", permanent: false },
      { source: "/:slug.html", destination: "/:slug", permanent: false },
    ];
  },
};
export default config;
