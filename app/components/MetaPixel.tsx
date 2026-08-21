import Script from "next/script";
import { isPixelConfigured } from "../../afiliado.config";

export default function MetaPixel() {
  if (!isPixelConfigured) return null;

  return (
    <Script
      id="meta-pixel-loader"
      src="/meta-pixel-loader.js"
      strategy="afterInteractive"
    />
  );
}
