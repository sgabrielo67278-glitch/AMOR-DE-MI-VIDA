const carta = `Mi amor,

A veces el día a día pasa tan rápido que damos por sentado lo más importante, y no quería dejar que pasara un minuto más sin recordarte algo que, aunque intento demostrarte, merece ser puesto por escrito: eres el regalo más bonito que la vida me ha dado.

No te amo solo por los momentos increíbles, por las risas o por los planes perfectos. Te amo por la forma en que iluminas mi mundo cuando todo parece estar nublado, por la paz que siento con solo escuchar tu voz y por esa capacidad única que tienes de hacerme querer ser una mejor versión de mí mismo, simplemente para estar a tu altura.

Quiero que sepas que mi compromiso contigo es real y profundo. Cuando digo que "soy capaz de todo por ti", no es una frase hecha de película; es una promesa de que siempre tendrás un refugio en mis brazos. Soy capaz de aprender lo que sea necesario para hacerte feliz, de caminar a tu lado en tus días más difíciles y de ser el primero en celebrar tus victorias, por pequeñas que sean.

Me encanta cómo eres: tus manías, tus sueños, la forma en que ves el mundo. Todo en ti me confirma, una y otra vez, que estoy en el lugar correcto. Gracias por elegirme, por dejarme entrar en tu vida y por permitirme construir este camino junto a ti.

Eres mi prioridad, mi equipo y mi hogar. Te amo con todo lo que soy y con todo lo que tengo.

Siempre tuyo, Gabriel `;

let i = 0;
const speed = 30;

function escribir(){
  if(i < carta.length){
    document.getElementById("texto").innerHTML += carta.charAt(i) === "\n" ? "<br/>" : carta.charAt(i);
    i++;
    setTimeout(escribir, speed);
  }
}
escribir();
function toggleCarta() {
  const audio = document.getElementById("musicCarta");
  if (audio.paused) {
    audio.volume = 0.6;
    audio.play();
  } else {
    audio.pause();
  }
}