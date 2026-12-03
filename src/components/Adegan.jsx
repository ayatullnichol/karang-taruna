import { useId } from "react";



const NADA = {
  merah:  { a: "#F5B7A8", b: "#D64A43", bukit: "#B63D43", orang: "#7C2633", kepala: "#F8D6C4", matahari: "#F8D6C4" },
  kuning: { a: "#F7D78A", b: "#D46B35", bukit: "#C16C39", orang: "#8B3C2D", kepala: "#FFE3A8", matahari: "#FFE3A8" },
  hijau:  { a: "#B7D8C2", b: "#3D8B69", bukit: "#36785C", orang: "#245D49", kepala: "#F8D99A", matahari: "#F5D18B" },
};

// Foto asli kalau ada, kalau tidak: ilustrasi pengganti
export default function Adegan({ nada = "merah", foto, alt = "", loading = "lazy" }) {
  const id = useId();
  const n = NADA[nada];
  if (foto) return <img className="adegan" src={foto} alt={alt} loading={loading} />;
  return (
    <svg className="adegan" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label={alt || "Ilustrasi kegiatan pemuda"}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop stopColor={n.a} /><stop offset="1" stopColor={n.b} /></linearGradient></defs>
      <rect width="400" height="200" fill={`url(#${id})`} />
      <circle cx="320" cy="55" r="30" fill={n.matahari} />
      <path d="M0 150 Q90 70 170 140 T400 110 V200 H0Z" fill={n.bukit} />
      <g fill={n.orang}>
        <circle cx="130" cy="105" r="17" /><path d="M104 190 Q106 125 130 125 Q154 125 156 190Z" />
        <circle cx="205" cy="95" r="19" /><path d="M176 190 Q178 118 205 118 Q232 118 234 190Z" />
      </g>
      <g fill={n.kepala}><circle cx="275" cy="112" r="16" /><path d="M250 190 Q252 132 275 132 Q298 132 300 190Z" /></g>
    </svg>
  );
}
