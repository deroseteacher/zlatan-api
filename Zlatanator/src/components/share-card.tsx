import type { ShareFormat } from "@/types";

type ShareCardOptions = {
  output: string;
  format: ShareFormat;
};

const dimensions: Record<ShareFormat, { width: number; height: number }> = {
  story: { width: 1080, height: 1920 },
  twitter: { width: 1600, height: 900 },
  facebook: { width: 1200, height: 630 },
  whatsapp: { width: 1080, height: 1080 }
};

function wrapText(context: CanvasRenderingContext2D, text: string, maxWidth: number) {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const next = current ? `${current} ${word}` : word;

    if (context.measureText(next).width <= maxWidth) {
      current = next;
    } else {
      if (current) {
        lines.push(current);
      }
      current = word;
    }
  }

  if (current) {
    lines.push(current);
  }

  return lines;
}

export function createShareCard({ output, format }: ShareCardOptions) {
  const canvas = document.createElement("canvas");
  const { width, height } = dimensions[format];
  const scale = window.devicePixelRatio || 1;
  canvas.width = width * scale;
  canvas.height = height * scale;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;

  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("Canvas is not supported in this browser.");
  }

  context.scale(scale, scale);
  context.fillStyle = "#090909";
  context.fillRect(0, 0, width, height);

  const pitch = context.createLinearGradient(0, 0, width, height);
  pitch.addColorStop(0, "rgba(232, 189, 74, 0.22)");
  pitch.addColorStop(0.55, "rgba(16, 88, 66, 0.18)");
  pitch.addColorStop(1, "rgba(255, 255, 255, 0.03)");
  context.fillStyle = pitch;
  context.fillRect(0, 0, width, height);

  const margin = Math.round(width * 0.09);
  const quoteWidth = width - margin * 2;
  const fontSize = Math.max(46, Math.round(width / 19));
  const lineHeight = Math.round(fontSize * 1.22);

  context.fillStyle = "#e8bd4a";
  context.font = `900 ${Math.round(fontSize * 0.76)}px Arial`;
  context.fillText("ZLATANATOR", margin, margin + 28);

  context.fillStyle = "#f8e8b7";
  context.font = `800 ${fontSize}px Arial`;
  const lines = wrapText(context, output, quoteWidth).slice(0, Math.floor((height * 0.56) / lineHeight));
  const textHeight = lines.length * lineHeight;
  let y = Math.round(height * 0.5 - textHeight / 2);

  for (const line of lines) {
    context.fillText(line, margin, y);
    y += lineHeight;
  }

  context.strokeStyle = "rgba(232, 189, 74, 0.55)";
  context.lineWidth = 4;
  context.strokeRect(margin, margin + 70, width - margin * 2, height - margin * 2 - 120);

  context.fillStyle = "#e8bd4a";
  context.font = `900 ${Math.round(fontSize * 1.05)}px Arial`;
  context.fillText("LION MODE", margin, height - margin);
  context.fillStyle = "#f8e8b7";
  context.font = `600 ${Math.round(fontSize * 0.42)}px Arial`;
  context.fillText("Ordinary text enters. Greatness leaves.", margin, height - margin + 46);

  return canvas.toDataURL("image/png");
}
