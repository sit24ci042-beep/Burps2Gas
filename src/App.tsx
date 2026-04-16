import { useEffect, useState } from "react";
import { db } from "./firebase";
import { ref, onValue } from "firebase/database";

function App() {
  const [gas, setGas] = useState<number>(0);

  useEffect(() => {
    // 🔥 MUST MATCH ESP8266 PATH
    const gasRef = ref(db, "test/value");

    onValue(gasRef, (snapshot) => {
      const value = snapshot.val();
      console.log("Gas:", value);
      setGas(value || 0);
    });
  }, []);

  // 🎯 COLOR LOGIC
  let color = "green";
  let status = "SAFE";

  if (gas > 400 && gas <= 700) {
    color = "yellow";
    status = "WARNING";
  } else if (gas > 700 && gas < 1000) {
    color = "red";
    status = "DANGER";
  } else if (gas >= 1000) {
    color = "red";
    status = "CRITICAL";
  }

  const isCritical = gas >= 1000;

  return (
    <div
      style={{
        height: "100vh",
        background: "#0b0f19",
        color: "white",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
        fontFamily: "sans-serif",
      }}
    >
      {/* 🚨 TOP ALERT */}
      {isCritical && (
        <div
          style={{
            marginTop: "10px",
            padding: "10px 30px",
            background: "red",
            borderRadius: "10px",
            animation: "blink 1s infinite",
          }}
        >
          🚨 REMOVE THE PACKAGE!
        </div>
      )}

      {/* 🔥 TOP WAVE */}
      <div
        style={{
          width: "100%",
          height: "10px",
          background: color,
          animation: "wave 1s infinite alternate",
        }}
      ></div>

      {/* MAIN AREA */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "50px",
        }}
      >
        {/* LEFT BARS */}
        <div style={{ display: "flex", gap: "6px", alignItems: "flex-end" }}>
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              style={{
                width: "10px",
                height: `${(gas / 10 + i * 5) % 150}px`,
                background: color,
                boxShadow: `0 0 10px ${color}`,
                borderRadius: "4px",
              }}
            ></div>
          ))}
        </div>

        {/* CENTER UI */}
        <div
          style={{
            padding: "40px",
            borderRadius: "20px",
            background: "linear-gradient(145deg, #1a1f2e, #0d111a)",
            boxShadow: `0 0 30px ${color}`,
            textAlign: "center",
          }}
        >
          <h1>🔥 Cow Gas Monitor</h1>

          <h2>
            Gas Level: <span style={{ color }}>{gas}</span> PPM
          </h2>

          <h3 style={{ color }}>{status}</h3>

          {/* CENTER CIRCLE */}
          <div
            style={{
              marginTop: "20px",
              width: "120px",
              height: "120px",
              borderRadius: "50%",
              background: color,
              boxShadow: `0 0 30px ${color}`,
              animation: isCritical ? "pulse 1s infinite" : "none",
              margin: "20px auto",
            }}
          ></div>
        </div>

        {/* RIGHT BARS */}
        <div style={{ display: "flex", gap: "6px", alignItems: "flex-end" }}>
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              style={{
                width: "10px",
                height: `${(gas / 8 + i * 6) % 150}px`,
                background: color,
                boxShadow: `0 0 10px ${color}`,
                borderRadius: "4px",
              }}
            ></div>
          ))}
        </div>
      </div>

      {/* 🔥 BOTTOM WAVE */}
      <div
        style={{
          width: "100%",
          height: "10px",
          background: color,
          animation: "wave 1s infinite alternate",
        }}
      ></div>

      {/* ANIMATIONS */}
      <style>
        {`
          @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.3); }
            100% { transform: scale(1); }
          }

          @keyframes blink {
            0% { opacity: 1; }
            50% { opacity: 0; }
            100% { opacity: 1; }
          }

          @keyframes wave {
            0% { transform: scaleX(1); }
            100% { transform: scaleX(1.2); }
          }
        `}
      </style>
    </div>
  );
}

export default App;