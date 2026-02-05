import React from "react";
import { QRCodeCanvas } from "qrcode.react";

const QrCodePage = () => {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      height: "100vh",
      background: "#111",
      color: "#fff"
    }}>
      <h2>Scan to Visit Our Website</h2>
      <QRCodeCanvas
        value="https://ngigztingz59.com" // 👈 your main site link here
        size={220}
        bgColor="#111"
        fgColor="#fff"
        level="H"
        includeMargin={true}
      />
    </div>
  );
};

export default QrCodePage;
