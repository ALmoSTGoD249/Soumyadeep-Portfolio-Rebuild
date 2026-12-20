export default function SocialPreview() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "58px 72px",
        position: "relative",
        overflow: "hidden",
        color: "#F0F2EB",
        background: "linear-gradient(135deg, #111410 0%, #171D15 62%, #20291D 100%)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          right: -80,
          top: -190,
          width: 660,
          height: 660,
          border: "1px solid rgba(168,188,146,.22)",
          borderRadius: "50%",
          display: "flex",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 26,
          top: -90,
          width: 480,
          height: 480,
          border: "1px solid rgba(168,188,146,.14)",
          borderRadius: "50%",
          display: "flex",
        }}
      />
      <div style={{ display: "flex", alignItems: "center", gap: 14, color: "#B9CBA6", fontSize: 19, letterSpacing: 3 }}>
        <span style={{ width: 34, height: 2, background: "#B9CBA6", display: "flex" }} />
        CLOUD · PLATFORM · SOFTWARE
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 16, position: "relative" }}>
        <div style={{ fontSize: 76, lineHeight: 1.02, fontWeight: 600, letterSpacing: -4 }}>Cloud systems</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 18, fontSize: 76, lineHeight: 1.02, fontWeight: 600, letterSpacing: -4 }}>
          built to <span style={{ color: "#B9CBA6", fontFamily: "Georgia, serif", fontStyle: "italic", fontWeight: 400 }}>work.</span>
        </div>
        <div style={{ marginTop: 18, color: "#C0C8B9", fontSize: 25, letterSpacing: .2 }}>
          Soumyadeep Maity · Cloud &amp; Platform Engineer
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid rgba(168,188,146,.28)", paddingTop: 20, color: "#AAB2A3", fontSize: 15, letterSpacing: 2 }}>
        <span>AZURE DEVOPS / SELF-HOSTED SYSTEMS</span>
        <span style={{ color: "#B9CBA6" }}>KOLKATA, INDIA</span>
      </div>
    </div>
  );
}
