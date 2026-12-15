import { ImageResponse } from "next/og";

export const alt = "Negasa Chala — Full-Stack Web Developer & AI Engineering Enthusiast";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "64px 72px",
          backgroundColor: "#211812",
          backgroundImage:
            "radial-gradient(circle at 82% 8%, rgba(212,175,99,0.2) 0%, rgba(33,24,18,0) 55%), linear-gradient(150deg, #302116 0%, #211812 68%)",
          color: "#f5f0e7",
          fontFamily: "Arial, sans-serif"
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%"
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "18px"
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "64px",
                height: "64px",
                border: "1px solid rgba(212,175,99,0.5)",
                color: "#e8c987",
                fontSize: "24px"
              }}
            >
              NC
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "20px", color: "#f5f0e7" }}>Negasa Chala</span>
              <span
                style={{
                  fontSize: "12px",
                  letterSpacing: "3px",
                  color: "#a9a19a",
                  textTransform: "uppercase"
                }}
              >
                Portfolio
              </span>
            </div>
          </div>
          <span
            style={{
              fontSize: "12px",
              letterSpacing: "3px",
              color: "#d4af63",
              textTransform: "uppercase"
            }}
          >
            MMXXVI
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <span
            style={{
              fontSize: "15px",
              letterSpacing: "4px",
              color: "#d4af63",
              textTransform: "uppercase"
            }}
          >
            Full-Stack Web Developer &amp; AI Engineering Enthusiast
          </span>
          <span
            style={{
              fontSize: "76px",
              lineHeight: 1.05,
              letterSpacing: "-2px",
              color: "#f5f0e7"
            }}
          >
            Building web products
          </span>
          <span
            style={{
              fontSize: "76px",
              lineHeight: 1.05,
              letterSpacing: "-2px",
              color: "#d4af63",
              fontStyle: "italic"
            }}
          >
            and intelligent tools.
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            paddingTop: "24px",
            borderTop: "1px solid rgba(212,175,99,0.25)",
            fontSize: "16px",
            color: "#a9a19a"
          }}
        >
          <span>Computer Science · Ambo University</span>
          <span style={{ color: "#e8c987" }}>github.com/Negaach1</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
