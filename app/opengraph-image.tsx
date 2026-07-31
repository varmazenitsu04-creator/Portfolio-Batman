import { ImageResponse } from "next/og";
import { person } from "@/lib/content";

export const alt = `${person.name} — ${person.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #07070a 0%, #101016 55%, #0a0a0e 100%)",
          padding: "72px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Satori has no radial-gradient support — bands and bars only. */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 4,
            background:
              "linear-gradient(90deg, rgba(233,196,106,0) 0%, #e9c46a 45%, rgba(123,224,173,0.8) 75%, rgba(233,196,106,0) 100%)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 120,
            right: -120,
            width: 460,
            height: 460,
            borderRadius: 9999,
            border: "1px solid rgba(233,196,106,0.18)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 200,
            right: -40,
            width: 300,
            height: 300,
            borderRadius: 9999,
            border: "1px solid rgba(237,234,227,0.10)",
            display: "flex",
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            color: "#9d9a92",
            fontSize: 22,
            letterSpacing: 4,
            textTransform: "uppercase",
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: 9999,
              background: "#7be0ad",
              display: "flex",
            }}
          />
          {person.availability}
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 96,
              fontWeight: 700,
              color: "#edeae3",
              letterSpacing: -3,
              lineHeight: 1,
              display: "flex",
            }}
          >
            {person.name}
          </div>
          <div
            style={{
              marginTop: 18,
              fontSize: 46,
              color: "#6a6862",
              letterSpacing: -1,
              display: "flex",
            }}
          >
            {person.headline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(237,234,227,0.14)",
            paddingTop: 28,
            color: "#9d9a92",
            fontSize: 24,
          }}
        >
          <div style={{ display: "flex" }}>{person.role}</div>
          <div style={{ display: "flex", color: "#e9c46a" }}>
            Unity · Unreal Engine · Roblox Studio
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
