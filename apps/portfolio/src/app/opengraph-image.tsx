import { ImageResponse } from "next/og"

import { siteConfig } from "@/config/site"

export const alt = siteConfig.title
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 80,
        background: "linear-gradient(135deg, #252525 0%, #353535 100%)",
        color: "#F8F8F8",
      }}
    >
      <div style={{ fontSize: 96, fontWeight: 700, color: "#F56457", fontFamily: "serif" }}>
        {siteConfig.name}
      </div>
      <div style={{ marginTop: 24, fontSize: 40 }}>{siteConfig.role}</div>
      <div style={{ marginTop: 16, fontSize: 28, color: "#EDE5D8" }}>
        Frontend · UX/UI · Webdesign · KI
      </div>
    </div>,
    size,
  )
}
