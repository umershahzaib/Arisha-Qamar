import { ImageResponse } from "next/og";

export const alt =
  "Arisha Qamar — Software Engineer and Computer Science Instructor";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          backgroundColor: "#fff8f5",
          padding: "64px",
          fontFamily: "Georgia, 'Times New Roman', serif",
          color: "#542b4a",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: "-120px",
            top: "-140px",
            width: "560px",
            height: "560px",
            borderRadius: "999px",
            backgroundColor: "#e8a8b8",
            opacity: 0.35,
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "-180px",
            bottom: "-200px",
            width: "520px",
            height: "520px",
            borderRadius: "999px",
            backgroundColor: "#d8c3d5",
            opacity: 0.5,
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: "90px",
            top: "90px",
            width: "330px",
            height: "430px",
            border: "1px solid rgba(84,43,74,0.18)",
            borderRadius: "180px 180px 24px 24px",
            display: "flex",
          }}
        />

        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "999px",
                border: "1px solid rgba(84,43,74,0.22)",
                backgroundColor: "rgba(216,195,213,0.35)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "25px",
                fontStyle: "italic",
                color: "#542b4a",
              }}
            >
              AQ
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "6px",
              }}
            >
              <span
                style={{
                  fontSize: "15px",
                  letterSpacing: "5px",
                  color: "#542b4a",
                }}
              >
                PORTFOLIO · 2026
              </span>
              <span
                style={{
                  fontSize: "13px",
                  letterSpacing: "3px",
                  color: "rgba(40,33,43,0.55)",
                }}
              >
                CODE · CLASSROOM · CURIOSITY
              </span>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontSize: "34px",
                fontStyle: "italic",
                color: "rgba(84,43,74,0.65)",
                marginBottom: "8px",
              }}
            >
              Hello, I&apos;m
            </span>
            <span
              style={{
                fontSize: "104px",
                lineHeight: 0.95,
                letterSpacing: "-3px",
                color: "#542b4a",
              }}
            >
              Arisha Qamar
            </span>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                marginTop: "28px",
              }}
            >
              <span
                style={{
                  width: "44px",
                  height: "1px",
                  backgroundColor: "#e8a8b8",
                  display: "flex",
                }}
              />
              <span
                style={{
                  fontSize: "19px",
                  letterSpacing: "2.5px",
                  color: "rgba(40,33,43,0.7)",
                }}
              >
                SOFTWARE ENGINEER · COMPUTER SCIENCE INSTRUCTOR
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: "14px",
              letterSpacing: "2px",
              color: "rgba(40,33,43,0.5)",
            }}
          >
            <span>TEACHING · TECHNOLOGY · GROWTH</span>
            <span>ARISHAQAMAR.COM</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
