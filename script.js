const pages=[...document.querySelectorAll(".page")];
const prev=document.getElementById("prev"), nextGlobal=document.getElementById("nextGlobal");
const bar=document.getElementById("progressBar"), label=document.getElementById("pageLabel");
let current=0;

function showPage(i){
  if(i<0||i>=pages.length)return;
  pages[current].classList.remove("active");
  current=i;
  pages[current].classList.add("active");
  prev.disabled=current===0;
  nextGlobal.disabled=current===pages.length-1;
  nextGlobal.textContent=current===pages.length-1?"Finalizado →":"Siguiente →";
  const pct=((current+1)/pages.length)*100;
  bar.style.width=pct+"%";
  label.textContent=`${current+1} / ${pages.length}`;
}
document.querySelectorAll("[data-next]").forEach(b=>b.addEventListener("click",()=>showPage(current+1)));
prev.addEventListener("click",()=>showPage(current-1));
nextGlobal.addEventListener("click",()=>showPage(current+1));

document.querySelectorAll(".info-card").forEach(card=>card.addEventListener("click",()=>{
 const box=document.getElementById("cardInfo");
 box.innerHTML=`<strong>${card.dataset.title}</strong><p>${card.dataset.text}</p>`;
 box.classList.add("show");
}));
document.querySelectorAll(".protect-card").forEach(card=>card.addEventListener("click",()=>{
 const box=document.getElementById("protectInfo");
 box.innerHTML=`<strong>${card.dataset.title}</strong><p>${card.dataset.text}</p>`;
 box.classList.add("show");
}));

// ===== MODAL DE FACTORES =====
const modal=document.getElementById("factorModal");
const modalTitle=document.getElementById("modalTitle");
const modalText=document.getElementById("modalText");
const modalClose=document.getElementById("modalClose");

function openFactorModal(title,text){
  modalTitle.textContent=title;
  modalText.textContent=text;
  modal.classList.add("open");
  document.body.style.overflow="hidden";
}
function closeFactorModal(){
  modal.classList.remove("open");
  document.body.style.overflow="";
}
document.querySelectorAll(".info-card,.protect-card").forEach(card=>{
  card.addEventListener("click",()=>openFactorModal(card.dataset.title,card.dataset.text));
});
modalClose.addEventListener("click",closeFactorModal);
modal.addEventListener("click",e=>{if(e.target===modal)closeFactorModal();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeFactorModal();});

// ===== ¿QUÉ HARÍAS SI...? =====
const whatIfData=[
 ["¿Qué harías si identificas condiciones que aumentan la probabilidad de una situación de violencia o abuso?","Recordaría que son factores de riesgo, los atendería rigurosamente y evitaría asumir que necesariamente causarán un abuso.",["Los ignoraría porque siempre causan abuso.","Los atendería rigurosamente, recordando que tienen valor predictivo y no una función causal automática.","Concluiría que el abuso ocurrirá.","Solo los tendría en cuenta si aparecen en la familia."],1],
 ["¿Qué harías si un niño o niña está expuesto a contenido inapropiado para su edad en internet?","Fortalecería las medidas de protección digital: horarios de uso, revisión de contenidos y controles parentales.",["Permitiría cualquier contenido sin supervisión.","Establecería horarios, revisaría contenidos y utilizaría controles parentales.","Facilitaría interacciones con desconocidos.","Eliminaría toda comunicación familiar."],1],
 ["¿Qué harías si una comunidad presenta ausencia de comunicación y escasas redes de apoyo?","Reconocería estas condiciones como factores de riesgo social y favorecería la comunicación, el apoyo y la generación de redes.",["Las consideraría factores de protección.","Las ignoraría porque no tienen relación con el contexto social.","Reconocería el riesgo y fortalecería comunicación, apoyo y redes.","Aumentaría el aislamiento."],2],
 ["¿Qué harías si en un hogar se favorecen la comunicación, la confianza y los límites?","Reconocería estas condiciones como factores de protección familiar.",["Las consideraría factores de riesgo familiar.","Las consideraría factores de protección familiar.","Las consideraría factores de riesgo cultural.","Las ignoraría."],1],
 ["¿Qué harías si una institución no cuenta con normatividad en materia de prevención?","Reconocería una condición de riesgo institucional y la importancia de implementar normas y protocolos de prevención.",["La consideraría un factor de protección.","La ignoraría.","La reconocería como factor de riesgo institucional y fortalecería la prevención.","La consideraría únicamente un factor individual."],2],
 ["¿Qué harías si se utiliza el castigo físico como medida correctiva porque es una creencia socialmente aceptada?","Reconocería el factor de riesgo cultural y promovería una educación basada en el amor, el diálogo y la identificación de consecuencias.",["Lo consideraría una medida de protección.","Lo mantendría porque es culturalmente aceptado.","Reconocería el riesgo y promovería diálogo, amor, consecuencias y derechos de los niños.","Evitaría hablar del tema."],2],
];

const whatIf=document.getElementById("whatIf");
const whatIfResult=document.getElementById("whatIfResult");
const whatIfNext=document.getElementById("whatIfNext");
let whatIfScore=0, whatIfAnswered=0;

