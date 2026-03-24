import React, { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";

function App() {
  const [invoiceData, setInvoiceData] = useState({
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
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setInvoiceData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Function to handle downloading the Canvas as a PNG image
  const downloadQR = () => {
    const canvas = document.getElementById("qr-code-canvas");
    if (canvas) {
      const pngUrl = canvas.toDataURL("image/png");
      const downloadLink = document.createElement("a");
      downloadLink.href = pngUrl;
      // Names the file dynamically based on the invoice number
      downloadLink.download = `Invoice_QR_${invoiceData.no}.png`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
    }
  };

  const qrString = JSON.stringify(invoiceData, null, 2);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f3f4f6",
        padding: "40px 20px",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
          gap: "24px",
        }}
      >
        {/* Left Column: Data Entry Form */}
        <div
          style={{
            flex: "1 1 500px",
            backgroundColor: "#ffffff",
            padding: "32px",
            borderRadius: "12px",
            boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
          }}
        >
          <h2
            style={{
              marginTop: "0",
              marginBottom: "24px",
              color: "#111827",
              fontSize: "24px",
            }}
          >
            Invoice Details
          </h2>
          <form
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
            }}
          >
            {Object.keys(invoiceData).map((key) => (
              <div
                key={key}
                style={{ display: "flex", flexDirection: "column" }}
              >
                <label
                  style={{
                    fontSize: "13px",
                    fontWeight: "600",
                    color: "#4b5563",
                    marginBottom: "6px",
                    textTransform: "capitalize",
                  }}
                >
                  {key.replace(/\(.*?\)/g, "")}{" "}
                  {/* Cleans up labels like kdvmatrah(0) */}
                </label>
                <input
                  type="text"
                  name={key}
                  value={invoiceData[key]}
                  onChange={handleInputChange}
                  style={{
                    padding: "10px 12px",
                    borderRadius: "6px",
                    border: "1px solid #d1d5db",
                    fontSize: "14px",
                    color: "#1f2937",
                    outline: "none",
                    transition: "border-color 0.2s",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "#3b82f6")}
                  onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
                />
              </div>
            ))}
          </form>
        </div>

        {/* Right Column: QR Code & Download */}
        <div
          style={{
            flex: "1 1 300px",
            display: "flex",
            flexDirection: "column",
            gap: "24px",
          }}
        >
          <div
            style={{
              backgroundColor: "#ffffff",
              padding: "32px",
              borderRadius: "12px",
              boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <h2
              style={{
                marginTop: "0",
                marginBottom: "24px",
                color: "#111827",
                fontSize: "24px",
              }}
            >
              QR Code
            </h2>

            <div
              style={{
                padding: "16px",
                border: "2px dashed #e5e7eb",
                borderRadius: "12px",
                backgroundColor: "#f9fafb",
                marginBottom: "24px",
              }}
            >
              <QRCodeCanvas
                id="qr-code-canvas"
                value={qrString}
                size={220}
                level={"L"}
                includeMargin={true}
              />
            </div>

            <button
              onClick={downloadQR}
              style={{
                backgroundColor: "#2563eb",
                color: "white",
                border: "none",
                padding: "12px 24px",
                borderRadius: "6px",
                fontSize: "16px",
                fontWeight: "600",
                cursor: "pointer",
                width: "100%",
                maxWidth: "220px",
                boxShadow: "0 2px 4px rgba(37, 99, 235, 0.2)",
                transition: "background-color 0.2s",
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = "#1d4ed8")}
              onMouseOut={(e) => (e.target.style.backgroundColor = "#2563eb")}
            >
              Download QR Code
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
