import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Idirak - Uyghur AI Platform";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0b1220 0%, #1a2744 50%, #0b1220 100%)",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {/* Background decoration */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background:
              "radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(74, 144, 226, 0.3) 0%, transparent 50%)",
          }}
        />

        {/* Main content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10,
          }}
        >
          {/* Logo/Brand */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: 20,
            }}
          >
            <div
              style={{
                width: 80,
                height: 80,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #7877C6 0%, #4A90E2 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginRight: 20,
              }}
            >
              <span style={{ fontSize: 40, color: "white" }}>I</span>
            </div>
            <span
              style={{
                fontSize: 72,
                fontWeight: 700,
                color: "white",
                letterSpacing: "-2px",
              }}
            >
              Idirak
            </span>
          </div>

          {/* Uyghur name */}
          <span
            style={{
              fontSize: 48,
              color: "#AC6AFF",
              marginBottom: 30,
              direction: "rtl",
            }}
          >
            ئىدراك
          </span>

          {/* Tagline */}
          <span
            style={{
              fontSize: 32,
              color: "#ADA8C3",
              textAlign: "center",
              maxWidth: 800,
            }}
          >
            Uyghur AI Platform — 60+ Free Tools
          </span>

          {/* Features */}
          <div
            style={{
              display: "flex",
              gap: 20,
              marginTop: 40,
            }}
          >
            {["Translation", "OCR", "Voice", "Chat", "Education"].map((feature) => (
              <div
                key={feature}
                style={{
                  padding: "10px 20px",
                  borderRadius: 20,
                  background: "rgba(255, 255, 255, 0.1)",
                  color: "#CAC6DD",
                  fontSize: 20,
                }}
              >
                {feature}
              </div>
            ))}
          </div>
        </div>

        {/* URL */}
        <div
          style={{
            position: "absolute",
            bottom: 40,
            display: "flex",
            alignItems: "center",
          }}
        >
          <span style={{ fontSize: 24, color: "#757185" }}>idirak.com</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
