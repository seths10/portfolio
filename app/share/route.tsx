import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%", background: "#f8f7f2", color: "#191a1e", padding: 80 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 34, color: "#244ee8" }}>
        <span>FIELD NOTES</span><span>{new URL(siteConfig.url).hostname}</span>
      </div>
      <div style={{ display: "flex", fontSize: 166, fontWeight: 700, letterSpacing: -9, marginTop: 104 }}>
        Seth Addo<span style={{ color: "#244ee8" }}>.</span>
      </div>
      <div style={{ fontSize: 54 }}>Software engineer &amp; co-founder</div>
    </div>,
    { width: 1200, height: 630 }
  );
}
