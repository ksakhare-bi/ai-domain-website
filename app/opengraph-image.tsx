import { ImageResponse } from "next/og";

export const alt = "AI Explained — Understand AI in about 10 minutes";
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
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background:
            "linear-gradient(135deg, #fff1e5 0%, #eef2ff 52%, #ffffff 100%)",
          color: "#1f1f1f",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "12px",
              background: "#3333cc",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z"
                fill="#FFFFFF"
              />
            </svg>
          </div>
          <span
            style={{
              fontSize: "26px",
              fontWeight: 600,
              color: "#212191",
              letterSpacing: "-0.01em",
            }}
          >
            AI Explained
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              fontSize: "74px",
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              fontWeight: 600,
              color: "#1b2038",
              display: "flex",
            }}
          >
            Understand AI in about 10 minutes.
          </div>
          <div
            style={{
              fontSize: "30px",
              lineHeight: 1.4,
              color: "#4b5162",
              display: "flex",
            }}
          >
            Plain-language explanations and interactive demos covering how AI works, capabilities, business value, trends, and safety.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "22px",
            color: "#3333cc",
            fontWeight: 500,
          }}
        >
          <span>Tokens</span>
          <span>·</span>
          <span>Training</span>
          <span>·</span>
          <span>Capabilities</span>
          <span>·</span>
          <span>Responsible AI</span>
        </div>
      </div>
    ),
    size
  );
}