whatIfData.forEach((item,i)=>{
 const box=document.createElement("article");
 box.className="whatif-card";
 box.innerHTML=`<div class="whatif-label">SITUACIÓN ${i+1} DE 6</div><h3>${item[0]}</h3><p class="whatif-answer">${item[1]}</p><div class="whatif-options">${item[2].map((o,j)=>`<button class="whatif-option" data-q="${i}" data-a="${j}">${String.fromCharCode(65+j)}. ${o}</button>`).join("")}</div><div class="whatif-feedback" id="wf${i}"></div>`;
 whatIf.appendChild(box);
});

whatIf.addEventListener("click",e=>{
 if(!e.target.classList.contains("whatif-option")) return;
 const q=+e.target.dataset.q, a=+e.target.dataset.a;
 const parent=e.target.closest(".whatif-card");
 if(parent.dataset.done) return;
 parent.dataset.done="1";
 parent.querySelectorAll(".whatif-option").forEach(b=>b.disabled=true);
 const feedback=document.getElementById("wf"+q);
 if(a===whatIfData[q][3]){
   e.target.classList.add("correct"); feedback.textContent="✓ Correcto.";
   whatIfScore++;
 }else{
   e.target.classList.add("wrong");
   parent.querySelectorAll(".whatif-option")[whatIfData[q][3]].classList.add("correct");
   feedback.textContent="✗ Revisa la respuesta correcta.";
 }
 feedback.classList.add("show");
 whatIfAnswered++;
 if(whatIfAnswered===whatIfData.length){
   whatIfResult.textContent=`Resultado de la actividad: ${whatIfScore}/6 respuestas correctas.`;
   whatIfResult.classList.add("show");
   whatIfNext.classList.remove("hidden");
 }
});

// ===== EVALUACIÓN =====
const quizData=[
 ["¿Qué son los factores de riesgo?",["Condiciones que aumentan la probabilidad de una situación de violencia o abuso.","Situaciones que siempre causan un abuso.","Normas exclusivamente institucionales.","Condiciones que eliminan el riesgo."],0],
 ["¿Por qué deben atenderse rigurosamente los factores de riesgo?",["Porque tienen una función causal directa.","Porque tienen un valor predictivo.","Porque significan que el abuso ocurrirá.","Porque solo aparecen en la familia."],1],
 ["¿Cuál es un factor de riesgo en el contexto digital?",["Uso de controles parentales.","Establecer horarios de uso.","Interacciones inapropiadas con personas desconocidas.","Revisión del contenido."],2],
 ["¿Cuál es un factor de protección familiar?",["Hogares hacinados.","Problemas económicos.","Comunicación, confianza y límites.","Ausencia de redes de apoyo."],2],
 ["¿Cuál es un factor de riesgo institucional?",["Implementación de protocolos.","Espacios físicos apropiados.","Ausencia de normatividad en prevención.","Cuidado del entorno."],2],
 ["¿Cuál es un factor de protección cultural?",["Castigo físico como medida correctiva.","Reconocer a los niños como propiedad de los adultos.","Educación basada en el amor, diálogo y promoción de derechos.","Evitar el diálogo."],2],
 ["¿Cuál es un factor de protección digital?",["Permitir cualquier contenido.","No establecer límites.","Horarios, revisión de contenidos y controles parentales.","Interactuar con desconocidos."],2],
 ["¿Cuál es un factor de protección social?",["Comunidades desorganizadas.","Escasas redes de apoyo.","Generación de redes y relaciones igualitarias.","Ausencia de comunicación."],2],
 ["¿Cuál corresponde a un factor de riesgo individual?",["Autoestima y seguridad.","Limitadas habilidades sociales.","Vínculos seguros.","Expresividad."],1],
 ["Los factores de protección contribuyen a:",["Aumentar las posibilidades de violencia.","Reducir las posibilidades de situaciones violentas que atenten contra la dignidad e integridad.","Eliminar todas las dificultades automáticamente.","Sustituir las responsabilidades institucionales."],1]
];
const quiz=document.getElementById("quiz");
quizData.forEach((q,i)=>{
 const div=document.createElement("div");div.className="question";
 div.innerHTML=`<h3>${i+1}. ${q[0]}</h3>`+q[1].map((o,j)=>`<label class="option"><input type="radio" name="q${i}" value="${j}"> ${o}</label>`).join("");
 quiz.appendChild(div);
});
document.getElementById("finishQuiz").addEventListener("click",()=>{
 let score=0,answered=0;
 quizData.forEach((q,i)=>{const x=document.querySelector(`input[name="q${i}"]:checked`);if(x){answered++;if(+x.value===q[2])score++;}});
 const result=document.getElementById("result");
 if(answered<quizData.length){result.className="result show";result.textContent=`Aún faltan ${quizData.length-answered} pregunta(s) por responder.`;return;}
 const pct=Math.round(score/quizData.length*100);
 result.className="result show";
 result.textContent=`Resultado: ${score}/${quizData.length} · ${pct}%. ${pct>=70?"¡Evaluación aprobada! Puedes continuar.":"Te recomendamos revisar nuevamente el contenido antes de continuar."}`;
 if(pct>=70){setTimeout(()=>showPage(current+1),900);}
});
