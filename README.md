<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
<title>Fox 5 - Mobile</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
<style>
:root {
--azul-escuro: #0b2c4d;
--azul-vibrante: #1e5fa3;
--dourado: #c9a14a;
--bg: #f0f2f5;
--white: #ffffff;
--sucesso: #28a745;
--terminal-bg: #1a1a1a;
}
/* Reset para Mobile */
* { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
body {
margin: 0; font-family: 'Inter', sans-serif; background: var(--bg); color: #333;
padding-bottom: 30px; line-height: 1.5;
}
header {
background: linear-gradient(135deg, var(--azul-escuro) 0%, #16406b 100%);
color: white; padding: 30px 15px 50px; text-align: center;
border-bottom: 4px solid var(--dourado);
}
header h1 { margin: 0; font-size: 1.8rem; }
header h1 span { color: var(--dourado); }
header p { opacity: 0.8; margin: 5px 0 0; font-size: 0.9rem; }
.container {
max-width: 1000px;
margin: -35px auto 0;
padding: 0 12px;
}
/* Grid que se adapta: 1 coluna no celular, 2+ no PC */
.dashboard {
display: grid;
grid-template-columns: repeat(auto-fit, minmax(100%, 1fr));
gap: 15px;
}
@media (min-width: 768px) {
.dashboard { grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); }
}
.card {
background: var(--white); border-radius: 12px; padding: 20px;
box-shadow: 0 4px 12px rgba(0,0,0,0.08);
}
.card h2 {
margin: 0 0 15px 0; font-size: 0.9rem; text-transform: uppercase;
letter-spacing: 1px; color: var(--azul-escuro); display: flex; align-items: center; gap: 8px;
}
.card h2::before { content: ''; width: 4px; height: 16px; background: var(--dourado); border-radius: 2px; }
/* Estilo para seleções no Mobile */
.grid-options { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.option-box {
background: #f8fafc; border: 1px solid #e2e8f0; padding: 14px 10px; border-radius: 10px;
display: flex; align-items: center; gap: 8px; cursor: pointer; font-size: 0.85rem;
justify-content: center; text-align: center;
}
input[type="radio"], input[type="checkbox"] { width: 18px; height: 18px; margin: 0; }
select {
width: 100%; padding: 14px; border-radius: 10px; border: 1px solid #cbd5e1;
background: #fff; font-size: 1rem; margin-bottom: 12px;
appearance: none; /* Remove seta padrão no iOS */
background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
background-repeat: no-repeat; background-position: right 10px center; background-size: 1em;
}
/* Botões Mobile-First */
.actions {
display: flex; flex-direction: column; gap: 10px; margin: 20px 0;
}
@media (min-width: 600px) {
.actions { flex-direction: row; }
}
button {
width: 100%; padding: 16px; border-radius: 12px; border: none; font-weight: 700;
cursor: pointer; display: flex; align-items: center; justify-content: center;
gap: 10px; font-size: 1rem;
}
.btn-gen { background: var(--azul-vibrante); color: white; }
.btn-copy { background: #6c757d; color: white; }
.btn-wa { background: #25d366; color: white; }
/* Terminal Output */
.output-container {
background: var(--terminal-bg); border-radius: 12px; padding: 15px;
margin-top: 10px;
}
textarea {
width: 100%; height: 220px; background: transparent; border: none;
color: #50fa7b; font-family: 'Courier New', monospace; font-size: 0.95rem;
resize: none; outline: none;
}
.label-area { font-size: 0.75rem; font-weight: 700; color: #64748b; margin-bottom: 4px; display: block; }
</style>
</head>
<body>
<header>
<h1>Painel <span>Fox 5</span></h1>
<p>Operação RioMar</p>
</header>
<div class="container">
<div class="dashboard">
<div class="card">
<h2>Turno</h2>
<div class="grid-options">
<label class="option-box">
<input type="radio" name="turno" value="Manhã" onchange="salvarDados()"> Manhã
</label>
<label class="option-box">
<input type="radio" name="turno" value="Tarde" onchange="salvarDados()"> Tarde
</label>
</div>
</div>
<div class="card">
<h2>Folgas</h2>
<div class="grid-options" id="folgasGrid"></div>
</div>
<div class="card">
<h2>Áreas</h2>
<span class="label-area">ÁREA 01</span>
<select id="area1" onchange="atualizarSelects(); salvarDados()"></select>
<span class="label-area">ÁREA 02</span>
<select id="area2" onchange="atualizarSelects(); salvarDados()"></select>
<span class="label-area">ÁREA 03</span>
<select id="area3" onchange="atualizarSelects(); salvarDados()"></select>
</div>
<div class="card">
<h2>Suporte</h2>
<label class="option-box" style="margin-bottom: 12px; width: 100%;">
<input type="checkbox" id="temSuporte" onchange="toggleSuporte()"> Ativar Suporte
</label>
<select id="suporte" disabled onchange="salvarDados()"></select>
</div>
</div>
<div class="actions">
<button class="btn-gen" onclick="gerarEscala()">⚙️ GERAR ESCALA</button>
<button class="btn-copy" id="btnCopiar" onclick="copiarTexto()">📋 COPIAR</button>
<button class="btn-wa" onclick="enviarWhatsApp()">📱 WHATSAPP</button>
</div>
<div class="output-container">
<textarea id="saida" readonly placeholder="A escala aparecerá aqui..."></textarea>
</div>
</div>
<script>
// [O MESMO SCRIPT DA VERSÃO ANTERIOR CONTINUA AQUI]
// (Mantive a lógica de memória e validação inteligente)
const colaboradores = ["Inácio", "Daniela", "Bruno", "Fagno", "Reinaldo", "Ermano", "Cesinha", "Emerson"];
const carrinhoOpcoes = ["Marcos", "Willians"];
function init() {
const grid = document.getElementById('folgasGrid');
colaboradores.forEach(c => {
grid.innerHTML += `
<label class="option-box">
<input type="checkbox" value="${c}" class="folga-check" onchange="atualizarSelects(); salvarDados()"> ${c}
</label>
`;
});
carregarDados();
atualizarSelects();
}
function atualizarSelects() {
const folgas = [...document.querySelectorAll('.folga-check:checked')].map(f => f.value);
const ids = ["area1", "area2", "area3", "suporte"];
const selecionadosAtualmente = ids.map(id => document.getElementById(id).value);
ids.forEach(id => {
const select = document.getElementById(id);
const valorAntes = select.value;
select.innerHTML = `<option value="">-- Escolher --</option>`;
colaboradores.forEach(nome => {
const ocupadoEmOutro = selecionadosAtualmente.includes(nome) && valorAntes !== nome;
if (!folgas.includes(nome) && !ocupadoEmOutro) {
const opt = document.createElement('option');
opt.value = nome; opt.textContent = nome;
if(nome === valorAntes) opt.selected = true;
select.appendChild(opt);
}
});
});
}
function toggleSuporte() {
const check = document.getElementById('temSuporte');
const select = document.getElementById('suporte');
select.disabled = !check.checked;
if(!check.checked) select.value = "";
atualizarSelects();
salvarDados();
}
function salvarDados() {
const dados = {
turno: document.querySelector('input[name="turno"]:checked')?.value || "",
folgas: [...document.querySelectorAll('.folga-check:checked')].map(f => f.value),
area1: document.getElementById('area1').value,
area2: document.getElementById('area2').value,
area3: document.getElementById('area3').value,
temSuporte: document.getElementById('temSuporte').checked,
suporte: document.getElementById('suporte').value
};
localStorage.setItem('fox5_mobile_save', JSON.stringify(dados));
}
function carregarDados() {
const salvo = localStorage.getItem('fox5_mobile_save');
if (!salvo) return;
const dados = JSON.parse(salvo);
if(dados.turno) {
const rb = document.querySelector(`input[name="turno"][value="${dados.turno}"]`);
if(rb) rb.checked = true;
}
dados.folgas.forEach(nome => {
const cb = document.querySelector(`.folga-check[value="${nome}"]`);
if(cb) cb.checked = true;
});
document.getElementById('area1').value = dados.area1;
document.getElementById('area2').value = dados.area2;
document.getElementById('area3').value = dados.area3;
document.getElementById('temSuporte').checked = dados.temSuporte;
document.getElementById('suporte').disabled = !dados.temSuporte;
document.getElementById('suporte').value = dados.suporte;
}
function gerarEscala() {
const turno = document.querySelector('input[name="turno"]:checked')?.value;
const a1 = document.getElementById('area1').value;
const a2 = document.getElementById('area2').value;
const a3 = document.getElementById('area3').value;
if(!turno || !a1 || !a2 || !a3) {
alert("⚠️ Preencha turno e áreas!");
return;
}
const folgas = [...document.querySelectorAll('.folga-check:checked')].map(f => f.value).join(", ");
const sup = document.getElementById('temSuporte').checked ? document.getElementById('suporte').value : "";
let cIndex = parseInt(localStorage.getItem('c_count') || 0);
const carr = carrinhoOpcoes[cIndex % 2];
localStorage.setItem('c_count', cIndex + 1);
const msg = `📌 *DISTRIBUIÇÃO FOX 5*\n📅 Data: ${new Date().toLocaleDateString('pt-BR')}\n⏰ Turno: *${turno.toUpperCase()}*\n\n*Área 01:* ${a1}\n*Área 02:* ${a2}\n*Área 03:* ${a3}\n${sup ? `*Suporte:* ${sup}\n` : ""}*Carrinho/PF:* ${carr}\n\n🎫 *Tickets:* ${turno === "Manhã" ? "14h" : "19h"}\n\n*Folgas:* ${folgas || "None"}\n\nBom trabalho! 🚀`;
document.getElementById('saida').value = msg;
window.scrollTo(0, document.body.scrollHeight); // Rola para baixo no mobile
}
function copiarTexto() {
const texto = document.getElementById('saida');
if(!texto.value) return;
navigator.clipboard.writeText(texto.value);
const btn = document.getElementById('btnCopiar');
btn.textContent = "✅ COPIADO";
setTimeout(() => { btn.textContent = "📋 COPIAR"; }, 2000);
}
function enviarWhatsApp() {
const msg = document.getElementById('saida').value;
if(!msg) return;
window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`);
}
init();
</script>
</body>
</html>
