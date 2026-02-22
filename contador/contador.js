const inicio = new Date("2026-02-04T16:23:50");

setInterval(() => {
  const ahora = new Date();
  let diff = ahora - inicio;

  const dias = Math.floor(diff / (1000*60*60*24));
  const horas = Math.floor((diff / (1000*60*60)) % 24);
  const minutos = Math.floor((diff / (1000*60)) % 60);
  const segundos = Math.floor((diff / 1000) % 60);

  document.getElementById("tiempo").innerText =
    `${dias} días • ${horas}h ${minutos}m ${segundos}s 💖`;
}, 1000);