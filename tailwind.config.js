/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Orbitron", "Inter", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"]
      },
      colors: {
        void: "#05060f",
        hull: "#0a1022",
        cyan: "#00e5ff",
        violet: "#a855f7",
        plasma: "#ff3df2",
        lime: "#8cff9b"
      },
      boxShadow: {
        neon: "0 0 24px rgba(0, 229, 255, 0.38), 0 0 72px rgba(168, 85, 247, 0.25)",
        panel: "0 24px 70px rgba(0, 0, 0, 0.45)"
      },
      backgroundImage: {
        "scan-lines":
          "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};
