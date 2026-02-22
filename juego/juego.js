const premios = [
  "💖 Un beso eterno",
  "🌹 Una cita sorpresa",
  "🍫 Chocolates y abrazos",
  "🎬 Noche de pelis juntos",
  "📸 Un recuerdo nuevo",
  "✨ Un te amo para siempre"
];

function revelar(btn){
  const premio = premios[Math.floor(Math.random()*premios.length)];
  btn.innerText = premio;
  btn.disabled = true;
}