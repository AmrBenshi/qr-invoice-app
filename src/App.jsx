import React, { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";

const defaultData = {
  vkntckn: "1400654796",
  avkntckn: "22222222222",
  senaryo: "EARSIVFATURA",
  tip: "ISTISNA",
  tarih: "2026-03-24",
  no: "BNO2026000000020",
  ettn: "b4fc529c-5a51-460a-87fa-924fbfc5ecb7",
  parabirimi: "USD",
  malhizmettoplam: "182035.26",
  "kdvmatrah(0)": "182035.26",
  "hesaplanankdv(0)": "0.00",
  vergidahil: "182035.26",
  odenecek: "182035.26",
};

export default function App() {
  const [invoiceData, setInvoiceData] = useState(defaultData);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInvoiceData((prev) => ({ ...prev, [name]: value }));
  };

  // Formats data exactly like the scanner screenshot (newlines after comma, no spaces)
  const formatQRData = (data) => {
    const entries = Object.entries(data).map(
      ([key, value]) => `"${key}":"${value}"`,
    );
    return `{${entries.join(",\n")}}`;
  };

  const qrString = formatQRData(invoiceData);

  const downloadQR = () => {
    const canvas = document.getElementById("qr-canvas");
    if (!canvas) return;
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = `QR_${invoiceData.no}.png`;
    link.click();
  };

  return (
    <div style={styles.root}>
      {/* Background grain */}
      <div style={styles.grain} />

      <div style={styles.wrapper}>
        {/* Header */}
        <header style={styles.header}>
          <h1 style={styles.title}>Data QR Generator</h1>
        </header>

        <div style={styles.layout}>
          {/* LEFT: FORM */}
          <div style={styles.card}>
            <div style={styles.formBody}>
              <div style={styles.grid}>
                {Object.keys(defaultData).map((key) => (
                  <Field
                    key={key}
                    label={key}
                    name={key}
                    value={invoiceData[key]}
                    onChange={handleChange}
                    wide={key === "ettn" || key === "no"}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: QR */}
          <div style={styles.qrCard}>
            <div style={styles.qrHeader}>
              <h2 style={styles.qrTitle}>QR Code</h2>
              <span style={styles.qrLevel}>Format: Raw JSON</span>
            </div>

            <div style={styles.qrFrame}>
              <div
                style={{
                  ...styles.qrCorner,
                  top: -1,
                  left: -1,
                  borderWidth: "2px 0 0 2px",
                }}
              />
              <div
                style={{
                  ...styles.qrCorner,
                  top: -1,
                  right: -1,
                  borderWidth: "2px 2px 0 0",
                }}
              />
              <div
                style={{
                  ...styles.qrCorner,
                  bottom: -1,
                  left: -1,
                  borderWidth: "0 0 2px 2px",
                }}
              />
              <div
                style={{
                  ...styles.qrCorner,
                  bottom: -1,
                  right: -1,
                  borderWidth: "0 2px 2px 0",
                }}
              />

              <QRCodeCanvas
                id="qr-canvas"
                value={qrString}
                size={220}
                level="L"
                includeMargin={false}
                style={{ display: "block" }}
              />
            </div>

            <button
              onClick={downloadQR}
              style={styles.downloadBtn}
              onMouseOver={(e) =>
                (e.currentTarget.style.transform = "translateY(-1px)")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.transform = "translateY(0)")
              }
            >
              ↓ Download PNG
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, name, value, onChange, wide }) {
  return (
    <div
      style={{
        ...styles.fieldWrap,
        ...(wide ? styles.fieldWide : {}),
      }}
    >
      <label style={styles.label}>{label}</label>
      <input
        name={name}
        value={value}
        onChange={onChange}
        style={styles.input}
        onFocus={(e) => (e.target.style.borderColor = "#f59e0b")}
        onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
      />
    </div>
  );
}

const styles = {
  root: {
    minHeight: "100vh",
    backgroundColor: "#fafaf8",
    fontFamily: "'Georgia', 'Times New Roman', serif",
    position: "relative",
    overflow: "hidden",
    padding: "48px 16px",
  },
  grain: {
    position: "fixed",
    inset: 0,
    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E")`,
    backgroundRepeat: "repeat",
    backgroundSize: "128px",
    pointerEvents: "none",
    zIndex: 0,
  },
  wrapper: {
    maxWidth: "960px",
    margin: "0 auto",
    position: "relative",
    zIndex: 1,
  },
  header: {
    marginBottom: "28px",
  },
  title: {
    margin: 0,
    fontSize: "22px",
    fontWeight: "700",
    color: "#111",
    letterSpacing: "-0.02em",
  },
  layout: {
    display: "flex",
    gap: "20px",
    alignItems: "flex-start",
    flexWrap: "wrap",
  },
  card: {
    flex: "1 1 500px",
    backgroundColor: "#fff",
    borderRadius: "14px",
    border: "1px solid #e5e7eb",
    boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
    overflow: "hidden",
  },
  formBody: {
    padding: "24px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "16px 12px",
  },
  fieldWrap: {
    display: "flex",
    flexDirection: "column",
    gap: "5px",
  },
  fieldWide: {
    gridColumn: "1 / -1",
  },
  label: {
    fontSize: "12px",
    fontWeight: "600",
    color: "#4b5563",
    fontFamily: "monospace",
  },
  input: {
    width: "100%",
    padding: "9px 12px",
    border: "1px solid #e5e7eb",
    borderRadius: "7px",
    fontSize: "13px",
    color: "#1f2937",
    outline: "none",
    fontFamily: "monospace",
    background: "#fafaf8",
    boxSizing: "border-box",
    transition: "border-color 0.15s",
  },
  qrCard: {
    flex: "0 1 280px",
    backgroundColor: "#fff",
    borderRadius: "14px",
    border: "1px solid #e5e7eb",
    boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
    padding: "24px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "20px",
  },
  qrHeader: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  qrTitle: {
    margin: 0,
    fontSize: "16px",
    fontWeight: "700",
    color: "#111",
  },
  qrLevel: {
    fontSize: "10px",
    color: "#bbb",
    fontFamily: "monospace",
  },
  qrFrame: {
    position: "relative",
    padding: "16px",
    background: "#fff",
    borderRadius: "10px",
    border: "1px solid #f0f0f0",
    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
  },
  qrCorner: {
    position: "absolute",
    width: "14px",
    height: "14px",
    borderColor: "#111",
    borderStyle: "solid",
  },
  downloadBtn: {
    width: "100%",
    padding: "12px",
    background: "#111",
    color: "#f5e642",
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "700",
    cursor: "pointer",
    letterSpacing: "0.02em",
    fontFamily: "monospace",
    transition: "transform 0.15s",
    marginTop: "8px",
  },
};
