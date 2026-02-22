const slides = [
  { img: "../assents/f1-1.jpg", texto: "TE AMO MUCHO MI AMORCITO de ahora en adelante quieroformar muchos recuerdos de nosotros y asi poder continuar con esta hermosa historia que no tendra un fin ERES LO MEJOR QUE ME PUDO PASAR EN ESTA VIDA MI NIÑA HERMOSA" },
  { img: "../assents/f2.jpg", texto: "Este fue el primer dia que pudimos hablar mejor, reirnos y molestarnos para dias despues hablarte y ser por primera vez *Y este random* por si acaso ame tu naranjaaaaa amor " },
  { img: "../assents/f3.jpg", texto: "Tuve un acidente y empezamos a hablar mejor hasta el punto de tu primera visita a mi casa, luego mas visitas al cual me hiciste esos hermosos dibujos en mi yeso" },
 { img: "../assents/f4.jpg", texto: "Fui mejorando de mi accidente y hablar y jugar free fire contigo era la mejor parte de mis dias,salimos al cine donde ya no podia evitar verte con ojos de amor y luego me invitaste a la promocion de tu primo donde con ese vestido te veias tan hermosa  " },
  { img: "../assents/f5.jpg", texto: "Pasaban los dias, ya podiamos ir a clases los dos, empezamos atener mas cercania, mas y mas cuando menos lo esperabamos ya etsamos enamorados mutuamente y pude arriesgarme para darte un beso y desde ese dia soy feliz hasta el dia de hoy y juro que quiero estar a tu lado por e resto de mi vida" }
];

let i = 0;
function next(){
  i = (i + 1) % slides.length;
  document.getElementById("foto").src = slides[i].img;
  document.getElementById("texto").innerText = slides[i].texto;
}
function toggleHistoria() {
  const audio = document.getElementById("musicHistoria");
  if (audio.paused) {
    audio.volume = 0.6;
    audio.play();
  } else {
    audio.pause();
  }
}