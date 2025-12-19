import html2canvas from "html2canvas";
import Poster from "../components/Poster";
import { calculatePersonality } from "../logic/Personality";

export default function Preview({ data }) {
  // 🔥 Auto personality calculation
  const personality = calculatePersonality(data);

  async function downloadPoster() {
    const poster = document.getElementById("poster");
    if (!poster) return;

    const canvas = await html2canvas(poster, {
      scale: 2,            // high quality
      useCORS: true,       // uploaded photos support
      backgroundColor: null,
    });

    const link = document.createElement("a");
    link.download = "moto-recap-2025.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  return (
    <div className="preview">
      <h3>YOUR RIDE PERSONALITY</h3>

      {/* 🖼️ Poster Preview */}
      <Poster
        data={{
          ...data,
          personality,
        }}
      />

      {/* ⬇️ Download Button */}
      <button className="download-btn" onClick={downloadPoster}>
        Download
      </button>

      <p className="hint">
        Best for Instagram Stories (9:16). Long-press on mobile to save.
      </p>
    </div>
  );
}
