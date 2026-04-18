"use client";

import { useState, useRef } from "react";
import { UploadCloud, CheckCircle2, XCircle, Image as ImageIcon, Film } from "lucide-react";

const fontLink = typeof document !== "undefined" && (() => {
  if (!document.getElementById("medieval-fonts")) {
    const link = document.createElement("link");
    link.id = "medieval-fonts";
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=UnifrakturMaguntia&family=Cinzel:wght@400;600;700&family=Cinzel+Decorative:wght@400;700&display=swap";
    document.head.appendChild(link);
  }
})();

const SharedBackground = () => (
  <>
    <video autoPlay loop muted playsInline style={{ position: "fixed", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: 0 }}>
      <source src="/medieval-bg.mp4" type="video/mp4" />
    </video>
    <div style={{ position: "fixed", inset: 0, background: "linear-gradient(to bottom, rgba(10,4,0,0.72) 0%, rgba(20,8,0,0.82) 100%)", zIndex: 1 }} />
    <div style={{ position: "fixed", inset: 0, zIndex: 2, pointerEvents: "none", border: "3px solid rgba(200,146,42,0.25)", margin: 12, borderRadius: 4 }} />
    <div style={{ position: "fixed", inset: 0, zIndex: 2, pointerEvents: "none", border: "1px solid rgba(200,146,42,0.12)", margin: 20, borderRadius: 4 }} />
  </>
);

