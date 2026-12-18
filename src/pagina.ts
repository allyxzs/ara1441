export const PAGE = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 1441 — Cosmic Distance Ladder</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;background:#070d1d;color:#eaf2ff}
.wrap{max-width:1180px;margin:auto;padding:22px}
header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between}
h1{font-size:clamp(28px,5vw,46px);margin:4px 0}.accent{color:#93c5fd}
.pills{display:flex;gap:8px;flex-wrap:wrap}
button{border:1px solid #93c5fd;background:#12203d;color:#eaf2ff;border-radius:999px;padding:9px 16px;cursor:pointer}
button.on{background:#93c5fd;color:#081426;font-weight:700}
.layout{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(280px,1fr);gap:18px;margin-top:18px}
@media(max-width:840px){.layout{grid-template-columns:1fr}}
.panel{background:rgba(18,32,61,.72);backdrop-filter:blur(14px);border:1px solid #2e4a7a;border-radius:24px;padding:18px}
.rung{display:block;width:min(100%,640px);text-align:left;border-radius:20px;padding:18px;margin:12px 0;font-size:18px}
.rung small{display:block;opacity:.8;font-size:13px;margin-top:4px}
.r2{margin-left:8%}.r3{margin-left:16%}.r4{margin-left:24%}
@media(max-width:640px){.r2,.r3,.r4{margin-left:0}}
label{display:flex;flex-direction:column;gap:6px;margin:12px 0;color:#c7d8f5;font-size:14px}
input{background:#0a1428;color:#fff;border:1px solid #2e4a7a;border-radius:12px;padding:11px}
.big{font-size:clamp(30px,6vw,52px);font-weight:800;color:#93c5fd;overflow-wrap:anywhere}
.meta{color:#c7d8f5;font-size:14px;line-height:1.6}
</style></head><body><div class="wrap">
<header><div><div class="accent">ARA 1441 · 127.0.0.1:14410</div><h1 data-i="title"></h1><div data-i="sub"></div></div>
<nav class="pills" id="langs"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<div class="layout">
<section class="panel"><h2 data-i="climb"></h2>
<button class="rung" data-method="parallax"><span data-i="rung1"></span><small data-i="rung1d"></small></button>
<button class="rung r2" data-method="cepheid"><span data-i="rung2"></span><small data-i="rung2d"></small></button>
<button class="rung r3" data-method="type-ia"><span data-i="rung3"></span><small data-i="rung3d"></small></button>
<button class="rung r4" data-method="hubble"><span data-i="rung4"></span><small data-i="rung4d"></small></button>
<p class="meta" data-i="note"></p></section>
<aside class="panel"><h2 id="methodName"></h2>
<label id="f-parallax"><span data-i="parallax"></span><input id="parallax_mas" type="number" step="any" value="100"></label>
<label id="f-period"><span data-i="period"></span><input id="period_days" type="number" step="any" value="30"></label>
<label id="f-mag"><span data-i="appmag"></span><input id="apparent_mag" type="number" step="any" value="24"></label>
<label id="f-vel"><span data-i="velocity"></span><input id="velocity_km_s" type="number" step="any" value="7000"></label>
<button id="go" class="on" data-i="compute"></button>
<div class="big" id="result">–</div>
<div class="meta" id="detail"></div><p class="meta" id="msg"></p></aside>
</div>
<footer class="panel meta" style="margin-top:18px" data-i="limits"></footer>
</div><script>
const I18N={
en:{
"title":"Cosmic Distance Ladder","sub":"From parallax to standard candles, rung by rung","climb":"Climb the rungs","rung1":"1 · Parallax","rung1d":"Geometry for nearby stars (< 1 kpc)","rung2":"2 · Cepheid variables","rung2d":"Period–luminosity in nearby galaxies","rung3":"3 · Type Ia supernovae","rung3d":"Standard candles across the universe","rung4":"4 · Hubble flow","rung4d":"Recession velocity at large scales","note":"Each rung calibrates the next: that chain is the distance ladder.","parallax":"Parallax (milliarcsec)","period":"Cepheid period (days)","appmag":"Apparent magnitude","velocity":"Recession velocity (km/s)","compute":"Compute distance","result":"Mpc","limits":"Teaching approximations: the Cepheid fit, M = −19.3 for Type Ia and H₀ = 70 km/s/Mpc are rounded; professional distances carry error bars and extinction corrections.","error":"Could not compute: check the inputs.","ly":"light-years","pc":"parsecs"
},
pt:{
"title":"Escada de Distâncias Cósmicas","sub":"Da paralaxe às velas padrão, degrau por degrau","climb":"Suba os degraus","rung1":"1 · Paralaxe","rung1d":"Geometria para estrelas próximas (< 1 kpc)","rung2":"2 · Variáveis Cefeidas","rung2d":"Período–luminosidade em galáxias próximas","rung3":"3 · Supernovas tipo Ia","rung3d":"Velas padrão pelo universo","rung4":"4 · Fluxo de Hubble","rung4d":"Velocidade de recessão em grandes escalas","note":"Cada degrau calibra o próximo: essa cadeia é a escada de distâncias.","parallax":"Paralaxe (milissegundo de arco)","period":"Período da Cefeida (dias)","appmag":"Magnitude aparente","velocity":"Velocidade de recessão (km/s)","compute":"Calcular distância","result":"Mpc","limits":"Aproximações didáticas: o ajuste das Cefeidas, M = −19,3 para tipo Ia e H₀ = 70 km/s/Mpc são arredondados; distâncias profissionais têm barras de erro e correção de extinção.","error":"Não foi possível calcular: confira os valores.","ly":"anos-luz","pc":"parsecs"
},
es:{
"title":"Escalera de Distancias Cósmicas","sub":"Del paralaje a las velas estándar, peldaño a peldaño","climb":"Sube los peldaños","rung1":"1 · Paralaje","rung1d":"Geometría para estrellas cercanas (< 1 kpc)","rung2":"2 · Variables Cefeidas","rung2d":"Período–luminosidad en galaxias cercanas","rung3":"3 · Supernovas tipo Ia","rung3d":"Velas estándar por el universo","rung4":"4 · Flujo de Hubble","rung4d":"Velocidad de recesión a gran escala","note":"Cada peldaño calibra el siguiente: esa cadena es la escalera de distancias.","parallax":"Paralaje (milisegundo de arco)","period":"Período de la Cefeida (días)","appmag":"Magnitud aparente","velocity":"Velocidad de recesión (km/s)","compute":"Calcular distancia","result":"Mpc","limits":"Aproximaciones didácticas: el ajuste de Cefeidas, M = −19,3 para tipo Ia y H₀ = 70 km/s/Mpc son redondeados; las distancias profesionales llevan barras de error y corrección de extinción.","error":"No se pudo calcular: revisa los valores.","ly":"años luz","pc":"parsecs"
}};
let lang=localStorage.getItem("ara1441-lang")||"en"; if(!I18N[lang])lang="en";
let method="parallax";
const FIELDS={parallax:["f-parallax"],cepheid:["f-period","f-mag"],"type-ia":["f-mag"],hubble:["f-vel"]};
const NAMES={parallax:"rung1",cepheid:"rung2","type-ia":"rung3",hubble:"rung4"};
function t(k){return I18N[lang][k]||k}
function apply(){document.documentElement.lang=lang==="pt"?"pt-BR":lang;
 document.querySelectorAll("[data-i]").forEach(e=>e.textContent=t(e.dataset.i));
 document.querySelectorAll("#langs button").forEach(b=>b.classList.toggle("on",b.dataset.lang===lang));
 document.querySelectorAll(".rung").forEach(b=>b.classList.toggle("on",b.dataset.method===method));
 ["f-parallax","f-period","f-mag","f-vel"].forEach(id=>document.getElementById(id).style.display=FIELDS[method].includes(id)?"flex":"none");
 document.getElementById("methodName").textContent=t(NAMES[method]);}
async function compute(){const body={method};
 ["parallax_mas","period_days","apparent_mag","velocity_km_s"].forEach(k=>body[k]=+document.getElementById(k).value);
 try{const r=await fetch("/api/distance",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
 if(!r.ok)throw new Error(); const d=await r.json();
 document.getElementById("result").textContent=(d.megaparsecs>=0.001?d.megaparsecs.toFixed(3)+" "+t("result"):d.parsecs.toFixed(2)+" "+t("pc"));
 document.getElementById("detail").textContent=d.parsecs.toExponential(3)+" "+t("pc")+" · "+d.lightYears.toExponential(3)+" "+t("ly")+" · "+d.rung;
 document.getElementById("msg").textContent="";
 }catch(e){document.getElementById("msg").textContent=t("error")}}
document.querySelectorAll("#langs button").forEach(b=>b.onclick=()=>{lang=b.dataset.lang;localStorage.setItem("ara1441-lang",lang);apply();});
document.querySelectorAll(".rung").forEach(b=>b.onclick=()=>{method=b.dataset.method;apply();compute();});
document.getElementById("go").onclick=compute;
apply(); compute();
</script></body></html>
`;