export default function MediaUploader() {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<"idle" | "success" | "error">("idle");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const styles = {
    titleFont: { fontFamily: "'UnifrakturMaguntia', cursive" },
    cinzel: { fontFamily: "'Cinzel', serif" },
    cinzelDeco: { fontFamily: "'Cinzel Decorative', cursive" },
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setSelectedFiles(Array.from(e.target.files));
      setUploadStatus("idle");
    }
  };

  const uploadFiles = async () => {
    if (selectedFiles.length === 0) return;
    setIsUploading(true);
    setUploadStatus("idle");

    let hasError = false;

    // Subimos los archivos uno por uno
    for (const file of selectedFiles) {
      const formData = new FormData();
      formData.append("file", file);

      try {
        const res = await fetch("https://miconexerp.conexiondigital.co/Core/servicio/nas/upload_multimedia", {
          method: "POST",
          body: formData,
        });

        if (!res.ok) {
          hasError = true;
          console.error("Upload failed for:", file.name);
        }
      } catch (error) {
        hasError = true;
        console.error("Network error:", error);
      }
    }

    setIsUploading(false);
    if (hasError) {
      setUploadStatus("error");
    } else {
      setUploadStatus("success");
      setSelectedFiles([]);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  return (
    <div style={{ position: "relative", minHeight: "100vh", overflow: "hidden" }}>
      <SharedBackground />
      <div style={{ position: "relative", zIndex: 10, minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "2rem 1rem" }}>
        
        <div style={{ textAlign: "center", marginBottom: "2.5rem", maxWidth: 560 }}>
          <img src="/corona.png" alt="Corona" style={{ maxWidth: 200, maxHeight: 220, margin: "0 auto 1.5rem", filter: "drop-shadow(0 0 20px rgba(245,200,66,0.5))" }} />
          <h1 style={{ ...styles.titleFont, fontSize: "clamp(2.5rem, 6vw, 4.5rem)", color: "#f5c842", lineHeight: 1.1, marginBottom: "0.75rem", textShadow: "0 0 40px rgba(245,200,66,0.4), 2px 2px 8px rgba(0,0,0,0.8)" }}>
            Memorias del Reino
          </h1>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "1rem", marginBottom: "1rem" }}>
            <div style={{ height: 1, width: 60, background: "linear-gradient(to right, transparent, #c8922a)" }} />
            <span style={{ color: "#c8922a", fontSize: "1.2rem" }}>⚜</span>
            <div style={{ height: 1, width: 60, background: "linear-gradient(to left, transparent, #c8922a)" }} />
          </div>
          <p style={{ ...styles.cinzel, fontSize: "clamp(0.95rem, 2.5vw, 1.2rem)", color: "#e8d5a3", lineHeight: 1.6, textShadow: "1px 1px 4px rgba(0,0,0,0.9)" }}>
            Comparte tus recuerdos fotográficos o mágicos pergaminos en movimiento
          </p>
        </div>

        <div style={{ width: "100%", maxWidth: 460, background: "rgba(12,5,0,0.80)", border: "1px solid #c8922a66", borderRadius: 6, padding: "2.5rem", backdropFilter: "blur(12px)", boxShadow: "0 25px 80px rgba(0,0,0,0.7), inset 0 1px 0 rgba(200,146,42,0.2)" }}>
          <div style={{ textAlign: "center", marginBottom: "2rem" }}>
            <span style={{ ...styles.cinzelDeco, color: "#c8922a", fontSize: "0.75rem", letterSpacing: "0.3em" }}>
              ✦ OFRENDA DE RECUERDOS ✦
            </span>
          </div>
          
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div 
              onClick={() => fileInputRef.current?.click()}
              style={{
                border: "2px dashed rgba(200,146,42,0.35)",
                background: "rgba(200,146,42,0.04)",
                padding: "2rem",
                borderRadius: 8,
                textAlign: "center",
                cursor: "pointer",
                transition: "all 0.3s",
              }}
            >
              <input type="file" ref={fileInputRef} onChange={handleFileChange} multiple accept="image/*,video/*" style={{ display: "none" }} />
              <UploadCloud style={{ width: 48, height: 48, color: "rgba(200,146,42,0.7)", margin: "0 auto 1rem" }} />
              <p style={{ ...styles.cinzel, color: "#e8d5a3", fontSize: "0.95rem" }}>Toca o haz clic aquí para seleccionar</p>
              <p style={{ ...styles.cinzel, color: "#b0905a", fontSize: "0.75rem", marginTop: "0.5rem" }}>Imágenes o videos de la celebración</p>
            </div>

            {selectedFiles.length > 0 && (
              <div style={{ background: "rgba(200,146,42,0.08)", border: "1px solid rgba(200,146,42,0.2)", borderRadius: 4, padding: "1rem" }}>
                <p style={{ ...styles.cinzel, fontSize: "0.75rem", color: "#b0905a", letterSpacing: "0.1em", marginBottom: "0.5rem" }}>ARCHIVOS SELECCIONADOS ({selectedFiles.length})</p>
                <div style={{ maxHeight: "120px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  {selectedFiles.map((file, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#f5e6c8", fontSize: "0.85rem" }}>
                      {file.type.startsWith("video") ? <Film size={14} color="#c8922a" /> : <ImageIcon size={14} color="#c8922a" />}
                      <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{file.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {uploadStatus === "success" && (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", color: "#4caf50", padding: "0.5rem", background: "rgba(76, 175, 80, 0.1)", borderRadius: 4, border: "1px solid rgba(76, 175, 80, 0.3)" }}>
                <CheckCircle2 size={18} />
                <span style={{ ...styles.cinzel, fontSize: "0.85rem" }}>¡Ofrenda entregada con éxito!</span>
              </div>
            )}
            
            {uploadStatus === "error" && (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", color: "#f44336", padding: "0.5rem", background: "rgba(244, 67, 54, 0.1)", borderRadius: 4, border: "1px solid rgba(244, 67, 54, 0.3)" }}>
                <XCircle size={18} />
                <span style={{ ...styles.cinzel, fontSize: "0.85rem" }}>El cuervo mensajero falló. Reintenta.</span>
              </div>
            )}

            <button
              onClick={uploadFiles}
              disabled={isUploading || selectedFiles.length === 0}
              style={{
                ...styles.cinzel,
                background: isUploading || selectedFiles.length === 0 ? "rgba(100,70,20,0.4)" : "linear-gradient(135deg, #7a4f10 0%, #c8922a 50%, #7a4f10 100%)",
                border: "1px solid rgba(200,146,42,0.5)",
                borderRadius: 4,
                color: selectedFiles.length > 0 ? "#fff9ed" : "#6b5a3a",
                padding: "1rem",
                fontSize: "0.9rem",
                fontWeight: 700,
                letterSpacing: "0.2em",
                cursor: selectedFiles.length > 0 ? "pointer" : "not-allowed",
                transition: "all 0.3s",
                textTransform: "uppercase",
              }}
            >
              {isUploading ? "⏳ Enviando con cuervos..." : "⚔ Enviar Recuerdos ⚔"}
            </button>
          </div>
          
          <div style={{ textAlign: "center", marginTop: "2rem" }}>
            <span style={{ color: "rgba(200,146,42,0.4)", fontSize: "1.5rem" }}>✦ ✦ ✦</span>
          </div>
        </div>
      </div>
    </div>
  );
}
