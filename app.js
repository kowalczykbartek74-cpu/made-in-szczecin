var IMG={"logo": "img/logo.webp", "store": "img/store.webp", "jar": "img/jar.webp", "candy": "img/candy.webp", "mug": "img/mug.webp", "mugs": "img/mugs.webp", "pillow": "img/pillow.webp", "shirt": "img/shirt.webp", "fish": "img/fish.webp", "display": "img/display.webp"};var IMGS={"store": "img/store-600.webp 600w, img/store.webp 1000w", "mug": "img/mug-400.webp 400w, img/mug.webp 640w", "display": "img/display-480.webp 480w, img/display.webp 800w"};
var C0=[
{k:"paprykarz",n:"Paprykarz szczeciński",i:"jar",fit:1,d:"Klasyczny i pikantny, w słoikach 180 g i 360 g."},
{k:"zestawy",n:"Zestawy prezentowe",d:"Gotowe paczki na prezent: dla rodziny, znajomych z innych miast i gości z zagranicy."},
{k:"krowki",n:"Krówki",i:"candy",d:"Paprykrówki o smaku paprykarza oraz klasyczne krówki śmietankowe i kokosowe."},
{k:"pierniki",n:"Pierniki szczecińskie",d:"Kotwice, statki i marynarze – lukrowane ręcznie według przedwojennej receptury."},
{k:"czekolada",n:"Czekolada",d:"Mleczna, gorzka i z solą morską, w opakowaniu z gryfem."},
{k:"koszulki",n:"Koszulki",i:"shirt",d:"Koszulki z gryfem i szczecińskimi napisami, także w rozmiarach dziecięcych."},
{k:"poduszki",n:"Poduszki",i:"pillow",d:"Poduszki z logo sklepu, gryfem i Bramą Portową."},
{k:"kubki",n:"Kubki",i:"mug",d:"Kubki ze szczecińskim słowniczkiem, gryfem i paprykarzem."},
{k:"torby",n:"Torby",d:"Bawełniane torby na zakupy ze szczecińskimi motywami."},
{k:"magnesy",n:"Magnesy",d:"Mały Szczecin na lodówkę."},
{k:"breloczki",n:"Breloczki",d:"Breloki z gryfem, Bramą Portową i słoikiem paprykarza."},
{k:"rybki",n:"Rybki",i:"fish",d:"Drewniane rybki, zawieszki i żaglówka w morskim stylu."},
{k:"pocztowki",n:"Pocztówki",d:"Widoki Szczecina: Wały Chrobrego, Brama Portowa i zestaw ośmiu pocztówek."}
];
var P0=[
{id:"MIS-001",c:"paprykarz",n:"Paprykarz szczeciński Klasyk 360 g",p:18,i:"jar",fit:1,d:"Oryginalna receptura, słoik 360 g."},
{id:"MIS-002",c:"paprykarz",n:"Paprykarz szczeciński Klasyk 180 g",p:11,d:"Mniejszy słoik na próbę lub w podróż."},
{id:"MIS-003",c:"paprykarz",n:"Paprykarz szczeciński Pikantny 360 g",p:19,d:"Z dodatkiem ostrej papryki."},
{id:"MIS-028",c:"zestawy",n:"Paczka z portu",p:54,op:59,lo:59,d:"Paprykarz Klasyk 360 g, paprykrówki i pocztówka ze Szczecina w kartonowym pudełku."},
{id:"MIS-029",c:"zestawy",n:"Zestaw „Szmula i Many”",p:65,d:"Dwa kubki ze szczecińskim słowniczkiem – dla pary albo najlepszych znajomych."},
{id:"MIS-030",c:"zestawy",n:"Skrzynka Gryfa",p:119,d:"Dwa słoiki paprykarza, czekolada, brelok z gryfem i kubek w drewnianej skrzynce."},
{id:"MIS-031",c:"zestawy",n:"Słodki Szczecin",p:45,d:"Paprykrówki, krówki śmietankowe i trzy pierniki z kotwicą."},
{id:"MIS-004",c:"krowki",n:"Paprykrówki",p:12,i:"candy",d:"Krówki o smaku paprykarza, w czerwonych papierkach."},
{id:"MIS-005",c:"krowki",n:"Krówki śmietankowe",p:10,d:"Klasyczne, miękkie, w papierkach Made in Szczecin."},
{id:"MIS-006",c:"krowki",n:"Krówki kokosowe",p:10,d:"Z wiórkami kokosowymi."},
{id:"MIS-032",c:"pierniki",n:"Piernik „Kotwica”",p:9,d:"Lukrowany ręcznie, pakowany pojedynczo."},
{id:"MIS-033",c:"pierniki",n:"Piernik „Statek”",p:12,d:"Większy piernik w kształcie żaglowca."},
{id:"MIS-034",c:"pierniki",n:"Piernik „Marynarz”",p:12,d:"Marynarz w pasiastej koszulce."},
{id:"MIS-035",c:"pierniki",n:"Puszka 6 pierników",p:49,d:"Kotwice, statki i marynarze w metalowej puszce z gryfem."},
{id:"MIS-007",c:"czekolada",n:"Czekolada mleczna",p:16,d:"Tabliczka w opakowaniu z gryfem."},
{id:"MIS-008",c:"czekolada",n:"Czekolada gorzka",p:17,d:"Tabliczka w opakowaniu z gryfem."},
{id:"MIS-009",c:"czekolada",n:"Czekolada z solą morską",p:18,d:"Mleczna z odrobiną soli."},
{id:"MIS-010",vn:"Rozmiar",v:["S","M","L","XL","XXL"],c:"koszulki",n:"Koszulka „Oryginalny Paprykarz”",p:79,i:"shirt",d:"Czerwona koszulka z gryfem."},
{id:"MIS-011",vn:"Rozmiar",v:["S","M","L","XL","XXL"],c:"koszulki",n:"Koszulka Made in Szczecin",p:79,d:"Z logo sklepu."},
{id:"MIS-012",vn:"Rozmiar",v:["104","116","128","140","152"],c:"koszulki",n:"Koszulka dziecięca „Gryf”",p:59,d:"Mały gryf dla małego szczecinianina."},
{id:"MIS-013",c:"poduszki",n:"Poduszka Made in Szczecin",p:59,i:"pillow",d:"Poduszka z logo sklepu."},
{id:"MIS-014",c:"poduszki",n:"Poduszka „Gryf”",p:59,d:"Z gryfem szczecińskim."},
{id:"MIS-015",c:"poduszki",n:"Poduszka „Brama Portowa”",p:65,d:"Z rysunkiem Bramy Portowej."},
{id:"MIS-016",c:"kubki",n:"Kubek „Szczecińska szmula”",p:35,i:"mug",d:"Biały kubek z czarnym wnętrzem."},
{id:"MIS-036",c:"kubki",n:"Kubek „Szczeciński many”",p:35,d:"Para do szmuli. Biały kubek z czarnym wnętrzem."},
{id:"MIS-017",c:"kubki",n:"Kubek „Paprykarz”",p:35,i:"mugs",d:"Kubek z grafiką paprykarzową."},
{id:"MIS-018",c:"kubki",n:"Kubek z gryfem",p:35,d:"Biały kubek z gryfem."},
{id:"MIS-037",c:"torby",n:"Torba Made in Szczecin",p:39,d:"Bawełniana torba z logo sklepu."},
{id:"MIS-038",c:"torby",n:"Torba „Oryginalny Paprykarz”",p:39,d:"Czerwona torba z gryfem."},
{id:"MIS-039",c:"magnesy",n:"Magnes „Gryf”",p:15,d:"Herb miasta na lodówkę."},
{id:"MIS-040",c:"magnesy",n:"Magnes „Wały Chrobrego”",p:15,d:"Panorama Wałów od strony Odry."},
{id:"MIS-041",c:"magnesy",n:"Magnes „Słoik paprykarza”",p:15,d:"Mini słoik, który nie wyschnie."},
{id:"MIS-019",c:"breloczki",n:"Brelok „Gryf”",p:19,d:"Metalowy brelok z herbem miasta."},
{id:"MIS-020",c:"breloczki",n:"Brelok „Brama Portowa”",p:15,d:"Brelok z Bramą Portową."},
{id:"MIS-021",c:"breloczki",n:"Brelok „Paprykarz”",p:15,d:"Brelok w kształcie słoika."},
{id:"MIS-022",c:"rybki",n:"Rybki drewniane z siatką",p:18,i:"fish",d:"Zawieszki w morskim stylu."},
{id:"MIS-023",c:"rybki",n:"Rybka-listek",p:24,d:"Drewniana ozdoba na ścianę."},
{id:"MIS-024",c:"rybki",n:"Żaglówka drewniana",p:22,d:"Mała żaglówka w niebieskie pasy."},
{id:"MIS-025",c:"pocztowki",n:"Pocztówka „Wały Chrobrego”",p:4,d:"Widok na Wały Chrobrego."},
{id:"MIS-026",c:"pocztowki",n:"Pocztówka „Brama Portowa”",p:4,d:"Widok na Bramę Portową."},
{id:"MIS-027",c:"pocztowki",n:"Zestaw 8 pocztówek",p:29,d:"Osiem widoków Szczecina."}
];

/* ---------- ikony liniowe kategorii (64x64) ---------- */
var ICONS={
jar:{n:"Słoik",s:'<rect x="21" y="8" width="22" height="8" rx="2"/><path d="M20 16h24a3 3 0 0 1 3 3v32a5 5 0 0 1-5 5H22a5 5 0 0 1-5-5V19a3 3 0 0 1 3-3z"/><path d="M17 27h30M17 45h30"/><path d="M27 36h10"/>'},
gift:{n:"Prezent",s:'<rect x="12" y="27" width="40" height="27" rx="2"/><rect x="9" y="19" width="46" height="8" rx="2"/><path d="M32 19v35"/><path d="M32 19c-3-6-13-9-13-3 0 3 5 3 13 3z"/><path d="M32 19c3-6 13-9 13-3 0 3-5 3-13 3z"/>'},
candy:{n:"Cukierek",s:'<rect x="20" y="22" width="24" height="20" rx="5"/><path d="M20 27l-11-6v22l11-6"/><path d="M44 27l11-6v22l-11-6"/><path d="M27 32h10"/>'},
anchor:{n:"Kotwica",s:'<circle cx="32" cy="12" r="5"/><path d="M32 17v38"/><path d="M23 25h18"/><path d="M13 37c0 10 9 18 19 18s19-8 19-18"/><path d="M9 41l4-5 5 4"/><path d="M55 41l-4-5-5 4"/>'},
ship:{n:"Żaglówka",s:'<path d="M32 8v36"/><path d="M35 12l15 28H35z"/><path d="M29 18L15 40h14z"/><path d="M8 46h48l-6 9H14z"/>'},
chocolate:{n:"Czekolada",s:'<rect x="17" y="9" width="30" height="46" rx="3"/><path d="M17 24h30M17 39h30M32 9v46"/>'},
tshirt:{n:"Koszulka",s:'<path d="M24 11l-13 6-6 13 9 4 3-5v26h30V29l3 5 9-4-6-13-13-6c-1 4-4 7-8 7s-7-3-8-7z"/>'},
sweater:{n:"Bluza",s:'<path d="M24 11l-13 6-5 33h9l3-22v28h28V28l3 22h9l-5-33-13-6c-1 4-4 7-8 7s-7-3-8-7z"/><path d="M26 41h12"/>'},
socks:{n:"Skarpety",s:'<path d="M20 8h14v25l11 9c3 3 1 9-4 9-2 0-3-1-4-2L21 38c-1-1-1-2-1-4z"/><path d="M20 15h14"/>'},
pillow:{n:"Poduszka",s:'<path d="M13 15c7-3 31-3 38 0 3 7 3 27 0 34-7 3-31 3-38 0-3-7-3-27 0-34z"/><path d="M32 40c-6-4-9-7-9-10a4.5 4.5 0 0 1 9-2 4.5 4.5 0 0 1 9 2c0 3-3 6-9 10z"/>'},
mug:{n:"Kubek",s:'<path d="M13 21h30v24a9 9 0 0 1-9 9H22a9 9 0 0 1-9-9z"/><path d="M43 27h4a6 6 0 0 1 0 12h-4"/><path d="M22 8c-2 3 2 5 0 8M30 8c-2 3 2 5 0 8"/>'},
bag:{n:"Torba",s:'<path d="M13 23h38l-3 32H16z"/><path d="M24 23v-5a8 8 0 0 1 16 0v5"/>'},
magnet:{n:"Magnes",s:'<path d="M17 10h10v23a5 5 0 0 0 10 0V10h10v23a15 15 0 0 1-30 0z"/><path d="M17 19h10M37 19h10"/>'},
keychain:{n:"Brelok",s:'<circle cx="21" cy="17" r="9"/><path d="M27 24l5 5"/><rect x="29" y="28" width="23" height="25" rx="6"/><circle cx="40.5" cy="36" r="2.5"/>'},
fish:{n:"Ryba",s:'<path d="M7 32c7-11 23-14 35-6l11-8v28l-11-8c-12 8-28 5-35-6z"/><circle cx="19" cy="30" r="2"/><path d="M29 25c2 4 2 10 0 14"/>'},
postcard:{n:"Pocztówka",s:'<rect x="7" y="15" width="50" height="34" rx="3"/><path d="M33 20v24"/><rect x="41" y="20" width="11" height="12" rx="1"/><path d="M12 26h15M12 32h15M12 38h10"/>'},
book:{n:"Książka",s:'<path d="M10 14c8-2 16-1 22 4v36c-6-5-14-6-22-4z"/><path d="M54 14c-8-2-16-1-22 4v36c6-5 14-6 22-4z"/>'},
bottle:{n:"Butelka",s:'<path d="M27 8h10v10l4 6v28a4 4 0 0 1-4 4H27a4 4 0 0 1-4-4V24l4-6z"/><path d="M23 33h18"/>'},
crane:{n:"Dźwig portowy",s:'<path d="M15 56V14h8v42"/><path d="M15 14h36l-7 7"/><path d="M44 14v17"/><rect x="39" y="31" width="10" height="7" rx="1"/><path d="M8 56h48"/><path d="M15 26l8 8M23 26l-8 8"/>'},
heart:{n:"Serce",s:'<path d="M32 52C16 41 9 33 9 24a11 11 0 0 1 23-5 11 11 0 0 1 23 5c0 9-7 17-23 28z"/>'},
star:{n:"Gwiazda",s:'<path d="M32 8l7 15 16 2-12 11 3 16-14-8-14 8 3-16L9 25l16-2z"/>'},
box:{n:"Paczka",s:'<path d="M10 20l22-10 22 10v26L32 56 10 46z"/><path d="M10 20l22 10 22-10M32 30v26"/>'}
};
var DEF_IC={paprykarz:"jar",zestawy:"gift",krowki:"candy",pierniki:"anchor",czekolada:"chocolate",koszulki:"tshirt",poduszki:"pillow",kubki:"mug",torby:"bag",magnesy:"magnet",breloczki:"keychain",rybki:"fish",pocztowki:"postcard",skarpety:"socks",bluzy:"sweater"};
function icoKey(c){return c&&c.ic&&ICONS[c.ic]?c.ic:(c&&DEF_IC[c.k])||"box"}
function icon(k,cls){var s=(ICONS[k]||ICONS.box).s.replace(/<(path|rect|circle)/g,'<$1 pathLength="1"');return '<svg class="ico'+(cls?' '+cls:'')+'" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+s+'</svg>'}

/* ---------- ikony interfejsu (24x24) ---------- */
var UI={
search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
bag:'<path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
x:'<path d="M6 6l12 12M18 6 6 18"/>',
down:'<path d="m6 9 6 6 6-6"/>',
left:'<path d="m15 6-6 6 6 6"/>',
right:'<path d="m9 6 6 6-6 6"/>',
truck:'<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.6"/><circle cx="17" cy="17.5" r="1.6"/>',
store:'<path d="M4 10V20h16V10"/><path d="M3 10l2-6h14l2 6"/><path d="M3 10c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3"/><path d="M10 20v-5h4v5"/>',
back:'<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-4"/>',
copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
star:'<path d="m12 3 2.6 5.5 6 .8-4.4 4.1 1.1 5.9L12 16.5l-5.3 2.8 1.1-5.9L3.4 9.3l6-.8z"/>',
check:'<path d="m5 12 5 5 9-10"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
minus:'<path d="M5 12h14"/>',
image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',
grid:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
home:'<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>',
list:'<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
download:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
logout:'<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>',
up:'<path d="m6 15 6-6 6 6"/>',
drag:'<circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/>'
};
function ui(k,cls){return '<svg class="ui'+(cls?' '+cls:'')+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+UI[k]+'</svg>'}

/* ---------- podstawy ---------- */
var FREE=149;
var SHIP=[{k:"paczkomat",n:"Paczkomat InPost",p:14.99,free:1,t:"1–2 dni robocze"},{k:"kurier",n:"Kurier",p:19.99,free:1,t:"1–2 dni robocze"},{k:"odbior",n:"Odbiór osobisty, ul. Sienna 11",p:0,t:"zwykle tego samego dnia"}];
var PAYS=[{k:"blik",n:"BLIK"},{k:"p24",n:"Szybki przelew / karta"},{k:"przelew",n:"Przelew tradycyjny"},{k:"sklep",n:"Płatność w sklepie przy odbiorze",only:"odbior"}];
var SHOP0={firm:"",nip:"",street:"ul. Sienna 11",pc:"",city:"Szczecin",email:"",phone:"",hours:"",fb:"",ig:"",bank:"",free:149,pk:14.99,ku:19.99};
function mergeShop(x){var s=JSON.parse(JSON.stringify(SHOP0));if(x&&typeof x==="object")Object.keys(SHOP0).forEach(function(k){if(x[k]!=null)s[k]=x[k]});return s}
var SHOP=mergeShop(null);try{SHOP=mergeShop(JSON.parse(localStorage.getItem("mis_shop")||"null"))}catch(e){}
function applyShop(){FREE=+SHOP.free>0?+SHOP.free:0;SHIP[0].p=+SHOP.pk||0;SHIP[1].p=+SHOP.ku||0;SHIP[2].n="Odbiór osobisty, "+(SHOP.street||"w sklepie")}
applyShop();
var $=function(i){return document.getElementById(i)};
/* ---------- adresy stron ---------- */
var PATHMODE=!!document.querySelector('meta[name="mis-paths"]');
function slugify(s){return norm(s).replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")}
var PG={onas:"o-nas"},PGR={"o-nas":"onas"};
function k2p(k){k=k||"";var q="",i=k.indexOf("?");if(i>-1){q=k.slice(i);k=k.slice(0,i)}if(!k)return "/";
if(k.indexOf("p-")===0){var x=prod(k.slice(2));return "/produkt/"+k.slice(2).toLowerCase()+(x?"-"+slugify(x.n):"")}
if(k.indexOf("blog-")===0)return "/blog/"+k.slice(5);
if(k.indexOf("zamowienie-")===0)return "/zamowienie/"+k.slice(11);
if(cat(k))return "/kategoria/"+k+q;
if(PG[k])return "/"+PG[k];
if(["produkty","blog","konto","panel","kasa","szukaj","ulubione"].indexOf(k)>-1||INFO.hasOwnProperty(k))return "/"+k+(k==="szukaj"||k==="produkty"?q:"");
return "/#"+k}
function p2k(path,search){var s=decodeURIComponent(path||"/").replace(/^\/+|\/+$/g,""),m;if(!s||s==="index.html"||s==="index")return "";
if((m=s.match(/^produkt\/([a-z]+-\d+)/i)))return "p-"+m[1].toUpperCase();
if((m=s.match(/^kategoria\/([^\/]+)$/)))return m[1]+(search&&search.length>1?search:"");
if((m=s.match(/^blog\/([^\/]+)$/)))return "blog-"+m[1];
if((m=s.match(/^zamowienie\/([^\/]+)$/)))return "zamowienie-"+m[1];
return (PGR[s]||s)+((s==="szukaj"||s==="produkty")&&search&&search.length>1?search:"")}
function rKey(){var h=location.hash.slice(1);if(h||!PATHMODE)return decodeURIComponent(h);return p2k(location.pathname,location.search)}
function navTo(k,rep){if(PATHMODE){history[rep?"replaceState":"pushState"](null,"",k2p(k));route()}else if(rep){history.replaceState(null,"","#"+k);route()}else location.hash=k}
function hrefKey(a){if(a.dataset.k!=null)return a.dataset.k;var h=a.getAttribute("href")||"";return h.charAt(0)==="#"?decodeURIComponent(h.slice(1)):null}
function fixA(a){if(a.classList.contains("skip"))return;var k=decodeURIComponent(a.getAttribute("href").slice(1));a.dataset.k=k;a.setAttribute("href",k2p(k))}
function fixLinks(r){if(!PATHMODE||!r||r.nodeType!==1)return;if(r.matches('a[href^="#"]'))fixA(r);Array.prototype.forEach.call(r.querySelectorAll('a[href^="#"]'),fixA)}
if(PATHMODE&&"MutationObserver" in window)new MutationObserver(function(ms){ms.forEach(function(m){Array.prototype.forEach.call(m.addedNodes,fixLinks)})}).observe(document.body,{childList:true,subtree:true});
function clone(o){return o==null?o:JSON.parse(JSON.stringify(o))}
function zl(v){v=Math.round(v*100)/100;return (v%1?v.toFixed(2).replace(".",","):v)+" zł"}
function dec(v){return v==null||v===""?"":String(v).replace(".",",")}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function norm(s){return String(s||"").toLowerCase().replace(/ł/g,"l").normalize("NFD").replace(/[̀-ͯ]/g,"")}
function plural(n,a,b,c){var d=n%10,h=n%100;return n===1?a:(d>=2&&d<=4&&(h<12||h>14))?b:c}
function nProd(n){return n+" "+plural(n,"produkt","produkty","produktów")}
function idn(id){return parseInt(String(id).replace(/\D/g,""),10)||0}
var RM=!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches);
var HOVER=!!(window.matchMedia&&matchMedia("(hover: hover) and (pointer: fine)").matches);
C0.forEach(function(c,i){c.o=i*10});P0.forEach(function(p,i){p.o=i*10});
var DEF_MENU=["zestawy","paprykarz","pierniki","koszulki","kubki"];
var DEF_SN={zestawy:"Zestawy",paprykarz:"Paprykarz",pierniki:"Pierniki"};
function sname(c){return c.sn||DEF_SN[c.k]||c.n}
function inMenu(c){return c.m!=null?!!c.m:DEF_MENU.indexOf(c.k)>-1}

/* ---------- strona główna: ustawienia ---------- */
var HOME0={top:"Darmowa dostawa od 149 zł. Zamówienie odbierzesz też w sklepie przy ul. Siennej 11.",
hero:{k:"Sklep z pamiątkami przy ul. Siennej 11",t:"Smaki i pamiątki Made in Szczecin",d:"Paprykarz, paprykrówki, pierniki, kubki i drobiazgi z gryfem. Na prezent i dla siebie.",b1:"Zobacz produkty",l1:"produkty",b2:"Zestawy na prezent",l2:"zestawy",il:"store",ir:"mug"},
tiles:[{t:"Prezenty na święta",d:"Gotowe zestawy i upominki ze Szczecina",b:"Zobacz zestawy",l:"zestawy",im:null},{t:"Koszulki z gryfem",d:"Także w rozmiarach dziecięcych",b:"Zobacz koszulki",l:"koszulki",im:null},{t:"Morskie pamiątki",d:"Drewniane rybki, zawieszki i żaglówka",b:"Zobacz rybki",l:"rybki",im:null}],
sp:{on:true,pid:"MIS-001",k:"Polecamy",t:"Paprykarz szczeciński Klasyk",d:"Słoik, który zna każdy szczecinianin. Receptura narodziła się w 1965 roku na dalekomorskich połowach. Zabierz kawałek tej historii do domu.",b:"Zobacz smaki",l:"paprykarz",im:null},
feat:true,news:true};
function mergeHome(x){var h=clone(HOME0);if(!x||typeof x!=="object")return h;
["top","feat","news"].forEach(function(k){if(x[k]!=null)h[k]=x[k]});
if(x.hero)Object.assign(h.hero,x.hero);if(x.sp)Object.assign(h.sp,x.sp);
if(Array.isArray(x.tiles))x.tiles.slice(0,3).forEach(function(t,i){Object.assign(h.tiles[i],t)});
return h}
var HOME=clone(HOME0);try{HOME=mergeHome(JSON.parse(localStorage.getItem("mis_home")||"null"))}catch(e){}
function imgOf(v){if(!v)return null;if(typeof v==="string")return IMG[v]||null;return imgSrc(v)}
function lnk(l){return "#"+(l||"produkty")}

/* ---------- katalog: tryb lokalny lub wspólna baza ---------- */
var C=[],P=[],MODE="local",DBX=null,ASSETS=null,DL=null,canW=true,dbEmpty=false,dbNote="";
function loadLocal(){try{var x=JSON.parse(localStorage.getItem("mis_cat")||"null");if(x&&x.C&&x.P){C=x.C;P=x.P;return}}catch(e){}C=clone(C0);P=clone(P0)}
function saveLocal(){try{localStorage.setItem("mis_cat",JSON.stringify({C:C,P:P}));return true}catch(e){toast("Brak miejsca w pamięci przeglądarki. Użyj mniejszych zdjęć albo usuń część z nich.");return false}}
function sortAll(){var f=function(a,b){return (a.o||0)-(b.o||0)};C.sort(f);P.sort(f)}
loadLocal();sortAll();
function cat(k){return C.filter(function(c){return c.k===k})[0]}
function vC(){return C.filter(function(c){return !c.h})}
function vP(){return P.filter(function(p){var c=cat(p.c);return !p.h&&c&&!c.h})}
function prod(id){return P.filter(function(p){return p.id===id})[0]}
function strip(o,key){var x=clone(o);delete x[key];return x}
function dbErr(e){if(e&&e.code==="invalid_argument"){canW=false;toast("Nie masz uprawnień do edycji katalogu (potrzebna rola Edytor).")}else if(e&&e.code==="quota_exceeded")toast("Baza katalogu jest pełna. Usuń niepotrzebne produkty.");else toast("Nie udało się zapisać. Spróbuj ponownie.");throw e}
function useDb(){return MODE==="db"&&!dbEmpty}
var store={
saveCat:function(c){if(useDb())return DBX.doc("cats/"+c.k).set(strip(c,"k")).catch(dbErr);var i=C.findIndex(function(x){return x.k===c.k});if(i>-1)C[i]=c;else C.push(c);sortAll();saveLocal();refresh();return Promise.resolve()},
delCat:function(k){if(useDb())return DBX.doc("cats/"+k).delete().catch(dbErr);C=C.filter(function(x){return x.k!==k});saveLocal();refresh();return Promise.resolve()},
saveProd:function(p){if(useDb())return DBX.doc("prods/"+p.id).set(strip(p,"id")).catch(dbErr);var i=P.findIndex(function(x){return x.id===p.id});if(i>-1)P[i]=p;else P.push(p);sortAll();saveLocal();refresh();return Promise.resolve()},
delProd:function(id){if(useDb())return DBX.doc("prods/"+id).delete().catch(dbErr);P=P.filter(function(x){return x.id!==id});saveLocal();refresh();return Promise.resolve()},
saveShop:function(s){if(MODE==="db"&&DBX)return DBX.doc("settings/shop").set(clone(s)).catch(dbErr).then(function(){SHOP=mergeShop(s);applyShop();refresh()});
try{localStorage.setItem("mis_shop",JSON.stringify(s))}catch(e){toast("Brak miejsca w pamięci przeglądarki.");return Promise.reject(e)}SHOP=mergeShop(s);applyShop();refresh();return Promise.resolve()},
saveHome:function(h){if(MODE==="db"&&DBX)return DBX.doc("settings/home").set(clone(h)).catch(dbErr).then(function(){HOME=mergeHome(h);renderHome()});
try{localStorage.setItem("mis_home",JSON.stringify(h))}catch(e){toast("Brak miejsca w pamięci przeglądarki. Użyj mniejszych zdjęć.");return Promise.reject(e)}HOME=mergeHome(h);renderHome();return Promise.resolve()}
};
async function seq(list,fn){for(var i=0;i<list.length;i++)await fn(list[i])}
(async function(){
if(!window.claude||!window.claude.use)return;
var db=await claude.use("db");if(!db)return;
DBX=db;
var u=await claude.use("user");
try{var ce=u?await u.canEdit():null;canW=ce!==false}catch(e){}
ASSETS=await claude.use("assets");DL=await claude.use("downloads");
var got={c:null,p:null},live={c:false,p:false};
var timer=setTimeout(function(){if(MODE!=="db"){dbNote="Nie udało się połączyć z bazą katalogu. Pokazujemy wersję zapisaną w tej przeglądarce.";refreshPanel()}},10000);
function apply(){if(!got.c||!got.p)return;if(!live.c||!live.p)if(got.c.empty&&got.p.empty)return;
clearTimeout(timer);dbNote="";MODE="db";
if(got.c.empty&&got.p.empty){dbEmpty=true;refresh();return}
dbEmpty=false;
C=got.c.docs.map(function(d){return Object.assign(clone(d.data()),{k:d.id})});
P=got.p.docs.map(function(d){return Object.assign(clone(d.data()),{id:d.id})});
sortAll();refresh()}
function fail(e){clearTimeout(timer);if(MODE!=="db"){dbNote="Baza katalogu jest niedostępna. Pokazujemy wersję zapisaną w tej przeglądarce.";refreshPanel()}}
db.collection("cats").onSnapshot(function(s){got.c=s;if(!s.metadata.fromCache)live.c=true;apply()},fail);
db.collection("prods").onSnapshot(function(s){got.p=s;if(!s.metadata.fromCache)live.p=true;apply()},fail);
db.collection("settings").onSnapshot(function(s){var d=s.docs.filter(function(x){return x.id==="home"})[0],sh=s.docs.filter(function(x){return x.id==="shop"})[0];
if(sh){var sameS=setEd&&JSON.stringify(setEd)===JSON.stringify(SHOP);SHOP=mergeShop(clone(sh.data()));applyShop();if(sameS)setEd=null;renderShopInfo();renderCart()}
if(d){var same=homeEd&&JSON.stringify(homeEd)===JSON.stringify(HOME);HOME=mergeHome(clone(d.data()));if(same)homeEd=null;renderHome()}
if(d||sh)refreshPanel()},function(){});
})();
var SHOPV=["catv","pdp","checkout","srch","favv"];
function refresh(){Object.keys(cart).forEach(function(k){if(!byKey(k))delete cart[k]});
renderNav();renderHome();renderShopInfo();renderCart();updFavCount();
if(SHOPV.some(function(v){return !$(v).hidden}))route(true);
refreshPanel()}

/* ---------- zdjęcia, ceny, karty ---------- */
function imgOk(u){return typeof u==="string"&&/^(data:image\/(png|jpe?g|webp|gif);base64,[a-z0-9+\/=]+$|blob:|img\/|\/_blob\/)/i.test(u)&&!/["'<>\s`]/.test(u)}
function imgSrc(x){var u=!x?null:x.img?"/_blob/"+String(x.img):x.src?x.src:x.i?IMG[x.i]||null:null;return imgOk(u)?u:null}
function icoFor(x){if(!x)return "box";if(x.ic&&ICONS[x.ic])return x.ic;if(x.c)return icoKey(cat(x.c));return icoKey(x)}
function ph(x,nocap){return '<div class="ph"><span class="phi">'+icon(icoFor(x))+'</span>'+(nocap?'':'<span class="phx">Zdjęcie wkrótce</span>')+'</div>'}
function pic(x,alt){var s=imgSrc(x);return s?'<img'+(x.fit?' class="fit"':'')+' src="'+s+'" alt="'+esc(alt!=null?alt:x.n)+'" loading="lazy" decoding="async">':ph(x)}
function thumb(x,plain){var s=imgSrc(x);return '<span class="th">'+(s?'<img src="'+s+'" alt="">':plain?'':icon(icoFor(x)))+'</span>'}
function isPromo(x){return x.op&&x.op>x.p}
function priceHtml(x){return isPromo(x)?'<span class="price"><s class="old"><span class="sr">Cena przed obniżką: </span>'+zl(x.op)+'</s>'+zl(x.p)+'</span>':'<span class="price">'+zl(x.p)+'</span>'}
function omni(x){return isPromo(x)?'<small class="omni">Najniższa cena z 30 dni przed obniżką: '+zl(x.lo||x.op)+'</small>':''}
function out(x){return x.st===0}
function lowTag(x){return x.st>0&&x.st<=3?'<small class="low">Ostatnie sztuki</small>':''}
var FAV=[];try{FAV=JSON.parse(localStorage.getItem("mis_fav")||"[]")||[]}catch(e){FAV=[]}
function isFav(id){return FAV.indexOf(id)>-1}
function favList(){var v=vP();return FAV.map(prod).filter(function(x){return x&&v.indexOf(x)>-1})}
function updFavCount(){var n=favList().length,e=$("favcount");e.textContent=n;e.hidden=!n;$("favlink").hidden=!n}
function favBtn(x,big){return '<button type="button" class="fav'+(big?' big':'')+'" data-fav="'+x.id+'" aria-pressed="'+isFav(x.id)+'" aria-label="Ulubione: '+esc(x.n)+'">'+ui("heart")+'</button>'}
function favText(x){return '<button type="button" class="favt" data-fav="'+x.id+'" data-txt="1">'+(isFav(x.id)?'Usuń z ulubionych':'Dodaj do ulubionych')+'</button>'}
function toggleFav(id,btn){var i=FAV.indexOf(id),on=i<0;if(on)FAV.push(id);else FAV.splice(i,1);try{localStorage.setItem("mis_fav",JSON.stringify(FAV))}catch(e){}
Array.prototype.forEach.call(document.querySelectorAll('[data-fav="'+id+'"]'),function(b){if(b.dataset.txt)b.textContent=on?"Usuń z ulubionych":"Dodaj do ulubionych";else b.setAttribute("aria-pressed",on)});
if(btn&&on&&!RM&&!btn.dataset.txt){btn.classList.remove("pop");void btn.offsetWidth;btn.classList.add("pop")}
updFavCount();if(on)toast("Dodano do ulubionych.",{label:"Zobacz ulubione",fn:function(){navTo("ulubione")}});else toast("Usunięto z ulubionych.");
if(!$("favv").hidden&&!on)renderFavv()}
function buyBtn(x){if(out(x))return '<button type="button" class="add ghost" disabled>Niedostępny</button>';
if(x.v&&x.v.length)return '<a class="add ghost" href="#p-'+x.id+'">Wybierz '+esc((x.vn||"wariant").toLowerCase())+'</a>';
return '<button type="button" class="add ghost" data-id="'+x.id+'" aria-label="Do koszyka: '+esc(x.n)+'">Do koszyka</button>'}
function dupCat(x,c){return !!c&&norm(x.n).indexOf(norm(c.n))===0}
function card(x,showCat,hl){var c=cat(x.c),H='h'+(hl||3);return '<article class="card"><div class="pic"><a href="#p-'+x.id+'" tabindex="-1" aria-hidden="true">'+pic(x,"")+'</a>'+(isPromo(x)?'<span class="promo">Promocja</span>':'')+favBtn(x)+'</div><div class="body">'+(showCat&&c?(dupCat(x,c)?'<span class="kat" aria-hidden="true">&nbsp;</span>':'<span class="kat">'+esc(c.n)+'</span>'):'')+'<'+H+' class="ct"><a class="pl" href="#p-'+x.id+'">'+esc(x.n)+'</a></'+H+'><div class="pr">'+priceHtml(x)+omni(x)+'</div>'+lowTag(x)+'<div class="cb">'+buyBtn(x)+'</div></div></article>'}
function catVisual(c){var s=c.cp?imgSrc(c):null;return s?'<img src="'+s+'" alt="">':icon(icoKey(c))}
function emptyState(ic,t,extra){return '<div class="empty2"><p>'+t+'</p>'+(extra||"")+'</div>'}
function crumbs(items){return '<nav class="crumbs" aria-label="Ścieżka"><a href="#">Strona główna</a>'+items.map(function(it,i){var last=i===items.length-1;return '<span aria-hidden="true">/</span>'+(last||!it[1]?'<span'+(last?' aria-current="page"':'')+'>'+esc(it[0])+'</span>':'<a href="#'+it[1]+'">'+esc(it[0])+'</a>')}).join("")+'</nav>'}

/* ---------- nagłówek i menu ---------- */
function renderNav(){var mc=vC().map(function(c){return '<a class="mi" href="#'+c.k+'">'+esc(c.n)+'</a>'}).join("");
$("navlinks").innerHTML='<li class="dd" id="dd"><button type="button" class="nl" id="ddb" aria-expanded="false" aria-controls="mega">Sklep'+ui("down","chev")+'</button><div class="mega" id="mega"><div class="mega-in">'+mc+'</div><a class="mall" href="#produkty">Zobacz wszystkie produkty</a></div></li>'+'<li><a class="nl" href="#onas">O nas</a></li><li><a class="nl" href="#blog">Blog</a></li><li><a class="nl" href="#kontakt">Kontakt</a></li>';
$("mcats").innerHTML='<li><a href="#produkty">Wszystkie produkty</a></li>'+vC().map(function(c){return '<li><a href="#'+c.k+'">'+esc(c.n)+'</a></li>'}).join("");
markNav()}
var navKey="";
function markNav(){var hit=false;Array.prototype.forEach.call(document.querySelectorAll("#navlinks a,#mcats a"),function(a){var on=navKey&&hrefKey(a)===navKey;if(on){a.setAttribute("aria-current","page");if(a.classList.contains("nl"))hit=true}else a.removeAttribute("aria-current")});
var b=$("ddb");if(b){if(!hit&&/^(cat|pdp|all)/.test(navMode))b.setAttribute("aria-current","true");else b.removeAttribute("aria-current")}}
var navMode="",ddT=null;
function ddSet(o){var d=$("dd");if(!d)return;d.classList.toggle("open",o);$("ddb").setAttribute("aria-expanded",o)}
function ddOpen(){var d=$("dd");return !!(d&&d.classList.contains("open"))}
var lastFocus=null;
function setOpen(o,quiet){var b=document.body;if(o===b.classList.contains("open"))return;if(o){lastFocus=document.activeElement;setMenu(false,true);ddSet(false);sgClose();var tt=$("toast");if(tt.classList.contains("hasact")&&toast.fn&&/koszyk/.test(tt.textContent)){tt.classList.remove("on","hasact");toast.fn=null}}
b.classList.toggle("open",o);$("drawer").setAttribute("aria-hidden",!o);
if(o)setTimeout(function(){$("closeCart").focus()},60);else if(!quiet&&lastFocus&&document.contains(lastFocus))lastFocus.focus({preventScroll:true})}
function setMenu(o,quiet){var b=document.body;if(o===b.classList.contains("mo"))return;if(o){lastFocus=document.activeElement}
b.classList.toggle("mo",o);$("mdrawer").setAttribute("aria-hidden",!o);$("openMenu").setAttribute("aria-expanded",o);
if(o)setTimeout(function(){$("closeMenu").focus()},60);else if(!quiet&&lastFocus&&document.contains(lastFocus))lastFocus.focus({preventScroll:true})}
function setSearch(o){$("hdtop").classList.toggle("so",o);$("openSearch").setAttribute("aria-expanded",o);if(o)setTimeout(function(){$("q").focus()},30)}

/* ---------- strona główna ---------- */
function renderTop(){var t=HOME.top||"";$("topbar").textContent=t;$("topbarw").hidden=!t}
var heroT=null;
function ss(k,sz){return typeof k==="string"&&window.IMGS&&IMGS[k]?' srcset="'+IMGS[k]+'" sizes="'+sz+'"':""}
function heroImg(v,cls){var s=imgOf(v);return '<div class="hph '+cls+'">'+(s?'<img src="'+s+'"'+ss(v,"(min-width: 901px) 34vw, 50vw")+' alt="" decoding="async" fetchpriority="high">':'<div class="ph">'+icon("anchor")+'</div>')+'</div>'}
function renderHero(){var h=HOME.hero,e=$("hero");
e.innerHTML=heroImg(h.il,"hl")+'<div class="hc">'+(h.k?'<p class="hk">'+esc(h.k)+'</p>':'')+'<h1>'+esc(h.t)+'</h1>'+(h.d?'<p class="hdx">'+esc(h.d)+'</p>':'')+'<div class="btns">'+(h.b1?'<a class="cta" href="'+lnk(h.l1)+'">'+esc(h.b1)+'</a>':'')+(h.b2?'<a class="cta ghost" href="'+lnk(h.l2)+'">'+esc(h.b2)+'</a>':'')+'</div></div>'+heroImg(h.ir,"hr");
if(RM)e.classList.add("static");else if(!heroT)heroT=setTimeout(function(){e.classList.add("static")},1800)}
var catIO=null;
function watchCats(){var e=$("cats");if(e.classList.contains("in"))return;
if(RM||!("IntersectionObserver" in window)){e.classList.add("in","done");return}
document.documentElement.classList.add("js-anim");if(catIO)return;
catIO=new IntersectionObserver(function(en){if(!en[0].isIntersecting)return;catIO.disconnect();e.classList.add("in");setTimeout(function(){e.classList.add("done")},1400+e.children.length*70)},{threshold:.2});
catIO.observe(e)}
function renderCats(){$("cats").innerHTML=vC().map(function(c,i){return '<a class="cat" href="#'+c.k+'" style="--i:'+i+'"><span class="cc">'+catVisual(c)+'</span><span class="cn">'+esc(c.n)+'</span></a>'}).join("");
watchCats()}
function featList(){var all=vP(),f=all.filter(function(p){return p.f});if(!f.length)f=all.filter(function(p){return imgSrc(p)&&!out(p)});return f.slice(0,12)}
function newsList(){var f=featList();return vP().filter(function(p){return imgSrc(p)&&f.indexOf(p)<0}).sort(function(a,b){return idn(b.id)-idn(a.id)}).slice(0,10)}
function renderFeat(){var f=HOME.feat!==false?featList():[];$("polecane").hidden=!f.length;$("feat").innerHTML=f.map(function(p){return card(p,1)}).join("");carUpd($("feat"))}
function renderNews(){var f=HOME.news!==false?newsList():[];if(f.length<4)f=[];$("nowosci").hidden=!f.length;$("news").innerHTML=f.map(function(p){return card(p,1)}).join("");carUpd($("news"))}
function renderTiles(){$("kafle").classList.toggle("t3",HOME.tiles.length>2);$("kafle").innerHTML=HOME.tiles.map(function(t){var s=imgOf(t.im);return '<a class="tile2'+(s?'':' ic')+'" href="'+lnk(t.l)+'">'+(s?'<img src="'+s+'" alt="" loading="lazy">':'<div class="ph">'+icon(icoKey(cat(t.l)))+'</div>')+'<span class="tbox"><span class="tt">'+esc(t.t)+'</span>'+(t.d?'<span class="td">'+esc(t.d)+'</span>':'')+(t.b?'<span class="tb2">'+esc(t.b)+'</span>':'')+'</span></a>'}).join("")}
function renderSpecial(){var s=HOME.sp,p=s.pid?prod(s.pid):null,e=$("oferta");
if(p&&vP().indexOf(p)<0)p=null;
if(!s.on||(s.pid&&!p)){e.hidden=true;return}
e.hidden=false;var im=imgOf(s.im),fit=false;if(!im&&p){im=imgSrc(p);fit=!!p.fit}
var vis=im?'<img'+(fit?' class="fit"':'')+' src="'+im+'" alt="" loading="lazy">':icon(p?icoFor(p):"anchor");
e.innerHTML='<div class="spi">'+(p?'<a href="#p-'+p.id+'" tabindex="-1" aria-hidden="true">'+vis+'</a>':vis)+'</div><div class="spt">'+(s.k?'<p class="kick">'+esc(s.k)+'</p>':'')+'<h2>'+esc(s.t||(p&&p.n)||"")+'</h2>'+(s.d?'<p class="spd">'+esc(s.d)+'</p>':'')+(p?'<div class="spr">'+priceHtml(p)+omni(p)+'</div>':'')+'<div class="btns">'+(p&&!out(p)&&!(p.v&&p.v.length)?'<button type="button" class="cta" data-id="'+p.id+'" aria-label="Do koszyka: '+esc(p.n)+'">Do koszyka</button>':'')+(s.b?'<a class="cta ghost" href="'+lnk(s.l)+'">'+esc(s.b)+'</a>':'')+'</div></div>'}
function renderHome(){renderTop();renderHero();renderCats();renderFeat();renderTiles();renderSpecial();renderNews()}
function carUpd(t){if(!t)return;var c=t.parentNode,max=t.scrollWidth-t.clientWidth-2;c.classList.toggle("noarr",max<=0);var p=c.querySelector(".prev"),n=c.querySelector(".next");if(p)p.disabled=t.scrollLeft<=2;if(n)n.disabled=t.scrollLeft>=max}
function carAll(){Array.prototype.forEach.call(document.querySelectorAll(".track"),function(t){if(t.offsetParent)carUpd(t)})}
function socOk(u){u=String(u||"").trim();return /^https:\/\/[^\s"'<>`]+$/i.test(u)&&!/^https?:\/\/(www\.)?(facebook|instagram)\.com\/?$/i.test(u)}
function renderSoc(){var h="";if(socOk(SHOP.fb))h+='<a href="'+esc(SHOP.fb)+'" target="_blank" rel="noopener" aria-label="Facebook"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21h3z"/></svg></a>';
if(socOk(SHOP.ig))h+='<a href="'+esc(SHOP.ig)+'" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.2" cy="6.8" r="1.2" fill="currentColor"/></svg></a>';
$("soc").innerHTML=h;$("soc").hidden=!h}
function addrText(){return [SHOP.street,((SHOP.pc||"")+" "+(SHOP.city||"")).trim()].filter(Boolean).join(", ")}
function hoursHtml(){return esc(SHOP.hours||"").replace(/\n/g,"<br>")}
function mapUrl(){return "https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(addrText())}
function telHref(t){return "tel:"+String(t).replace(/[^\d+]/g,"")}
function storeLd(){var e=$("ldstore");if(!e)return;var a={"@type":"PostalAddress",streetAddress:SHOP.street||"ul. Sienna 11",addressLocality:SHOP.city||"Szczecin",addressCountry:"PL"};if(SHOP.pc)a.postalCode=SHOP.pc;
var o={"@context":"https://schema.org","@type":"Store",name:SHOP.firm||"Made in Szczecin",description:"Pamiątki i smaki ze Szczecina",address:a,url:location.origin+"/",image:new URL(IMG.store,location.href).href};if(SHOP.phone)o.telephone=SHOP.phone;if(SHOP.email)o.email=SHOP.email;e.textContent=JSON.stringify(o)}
function renderShopInfo(){storeLd();$("visaddr").innerHTML='<b>Made in Szczecin</b>'+esc(addrText())+(SHOP.hours?'<span class="hrs"><b>Godziny otwarcia</b>'+hoursHtml()+'</span>':'');
$("vismap").href=mapUrl();
$("ftaddr").innerHTML='<b>Made in Szczecin</b><br>'+esc(addrText())+(SHOP.hours?'<br>'+hoursHtml():'')+(SHOP.phone?'<br><a href="'+telHref(SHOP.phone)+'">'+esc(SHOP.phone)+'</a>':'')+(SHOP.email?'<br><a href="mailto:'+esc(SHOP.email)+'">'+esc(SHOP.email)+'</a>':'');
var fm=$("ftfirm");fm.textContent="© "+new Date().getFullYear()+" "+(SHOP.firm||"Made in Szczecin")+(SHOP.nip?", NIP "+SHOP.nip:"");
renderSoc()}

/* ---------- kategorie, wyszukiwarka, ulubione ---------- */
var sortBy="";
var SORTS=[["","Polecane"],["pa","Cena: od najniższej"],["pd","Cena: od najwyższej"],["az","Nazwa: A–Z"],["new","Najnowsze"]];
function sortList(l){l=l.slice();if(sortBy==="pa")l.sort(function(a,b){return a.p-b.p});else if(sortBy==="pd")l.sort(function(a,b){return b.p-a.p});else if(sortBy==="az")l.sort(function(a,b){return a.n.localeCompare(b.n,"pl")});else if(sortBy==="new")l.sort(function(a,b){return idn(b.id)-idn(a.id)});else l.sort(function(a,b){return (b.f?1:0)-(a.f?1:0)||(imgSrc(b)?1:0)-(imgSrc(a)?1:0)||(a.o||0)-(b.o||0)});return l}
function chipsHtml(cur){return '<nav class="chips wrap" aria-label="Kategorie">'+[["produkty","Wszystkie"]].concat(vC().map(function(c){return [c.k,c.n]})).map(function(x){var on=x[0]===cur;return '<a class="chip2'+(on?' on':'')+'" href="#'+x[0]+'"'+(on?' aria-current="page"':'')+'>'+esc(x[1])+'</a>'}).join("")+'</nav>'}
function renderCatv(c){var all=!c,l=vP().filter(function(x){return all||x.c===c.k});
var h=crumbs(all?[["Wszystkie produkty"]]:[["Sklep","produkty"],[c.n]]);
h+='<div class="ch"><h1>'+(all?'Wszystkie produkty':esc(c.n))+'</h1>'+(!all&&c.d?'<p>'+esc(c.d)+'</p>':'')+'</div>';
h+=chipsHtml(all?"produkty":c.k);
h+='<div class="bar2"><span>'+nProd(l.length)+'</span><label class="sortl" for="sortsel">Sortuj<select id="sortsel">'+SORTS.map(function(s){return '<option value="'+s[0]+'"'+(sortBy===s[0]?' selected':'')+'>'+s[1]+'</option>'}).join("")+'</select></label></div>';
h+=l.length?'<div class="grid">'+sortList(l).map(function(x){return card(x,all,2)}).join("")+'</div>':emptyState(icon(c?icoKey(c):"box"),"W tej kategorii nie ma jeszcze produktów.",'<a class="cta" href="#produkty">Zobacz wszystkie produkty</a>');
$("catv").innerHTML=h;
var a=document.querySelector("#catv .chip2.on"),ch=a&&a.parentNode;if(a&&ch.scrollWidth>ch.clientWidth)ch.scrollLeft+=a.getBoundingClientRect().left-ch.getBoundingClientRect().left-(ch.clientWidth-a.offsetWidth)/2}
function sugg(){return '<div class="chips wrap">'+["paprykarz","krówki","kubek","gryf","koszulka","pocztówka"].map(function(s){return '<button type="button" class="chip2" data-q="'+s+'">'+s+'</button>'}).join("")+'</div>'}
function sWords(s){return norm(s).replace(/[^a-z0-9]+/g," ").trim().split(" ").filter(Boolean)}
function ed1(a,b){if(a===b)return true;var la=a.length,lb=b.length;if(Math.abs(la-lb)>1)return false;var i=0,j=0,e=0;while(i<la&&j<lb){if(a[i]===b[j]){i++;j++}else{if(++e>1)return false;if(la>lb)i++;else if(lb>la)j++;else{i++;j++}}}return e+(la-i)+(lb-j)<=1}
function wScore(t,ws,fz){var b=0;for(var i=0;i<ws.length;i++){var w=ws[i],s=w===t?3:w.indexOf(t)===0?2:fz&&t.length>=5&&(ed1(t,w)||(w.length>t.length&&ed1(t,w.slice(0,t.length))))?1:0;if(s){s=s*(i===0?1.25:1);if(s>b)b=s}}return b}
function searchHits(q){var ts=sWords(q);searchHits.fz=false;if(!ts.length)return [];var qc=ts.join("");
function run(fz){var r=[];vP().forEach(function(x,ix){var c=cat(x.c),nw=sWords(x.n),cw=sWords(c?c.n:""),dw=sWords((x.d||"")+" "+(x.ld||"")+" "+(x.v||[]).join(" ")+" "+(x.s||[]).map(function(r){return r.v}).join(" ")),idc=String(x.id).toLowerCase().replace(/[^a-z0-9]/g,""),tot=0;
if(qc.length>=4&&/\d/.test(qc)&&idc.indexOf(qc)===0)tot=100;else for(var i=0;i<ts.length;i++){var t=ts[i],sc=Math.max(wScore(t,nw,fz)*10,wScore(t,cw,fz)*9,wScore(t,dw,fz)*3);if(!sc){tot=0;break}tot+=sc}
if(tot>0)r.push([tot,ix,x])});return r}
var r=run(false);if(!r.length){r=run(true);searchHits.fz=r.length>0}
return r.sort(function(a,b){return b[0]-a[0]||a[1]-b[1]}).map(function(a){return a[2]})}
function renderSrch(){var raw=$("q").value.trim(),q=norm(raw),h=crumbs([["Wyszukiwanie"]]);
if(!q){$("srch").innerHTML=h+'<h1>Wyszukiwanie</h1>'+emptyState(ui("search"),"Wpisz nazwę produktu w wyszukiwarkę na górze strony albo wybierz podpowiedź.",sugg());return}
var hits=searchHits(q);
h+='<h1>Wyniki dla „'+esc(raw)+'”</h1>';
h+=hits.length?'<p class="lead2">Znaleźliśmy '+nProd(hits.length)+(searchHits.fz?' o podobnej nazwie':'')+'.</p><div class="grid">'+hits.map(function(x){return card(x,1,2)}).join("")+'</div>':emptyState(ui("search"),"Nic nie znaleźliśmy. Sprawdź pisownię albo wybierz podpowiedź.",sugg());
$("srch").innerHTML=h}
var qT=null;
function sKey(){var v=$("q").value.trim();return "szukaj"+(v?"?q="+encodeURIComponent(v):"")}
function doSearch(){if(!$("srch").hidden)navTo(sKey(),true);else sgRender()}
var sgIdx=-1,sgItems=[];
function sgOpen(){return !$("sgl").hidden}
function sgClose(){var l=$("sgl");if(!l)return;l.hidden=true;l.innerHTML="";sgItems=[];sgIdx=-1;$("q").setAttribute("aria-expanded","false");$("q").removeAttribute("aria-activedescendant")}
function sgRender(){var raw=$("q").value.trim(),q=norm(raw);if(q.length<2||!$("srch").hidden){sgClose();return}
var cs=vC().filter(function(c){return norm(c.n).indexOf(q)>-1}).slice(0,3),hits=searchHits(q);
sgItems=cs.map(function(c){return{h:"#"+c.k,t:'<span class="sgi noi">'+icon(icoKey(c))+'</span><span class="sgn">'+esc(c.n)+'</span><span class="sgm">kategoria</span>'}}).concat(hits.slice(0,6).map(function(p){var c=cat(p.c),s=imgSrc(p);return{h:"#p-"+p.id,t:'<span class="sgi'+(s?'':' noi')+'">'+(s?'<img src="'+s+'" alt="">':icon(icoFor(p)))+'</span><span class="sgn">'+esc(p.n)+'<small>'+esc(c?c.n:"")+'</small></span><span class="sgp">'+zl(p.p)+'</span>'}}));
sgItems.push({h:"#szukaj",all:1,t:'<span class="sgn">'+(hits.length?'Pokaż wszystkie wyniki ('+hits.length+')':'Nic nie znaleźliśmy. Pokaż podpowiedzi')+'</span>'});
$("sgl").innerHTML=sgItems.map(function(it,i){return '<li role="option" id="sg'+i+'" class="sgo'+(it.all?' sgall':'')+'" data-sg="'+i+'" aria-selected="false">'+it.t+'</li>'}).join("");
$("sgl").hidden=false;$("q").setAttribute("aria-expanded","true");sgIdx=-1;$("q").removeAttribute("aria-activedescendant")}
function sgMove(d){if(!sgItems.length)return;sgIdx=(sgIdx+d+sgItems.length)%sgItems.length;Array.prototype.forEach.call($("sgl").children,function(li,i){li.setAttribute("aria-selected",i===sgIdx)});$("q").setAttribute("aria-activedescendant","sg"+sgIdx);var el=$("sg"+sgIdx);if(el)el.scrollIntoView({block:"nearest"})}
function sgGo(i){var it=sgItems[i];if(!it)return;sgClose();if(it.all){navTo(sKey(),!$("srch").hidden);return}$("q").value="";setSearch(false);navTo(it.h.slice(1))}
function renderFavv(){var l=favList();
$("favv").innerHTML=crumbs([["Ulubione"]])+'<h1>Ulubione</h1>'+(l.length?'<p class="lead2">'+nProd(l.length)+'. Lista zapisuje się w tej przeglądarce.</p><div class="grid">'+l.map(function(x){return card(x,1,2)}).join("")+'</div>':emptyState(ui("heart"),"Nie masz jeszcze ulubionych. Kliknij serce przy produkcie, żeby go tu zapisać.",'<a class="cta" href="#produkty">Przeglądaj produkty</a>'))}

function renderNf(){$("nf").innerHTML=crumbs([["Nie znaleziono strony"]])+'<h1>Nie znaleźliśmy tej strony</h1><p class="lead2">Adres jest nieaktualny albo ma literówkę. Wyszukaj produkt albo wybierz kategorię.</p><div class="box nfs"><label for="nfq">Czego szukasz?</label><div class="lkrow"><input id="nfq" type="search" placeholder="Np. paprykarz, kubek, koszulka" enterkeyhint="search" autocomplete="off"><button type="button" class="add" data-act="nfs">Szukaj</button></div></div><h2 class="nfh">Kategorie</h2>'+chipsHtml("")+'<div class="btns"><a class="cta" href="#">Strona główna</a><a class="cta ghost" href="#kontakt">Kontakt</a></div>'}
function homeAnchor(h){var e=document.getElementById(h);return !!e&&!e.classList.contains("view")&&!e.closest("main.view:not(#home)")}
/* ---------- strona produktu ---------- */
var pdpSel={id:null,v:"",q:1,im:0};
function pimgs(x){var l=[];if(imgSrc(x))l.push(imgSrc(x));(x.g||[]).forEach(function(g){var s=imgSrc(g);if(s)l.push(s)});return l}
function renderPdp(x){if(!x){$("pdp").innerHTML=crumbs([["Produkt"]])+'<h1>Produkt niedostępny</h1>'+emptyState(icon("box"),"Tego produktu nie ma już w sklepie albo jest chwilowo ukryty.",'<a class="cta" href="#produkty">Zobacz wszystkie produkty</a>');return}
if(pdpSel.id!==x.id)pdpSel={id:x.id,v:"",q:1,im:0};
if(pdpSel.im>=pimgs(x).length)pdpSel.im=0;
if((x.v||[]).indexOf(pdpSel.v)<0)pdpSel.v="";
$("pdp").innerHTML=pdpHtml(x,pdpSel)+sbuyHtml(x);requestAnimationFrame(function(){carUpd($("relt"))});watchBuy();gFit();ldSet(x)}
function pdpHtml(x,pdpSel){var c=cat(x.c)||{n:"Sklep",k:"produkty"},ims=pimgs(x),vs=x.v||[],h=crumbs([[c.n,c.k],[x.n]]);
h+='<div class="pd"><div class="gal"><div class="gmain">'+(ims.length?'<img id="gimg"'+(x.fit?' class="fit"':'')+' src="'+ims[pdpSel.im]+'" alt="'+esc(x.n)+'">':ph(x))+(isPromo(x)?'<span class="promo">Promocja</span>':'')+'</div>'+(ims.length>1?'<div class="gth">'+ims.map(function(s,i){return '<button type="button" class="gt" data-gi="'+i+'" aria-pressed="'+(i===pdpSel.im)+'" aria-label="Zdjęcie '+(i+1)+' z '+ims.length+'"><img src="'+s+'" alt=""></button>'}).join("")+'</div>':'')+'</div>';
h+='<div class="pinfo"><p class="pk"><a href="#'+c.k+'">'+esc(c.n)+'</a></p><h1>'+esc(x.n)+'</h1><div class="pdpr">'+priceHtml(x)+omni(x)+'</div><p class="avail'+(out(x)?' no':x.st>0&&x.st<=3?' low':'')+'">'+(out(x)?'Chwilowo niedostępny':(x.st>0&&x.st<=3?'Ostatnie sztuki. ':'Dostępny. ')+'Wysyłamy w ciągu 1–2 dni roboczych.')+'</p>'+(x.d?'<p class="lead">'+esc(x.d)+'</p>':'');
if(vs.length&&!out(x))h+='<fieldset class="vf"><legend id="vleg">'+esc(x.vn||"Wariant")+(pdpSel.v?': '+esc(pdpSel.v):'')+'</legend><div class="vopts">'+vs.map(function(v){return '<button type="button" class="vopt" data-v="'+esc(v)+'" aria-pressed="'+(pdpSel.v===v)+'">'+esc(v)+'</button>'}).join("")+'</div></fieldset>';
if(vs.length&&!out(x)&&/rozmiar/i.test(x.vn||""))h+='<p class="hint vhelp">Nie wiesz, jaki rozmiar wybrać? <a class="lnk" href="#kontakt">Napisz do nas</a> – podamy wymiary.</p>';
h+='<div class="buy">'+(out(x)?'<button type="button" class="cta addb" disabled>Chwilowo niedostępny</button>':'<div class="qty2" role="group" aria-label="Ilość"><button type="button" data-qd="-1" aria-label="Mniej sztuk">'+ui("minus")+'</button><span id="pq2" aria-live="polite">'+pdpSel.q+'</span><button type="button" data-qd="1" aria-label="Więcej sztuk">'+ui("plus")+'</button></div><button type="button" class="cta addb" data-pdp="'+x.id+'">Dodaj do koszyka</button>')+'</div><p class="err" id="pverr" role="alert"></p>'+favText(x);
h+='<ul class="perks">'+(FREE>0?'<li>Darmowa dostawa od '+zl(FREE)+'</li>':'')+'<li>Odbiór w sklepie: '+esc(addrText())+'</li><li>14 dni na zwrot zakupów z internetu</li></ul>';
h+=pdpInfo(x);
h+='<p class="small2">Kod produktu: '+esc(x.id)+'</p></div></div>';
var rel=vP().filter(function(p){return p.c===x.c&&p.id!==x.id});if(rel.length<4)rel=rel.concat(featList().filter(function(p){return p.c!==x.c}));rel=rel.slice(0,8);
if(rel.length)h+='<section class="rel" aria-labelledby="relh"><div class="shrow"><h2 class="sh" id="relh">Może Ci się spodobać</h2></div><div class="car"><button type="button" class="arr prev" aria-label="Przewiń w lewo">'+ui("left")+'</button><div class="track" id="relt">'+rel.map(function(p){return card(p,1)}).join("")+'</div><button type="button" class="arr next" aria-label="Przewiń w prawo">'+ui("right")+'</button></div></section>';
return h}
var FOOD=["paprykarz","krowki","pierniki","czekolada"];
function acc(t,b,open){return '<details class="acc"'+(open?' open':'')+'><summary>'+esc(t)+'</summary><div class="accb">'+b+'</div></details>'}
function pdpInfo(x){var rows=(x.s||[]).filter(function(r){return r.k&&r.v}).map(function(r){return [r.k,r.v]}),has=function(k){return rows.some(function(r){return norm(r[0])===norm(k)})},food=FOOD.indexOf(x.c)>-1||(x.c==="zestawy"&&/paprykar|krówk|krowk|piernik|czekolad/i.test(x.d||"")),m=String(x.n).match(/(\d+(?:[.,]\d+)?)\s?(kg|g|ml|l)\b/i),h="",info;
if(food&&m&&!has("Masa netto"))rows.unshift(["Masa netto",m[1]+" "+m[2].toLowerCase()]);
if(x.v&&x.v.length)rows.push([/rozmiar/i.test(x.vn||"")?"Dostępne rozmiary":"Dostępne warianty",x.v.join(", ")]);
info=rows.length?'<table class="tb spec"><tbody>'+rows.map(function(r){return '<tr><th scope="row">'+esc(r[0])+'</th><td>'+esc(r[1])+'</td></tr>'}).join("")+'</tbody></table>':'';
if(food&&!has("Skład"))info+='<p>Pełny skład, alergeny i wartości odżywcze znajdziesz na etykiecie. Masz pytanie przed zakupem? <a class="lnk" href="#kontakt">Napisz do nas</a>.</p>';
if(x.ld)h+=acc("Opis",x.ld.split(/\n+/).map(function(p){return '<p>'+esc(p)+'</p>'}).join(""),true);
if(info)h+=acc(food?"Skład i informacje o produkcie":"Informacje o produkcie",info,!x.ld);
h+=acc("Dostawa i zwroty",'<ul class="ol">'+SHIP.map(function(s){return '<li>'+esc(s.n)+': '+(s.p?zl(s.p)+(s.free&&FREE>0?' (0 zł od '+zl(FREE)+')':''):'0 zł')+', '+esc(s.t)+'</li>'}).join("")+'</ul><p>Masz 14 dni na zwrot zakupów z internetu.'+(food?' Prawo zwrotu nie obejmuje żywności, której opakowanie otwarto po dostarczeniu.':'')+' <a class="lnk" href="#zwroty">Zasady zwrotów</a></p>',false);
return '<div class="pacc">'+h+'</div>'}
function gFit(){var g=$("gimg");if(!g)return;var f=function(){if(!g.naturalWidth)return;g.style.setProperty("--nw",g.naturalWidth);g.style.setProperty("--nh",g.naturalHeight);g.classList.add("cap")};g.onload=f;if(g.complete)f()}
function ldSet(x){var e=$("ldp");if(!x){if(e)e.parentNode.removeChild(e);return}if(!e){e=document.createElement("script");e.type="application/ld+json";e.id="ldp";document.head.appendChild(e)}
var s=imgSrc(x),c=cat(x.c),base=location.href.split("#")[0],o={"@context":"https://schema.org","@type":"Product",name:x.n,sku:x.id,category:c?c.n:undefined,description:x.d||undefined,image:s?new URL(s,location.href).href:undefined,offers:{"@type":"Offer",price:Number(x.p).toFixed(2),priceCurrency:"PLN",availability:"https://schema.org/"+(out(x)?"OutOfStock":"InStock"),url:base+"#p-"+x.id,seller:{"@type":"Organization",name:"Made in Szczecin"}}};
e.textContent=JSON.stringify(o)}
function setMeta(d){var m=document.querySelector('meta[name="description"]'),od=document.querySelector('meta[property="og:description"]');if(!m)return;if(!setMeta.d0)setMeta.d0=m.getAttribute("content");m.setAttribute("content",d||setMeta.d0);if(od){if(!setMeta.o0)setMeta.o0=od.getAttribute("content");od.setAttribute("content",d||setMeta.o0)}}
function sbuyHtml(x){if(out(x))return "";return '<div class="sbuy" id="sbuy" hidden><div class="sbt"><span class="sbn">'+esc(x.n)+'</span><span class="sbp">'+zl(x.p)+'</span></div><button type="button" class="cta" data-act="sbuy">Do koszyka</button></div>'}
var sbRaf=0;
function sbCheck(){sbRaf=0;var s=$("sbuy"),b=document.querySelector("#pdp .buy"),show=!!(s&&b&&!$("pdp").hidden&&b.getBoundingClientRect().bottom<0);if(s)s.hidden=!show;document.body.classList.toggle("sb",show)}
function stopBuy(){document.body.classList.remove("sb")}
function watchBuy(){sbCheck()}
window.addEventListener("scroll",function(){if(!sbRaf)sbRaf=requestAnimationFrame(sbCheck)},{passive:true});
function pickVar(b){pdpSel.v=b.dataset.v;Array.prototype.forEach.call(document.querySelectorAll("#pdp .vopt"),function(o){o.setAttribute("aria-pressed",o===b)});var x=prod(pdpSel.id);$("vleg").textContent=(x.vn||"Wariant")+": "+pdpSel.v;err("pverr","")}
function pickImg(i){var x=prod(pdpSel.id),ims=pimgs(x),im=$("gimg");if(!im||!ims[i])return;pdpSel.im=i;
Array.prototype.forEach.call(document.querySelectorAll("#pdp .gt"),function(b){b.setAttribute("aria-pressed",+b.dataset.gi===i)});
if(RM){im.src=ims[i];return}im.classList.add("fade");setTimeout(function(){im.src=ims[i];im.classList.remove("fade")},160)}
function setQty(d){var x=prod(pdpSel.id),max=x&&x.st!=null?Math.max(1,x.st):99;pdpSel.q=Math.min(max,Math.max(1,pdpSel.q+d));$("pq2").textContent=pdpSel.q;if(d>0&&pdpSel.q===max&&x.st!=null)toast("Mamy "+x.st+" szt. tego produktu.")}
function addFromPdp(b){var x=prod(b.dataset.pdp);if(x.v&&x.v.length&&!pdpSel.v){err("pverr","Wybierz "+(x.vn||"wariant").toLowerCase()+".");var f=document.querySelector("#pdp .vopt");if(f)f.focus();return}
err("pverr","");addCart(ckey(x.id,pdpSel.v),pdpSel.q,b)}

/* ---------- koszyk ---------- */
function ckey(id,v){return v?id+"|"+v:id}
function byKey(k){return prod(k.split("|")[0])}
function label(k){var p=byKey(k),v=k.split("|")[1];return fn(p)+(v?" ("+(p.vn||"Wariant")+": "+v+")":"")}
var cart={};try{cart=JSON.parse(localStorage.getItem("mis_cart")||"{}")||{}}catch(e){cart={}}
function saveCart(){try{localStorage.setItem("mis_cart",JSON.stringify(cart))}catch(e){}}
function subtotal(){return Object.keys(cart).reduce(function(s,k){return s+byKey(k).p*cart[k]},0)}
function inCartOf(id){return Object.keys(cart).filter(function(c){return c.split("|")[0]===id}).reduce(function(s,c){return s+cart[c]},0)}
function renderCart(bump){var ks=Object.keys(cart),s=subtotal(),cnt=0;
$("items").innerHTML=ks.length?ks.map(function(k){var x=byKey(k),q=cart[k],c=cat(x.c),v=k.split("|")[1];cnt+=q;
return '<div class="it" data-ck="'+esc(k)+'"><a class="ita" href="#p-'+x.id+'" tabindex="-1" aria-hidden="true">'+thumb(x)+'</a><div class="itx">'+(c&&!dupCat(x,c)?'<small class="kat">'+esc(c.n)+'</small>':'')+'<a class="pl" href="#p-'+x.id+'">'+esc(x.n)+'</a>'+(v?'<small>'+esc(x.vn||"Wariant")+': '+esc(v)+'</small>':'')+'<div class="itr"><div class="qty"><button type="button" data-m="'+esc(k)+'" aria-label="Mniej: '+esc(label(k))+'">−</button><span>'+q+'</span><button type="button" data-p="'+esc(k)+'" aria-label="Więcej: '+esc(label(k))+'">+</button></div><button type="button" class="lnkb" data-rm="'+esc(k)+'" aria-label="Usuń z koszyka: '+esc(label(k))+'">Usuń</button></div></div><b class="itp">'+zl(x.p*q)+'</b></div>'}).join("")+xsHtml():emptyState(null,"Twój koszyk jest pusty.",'<a class="cta" href="#produkty">Przeglądaj produkty</a>');
$("count").textContent=cnt;$("count2").textContent=cnt;$("carttx").textContent=zl(s);
if(bump&&!RM)["count","count2"].forEach(function(i){var e=$(i);e.classList.remove("bump");void e.offsetWidth;e.classList.add("bump")});
$("drawer").classList.toggle("isempty",!ks.length);
$("total").textContent=zl(s);$("barw").hidden=!(FREE>0);if(FREE>0)$("barfill").style.width=Math.min(100,s/FREE*100)+"%";
$("ship").textContent=s===0?"":FREE<=0?"Koszt dostawy zobaczysz w kasie.":(s>=FREE?"Masz darmową dostawę.":"Do darmowej dostawy brakuje "+zl(FREE-s)+".");
saveCart()}
function xsHtml(){var inC={};Object.keys(cart).forEach(function(k){var x=byKey(k);if(x){inC[x.id]=1;inC["c:"+x.c]=1}});
var seen={},l=vP().filter(function(p){return !inC[p.id]&&p.id!==xsSkip&&!out(p)&&!(p.v&&p.v.length)}).sort(function(a,b){return (imgSrc(b)?1:0)-(imgSrc(a)?1:0)||(inC["c:"+a.c]?1:0)-(inC["c:"+b.c]?1:0)||a.p-b.p}).filter(function(p){if(seen[p.c])return false;seen[p.c]=1;return true}).slice(0,3);
if(!l.length)return "";
return '<section class="xs" aria-labelledby="xsh"><h3 id="xsh">Dorzuć do paczki</h3><ul>'+l.map(function(p){return '<li><a class="xsa" href="#p-'+p.id+'" tabindex="-1" aria-hidden="true">'+thumb(p)+'</a><div class="xst"><a class="pl" href="#p-'+p.id+'">'+esc(p.n)+'</a><span>'+zl(p.p)+'</span></div><button type="button" class="add sm" data-id="'+p.id+'" aria-label="Dodaj do koszyka: '+esc(p.n)+'">Dodaj</button></li>'}).join("")+'</ul></section>'}
function rmCart(k){if(!cart[k])return;var q=cart[k],rix=Object.keys(cart).indexOf(k),rx=byKey(k),rv=k.split("|")[1];xsSkip=rx?rx.id:null;delete cart[k];renderCart();if(!$("checkout").hidden)renderCheckout();showUndo((rx?rx.n:k)+(rv?" ("+rv+")":""),function(){cart[k]=q;renderCart();if(!$("checkout").hidden)renderCheckout();var it=$("items").querySelector('.it[data-ck="'+k.replace(/"/g,'\\"')+'"] a.pl');if(it&&document.body.classList.contains("open"))it.focus()});if(document.body.classList.contains("open"))cartFocus(rix)}
var undoT=null,undoFn=null,xsSkip=null;
function showUndo(nm,fn){var u=$("undo");clearTimeout(undoT);undoFn=fn;u.innerHTML='<span>Usunięto: '+esc(nm)+'.</span><button type="button" class="lnkb" data-act="undo">Cofnij</button>';u.hidden=false;undoT=setTimeout(hideUndo,10000)}
function hideUndo(){clearTimeout(undoT);undoFn=null;xsSkip=null;var u=$("undo");if(u){u.hidden=true;u.innerHTML=""}}
function cartFocus(ix){var pls=$("items").querySelectorAll(".it a.pl");if(pls.length)pls[Math.min(ix,pls.length-1)].focus();else $("closeCart").focus()}
function added(b){if(!b||!b.classList)return;if(b._t)clearTimeout(b._t);else b._h=b.innerHTML;b.classList.add("ok");b.innerHTML=b.classList.contains("addb")?"Dodano do koszyka":"Dodano";b._t=setTimeout(function(){b.classList.remove("ok");b.innerHTML=b._h;b._t=null},1500)}
function addCart(k,q,btn,quiet){q=q||1;var x=byKey(k);if(!x)return;
if(x.st!=null&&x.st!==""&&inCartOf(x.id)+q>x.st){var left=x.st-inCartOf(x.id);return toast(left>0?"Możesz dodać jeszcze "+left+" szt. tego produktu.":"Mamy tylko "+x.st+" szt. i wszystkie są już w koszyku.")}
cart[k]=(cart[k]||0)+q;renderCart(true);
if(!quiet){if(!document.body.classList.contains("open"))toast(q>1?"Dodano do koszyka: "+q+" szt.":"Dodano do koszyka.",{label:"Zobacz koszyk",fn:function(){setOpen(true)}});added(btn)}}
function toast(t,a){var e=$("toast");clearTimeout(toast.t);e.innerHTML='<span>'+esc(t)+'</span>'+(a?'<button type="button" id="tact">'+esc(a.label)+'</button>':'');e.classList.toggle("hasact",!!a);e.classList.add("on");toast.fn=a?a.fn:null;
toast.t=setTimeout(function(){e.classList.remove("on","hasact");toast.fn=null},a?5000:2600)}
/*BLOG_INFO*/

/* ---------- nawigacja między widokami ---------- */
var VIEWS=["home","catv","srch","favv","pdp","about","blog","post","acct","panel","checkout","info","nf"],curKey=null,coOid=null;
if("scrollRestoration" in history)history.scrollRestoration="manual";
var svT=0;window.addEventListener("scroll",function(){clearTimeout(svT);svT=setTimeout(function(){try{history.replaceState({y:Math.round(window.scrollY)},"")}catch(e){}},150)},{passive:true});
var lastHref="";
function setCanon(k,noidx,img){var lc=document.querySelector('link[rel="canonical"]'),ou=document.querySelector('meta[property="og:url"]'),oi=document.querySelector('meta[property="og:image"]'),ot=document.querySelector('meta[property="og:title"]');
if(PATHMODE){var u=location.origin+k2p(k).replace(/#.*$/,"");if(lc)lc.setAttribute("href",u);if(ou)ou.setAttribute("content",u)}
if(oi){if(!setCanon.i0)setCanon.i0=oi.getAttribute("content");oi.setAttribute("content",img?new URL(img,location.href).href:setCanon.i0)}
if(ot)ot.setAttribute("content",document.title);
var rb=document.querySelector('meta[name="robots"]');if(noidx){if(!rb){rb=document.createElement("meta");rb.setAttribute("name","robots");document.head.appendChild(rb)}rb.setAttribute("content","noindex")}else if(rb)rb.parentNode.removeChild(rb)}
var TITLES={nf:"Nie znaleziono strony",about:"O nas",blog:"Blog",acct:"Moje konto",panel:"Panel sklepu",checkout:"Kasa",srch:"Wyszukiwanie",favv:"Ulubione"};
function route(keep){var h=rKey(),hq="",qi=h.indexOf("?"),v="home",arg=null,sy=(history.state&&history.state.y)||0;lastHref=location.href;if(qi>-1){hq=h.slice(qi+1);h=h.slice(0,qi)}
var c=vC().filter(function(k){return k.k===h})[0];
if(c){v="catv";arg=c}
else if(h==="produkty")v="catv";
else if(h.indexOf("p-")===0){v="pdp";arg=vP().filter(function(x){return x.id===h.slice(2)})[0]||null}
else if(h.indexOf("blog-")===0){arg=BLOG.filter(function(b){return "blog-"+b.k===h})[0];v=arg?"post":"nf"}
else if(h==="onas")v="about";else if(h==="blog")v="blog";else if(h==="konto")v="acct";else if(h==="panel")v="panel";else if(h==="kasa")v="checkout";else if(h==="szukaj")v="srch";else if(h==="ulubione")v="favv";
else if(h.indexOf("zamowienie-")===0){v="checkout";arg=h.slice(11)}
else if(INFO.hasOwnProperty(h)){v="info";arg=h}
else if(h&&h!=="tresc"&&!homeAnchor(h))v="nf";
if(v==="catv"){var sq=new URLSearchParams(hq).get("sort")||"";sortBy=SORTS.some(function(x){return x[0]===sq})?sq:""}
if(v!=="panel"&&slideOpen()){if(slideDirty()){history.replaceState(null,"",PATHMODE?k2p("panel"):"#panel");showGuard();return}closeSlide(true)}
VIEWS.forEach(function(id){$(id).hidden=id!==v});
if(v==="srch"){var qp=new URLSearchParams(hq).get("q")||"";if($("q").value.trim()!==qp)$("q").value=qp}
else if($("q").value&&(keep!==true||document.activeElement!==$("q")))$("q").value="";
if(v!=="pdp"){stopBuy();ldSet(null)}
coOid=v==="checkout"&&arg?arg:null;document.body.classList.toggle("vco",v==="checkout");
document.body.classList.toggle("adm",v==="panel");
if(keep!==true){setOpen(false,true);setMenu(false,true);ddSet(false);sgClose();var tt=$("toast");if(tt.classList.contains("hasact")){tt.classList.remove("on","hasact");toast.fn=null}}
navMode=v==="catv"?(c?"cat":"all"):v==="pdp"?"pdp":"";
navKey=c?c.k:v==="catv"?"produkty":v==="pdp"&&arg?arg.c:v==="about"?"onas":(v==="blog"||v==="post")?"blog":v==="info"?h:"";
markNav();
if(v==="catv")renderCatv(c||null);else if(v==="pdp")renderPdp(arg);else if(v==="post")renderPost(arg);else if(v==="acct")renderAcct();else if(v==="panel")renderPanel();else if(v==="checkout")renderCheckout();else if(v==="info")renderInfo(h);else if(v==="srch")renderSrch();else if(v==="favv")renderFavv();else if(v==="nf")renderNf();else if(v==="about")renderAbout();else if(v==="blog")renderBlog();
document.title=(v==="checkout"&&arg?"Zamówienie "+arg:v==="catv"?(c?c.n:"Wszystkie produkty"):v==="pdp"?(arg?arg.n:"Produkt niedostępny"):v==="post"?arg.n:v==="info"?INFO[h].n:TITLES[v]||"")+(v==="home"?"Made in Szczecin – pamiątki i smaki ze Szczecina":" – Made in Szczecin");
if(PATHMODE&&location.hash&&k2p(h).indexOf("#")<0){history.replaceState(history.state,"",k2p(h+(hq?"?"+hq:"")));lastHref=location.href}
setCanon(h,["checkout","acct","panel","favv","srch","nf"].indexOf(v)>-1||(v==="pdp"&&!arg),v==="pdp"&&arg&&imgSrc(arg));
setMeta(v==="pdp"&&arg?(arg.d?arg.d+" ":"")+arg.n+" – "+zl(arg.p)+". Made in Szczecin, ul. Sienna 11.":v==="catv"&&c&&c.d?c.d+" Sklep Made in Szczecin.":v==="post"?arg.lead:null);
if(v==="home")requestAnimationFrame(function(){carUpd($("feat"));carUpd($("news"))});
if(keep===true)return;
var key=v+"|"+h,el=$(v),first=curKey===null;
if(!first&&key!==curKey)["ldbc","ldart"].forEach(function(i){var e=$(i);if(e)e.parentNode.removeChild(e)});
if(!first&&key!==curKey&&!RM&&v!=="home"){el.classList.remove("enter");void el.offsetWidth;el.classList.add("enter")}
curKey=key;
if(v==="home"&&h&&$(h)&&h!=="tresc"&&!sy){$(h).scrollIntoView();return}
window.scrollTo(0,sy);
if(!first&&v!=="home"&&v!=="panel"&&document.activeElement!==$("q")){var t=el.querySelector("h1");if(t){t.setAttribute("tabindex","-1");t.focus({preventScroll:true})}}}

var BLOG=[
{k:"paprykarz",c:"paprykarz",n:"Historia paprykarza",lead:"Jak afrykańskie danie trafiło do szczecińskiej puszki i dlaczego ma swój pomnik.",i:"jar",fit:1,t:[
"Paprykarz szczeciński urodził się w 1965 roku, daleko od Szczecina – na statkach dalekomorskich połowów. Technolodzy ze statków-chłodni Przedsiębiorstwa Połowów Dalekomorskich i Usług Rybackich „Gryf” spróbowali w jednym z afrykańskich portów lokalnego dania czop-czop: ryby z ryżem i bardzo ostrą przyprawą pima. Tak wspominał to Bogusław Borysewicz, założyciel zakładu Gryfa.",
"Pierwszy paprykarz powstawał z mięsa afrykańskich ryb, pulpy pomidorowej z Bułgarii, Węgier i Rumunii, ostrej papryczki pima, warzyw i przypraw. Z czasem trafiały do niego także ścinki z krojenia zamrożonych bloków rybnych. Gdy pod koniec lat 60. polskie rybołówstwo traciło łowiska u wybrzeży Afryki Zachodniej, w puszkach pojawiły się atlantyckie ryby: mintaj i miruna.",
"Z taśmy produkcyjnej paprykarz zjeżdżał od 1967 roku i szybko stał się jednym z najbardziej rozpoznawalnych smaków PRL-u. W 2010 roku wpisano go na Listę Produktów Tradycyjnych województwa zachodniopomorskiego. Do dziś zdarza się, że szczecinian – a zwłaszcza kibiców Pogoni – reszta Polski nazywa żartobliwie „paprykarzami”.",
"W 2020 roku na placu Gryfitów stanęła wielka, częściowo otwarta puszka paprykarza zaprojektowana przez Bogusława Dydka. Pomnik od początku miał tylu fanów co krytyków, po dwóch miesiącach zniknął, a latem 2021 roku wrócił na swoje miejsce. Warto zrobić sobie przy nim zdjęcie – a potem wpaść do nas po słoik."]},
{k:"paprykrowki",c:"krowki",n:"Historia paprykrówek",lead:"Krówki o smaku paprykarza. Brzmi jak żart, smakuje jak Szczecin.",i:"candy",t:[
"Paprykrówki to połączenie dwóch polskich klasyków: ciągnącej się krówki i paprykarza szczecińskiego. Najczęściej kupują je ci, którzy szukają pamiątki z przymrużeniem oka – takiej, o której będzie się rozmawiać przy stole.",
"Pakujemy je w czerwone papierki Made in Szczecin, więc dobrze wyglądają w paczce prezentowej. Spróbuj ich solo albo w zestawie „Słodki Szczecin” razem z piernikami."]},
{k:"szmula",c:"kubki",n:"Szczecińska szmula",lead:"Skąd napis na kubku, co znaczy i kim jest jej many.",i:"mug",t:[
"Gdy zapytać szczecinian o słowa z lokalnej mowy, najczęściej padają dwa: szmula i many. Szmula to w potocznej mowie atrakcyjna, fajna dziewczyna – „ale z niej szmula” było komplementem. Many to chłopak przebojowy, rozrywkowy, dusza towarzystwa.",
"Językoznawcy zauważają, że starsze pokolenie tych słów często nie zna albo kojarzy je z dawnym półświatkiem, a szmula w znaczeniu ‘atrakcyjna dziewczyna’ trafiła też do słownika gwary uczniowskiej z 1991 roku, więc nie jest wyłącznie szczecińska. W Szczecinie zadomowiła się jednak na dobre.",
"Dlatego kubek „Szczecińska szmula” ma od niedawna parę: kubek „Szczeciński many”. Razem tworzą zestaw, który świetnie sprawdza się jako prezent dla dwojga."]},
{k:"pierniki",c:"pierniki",n:"Szczecińskie pierniki",lead:"Kotwice, statki i marynarze. Toruń nie ma monopolu na pierniki.",ic:"anchor",t:[
"Wszyscy znają pierniki toruńskie, ale pierniki ze Szczecina były kiedyś równie sławne. Pachnące korzennymi przyprawami ciastka w kształcie kotwic, statków i marynarzy miały szczególne miejsce w portowej tradycji miasta.",
"Szczeciński piernik piecze się według tradycyjnej, przedwojennej receptury i lukruje ręcznie, sztuka po sztuce. W 2011 roku trafił na Listę Produktów Tradycyjnych województwa zachodniopomorskiego. Od 1963 roku na Pogodnie piecze go rodzinna cukiernia Filipinka.",
"U nas znajdziesz pierniki pojedynczo, w puszce i w zestawie „Słodki Szczecin”."]}
];
function renderAbout(){$("about").innerHTML=crumbs([["O nas"]])+'<h1>O nas</h1><img src="'+IMG.display+'"'+ss("display","(min-width: 901px) 760px, 100vw")+' alt="Wystawa przed sklepem Made in Szczecin" loading="lazy"><p>Made in Szczecin to mały sklep przy ulicy Siennej 11, kilka kroków od Rynku Siennego i Starego Ratusza. Zbieramy w jednym miejscu to, z czym Szczecin kojarzy się najbardziej: paprykarz, gryfa, port, żagle i lokalne słówka, których nie zrozumie nikt spoza miasta.</p><p>Stawiamy na rzeczy, które da się podarować z uśmiechem: smaki do spróbowania, kubki i koszulki do noszenia na co dzień, drewniane rybki i pocztówki do powieszenia na ścianie. Część produktów przygotowujemy razem z lokalnymi wytwórcami.</p><p>Zajrzyj do nas przy Siennej 11 albo zamów online – wysyłamy w całej Polsce.</p>'}
function renderBlog(){$("blog").innerHTML=crumbs([["Blog"]])+'<h1>Dziennik pokładowy</h1><p class="lead2">Historie, smaki i szczecińskie ciekawostki.</p><div class="grid blogg" id="bgrid">'+BLOG.map(function(b){return '<a class="post" href="#blog-'+b.k+'"><div class="pic">'+(imgSrc(b)?pic(b,""):ph(b,1))+'</div><h2 class="ct">'+esc(b.n)+'</h2><p>'+esc(b.lead)+'</p></a>'}).join("")+'</div>'}
function renderPost(b){$("post").innerHTML='<div id="postc">'+crumbs([["Blog","blog"],[b.n]])+'</div><h1 id="postt">'+esc(b.n)+'</h1>'+(b.i&&IMG[b.i]?'<img id="posti" src="'+IMG[b.i]+'" alt="">':'')+'<div id="postb">'+b.t.map(function(p){return '<p>'+esc(p)+'</p>'}).join("")+'</div><div id="postx">'+postX(b)+'</div>'}
function postX(b){var c=b.c?cat(b.c):null;if(!c||vC().indexOf(c)<0)return '<p><a class="cta" href="#produkty">Zobacz produkty</a></p>';
var l=vP().filter(function(p){return p.c===c.k}).sort(function(x,y){return (imgSrc(y)?1:0)-(imgSrc(x)?1:0)}).slice(0,4);
return (l.length?'<section class="prel" aria-labelledby="prelh"><h2 id="prelh">W naszym sklepie</h2><div class="grid">'+l.map(function(p){return card(p,0,3)}).join("")+'</div></section>':'')+'<p class="pcta"><a class="cta" href="#'+c.k+'">Zobacz kategorię: '+esc(c.n)+'</a></p>'}
function company(){return esc(SHOP.firm||"Made in Szczecin")+', '+esc(addrText())+(SHOP.nip?', NIP: '+esc(SHOP.nip):'')+(SHOP.email?', e-mail: '+esc(SHOP.email):'')+(SHOP.phone?', tel. '+esc(SHOP.phone):'')}
var DEMOF='<p class="note demo">Tryb demonstracyjny: wiadomość zapisze się tylko w tej przeglądarce i zobaczysz ją w panelu sklepu. W działającym sklepie trafi na e-mail sklepu.</p>';
var PV='<p class="pvn">Twoje dane wykorzystamy tylko do odpowiedzi na wiadomość. Więcej w <a class="lnk" href="#prywatnosc">polityce prywatności</a>.</p>';
var INFO={
dostawa:{n:"Dostawa i płatności",h:function(){return '<table class="tb"><thead><tr><th scope="col">Dostawa</th><th scope="col">Koszt</th><th scope="col">Czas</th></tr></thead><tbody>'+SHIP.map(function(s){return '<tr><td>'+s.n+'</td><td>'+(s.p?zl(s.p)+(s.free&&FREE>0?' (0 zł od '+zl(FREE)+')':''):'0 zł')+'</td><td>'+s.t+'</td></tr>'}).join("")+'</tbody></table><h2>Płatności</h2><p>'+PAYS.map(function(p){return p.n}).join(", ")+'.</p><h2>Wysyłka za granicę</h2><p>Wysyłamy też do Niemiec i innych krajów UE. Napisz do nas, a policzymy koszt przesyłki.</p>'}},
zwroty:{n:"Zwroty i reklamacje",h:function(){return '<h2>Odstąpienie od umowy</h2><p>Kupując przez internet, masz 14 dni na odstąpienie od umowy bez podawania przyczyny. Zwracamy płatność, w tym koszt najtańszej zwykłej dostawy, najpóźniej w ciągu 14 dni od otrzymania Twojego oświadczenia.</p><p>Prawo odstąpienia może nie przysługiwać w przypadkach wymienionych w art. 38 ustawy o prawach konsumenta, np. dla żywności w zapieczętowanym opakowaniu, które otwarto po dostarczeniu.</p><div class="box" id="wbox"><h2>Odstąp od umowy tutaj</h2><p>Masz konto? Zrób to w zakładce <a class="lnk" href="#konto">Moje konto</a>. Bez konta wpisz numer zamówienia i e-mail.</p>'+fld("wn","Numer zamówienia",'<input id="wn" placeholder="np. Z-1001" autocomplete="off">')+fld("we","E-mail podany przy zamówieniu",'<input id="we" type="email" autocomplete="email">')+'<button type="button" class="cta" data-act="wdg">Dalej</button></div>'+acc("Wzór formularza odstąpienia od umowy",'<pre class="wdf">'+esc(wdForm())+'</pre><button type="button" class="add ghost" data-act="wdform">Pobierz formularz (TXT)</button>',false)+'<h2>Reklamacje</h2><p>Jeśli produkt jest niezgodny z umową, napisz do nas przez <a class="lnk" href="#kontakt">formularz kontaktowy</a>'+(SHOP.email?' albo na adres <a class="lnk" href="mailto:'+esc(SHOP.email)+'">'+esc(SHOP.email)+'</a>':'')+'. Na reklamację odpowiadamy w ciągu 14 dni.</p><p>Zwroty i reklamowane produkty wysyłaj na adres: <b>Made in Szczecin, '+esc(addrText())+'</b>.</p>'}},
regulamin:{n:"Regulamin sklepu",h:function(){var ct='formularz na stronie <a class="lnk" href="#kontakt">Kontakt</a>'+(SHOP.email?', e-mail <a class="lnk" href="mailto:'+esc(SHOP.email)+'">'+esc(SHOP.email)+'</a>':'')+(SHOP.phone?', telefon '+esc(SHOP.phone):'');
return '<p class="note">Projekt regulaminu – przed startem sprzedaży sprawdzi go prawnik.</p>'+
'<h2>§1. Informacje ogólne</h2><p>1. Sklep internetowy Made in Szczecin prowadzi '+company()+'. Kontakt ze sklepem: '+ct+'.</p><p>2. Regulamin określa zasady składania zamówień, płatności, dostawy, odstąpienia od umowy i reklamacji. Jest dostępny bezpłatnie na tej stronie i można go zapisać lub wydrukować.</p><p>3. Konsument to osoba fizyczna kupująca w celu niezwiązanym bezpośrednio z jej działalnością gospodarczą lub zawodową. Przepisy o konsumentach stosujemy także do osoby fizycznej prowadzącej działalność, gdy umowa nie ma dla niej charakteru zawodowego.</p>'+
'<h2>§2. Wymagania techniczne</h2><p>Do korzystania ze sklepu potrzebne jest urządzenie z dostępem do internetu, aktualna przeglądarka z włączoną obsługą JavaScript oraz adres e-mail. Zakazane jest przesyłanie treści o charakterze bezprawnym.</p>'+
'<h2>§3. Zamówienia</h2><p>1. Zamówienie można złożyć przez całą dobę, także bez zakładania konta.</p><p>2. Aby złożyć zamówienie, dodaj produkty do koszyka, wybierz sposób dostawy i płatności, podaj dane i kliknij „Zamawiam z obowiązkiem zapłaty”.</p><p>3. Po złożeniu zamówienia wysyłamy e-mail z potwierdzeniem jego otrzymania. Umowa sprzedaży zostaje zawarta z chwilą otrzymania przez Klienta potwierdzenia przyjęcia zamówienia do realizacji.</p><p>4. Konto Klienta jest bezpłatne. Można je usunąć w każdej chwili, pisząc do nas.</p>'+
'<h2>§4. Ceny i płatności</h2><p>1. Ceny są podane w złotych i zawierają podatek VAT. Nie obejmują kosztów dostawy, które widać w koszyku i w kasie przed złożeniem zamówienia.</p><p>2. Przy obniżce ceny podajemy także najniższą cenę z 30 dni przed obniżką.</p><p>3. Sposoby płatności: '+PAYS.map(function(x){return x.n}).join(", ")+'. Płatność w sklepie jest możliwa tylko przy odbiorze osobistym.</p><p>4. Przy przelewie tradycyjnym realizację zaczynamy po zaksięgowaniu wpłaty.</p>'+
'<h2>§5. Dostawa</h2><p>1. Dostarczamy zamówienia na terenie Polski: '+SHIP.map(function(x){return esc(x.n)+' – '+(x.p?zl(x.p):'0 zł')+', '+esc(x.t)}).join("; ")+'.'+(FREE>0?' Dostawa paczkomatem i kurierem jest bezpłatna przy zamówieniu od '+zl(FREE)+'.':'')+'</p><p>2. Czas wysyłki liczymy od zaksięgowania płatności, a przy płatności przy odbiorze – od złożenia zamówienia.</p><p>3. Wysyłkę za granicę ustalamy indywidualnie.</p>'+
'<h2>§6. Odstąpienie od umowy</h2><p>1. Konsument może odstąpić od umowy zawartej na odległość w ciągu 14 dni bez podawania przyczyny. Termin biegnie od dnia, w którym Konsument lub wskazana przez niego osoba inna niż przewoźnik weszła w posiadanie rzeczy.</p><p>2. Wystarczy przed upływem terminu wysłać oświadczenie: przez formularz na stronie <a class="lnk" href="#zwroty">Zwroty i reklamacje</a>, z konta Klienta, e-mailem albo pocztą. Można skorzystać z wzoru formularza.</p><p>3. Zwracamy płatność, w tym koszt najtańszego zwykłego sposobu dostawy, w ciągu 14 dni od otrzymania oświadczenia, tym samym sposobem płatności, chyba że Konsument zgodzi się na inny. Możemy wstrzymać zwrot do czasu otrzymania rzeczy albo dowodu jej odesłania.</p><p>4. Konsument odsyła rzecz w ciągu 14 dni od odstąpienia na adres: '+company()+' i ponosi bezpośredni koszt jej zwrotu.</p><p>5. Prawo odstąpienia nie przysługuje m.in. przy rzeczach szybko psujących się lub z krótkim terminem przydatności do użycia oraz przy rzeczach w zapieczętowanym opakowaniu, których po otwarciu nie można zwrócić ze względu na ochronę zdrowia lub ze względów higienicznych, jeżeli opakowanie zostało otwarte po dostarczeniu (art. 38 ustawy o prawach konsumenta).</p>'+
'<h2>§7. Reklamacje</h2><p>1. Odpowiadamy za zgodność towaru z umową. Jeśli towar jest niezgodny z umową, Konsument może żądać jego naprawy albo wymiany, a w przypadkach określonych w ustawie o prawach konsumenta – obniżenia ceny albo odstąpienia od umowy.</p><p>2. Odpowiadamy za brak zgodności towaru z umową, który ujawni się w ciągu 2 lat od jego dostarczenia.</p><p>3. Reklamację można złożyć przez '+ct+' albo pisemnie na adres sklepu. Prosimy podać numer zamówienia, opis problemu i oczekiwane rozwiązanie.</p><p>4. Na reklamację odpowiadamy w ciągu 14 dni od jej otrzymania.</p>'+
'<h2>§8. Pozasądowe rozwiązywanie sporów</h2><p>Konsument może skorzystać z pozasądowych sposobów rozpatrywania reklamacji i dochodzenia roszczeń, m.in. z pomocy miejskiego lub powiatowego rzecznika konsumentów albo wojewódzkiego inspektoratu Inspekcji Handlowej. Więcej informacji podaje Urząd Ochrony Konkurencji i Konsumentów na stronie uokik.gov.pl.</p>'+
'<h2>§9. Dane osobowe</h2><p>Zasady przetwarzania danych osobowych opisuje <a class="lnk" href="#prywatnosc">Polityka prywatności</a>.</p>'+
'<h2>§10. Postanowienia końcowe</h2><p>1. Zmiany regulaminu nie dotyczą zamówień złożonych przed ich wejściem w życie.</p><p>2. W sprawach nieuregulowanych stosuje się przepisy prawa polskiego, w szczególności Kodeksu cywilnego i ustawy o prawach konsumenta.</p><p>3. Regulamin obowiązuje od dnia uruchomienia sprzedaży w sklepie internetowym.</p>'}},
prywatnosc:{n:"Polityka prywatności",h:function(){return '<p class="note">Projekt polityki prywatności – przed startem sprzedaży sprawdzi go prawnik.</p>'+
'<h2>1. Administrator danych</h2><p>Administratorem Twoich danych osobowych jest '+company()+'. W sprawach dotyczących danych napisz przez <a class="lnk" href="#kontakt">formularz kontaktowy</a>'+(SHOP.email?' albo na adres <a class="lnk" href="mailto:'+esc(SHOP.email)+'">'+esc(SHOP.email)+'</a>':'')+'.</p>'+
'<h2>2. Cele i podstawy przetwarzania</h2><ul class="ol"><li>realizacja zamówienia i umowy sprzedaży, w tym dostawa i płatność – art. 6 ust. 1 lit. b RODO;</li><li>prowadzenie konta Klienta – art. 6 ust. 1 lit. b RODO;</li><li>obsługa reklamacji i odstąpień od umowy oraz dokumentacja księgowa – art. 6 ust. 1 lit. c RODO (obowiązek prawny);</li><li>odpowiedź na wiadomości z formularza kontaktowego i zapytania firm – art. 6 ust. 1 lit. f RODO (uzasadniony interes, czyli kontakt z Tobą);</li><li>wysyłka newslettera – Twoja zgoda, art. 6 ust. 1 lit. a RODO; zgodę możesz wycofać w każdej chwili;</li><li>ustalenie, dochodzenie lub obrona roszczeń – art. 6 ust. 1 lit. f RODO.</li></ul>'+
'<h2>3. Komu przekazujemy dane</h2><p>Dane przekazujemy tylko wtedy, gdy jest to potrzebne do realizacji zamówienia lub działania sklepu: InPost i firmom kurierskim (dostawa), operatorowi płatności (płatności online), biuru rachunkowemu oraz dostawcom hostingu i poczty e-mail.</p>'+
'<h2>4. Jak długo przechowujemy dane</h2><p>Dane z zamówień – przez czas realizacji umowy, a potem do upływu terminów przedawnienia roszczeń i obowiązków podatkowych. Dane konta – do jego usunięcia. Adres do newslettera – do wycofania zgody. Wiadomości z formularza – przez czas potrzebny do odpowiedzi i dalszej korespondencji.</p>'+
'<h2>5. Twoje prawa</h2><p>Masz prawo dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania i przeniesienia, prawo sprzeciwu wobec przetwarzania opartego na uzasadnionym interesie oraz prawo wycofania zgody w dowolnym momencie (bez wpływu na wcześniejsze przetwarzanie). Możesz złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych. Podanie danych jest dobrowolne, ale bez nich nie zrealizujemy zamówienia ani nie odpowiemy na wiadomość.</p>'+
'<h2>6. Pamięć przeglądarki i cookies</h2><p>Sklep zapisuje w pamięci Twojej przeglądarki zawartość koszyka, listę ulubionych i wybrany paczkomat, żeby działały między wizytami. Nie używamy cookies reklamowych ani analitycznych. Wyszukiwarka paczkomatów wysyła do InPost wpisany kod pocztowy lub adres, a po kliknięciu „Pokaż najbliższe mojej lokalizacji” – Twoje przybliżone położenie, jeśli zgodzisz się na to w przeglądarce.</p>'+
'<h2>7. Zmiany</h2><p>O zmianach polityki prywatności poinformujemy na tej stronie.</p>'}},
kontakt:{n:"Kontakt",h:function(){return '<div class="two"><div class="box"><img class="kimg" src="'+IMG.store+'"'+ss("store","(min-width: 901px) 560px, 100vw")+' alt="Witryna sklepu Made in Szczecin przy ul. Siennej 11" loading="lazy"><h2>Sklep stacjonarny</h2><p><b>Made in Szczecin</b><br>'+esc(addrText())+'</p>'+(SHOP.hours?'<p><b>Godziny otwarcia</b><br>'+hoursHtml()+'</p>':'')+(SHOP.email||SHOP.phone?'<p>'+(SHOP.email?'E-mail: <a class="lnk" href="mailto:'+esc(SHOP.email)+'">'+esc(SHOP.email)+'</a>':'')+(SHOP.email&&SHOP.phone?'<br>':'')+(SHOP.phone?'Telefon: <a class="lnk" href="'+telHref(SHOP.phone)+'">'+esc(SHOP.phone)+'</a>':'')+'</p>':'')+'<p><a class="lnk" href="'+mapUrl()+'" target="_blank" rel="noopener">Pokaż na mapie</a></p></div><div class="box" id="cbox"><h2>Napisz do nas</h2>'+DEMOF+fld("cn","Imię",'<input id="cn" autocomplete="name">')+fld("ce","E-mail",'<input id="ce" type="email" autocomplete="email">')+fld("cm","Wiadomość",'<textarea id="cm" rows="4"></textarea>')+'<button type="button" class="cta" data-act="msg">Wyślij wiadomość</button>'+PV+'</div></div>'}},
"dla-firm":{n:"Upominki dla firm",h:function(){return '<p>Szukasz prezentów dla kontrahentów, gości konferencji albo zespołu? Przygotujemy zestawy ze szczecińskimi smakami i pamiątkami, z kartką lub naklejką z Twoim logo, w ilościach od 10 sztuk.</p><div class="two"><div class="box"><img class="kimg fimg" src="'+IMG.candy+'" alt="Paprykrówki w czerwonych papierkach Made in Szczecin" loading="lazy"><h2>Co możemy przygotować</h2><ul class="ol"><li>Paczki z paprykarzem, krówkami i piernikami</li><li>Kubki i torby z grafiką Szczecina</li><li>Zestawy dla gości z zagranicy z opisem po angielsku lub niemiecku</li><li>Dostawę do biura w Szczecinie</li></ul></div><div class="box" id="fbox"><h2>Zapytaj o wycenę</h2>'+DEMOF+fld("fn","Firma",'<input id="fn" autocomplete="organization">')+fld("fe","E-mail",'<input id="fe" type="email" autocomplete="email">')+fld("fq","Liczba zestawów i budżet na sztukę",'<input id="fq" placeholder="np. 40 szt., ok. 80 zł">')+fld("fm","Termin i szczegóły",'<textarea id="fm" rows="3"></textarea>')+'<button type="button" class="cta" data-act="lead">Wyślij zapytanie</button>'+PV+'</div></div>'}}
};
function renderInfo(k){$("info").innerHTML='<div id="infoc">'+crumbs([[INFO[k].n]])+'</div><h1 id="infot">'+esc(INFO[k].n)+'</h1><div id="infob">'+INFO[k].h()+'</div>'}

/* ---------- konta i zamówienia (demo w przeglądarce) ---------- */
var ST=["Nowe","Opłacone","Wysłane","Zrealizowane","Odstąpienie zgłoszone","Anulowane"],DB={users:[],orders:[],leads:[],nl:[],seller:null,uid:null},isSeller=false,wdOpen=null;
try{var raw=localStorage.getItem("mis_db");if(raw)DB=Object.assign(DB,JSON.parse(raw))}catch(e){}
if(!DB.leads)DB.leads=[];if(!DB.nl)DB.nl=[];
function save(){try{localStorage.setItem("mis_db",JSON.stringify(DB))}catch(e){}}
function hx(b){return Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,"0")}).join("")}
function hsOld(s){return crypto.subtle.digest("SHA-256",new TextEncoder().encode("mis|"+s)).then(hx)}
function hSalt(){if(!DB.salt||!/^[0-9a-f]{32}$/.test(DB.salt)){var a=new Uint8Array(16);crypto.getRandomValues(a);DB.salt=hx(a);save()}return DB.salt}
function hs(s){var salt=hSalt(),te=new TextEncoder();return crypto.subtle.importKey("raw",te.encode(s),"PBKDF2",false,["deriveBits"]).then(function(k){return crypto.subtle.deriveBits({name:"PBKDF2",salt:te.encode("mis|"+salt),iterations:210000,hash:"SHA-256"},k,256)}).then(function(b){return "p2$"+hx(b)})}
function hck(s,stored){if(!stored)return Promise.resolve(false);return (String(stored).indexOf("p2$")===0?hs(s):hsOld(s)).then(function(x){return x===stored})}
function me(){return DB.users.filter(function(u){return u.id===DB.uid})[0]}
function val(i){var e=$(i);return e?e.value.trim():""}
function err(i,m){var e=$(i);if(e)e.textContent=m}
function dt(ts){return new Date(ts).toLocaleDateString("pl-PL")}
function fn(p){var c=cat(p.c);return (c&&!dupCat(p,c)?c.n+": ":"")+p.n}
function sum(os){return os.filter(function(o){return o.st!=="Anulowane"&&o.st!=="Odstąpienie zgłoszone"}).reduce(function(s,o){return s+o.total},0)}
function okEmail(e){return /^\S+@\S+\.\S+$/.test(e)}
var NOTE='<p class="note">Tryb demonstracyjny: konta, zamówienia i wiadomości zapisują się tylko w tej przeglądarce i nie trafiają na serwer. Żadne płatności nie są pobierane.</p>';
var chk={s:"paczkomat",pay:"blik",done:null,lk:null,inv:false,f:{},lq:""};
try{var cdr=JSON.parse(sessionStorage.getItem("mis_chk")||"null");if(cdr&&typeof cdr==="object"){if(cdr.f&&typeof cdr.f==="object")chk.f=cdr.f;if(SHIP.some(function(x){return x.k===cdr.s}))chk.s=cdr.s;if(PAYS.some(function(x){return x.k===cdr.pay}))chk.pay=cdr.pay;chk.inv=!!cdr.inv}}catch(e){}
function chkSave(){try{sessionStorage.setItem("mis_chk",JSON.stringify({f:chk.f,s:chk.s,pay:chk.pay,inv:chk.inv}))}catch(e){}}
try{chk.lk=JSON.parse(localStorage.getItem("mis_locker")||"null")}catch(e){}
function shipCost(s,sub){return s.free&&FREE>0&&sub>=FREE?0:s.p}
function cfv(k){return chk.f[k]!=null?chk.f[k]:""}
function cfI(id,lab,attrs,hint){return fld(id,lab,'<input id="'+id+'" data-cf="'+id+'" value="'+esc(cfv(id))+'" '+(attrs||"")+'>',{hint:hint})}
function okPhone(t){var d=String(t).replace(/[\s\-()]/g,"");return /^(\+48|0048)?\d{9}$/.test(d)||/^(\+|00)[1-9]\d{6,14}$/.test(d)}
function nipNorm(n){return String(n||"").replace(/\s/g,"").toUpperCase().replace(/^PL/,"").replace(/[^0-9]/g,"")}
function okMob(t){var d=String(t).replace(/[\s-]/g,"").replace(/^(\+48|0048)/,"");return /^(45|5[0137]|6[069]|7[2389]|88)\d{7}$/.test(d)}
function okNip(n){n=nipNorm(n);if(!/^\d{10}$/.test(n))return false;var w=[6,5,7,2,3,4,5,6,7],s=0;for(var i=0;i<9;i++)s+=w[i]*+n[i];return s%11===+n[9]}
function fmtPc(v){var m=String(v).trim().match(/^(\d{2})-?(\d{3})$/);return m?m[1]+"-"+m[2]:null}
function renderCheckout(){var h='<h1>Kasa</h1>'+NOTE,bk=document.querySelector("#checkout>.back");if(bk)bk.hidden=!!(coOid||(chk.done&&!Object.keys(cart).length));
if(coOid){var od=DB.orders.filter(function(o){return o.id===coOid})[0];$("chb").innerHTML=od?'<h1>Dziękujemy za zamówienie</h1>'+NOTE+doneHtml(od):'<h1>Zamówienie '+esc(coOid)+'</h1>'+emptyState(null,"Nie znaleźliśmy tego zamówienia w tej przeglądarce.",'<a class="cta" href="#produkty">Wróć do sklepu</a>');return}
if(chk.done&&!Object.keys(cart).length){$("chb").innerHTML='<h1>Dziękujemy za zamówienie</h1>'+NOTE+doneHtml(chk.done);return}chk.done=null;
if(!Object.keys(cart).length){$("chb").innerHTML=h+emptyState(null,"Koszyk jest pusty.",'<a class="cta" href="#produkty">Wybierz produkty</a>');return}
var u=me()||{};if(u.name&&chk.f.kn==null)chk.f.kn=u.name;if(u.email&&chk.f.ke==null)chk.f.ke=u.email;[["kt","tel"],["ka","street"],["kpc","pc"],["kc","city"]].forEach(function(m){if(u[m[1]]&&chk.f[m[0]]==null)chk.f[m[0]]=u[m[1]]});
h+='<div class="cotop"><span><span id="kcnt"></span>, razem <b id="ktot2"></b></span><button type="button" class="lnkb" data-act="gosum">Zobacz podsumowanie</button></div><div class="two co"><div class="cof">';
h+='<section class="box" aria-labelledby="ck1"><h2 id="ck1">1. Dostawa</h2><div class="opts" role="radiogroup" aria-labelledby="ck1">'+SHIP.map(function(s){return '<label class="opt"><input type="radio" name="ship" value="'+s.k+'"'+(chk.s===s.k?' checked':'')+'><span>'+esc(s.n)+'<small>'+s.t+'</small></span><b id="sc-'+s.k+'"></b></label>'}).join("")+'</div><p class="shint" id="shint"></p><div id="shipx"></div></section>';
h+='<section class="box" aria-labelledby="ck2"><h2 id="ck2">2. Dane kontaktowe</h2>'+(me()?'':'<p class="note">Kupujesz bez konta. Masz konto? <a class="lnk" href="#konto">Zaloguj się</a>.</p>')+cfI("kn","Imię i nazwisko",'autocomplete="name"')+'<div class="grid2">'+cfI("ke","E-mail",'type="email" autocomplete="email"')+cfI("kt","Telefon",'type="tel" autocomplete="tel" placeholder="np. 600 100 200"','<span id="kth"></span>')+'</div>'+
'<label class="chkb"><input type="checkbox" id="kinv"'+(chk.inv?' checked':'')+'><span>Potrzebuję faktury na firmę</span></label><div id="kinvf"'+(chk.inv?'':' hidden')+'>'+cfI("kfn","Nazwa firmy",'autocomplete="organization"')+'<div class="grid2">'+cfI("kfnip","NIP",'inputmode="numeric" placeholder="10 cyfr"')+cfI("kfa","Adres firmy",'autocomplete="off"')+'</div></div>'+
fld("kno","Uwagi do zamówienia (opcjonalnie)",'<textarea id="kno" data-cf="kno" rows="2">'+esc(cfv("kno"))+'</textarea>')+'</section>';
h+='<section class="box" aria-labelledby="ck3"><h2 id="ck3">3. Płatność</h2><div id="pays" role="radiogroup" aria-labelledby="ck3"></div></section></div>';
h+='<aside class="box sum" aria-labelledby="ck4"><h2 id="ck4">Twoje zamówienie</h2><ul class="sit">'+Object.keys(cart).map(function(k){var x=byKey(k),c=cat(x.c),v=k.split("|")[1];return '<li>'+thumb(x)+'<div>'+(c&&!dupCat(x,c)?'<small>'+esc(c.n)+'</small>':'')+'<span>'+esc(x.n)+'</span>'+(v?'<small>'+esc(x.vn||"Wariant")+': '+esc(v)+'</small>':'')+'<small>'+cart[k]+' × '+zl(x.p)+'</small></div><b>'+zl(x.p*cart[k])+'</b></li>'}).join("")+'</ul><button type="button" class="lnkb" data-open-cart>Zmień zawartość koszyka</button>'+
'<div class="sl"><span>Produkty</span><span id="ksub"></span></div><div class="sl"><span>Dostawa</span><span id="kship"></span></div><div class="sl tt"><span>Razem</span><span id="ktot"></span></div>'+
'<label class="chkb"><input type="checkbox" id="kreg"><span>Akceptuję <a class="lnk" href="#regulamin" target="_blank">regulamin</a> i zapoznałem/-am się z <a class="lnk" href="#zwroty" target="_blank">zasadami zwrotów</a>.</span></label><p class="ferr" id="kreg_e"></p><button type="button" class="pay" data-act="order">Zamawiam z obowiązkiem zapłaty</button><p class="err" id="kerr" role="alert"></p></aside></div>';
$("chb").innerHTML=h;updCheckout()}
function updCheckout(){var sub=subtotal(),s=SHIP.filter(function(x){return x.k===chk.s})[0],sc;
SHIP.forEach(function(x){var e=$("sc-"+x.k);if(e)e.textContent=zl(shipCost(x,sub))});
if(chk.s!=="odbior"&&chk.pay==="sklep")chk.pay="blik";
$("pays").innerHTML=PAYS.filter(function(p){return !p.only||p.only===chk.s}).map(function(p){return '<label class="opt"><input type="radio" name="pay" value="'+p.k+'"'+(chk.pay===p.k?' checked':'')+'><span>'+p.n+'</span></label>'}).join("");
var x=$("shipx");
if(chk.s==="paczkomat")x.innerHTML=lkHtml();
else if(chk.s==="kurier")x.innerHTML='<div class="kadr"><h3>Adres dostawy</h3>'+cfI("ka","Ulica i numer domu",'autocomplete="street-address"')+'<div class="grid2">'+cfI("kpc","Kod pocztowy",'autocomplete="postal-code" inputmode="numeric" placeholder="00-000"')+cfI("kc","Miasto",'autocomplete="address-level2"')+'</div></div>';
else x.innerHTML='<div class="kadr"><p><b>Odbiór w sklepie Made in Szczecin</b><br>'+esc(addrText())+(SHOP.hours?'<br>'+hoursHtml():'')+'</p><p class="hint">Napiszemy do Ciebie, gdy zamówienie będzie gotowe do odbioru.</p></div>';
$("kth").textContent=chk.s==="paczkomat"?"Na ten numer InPost wyśle kod odbioru.":chk.s==="kurier"?"Kurier może zadzwonić przed dostawą.":"Opcjonalnie. Zadzwonimy, gdy zamówienie będzie gotowe.";
var shx=FREE<=0||chk.s==="odbior"?"":sub>=FREE?"Dostawa paczkomatem i kurierem jest gratis.":"Do darmowej dostawy brakuje "+zl(FREE-sub)+".";$("shint").textContent=shx;$("shint").hidden=!shx;
sc=shipCost(s,sub);$("ksub").textContent=zl(sub);$("kship").textContent=zl(sc);$("ktot").textContent=zl(sub+sc);
$("ktot2").textContent=zl(sub+sc);$("kcnt").textContent=nProd(Object.keys(cart).reduce(function(a,k){return a+cart[k]},0));chkClr()}
function chkClr(){var k=$("kerr"),b=$("chb");if(k&&k.textContent&&b&&!b.querySelector('[aria-invalid="true"]'))k.textContent=""}
var LKAPI="https://api-pl-points.easypack24.net/v1/points",LKF="name,type,status,address,address_details,location_description,opening_hours,location_247,distance",lkRes=[],lkState="",lkMsg="",lkRun0=0;
function lkCap(s){s=String(s||"");return s.charAt(0).toUpperCase()+s.slice(1)}
function lkHtml(){var l=chk.lk;
if(l)return '<div class="lksel" id="lkbox"><div><b>'+esc((l.t||"Paczkomat")+" "+l.n)+'</b>'+(l.a?'<span>'+esc(l.a)+'</span>':'')+(l.d?'<small>'+esc(lkCap(l.d))+'</small>':'')+(l.h?'<small>'+esc(lkCap(l.h))+'</small>':'')+'</div><button type="button" class="add sm ghost" data-act="lkchange">Zmień</button></div>';
return '<div class="lk" id="lkbox">'+fld("lkq","Znajdź paczkomat",'<div class="lkrow"><input id="lkq" placeholder="Kod pocztowy lub adres" autocomplete="off" value="'+esc(chk.lq)+'"><button type="button" class="add" data-act="lkfind">Szukaj</button></div>',{hint:'Np. 70-546, „Szczecin, Sienna” albo kod paczkomatu, np. SZC127M.'+(navigator.geolocation?' <button type="button" class="lnkb" data-act="lkgeo">Pokaż najbliższe mojej lokalizacji</button>':'')})+'<div id="lkres" aria-live="polite">'+lkResHtml()+'</div></div>'}
function fmtDist(d){return d<1000?Math.max(10,Math.round(d/10)*10)+" m":(d/1000).toFixed(1).replace(".",",")+" km"}
function lkResHtml(){if(lkState==="load")return '<p class="lkinfo">Szukam paczkomatów…</p>';
if(lkState==="err")return '<div class="note warn"><p>Nie udało się pobrać listy paczkomatów. Wpisz kod paczkomatu albo znajdź go na <a class="lnk" href="https://inpost.pl/znajdz-paczkomat" target="_blank" rel="noopener">mapie InPost</a>.</p><div class="lkrow"><label class="sr" for="lkman">Kod paczkomatu</label><input id="lkman" placeholder="np. SZC127M" autocomplete="off"><button type="button" class="add" data-act="lkman">Zapisz kod</button></div></div>';
if(lkState==="none")return '<p class="lkinfo">'+esc(lkMsg)+'</p>';
if(!lkRes.length)return "";
return '<p class="lkinfo">'+esc(lkMsg)+'</p><ul class="lkl">'+lkRes.map(function(p,i){return '<li><div class="lki"><b>'+esc(p.n)+'</b><span>'+esc(p.a)+'</span>'+(p.d?'<small>'+esc(lkCap(p.d))+'</small>':'')+'<small>'+esc([p.t,p.h].filter(Boolean).join(", "))+'</small></div><div class="lkr">'+(p.dist!=null?'<span class="lkd">'+fmtDist(p.dist)+'</span>':'')+'<button type="button" class="add sm" data-act="lkpick:'+i+'" aria-label="Wybierz '+esc(p.t+" "+p.n+", "+p.a)+'">Wybierz</button></div></li>'}).join("")+'</ul>'}
function lkMap(p){var a=p.address||{},ad=p.address_details||{};return{n:p.name,t:/^POP-/i.test(p.name)?"PaczkoPunkt":"Paczkomat",a:[a.line1,a.line2].filter(Boolean).join(", "),d:p.location_description||"",h:p.location_247||p.opening_hours==="24/7"?"czynny całą dobę":(p.opening_hours?"godziny: "+p.opening_hours:""),dist:p.distance!=null?p.distance:null,st:norm(ad.street||""),bn:parseInt(ad.building_number,10)||0}}
function lkFetch(qs){var ctl=window.AbortController?new AbortController():null,t=setTimeout(function(){if(ctl)ctl.abort()},10000);
return fetch(LKAPI+"?"+qs+"&type=parcel_locker&fields="+LKF,ctl?{signal:ctl.signal}:{}).then(function(r){clearTimeout(t);if(!r.ok)throw new Error("http "+r.status);return r.json()}).then(function(j){return (j.items||[]).filter(function(p){return p.status==="Operating"}).map(lkMap)})}
function lkCity(s){return s.toLowerCase().replace(/(^|[\s-])(\S)/g,function(m,a,b){return a+b.toUpperCase()})}
function lkPaint(){var r=$("lkres");if(r)r.innerHTML=lkResHtml()}
function lkFind(){var q=val("lkq");chk.lq=q;clearFe("lkq");
if(!q){showErr([["lkq","Wpisz kod pocztowy, miasto albo kod paczkomatu."]],$("chb"));return}
var m=q.match(/^(\d{2})-?(\d{3})$/),code=q.replace(/\s/g,"").toUpperCase(),parts=q.split(",").map(function(s){return s.trim()}).filter(Boolean),city=parts[0],street="";
if(m)return lkRun("relative_post_code="+m[1]+"-"+m[2]+"&sort_by=distance_to_relative_point&max_distance=15000&limit=10","Najbliżej kodu "+m[1]+"-"+m[2]+":");
if(/^(POP-)?[A-Z]{3}\d{1,4}[A-Z]{0,4}$/.test(code))return lkRun("name="+encodeURIComponent(code),"Paczkomat o kodzie "+code+":");
if(parts.length>1){if(/\d/.test(parts[0])&&!/\d/.test(parts[1])){city=parts[1];street=parts[0]}else street=parts.slice(1).join(" ")}
else if(/\d/.test(q)){showErr([["lkq","Dodaj miasto, np. „Szczecin, Sienna 11”, albo wpisz kod pocztowy."]],$("chb"));return}
city=lkCity(city);lkRun("city="+encodeURIComponent(city)+"&per_page=500","",street,city)}
function lkRun(qs,label,street,city){var run=++lkRun0;lkState="load";lkRes=[];lkPaint();
lkFetch(qs).then(function(l){if(run!==lkRun0)return;
if(city){var sw=street?norm(street).replace(/\d+\S*/g,"").replace(/\b(ul|al|aleja|pl|plac|os|osiedle)\b\.?/g,"").trim():"",num=parseInt((street.match(/\d+/)||["0"])[0],10);
l.sort(function(a,b){return a.st<b.st?-1:a.st>b.st?1:a.bn-b.bn});
var f=sw?l.filter(function(p){return p.st.indexOf(sw)>-1}):[];
if(f.length){if(num)f.sort(function(a,b){return Math.abs(a.bn-num)-Math.abs(b.bn-num)});l=f;label="Paczkomaty przy ulicy "+lkCity(sw)+", "+city+":"}
else if(l.length)label=(sw?"Przy tej ulicy nie ma paczkomatów. ":"")+"Paczkomaty w mieście "+city+(l.length>15?". Pokazujemy 15 – wpisz kod pocztowy, żeby zobaczyć najbliższe":"")+":";
l=l.slice(0,15)}else l=l.slice(0,10);
lkRes=l;lkState=l.length?"":"none";lkMsg=l.length?label:"Nie znaleźliśmy paczkomatów. Sprawdź pisownię albo wpisz kod pocztowy.";lkPaint()},
function(){if(run!==lkRun0)return;lkState="err";lkPaint()})}
function lkGeo(){if(!navigator.geolocation)return;lkState="load";lkRes=[];lkPaint();
navigator.geolocation.getCurrentPosition(function(pos){var c=pos.coords;lkRun("relative_point="+c.latitude.toFixed(5)+","+c.longitude.toFixed(5)+"&sort_by=distance_to_relative_point&max_distance=15000&limit=10","Najbliżej Twojej lokalizacji:")},function(){lkState="";lkPaint();showErr([["lkq","Nie udało się ustalić lokalizacji. Wpisz kod pocztowy."]],$("chb"))},{timeout:10000,maximumAge:600000})}
function lkSet(l){chk.lk=l;try{localStorage.setItem("mis_locker",JSON.stringify(l))}catch(e){}lkRes=[];lkState="";$("shipx").innerHTML=lkHtml();var b=document.querySelector("#lkbox [data-act=lkchange]");if(b)b.focus()}
function lkPick(i){var p=lkRes[i];if(!p)return;lkSet({n:p.n,t:p.t,a:p.a,d:p.d,h:p.h});toast("Wybrano: "+p.t+" "+p.n+".")}
function lkManual(){var c=val("lkman").replace(/\s/g,"").toUpperCase();if(!/^(POP-)?[A-Z]{3}\d{1,4}[A-Z]{0,4}$/.test(c))return toast("Kod paczkomatu wygląda tak: SZC127M.");lkSet({n:c,t:/^POP-/.test(c)?"PaczkoPunkt":"Paczkomat",a:"",d:"",h:""})}
function lkChange(){chk.lk=null;$("shipx").innerHTML=lkHtml();var f=$("lkq");if(f)f.focus()}
function placeOrder(){var f=function(k){return String(cfv(k)).trim()},bad=[],s=SHIP.filter(function(x){return x.k===chk.s})[0];
if(chk.s==="paczkomat"&&!chk.lk)bad.push(["lkq","Wybierz paczkomat, do którego wyślemy paczkę."]);
if(chk.s==="kurier"){if(!f("ka"))bad.push(["ka","Podaj ulicę i numer domu."]);if(!fmtPc(f("kpc")))bad.push(["kpc","Wpisz kod pocztowy w formacie 00-000."]);if(!f("kc"))bad.push(["kc","Podaj miasto."])}
if(!/\S+\s+\S+/.test(f("kn")))bad.push(["kn","Podaj imię i nazwisko."]);
if(!okEmail(f("ke")))bad.push(["ke","Podaj adres e-mail, np. jan@example.com."]);
if(chk.s!=="odbior"&&!f("kt"))bad.push(["kt","Podaj numer telefonu, np. 600 100 200."]);else if(f("kt")&&!okPhone(f("kt")))bad.push(["kt","Sprawdź numer telefonu, np. 600 100 200 albo +49 151 2345678."]);else if(chk.s==="paczkomat"&&!okMob(f("kt")))bad.push(["kt","Podaj numer komórkowy – InPost wyśle na niego SMS z kodem odbioru."]);
if(chk.inv){if(!f("kfn"))bad.push(["kfn","Podaj nazwę firmy."]);if(nipNorm(f("kfnip")).length!==10)bad.push(["kfnip","NIP powinien mieć 10 cyfr."]);else if(!okNip(f("kfnip")))bad.push(["kfnip","Sprawdź NIP – cyfra kontrolna się nie zgadza."]);if(!f("kfa"))bad.push(["kfa","Podaj adres firmy."])}
if(!$("kreg").checked)bad.push(["kreg","Zaakceptuj regulamin, aby złożyć zamówienie."]);
err("kerr",bad.length?"Popraw pola zaznaczone na czerwono.":"");showErr(bad,$("chb"));if(bad.length)return;
var it=Object.keys(cart).map(function(k){var p=byKey(k);return{n:label(k),q:cart[k],p:p.p,id:p.id}}),sub=subtotal(),sc=shipCost(s,sub),u=me(),lk=chk.lk;
var addr=chk.s==="kurier"?f("ka")+", "+fmtPc(f("kpc"))+" "+f("kc"):chk.s==="paczkomat"?(lk.t||"Paczkomat")+" "+lk.n+(lk.a?", "+lk.a:""):"Odbiór w sklepie";
var o={id:"Z-"+(1001+DB.orders.length),ts:Date.now(),uid:u?u.id:null,g:{name:f("kn"),email:f("ke").toLowerCase(),tel:f("kt"),addr:addr},items:it,ship:{n:s.n,p:sc,k:s.k},pay:PAYS.filter(function(p){return p.k===chk.pay})[0].n,payk:chk.pay,total:sub+sc,st:"Nowe"};
if(chk.s==="paczkomat")o.lk=lk;if(chk.inv)o.fv={firm:f("kfn"),nip:nipNorm(f("kfnip")),addr:f("kfa")};if(f("kno"))o.note=f("kno");
DB.orders.push(o);save();cart={};renderCart();chk.done=o;chk.f.kno="";try{sessionStorage.removeItem("mis_chk")}catch(e){}location.hash="zamowienie-"+o.id;toast("Zamówienie złożone. Dziękujemy!")}
function payKey(o){return o.payk||(PAYS.filter(function(p){return p.n===o.pay})[0]||{}).k||""}
function fmtBank(b){var d=String(b||"").replace(/\D/g,"");return d.length===26?d.replace(/^(\d{2})(\d{4})(\d{4})(\d{4})(\d{4})(\d{4})(\d{4})$/,"$1 $2 $3 $4 $5 $6 $7"):String(b||"")}
function doneHtml(o){var pk=payKey(o),sk=o.ship&&o.ship.k,h='<div class="box done"><h2>Zamówienie '+esc(o.id)+' zostało przyjęte</h2><p>Potwierdzenie wyślemy na adres <b>'+esc(o.g.email)+'</b>.</p>';
h+='<ul class="sit">'+o.items.map(function(i){var x=i.id?prod(i.id):null;return '<li>'+thumb(x)+'<div><span>'+esc(i.n)+'</span><small>'+i.q+' × '+zl(i.p)+'</small></div><b>'+zl(i.p*i.q)+'</b></li>'}).join("")+'</ul>';
h+='<dl class="odl"><dt>Dostawa</dt><dd>'+esc(o.g.addr)+(o.ship?' ('+zl(o.ship.p)+')':'')+'</dd><dt>Płatność</dt><dd>'+esc(o.pay)+'</dd><dt>Do zapłaty</dt><dd><b>'+zl(o.total)+'</b></dd></dl>';
if(pk==="przelew")h+='<div class="bank"><h3>Dane do przelewu</h3><dl class="odl"><dt>Odbiorca</dt><dd>'+esc(SHOP.firm||"Made in Szczecin")+', '+esc(addrText())+'</dd><dt>Numer konta</dt><dd>'+(SHOP.bank?'<span class="nrb">'+esc(fmtBank(SHOP.bank))+'</span> <button type="button" class="lnkb" data-act="copy:'+esc(String(SHOP.bank).replace(/\D/g,""))+'">Kopiuj</button>':'wyślemy w e-mailu z potwierdzeniem')+'</dd><dt>Tytuł przelewu</dt><dd>'+esc(o.id)+' <button type="button" class="lnkb" data-act="copy:'+esc(o.id)+'">Kopiuj</button></dd><dt>Kwota</dt><dd><b>'+zl(o.total)+'</b></dd></dl><p class="hint">'+(sk==="odbior"?'Przygotujemy zamówienie do odbioru po zaksięgowaniu wpłaty.':'Paczkę wyślemy po zaksięgowaniu wpłaty.')+'</p></div>';
else if(pk==="sklep")h+='<p>Zapłacisz przy odbiorze w sklepie: '+esc(addrText())+'.</p>';
else h+='<p class="hint">W działającym sklepie w tym miejscu przejdziesz do płatności ('+esc(o.pay)+'). W wersji demonstracyjnej nic nie płacisz.</p>';
h+=o.lk?'<p>Gdy paczka dotrze do paczkomatu, InPost wyśle SMS z kodem odbioru na numer '+esc(fmtTel(o.g.tel))+'.</p>':sk==="odbior"?'<p>Napiszemy do Ciebie, gdy zamówienie będzie gotowe do odbioru.</p>':'<p>Gdy wyślemy paczkę, dostaniesz e-mail z numerem przesyłki.</p>';
return h+'<div class="btns">'+(me()?'<a class="cta" href="#konto">Moje zamówienia</a><a class="cta ghost" href="#produkty">Wróć do sklepu</a>':'<a class="cta" href="#produkty">Wróć do sklepu</a>')+'</div></div>'}
function wdInfo(){return '<p>Odeślij produkty w ciągu 14 dni na adres: <b>Made in Szczecin, '+esc(addrText())+'</b>. Zwrot płatności otrzymasz najpóźniej w ciągu 14 dni od dnia, w którym otrzymaliśmy Twoje oświadczenie. Możemy go wstrzymać do czasu otrzymania produktów albo dowodu ich odesłania.</p>'}
function dtt(ts){return new Date(ts).toLocaleString("pl-PL",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"})}
function wdList(o){var ix=o.wdi||o.items.map(function(_,i){return i});return o.items.filter(function(_,i){return ix.indexOf(i)>-1}).map(function(i){return esc(i.n)+' ×'+i.q}).join(", ")}
function wdItems(o){return '<fieldset class="wdl"><legend>Produkty, które zwracasz</legend>'+o.items.map(function(i,ix){return '<label class="chkb"><input type="checkbox" name="wdi" value="'+ix+'" checked><span>'+esc(i.n)+' ×'+i.q+' ('+zl(i.p*i.q)+')</span></label>'}).join("")+'</fieldset><p class="ferr" id="wdi_e" role="alert"></p>'}
function wdApply(o){var sel=Array.prototype.map.call(document.querySelectorAll('input[name="wdi"]:checked'),function(c){return +c.value});if(!sel.length){err("wdi_e","Zaznacz co najmniej jeden produkt.");return false}
o.st="Odstąpienie zgłoszone";o.wd=Date.now();if(sel.length<o.items.length)o.wdi=sel;else delete o.wdi;save();return true}
function wdStep(o){return '<h2>Odstąp od umowy tutaj</h2><p>Zamówienie <b>'+esc(o.id)+'</b> z dnia '+dt(o.ts)+'. Zaznacz produkty, od których zakupu odstępujesz.</p>'+wdItems(o)+'<div class="btns"><button type="button" class="cta" data-act="wdok:'+esc(o.id)+'">Potwierdzam odstąpienie od umowy</button><button type="button" class="add ghost" data-act="wdback">Wróć</button></div>'}
function wdDone(o){return '<h2>Odstąpienie przyjęte</h2><p class="okmsg" role="status" tabindex="-1">Przyjęliśmy odstąpienie od umowy dla zamówienia '+esc(o.id)+'. Oświadczenie złożono '+dtt(o.wd)+'.</p><p>Zwracane produkty: '+wdList(o)+'.</p>'+wdInfo()+'<p class="hint">W działającym sklepie potwierdzenie wyślemy też e-mailem.</p>'}
function fmtTel(t){var d=String(t||"").replace(/\D/g,"");return d.length===9?d.replace(/(\d{3})(\d{3})(\d{3})/,"$1 $2 $3"):t}
function wdForm(){return "Wzór formularza odstąpienia od umowy\n(formularz ten należy wypełnić i odesłać tylko w przypadku chęci odstąpienia od umowy)\n\nAdresat: "+(SHOP.firm||"Made in Szczecin")+", "+addrText()+(SHOP.email?", e-mail: "+SHOP.email:"")+"\n\nJa/My(*) niniejszym informuję/informujemy(*) o moim/naszym odstąpieniu od umowy sprzedaży następujących rzeczy:\n\n.................................................................\n\nNumer zamówienia: ..............................\nData zawarcia umowy(*)/odbioru(*): ..............................\nImię i nazwisko konsumenta(-ów): ..............................\nAdres konsumenta(-ów): ..............................\nPodpis konsumenta(-ów) (tylko jeżeli formularz jest przesyłany w wersji papierowej): ..............................\nData: ..............................\n\n(*) Niepotrzebne skreślić."}
function canWd(o){return ["Nowe","Opłacone","Wysłane","Zrealizowane"].indexOf(o.st)>-1&&Date.now()-o.ts<30*864e5}
function orderCard(o,x){return '<div class="ord"><div class="oh"><span>'+o.id+', '+dt(o.ts)+'</span><span class="badge2'+(o.st==="Odstąpienie zgłoszone"||o.st==="Anulowane"?' r':'')+'">'+o.st+'</span></div><div>'+o.items.map(function(i){return esc(i.n)+' ×'+i.q}).join(", ")+'</div>'+(o.ship?'<div><small>'+esc(o.g&&o.g.addr&&o.ship.k!=="odbior"?o.g.addr:o.ship.n)+' ('+zl(o.ship.p)+'), '+esc(o.pay)+'</small></div>':'')+'<div><b>'+zl(o.total)+'</b></div>'+(x||"")+'</div>'}
function wdBox(o){if(!canWd(o))return "";if(wdOpen!==o.id)return '<div><button type="button" class="add ghost" data-act="wd:'+o.id+'">Odstąp od umowy tutaj</button></div>';
return '<div class="wd"><p>Odstępujesz od umowy dla zamówienia <b>'+o.id+'</b>. Nie musisz podawać przyczyny.</p>'+wdItems(o)+'<button type="button" class="add" data-act="wdc:'+o.id+'">Potwierdzam odstąpienie od umowy</button> <button type="button" class="add ghost" data-act="wdx">Anuluj</button></div>'}
function renderAcct(){var u=me(),h;
if(!u){h='<h1>Konto</h1>'+NOTE+'<div class="two"><div class="box" id="lbx"><h2>Zaloguj się</h2>'+fld("le","E-mail",'<input id="le" type="email" autocomplete="email">')+fld("lp","Hasło",'<input id="lp" type="password" autocomplete="current-password">')+'<button type="button" class="cta" data-act="login">Zaloguj się</button><button type="button" class="lnkb lfg" data-act="cforgot" aria-expanded="false" aria-controls="lfgt">Nie pamiętasz hasła?</button><p class="hint" id="lfgt" hidden>W wersji demonstracyjnej konto jest zapisane tylko w tej przeglądarce. W działającym sklepie wyślemy na Twój e-mail link do ustawienia nowego hasła.</p></div><div class="box" id="rbx"><h2>Załóż konto</h2>'+fld("rn","Imię i nazwisko",'<input id="rn" autocomplete="name">')+fld("re","E-mail",'<input id="re" type="email" autocomplete="email">')+fld("rp","Hasło (min. 8 znaków)",'<input id="rp" type="password" autocomplete="new-password">')+'<button type="button" class="cta" data-act="reg">Załóż konto</button><p class="pvn">Dane z konta wykorzystamy tylko do obsługi zamówień. Więcej w <a class="lnk" href="#prywatnosc">polityce prywatności</a>.</p></div></div>'}
else{var os=DB.orders.filter(function(o){return o.uid===u.id}).reverse();
h='<h1>Moje konto</h1>'+NOTE+'<div class="box" id="abx"><p>Zalogowano jako <b>'+esc(u.name)+'</b> ('+esc(u.email)+')</p><h2 class="sech">Dane do zamówień</h2><p class="hint">Uzupełnimy je za Ciebie w kasie.</p>'+fld("at","Telefon",'<input id="at" type="tel" autocomplete="tel" placeholder="np. 600 100 200" value="'+esc(u.tel||"")+'">')+fld("aa","Ulica i numer domu",'<input id="aa" autocomplete="street-address" value="'+esc(u.street||u.addr||"")+'">')+'<div class="grid2">'+fld("apc","Kod pocztowy",'<input id="apc" inputmode="numeric" autocomplete="postal-code" placeholder="00-000" value="'+esc(u.pc||"")+'">')+fld("ac","Miasto",'<input id="ac" autocomplete="address-level2" value="'+esc(u.city||"")+'">')+'</div><div class="btns"><button type="button" class="add" data-act="addr">Zapisz dane</button><button type="button" class="add ghost" data-act="out">Wyloguj</button></div></div><h2>Moje zamówienia</h2>'+(os.length?os.map(function(o){return orderCard(o,'<a class="lnk" href="#zamowienie-'+esc(o.id)+'">Szczegóły zamówienia</a>'+(o.st==="Odstąpienie zgłoszone"?'<div class="wdi"><p>Oświadczenie złożono '+(o.wd?dtt(o.wd):'')+'. Zwracane produkty: '+wdList(o)+'.</p>'+wdInfo()+'</div>':'')+wdBox(o))}).join(""):'<p class="note">Nie masz jeszcze zamówień.</p>')}
$("acb").innerHTML=crumbs([[u?"Moje konto":"Konto"]])+h}
function who(o){var u=DB.users.filter(function(x){return x.id===o.uid})[0],g=o.g||u||{};return '<div>'+esc(g.name)+', '+esc(g.email)+(g.tel?', '+esc(g.tel):'')+(g.addr?'<br>'+esc(g.addr):'')+(o.fv?'<br>Faktura: '+esc(o.fv.firm)+', NIP '+esc(o.fv.nip)+', '+esc(o.fv.addr):'')+(o.note?'<br>Uwagi: '+esc(o.note):'')+(u?'':' <span class="badge2">bez konta</span>')+'</div>'}

/* ---------- panel sklepu ---------- */
var adm={tab:"prod",q:"",cf:"",fs:""},setEd=null,ed=null,edOrig="",sed=null,sedOrig="",slOpener=null,imp=null,busy=false,homeEd=null,lastNew=0,aqT=null;
var RESERVED=["sklep","blog","onas","odwiedz","konto","panel","kasa","oferta","home","about","post","acct","info","checkout","pdp","cats","grid","produkty","szukaj","ulubione","tresc","hero","kafle","nowosci","polecane","nlb","ft","catv","srch","favv","feat","news","nav","hd","slide","drawer","mdrawer","toast","shade","items","dd","mega"];
function slug(s){var b=norm(s).replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,40)||"kategoria";if(RESERVED.indexOf(b)>-1||INFO.hasOwnProperty(b)||/^(p|blog)-/.test(b))b="k-"+b;var x=b,i=2;while(cat(x)||$(x)){x=b+"-"+i;i++}return x}
function nextId(){var m=P.reduce(function(a,p){var n=idn(p.id);return n>a?n:a},lastNew);return "MIS-"+String(m+1).padStart(3,"0")}
function num(v){v=String(v==null?"":v).replace(/\s|zł/g,"").replace(",",".");if(v==="")return null;var n=Number(v);return isNaN(n)?NaN:Math.round(n*100)/100}
function fld(id,lab,ctl,o){o=o||{};return '<div class="fld"><label for="'+id+'"><span>'+lab+'</span>'+(o.cnt?'<span class="cnt2" id="'+id+'_c">'+(o.len||0)+'/'+o.cnt+'</span>':'')+'</label>'+ctl+(o.hint?'<p class="hint">'+o.hint+'</p>':'')+'<p class="ferr" id="'+id+'_e"></p></div>'}
function swt(attrs,on,text){return '<label class="sw2"><span class="sw"><input type="checkbox" role="switch" '+attrs+(on?' checked':'')+'><span class="swt"></span></span>'+text+'</label>'}
function modeNote(){if(dbNote)return '<div class="mnote warn">'+esc(dbNote)+'</div>';
if(MODE==="db"&&dbEmpty)return '<div class="mnote warn">Wspólna baza katalogu jest pusta, więc klienci widzą katalog domyślny.'+(canW?' <button type="button" class="add sm" data-act="seeddb">Wgraj obecny katalog do bazy</button>':'')+'</div>';
if(MODE==="db")return '<div class="mnote"><span>Zmiany zapisują się od razu we wspólnej bazie i widzi je każdy klient.'+(canW?'':' <b>Masz dostęp tylko do podglądu.</b>')+'</span></div>';
return '<div class="mnote">Zmiany zapisują się tylko w tej przeglądarce (wersja podglądowa). Zrób kopię w zakładce „Eksport i kopia”, żeby ich nie stracić.</div>'}
var lmode="",recShow=null,recBack=null,recTries=0,recLock=0,pwTries=0,pwLock=0;
function pwFail(){pwTries++;if(pwTries>=5){pwLock=Date.now()+60000;pwTries=0}}
function pwWait(){return Date.now()<pwLock?"Za dużo nieudanych prób. Spróbuj ponownie za "+Math.ceil((pwLock-Date.now())/1000)+" s.":""}
function recGen(){var A="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",r=new Uint8Array(12),s="";crypto.getRandomValues(r);for(var i=0;i<12;i++)s+=A[r[i]%A.length];return s.slice(0,4)+"-"+s.slice(4,8)+"-"+s.slice(8)}
function recNorm(c){return String(c||"").toUpperCase().replace(/[^A-Z0-9]/g,"")}
function recNew(back){var c=recGen();return hs("rec|"+recNorm(c)).then(function(x){DB.rec=x;save();recShow=c;recBack=back||null;renderPanel()})}
function recBox(){return '<div class="adm-login"><div class="lbox"><img src="'+IMG.logo+'" alt=""><h1>Kod odzyskiwania</h1><p>Zapisz go w bezpiecznym miejscu, np. w notatkach w telefonie. Gdy zapomnisz hasła, wpiszesz ten kod i ustawisz nowe. Pokazujemy go tylko teraz.</p><p class="reccode" id="reccode">'+recShow+'</p><div class="btns recb"><button type="button" class="add ghost" data-act="reccopy">Kopiuj kod</button><button type="button" class="add ghost" data-act="recfile">Pobierz jako plik</button></div><label class="chkb recok"><input type="checkbox" id="recsaved"><span>Zapisałem/-am kod w bezpiecznym miejscu</span></label><button type="button" class="cta" data-act="recok">Przejdź do panelu</button><p class="err" id="serr" role="alert"></p></div></div>'}
function loginBox(first){if(recShow)return recBox();
if(lmode==="forgot")return '<div class="adm-login"><div class="lbox"><img src="'+IMG.logo+'" alt=""><h1>Nowe hasło</h1>'+(DB.rec?'<p>Wpisz kod odzyskiwania, który zapisałeś przy ustawianiu hasła, i wybierz nowe hasło.</p><label for="rcode">Kod odzyskiwania</label><input id="rcode" autocomplete="off" placeholder="XXXX-XXXX-XXXX" spellcheck="false"><label for="rnew">Nowe hasło (min. 8 znaków)</label><input id="rnew" type="password" autocomplete="new-password"><label for="rnew2">Powtórz nowe hasło</label><input id="rnew2" type="password" autocomplete="new-password"><button type="button" class="cta" data-act="recuse">Ustaw nowe hasło</button>':'<p>Do tego panelu nie utworzono jeszcze kodu odzyskiwania. W wersji demonstracyjnej hasło chroni panel tylko w tej przeglądarce, więc możesz je usunąć i ustawić nowe. Produkty, zamówienia i ustawienia zostaną.</p><label class="chkb recok"><input type="checkbox" id="rconf"><span>Rozumiem, usuń stare hasło w tej przeglądarce</span></label><button type="button" class="cta" data-act="recreset">Usuń hasło i ustaw nowe</button>')+'<p class="err" id="serr" role="alert"></p><button type="button" class="lnkb" data-act="lback">Wróć do logowania</button></div></div>';
return '<div class="adm-login"><div class="lbox"><img src="'+IMG.logo+'" alt=""><h1>Panel sklepu</h1>'+(first?'<p>Ustaw hasło do panelu. W wersji demonstracyjnej zapisze się tylko w tej przeglądarce. Po ustawieniu dostaniesz kod odzyskiwania na wypadek, gdybyś zapomniał hasła.</p><label for="spw">Nowe hasło (min. 8 znaków)</label><input id="spw" type="password" autocomplete="new-password"><button type="button" class="cta" data-act="sset">Ustaw hasło i wejdź</button>':'<p>Wpisz hasło, żeby zarządzać produktami, kategoriami i zamówieniami.</p><label for="spw">Hasło</label><input id="spw" type="password" autocomplete="current-password"><button type="button" class="cta" data-act="slog">Zaloguj się</button><button type="button" class="lnkb forgot" data-act="lforgot">Nie pamiętasz hasła?</button>')+'<p class="err" id="serr" role="alert"></p><a class="back" href="#">Wróć do sklepu</a></div></div>'}
function renderPanel(){var b=$("pnb");
if(recShow||!DB.seller||!isSeller){b.innerHTML=loginBox(!DB.seller);setTimeout(function(){var f=$("spw")||$("rcode")||$("rconf")||$("recsaved");if(f)f.focus()},30);return}
var newO=DB.orders.filter(function(o){return o.st==="Nowe"}).length,msgs=DB.leads.length;
var tabs=[["prod","Produkty",P.length],["cat","Kategorie",C.length],["home","Strona główna",null],["set","Ustawienia",null],["ord","Zamówienia",newO||null],["msg","Wiadomości",msgs||null],["exp","Eksport i kopia",null]];
var h='<div class="adm-top"><a class="adm-brand" href="#panel"><img src="'+IMG.logo+'" alt=""><span>Panel sklepu</span></a><div class="adm-tools"><a class="add ghost" href="#">Zobacz sklep</a><button type="button" class="add ghost" data-act="sout">Wyloguj</button></div></div>';
h+='<div class="adm-body"><nav class="adm-side" aria-label="Sekcje panelu">'+tabs.map(function(t){return '<button type="button" class="sbtn" id="tab-'+t[0]+'" data-tab="'+t[0]+'"'+(adm.tab===t[0]?' aria-current="page"':'')+'><span>'+t[1]+'</span>'+(t[2]!=null?'<b>'+t[2]+'</b>':'')+'</button>'}).join("")+'</nav><div class="adm-main" id="admm">'+admMain()+'</div></div>';
var a=document.activeElement,aid=a&&a!==document.body?a.id:"",ss=null,se=null;try{ss=a.selectionStart;se=a.selectionEnd}catch(e){}
b.innerHTML=h;
if(aid&&$(aid)){var n=$(aid);n.focus({preventScroll:true});try{if(ss!=null)n.setSelectionRange(ss,se)}catch(e){}}}
function refreshPanel(){if($("panel").hidden)return;var a=document.activeElement;if(a&&a.classList&&a.classList.contains("qin")&&a.value!==a.defaultValue)return;renderPanel()}
function admMain(){switch(adm.tab){case "cat":return catAdm();case "home":return homeAdm();case "set":return setAdm();case "ord":return ordersView();case "msg":return msgView();case "exp":return '<div class="ah"><div><h1>Eksport i kopia</h1><p class="asub">Pobierz produkty do arkusza albo zrób kopię całego katalogu.</p></div></div>'+modeNote()+expView();default:return prodAdm()}}

/* lista produktów z szybką edycją */
var FS=[["","Wszystkie",function(){return true}],["promo","Promocje",function(p){return isPromo(p)}],["out","Brak w magazynie",function(p){return p.st===0}],["hid","Ukryte",function(p){return !!p.h}],["nopic","Bez zdjęcia",function(p){return !imgSrc(p)}],["feat","Polecane",function(p){return !!p.f}]];
function prodAdm(){var q=norm(adm.q),base=P.filter(function(p){var c=cat(p.c);return (!adm.cf||p.c===adm.cf)&&(!q||norm(p.n+" "+p.id+" "+(c?c.n:"")).indexOf(q)>-1)});
var fs=FS.filter(function(f){return f[0]===adm.fs})[0]||FS[0],l=base.filter(fs[2]),nopic=P.filter(function(p){return !imgSrc(p)}).length;
var h='<div class="ah"><div><h1>Produkty</h1><p class="asub">'+nProd(P.length)+(nopic?', w tym bez zdjęcia: '+nopic:'')+'. Cenę, stan i widoczność zmienisz od razu w tabeli.</p></div><button type="button" class="cta" data-act="pnew"'+(canW?'':' disabled')+'>Dodaj produkt</button></div>'+modeNote();
h+='<div class="afil"><label class="asr">'+ui("search")+'<span class="sr">Szukaj produktu</span><input id="aq" type="search" placeholder="Szukaj po nazwie lub kodzie" value="'+esc(adm.q)+'" autocomplete="off"></label><label class="sr" for="acf">Kategoria</label><select id="acf"><option value="">Wszystkie kategorie</option>'+C.map(function(c){return '<option value="'+c.k+'"'+(adm.cf===c.k?' selected':'')+'>'+esc(c.n)+'</option>'}).join("")+'</select></div>';
h+='<div class="fch" role="group" aria-label="Pokaż">'+FS.map(function(f){return '<button type="button" class="fc" id="fs-'+(f[0]||"all")+'" data-fs="'+f[0]+'" aria-pressed="'+(adm.fs===f[0])+'">'+f[1]+' <b>'+base.filter(f[2]).length+'</b></button>'}).join("")+'</div>';
if(!l.length)return h+'<div class="aempty">'+ui("search")+'<p>Żaden produkt nie pasuje do wybranych filtrów.</p>'+(adm.q||adm.cf||adm.fs?'<button type="button" class="add ghost" data-act="fclear">Wyczyść filtry</button>':'')+'</div>';
return h+'<div class="ptab"><div class="prow hd2" aria-hidden="true"><span></span><span>Produkt</span><span>Cena</span><span>Stan</span><span>Widoczny</span><span>Polecany</span><span></span></div>'+l.map(prow).join("")+'</div>'}
function prow(p){var c=cat(p.c),tags=[],dis=canW?'':' disabled';
if(isPromo(p))tags.push('<span class="tg r">promocja</span>');if(p.st===0)tags.push('<span class="tg r">brak w magazynie</span>');if(!imgSrc(p))tags.push('<span class="tg">bez zdjęcia</span>');if(c&&c.h)tags.push('<span class="tg">kategoria ukryta</span>');
return '<div class="prow'+(p.h?' off':'')+'" id="row-'+p.id+'"><span class="svd" aria-hidden="true">'+ui("check")+'Zapisano</span>'+
'<button type="button" class="pth" data-act="pedit:'+p.id+'" tabindex="-1" aria-hidden="true">'+thumb(p,true)+'</button>'+
'<div class="pnm"><button type="button" class="pnb" id="pn-'+p.id+'" data-act="pedit:'+p.id+'">'+esc(p.n)+'</button><small>'+esc(p.id)+', '+esc(c?c.n:"bez kategorii")+(p.v&&p.v.length?', '+p.v.length+' '+plural(p.v.length,"wariant","warianty","wariantów"):'')+(tags.length?'. '+tags.join(", "):'')+'</small></div>'+
'<label class="qcell q-pr"><span class="ql">Cena</span><span class="money"><input class="qin" id="qp-'+p.id+'" data-qp="'+p.id+'" inputmode="decimal" value="'+dec(p.p)+'" aria-label="Cena w zł: '+esc(p.n)+'" autocomplete="off"'+dis+'><i aria-hidden="true">zł</i></span></label>'+
'<label class="qcell q-st"><span class="ql">Stan</span><input class="qin" id="qs-'+p.id+'" data-qs="'+p.id+'" inputmode="numeric" value="'+(p.st!=null?p.st:"")+'" placeholder="bez limitu" aria-label="Stan magazynowy: '+esc(p.n)+'" autocomplete="off"'+dis+'></label>'+
'<div class="qcell q-vi"><span class="ql">Widoczny</span><span class="sw"><input type="checkbox" role="switch" id="qh-'+p.id+'" data-qh="'+p.id+'"'+(p.h?'':' checked')+' aria-label="Widoczny w sklepie: '+esc(p.n)+'"'+dis+'><span class="swt"></span></span></div>'+
'<div class="qcell q-fe"><span class="ql">Polecany</span><button type="button" class="star" id="qf-'+p.id+'" data-qf="'+p.id+'" aria-pressed="'+!!p.f+'" aria-label="Polecany na stronie głównej: '+esc(p.n)+'"'+dis+'>'+ui("star")+'</button></div>'+
'<div class="pac"><button type="button" class="add sm ghost" data-act="pedit:'+p.id+'">Edytuj</button></div></div>'}
function flash(id){var r=$("row-"+id);if(!r||RM)return;r.classList.remove("saved");void r.offsetWidth;r.classList.add("saved")}
function quick(id,fn){if(!canW)return;var p=prod(id);if(!p)return;var o=clone(p);fn(o);store.saveProd(o).then(function(){flash(id)},function(){renderPanel()})}
function qPrice(inp){var id=inp.dataset.qp,p=prod(id);if(!p)return;var n=num(inp.value);
if(n==null||isNaN(n)||n<=0){inp.value=dec(p.p);return toast("Wpisz cenę, np. 18 albo 18,50.")}
if(n===p.p){inp.value=dec(p.p);return}
if(p.op&&n>=p.op){inp.value=dec(p.p);return toast("Cena musi być niższa niż cena przed obniżką ("+zl(p.op)+"). Promocję zmienisz w edycji produktu.")}
inp.value=inp.defaultValue=dec(n);quick(id,function(o){o.p=n})}
function qStock(inp){var id=inp.dataset.qs,p=prod(id);if(!p)return;var v=inp.value.trim();
if(v===""){inp.defaultValue="";if(p.st!=null)quick(id,function(o){delete o.st});return}
if(!/^\d+$/.test(v)){inp.value=p.st!=null?p.st:"";return toast("Wpisz liczbę sztuk, np. 12. Puste pole oznacza brak limitu.")}
var n=parseInt(v,10);inp.value=inp.defaultValue=String(n);if(n!==p.st)quick(id,function(o){o.st=n})}
function qVis(inp){var r=inp.closest(".prow");if(r)r.classList.toggle("off",!inp.checked);quick(inp.dataset.qh,function(o){if(inp.checked)delete o.h;else o.h=true})}
function qFeat(b){var on=b.getAttribute("aria-pressed")!=="true";b.setAttribute("aria-pressed",on);quick(b.dataset.qf,function(o){if(on)o.f=1;else delete o.f})}
function delProd(id){var p=prod(id);if(!p||!canW)return;var copy=clone(p),r=$("row-"+id),nx=r&&(r.nextElementSibling||r.previousElementSibling),nid=nx&&nx.id?nx.id.slice(4):null;
store.delProd(id).then(function(){toast("Usunięto „"+copy.n+"”.",{label:"Cofnij",fn:function(){store.saveProd(copy).then(function(){toast("Przywrócono „"+copy.n+"”.")})}});var f=nid&&$("pn-"+nid);if(f)f.focus();else if($("aq"))$("aq").focus()},function(){})}

/* wysuwany panel edycji */
function slideOpen(){return !!(ed||sed)}
function slideDirty(){return ed?JSON.stringify(ed)!==edOrig:sed?JSON.stringify(sed)!==sedOrig:false}
function showGuard(){var g=$("sguard");if(!g)return;g.hidden=false;var b=g.querySelector("button");if(b)b.focus()}
function hideGuard(){var g=$("sguard");if(g)g.hidden=true}
function openSlide(html,focusId){var s=$("slide");s.innerHTML=html;s.hidden=false;document.body.classList.add("sopen");
if(RM)s.classList.add("on");else requestAnimationFrame(function(){requestAnimationFrame(function(){s.classList.add("on")})});
setTimeout(function(){var f=focusId&&$(focusId);if(f)f.focus({preventScroll:true})},RM?0:90)}
function closeSlide(force){if(!slideOpen())return;if(pvEl&&force)closePv();if(!force&&slideDirty())return showGuard();
var s=$("slide"),op=slOpener;ed=null;sed=null;s.classList.remove("on");document.body.classList.remove("sopen");
setTimeout(function(){if(!slideOpen()){s.hidden=true;s.innerHTML=""}},RM?0:380);
var el=op&&document.querySelector(op);if(el)el.focus({preventScroll:true})}
function slFoot(isNew,delAct,saveAct,extra,dupAct){return '<div class="sl-f"><div class="guard" id="sguard" hidden><span>Masz niezapisane zmiany.</span><button type="button" class="add sm" data-act="'+saveAct+'">Zapisz</button><button type="button" class="add sm ghost" data-act="gdrop">Odrzuć zmiany</button><button type="button" class="add sm ghost" data-act="gstay">Wróć do edycji</button></div>'+(isNew?'':'<div class="sl-fl"><button type="button" class="dngb" data-act="'+delAct+'">Usuń</button>'+(dupAct?'<button type="button" class="lnkb" data-act="'+dupAct+'">Duplikuj</button>':'')+'</div>')+'<div class="sl-fb"><button type="button" class="cta ghost" data-act="gclose">Anuluj</button>'+(extra||'')+'<button type="button" class="cta" data-act="'+saveAct+'" title="Ctrl+S">Zapisz</button></div></div>'}
function showErr(bad,root){root=root||($("slide").hidden?$("pnb"):$("slide"));
Array.prototype.forEach.call(root.querySelectorAll(".ferr"),function(e){e.textContent=""});
Array.prototype.forEach.call(root.querySelectorAll('[aria-invalid="true"]'),function(e){e.removeAttribute("aria-invalid")});
bad.forEach(function(b){var f=$(b[0]),e=$(b[0]+"_e");if(e)e.textContent=b[1];if(f){f.setAttribute("aria-invalid","true");f.setAttribute("aria-describedby",b[0]+"_e")}});
if(bad.length){var f=$(bad[0][0]);if(f){f.focus({preventScroll:true});f.scrollIntoView({block:"center",behavior:RM?"auto":"smooth"})}toast(bad.length>1?"Popraw pola zaznaczone na czerwono.":bad[0][1])}}
function clearFe(id){var e=$(id+"_e");if(e&&e.textContent){e.textContent="";var f=$(id);if(f)f.removeAttribute("aria-invalid")}}

/* edytor produktu */
var TPL={food:["Skład","Alergeny","Masa netto","Producent","Warunki przechowywania","Data minimalnej trwałości"],item:["Materiał","Wymiary","Pojemność","Producent / osoba odpowiedzialna","Kraj produkcji","Pielęgnacja"],cloth:["Materiał","Kolor","Krój","Producent / osoba odpowiedzialna","Pielęgnacja"]};
function edFrom(p,isNew){var ims=[];if(p.img)ims.push({img:p.img});else if(p.src)ims.push({src:p.src});else if(p.i)ims.push({i:p.i});(p.g||[]).forEach(function(g){ims.push(clone(g))});
return {id:p.id,c:p.c||(C[0]&&C[0].k)||"",n:p.n||"",p:dec(p.p),promo:!!p.op,op:dec(p.op),lo:dec(p.lo),d:p.d||"",ld:p.ld||"",st:p.st!=null?String(p.st):"",vn:p.vn||"",v:(p.v||[]).slice(),s:clone(p.s||[]),ims:ims,fit:!!p.fit,h:!!p.h,f:!!p.f,o:p.o||0,isNew:!!isNew}}
function newProd(c){var last=P.length?(P[P.length-1].o||0):0;return {id:nextId(),c:c||adm.cf||(C[0]&&C[0].k)||"",o:last+10}}
function openProd(p,isNew,opener){ed=edFrom(p,isNew);edOrig=JSON.stringify(ed);if(opener)slOpener=opener;openSlide(edHtml(),"e_n");updPrev()}
function vcHtml(){return ed.v.map(function(v,i){return '<span class="vchip">'+esc(v)+'<button type="button" data-act="vdel:'+i+'" aria-label="Usuń opcję '+esc(v)+'">'+ui("x")+'</button></span>'}).join("")}
function vpHtml(){return '<button type="button" class="pill" data-act="vset:S,M,L,XL,XXL">Rozmiary S–XXL</button><button type="button" class="pill" data-act="vset:104,116,128,140,152">Rozmiary dziecięce</button>'+(ed.v.length?'<button type="button" class="pill" data-act="vclear">Usuń wszystkie opcje</button>':'')}
function imsHtml(){if(!ed.ims.length)return '<p class="hint">Bez zdjęcia sklep pokaże ikonę kategorii.</p>';
return '<div class="gimgs">'+ed.ims.map(function(m,i){return '<div class="gi'+(i?'':' main')+'"><img src="'+imgSrc(m)+'" alt="Zdjęcie '+(i+1)+'">'+(i?'<button type="button" class="mk" data-act="imain:'+i+'">Ustaw jako główne</button>':'<span class="mb">Główne</span>')+'<button type="button" class="gx" data-act="idel:'+i+'" aria-label="Usuń zdjęcie '+(i+1)+'">'+ui("x")+'</button></div>'}).join("")+'</div>'}
function specHtml(){return ed.s.map(function(r,i){return '<div class="srow"><input data-sk="'+i+'" aria-label="Nazwa pola '+(i+1)+'" placeholder="np. Skład" value="'+esc(r.k)+'"><input data-sv="'+i+'" aria-label="Wartość pola '+(i+1)+'" placeholder="Wartość" value="'+esc(r.v)+'"><button type="button" class="ib2" data-act="sdel:'+i+'" aria-label="Usuń pole '+(i+1)+'">'+ui("trash")+'</button></div>'}).join("")}
function edHtml(){var e=ed;
var h='<div class="sl-back" data-act="gclose"></div><div class="sl-panel" role="dialog" aria-modal="true" aria-labelledby="edh"><div class="sl-h"><div><p class="sl-k">'+(e.isNew?'Nowy produkt':'Edycja produktu')+', kod '+esc(e.id)+'</p><h2 id="edh">'+(esc(e.n)||'Nowy produkt')+'</h2></div><button type="button" class="add sm ghost pvb" data-act="pvopen">'+ui("eye")+'Podgląd strony</button><button type="button" class="x" data-act="gclose" aria-label="Zamknij edycję">'+ui("x")+'</button></div><div class="sl-b"><div class="sl-form">';
h+='<section class="fs" aria-labelledby="fs1"><h3 id="fs1">Podstawowe informacje</h3>'+fld("e_n","Nazwa produktu",'<input id="e_n" data-e="n" maxlength="80" value="'+esc(e.n)+'" autocomplete="off">',{cnt:80,len:e.n.length})+
fld("e_c","Kategoria",'<select id="e_c" data-e="c">'+C.map(function(c){return '<option value="'+c.k+'"'+(e.c===c.k?' selected':'')+'>'+esc(c.n)+(c.h?' (ukryta)':'')+'</option>'}).join("")+'</select>')+
fld("e_d","Krótki opis",'<textarea id="e_d" data-e="d" rows="2" maxlength="160">'+esc(e.d)+'</textarea>',{cnt:160,len:e.d.length,hint:"Jedno, dwa zdania. Widać je pod ceną na stronie produktu."})+'</section>';
h+='<section class="fs" aria-labelledby="fs2"><h3 id="fs2">Zdjęcia <small>pierwsze jest główne, maks. 8</small></h3><label class="drop" id="edrop">'+ui("image")+'<b>Dodaj zdjęcia</b><span>Kliknij, żeby wybrać pliki, albo przeciągnij je tutaj</span><input type="file" id="e_files" class="sr" accept="image/*" multiple></label><div id="edims">'+imsHtml()+'</div>'+swt('data-e="fit"',e.fit,'Pokaż całe zdjęcie, bez przycinania (dobre dla słoików i butelek)')+'</section>';
h+='<section class="fs" aria-labelledby="fs3"><h3 id="fs3">Cena i dostępność</h3><div class="grid2">'+fld("e_p","Cena (zł)",'<input id="e_p" data-e="p" inputmode="decimal" placeholder="np. 18,50" value="'+esc(e.p)+'" autocomplete="off">')+
fld("e_st","Stan magazynowy",'<div class="stepper"><button type="button" data-act="stm" aria-label="Zmniejsz stan o 1">'+ui("minus")+'</button><input id="e_st" data-e="st" inputmode="numeric" placeholder="bez limitu" value="'+esc(e.st)+'" autocomplete="off"><button type="button" data-act="stp" aria-label="Zwiększ stan o 1">'+ui("plus")+'</button></div>',{hint:"Puste pole oznacza brak limitu, a 0 – produkt niedostępny."})+'</div>'+
swt('data-e="promo"',e.promo,'Promocja (przekreślona cena)')+'<div id="edpromo" class="grid2"'+(e.promo?'':' hidden')+'>'+fld("e_op","Cena przed obniżką (zł)",'<input id="e_op" data-e="op" inputmode="decimal" value="'+esc(e.op)+'" autocomplete="off">')+fld("e_lo","Najniższa cena z 30 dni przed obniżką (zł)",'<input id="e_lo" data-e="lo" inputmode="decimal" value="'+esc(e.lo)+'" autocomplete="off">',{hint:"Wymaga tego prawo przy każdej promocji. Zwykle to ta sama kwota co cena przed obniżką."})+'</div></section>';
h+='<section class="fs" aria-labelledby="fs4"><h3 id="fs4">Warianty <small>np. rozmiary albo smaki</small></h3>'+fld("e_vn","Nazwa wyboru",'<input id="e_vn" data-e="vn" placeholder="np. Rozmiar" value="'+esc(e.vn)+'" list="vnl" autocomplete="off"><datalist id="vnl"><option value="Rozmiar"><option value="Smak"><option value="Kolor"><option value="Wzór"><option value="Pojemność"></datalist>')+
'<div class="fld"><label for="e_vi">Opcje do wyboru</label><div class="tagin"><span id="edvc">'+vcHtml()+'</span><input id="e_vi" placeholder="Wpisz opcję i naciśnij Enter" autocomplete="off"></div><p class="hint">Każdą opcję zatwierdź Enterem albo przecinkiem. Klient wybierze jedną przed dodaniem do koszyka.</p></div><div class="pills" id="edvp">'+vpHtml()+'</div></section>';
h+='<section class="fs" aria-labelledby="fs5"><h3 id="fs5">Pełny opis</h3>'+fld("e_ld","Opis na stronie produktu",'<textarea id="e_ld" data-e="ld" rows="5">'+esc(e.ld)+'</textarea>',{hint:"Każdy akapit zaczynaj od nowej linii."})+'</section>';
h+='<section class="fs" aria-labelledby="fs6"><h3 id="fs6">Specyfikacja <small>puste wiersze się nie zapiszą</small></h3><div class="pills"><button type="button" class="pill" data-act="tpl:food">+ Żywność</button><button type="button" class="pill" data-act="tpl:item">+ Pamiątka</button><button type="button" class="pill" data-act="tpl:cloth">+ Odzież</button><button type="button" class="pill" data-act="srow">+ Własne pole</button></div><div id="edspec">'+specHtml()+'</div></section>';
h+='<section class="fs" aria-labelledby="fs7"><h3 id="fs7">Widoczność</h3>'+swt('data-e="vis"',!e.h,'Widoczny w sklepie')+swt('data-e="f"',e.f,'Polecany na stronie głównej')+'</section>';
h+='</div><aside class="sl-prev" aria-label="Podgląd"><p class="sl-pl">Podgląd w sklepie</p><div class="prevc" id="edprev" inert></div><p class="hint">Tak produkt wygląda na liście. Klienci zobaczą zmiany po kliknięciu „Zapisz”.</p><button type="button" class="add ghost pvb2" data-act="pvopen">Zobacz całą stronę produktu</button></aside></div>';
return h+slFoot(e.isNew,"eddel","edsave",e.isNew?'<button type="button" class="cta ghost" data-act="edsave2">Zapisz i dodaj kolejny</button>':'',"eddup")+'</div>'}
/* podgląd całej strony produktu przed zapisaniem */
var pvEl=null,pvRet=null;
function pvProd(){var o=edBuild();if(o.p==null||isNaN(o.p))o.p=0;if(o.op!=null&&isNaN(o.op))delete o.op;if(o.lo!=null&&isNaN(o.lo))delete o.lo;if(!o.n)o.n="Nazwa produktu";if(o.st!==undefined&&isNaN(o.st))delete o.st;return o}
function pvDoc(o){var css=Array.prototype.map.call(document.querySelectorAll('style,link[rel="stylesheet"]'),function(n){return n.outerHTML}).join(""),hd=$("hd"),nv=$("nav")&&$("nav").cloneNode(true),tb=$("topbarw");if(nv)nv.classList.remove("stuck");
return '<!DOCTYPE html><html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><base href="'+esc(location.href.split("#")[0])+'">'+css+'<style>.nav{position:static}.sbuy{display:none!important}</style></head><body><div inert>'+(tb?tb.outerHTML:"")+(hd?hd.outerHTML:"")+(nv?nv.outerHTML:"")+'<main class="view pgw">'+pdpHtml(o,{id:o.id,v:"",q:1,im:0})+'</main></div></body></html>'}
function pvFit(){if(!pvEl)return;try{var d=pvEl.querySelector("iframe").contentDocument,g=d&&d.getElementById("gimg");if(!g)return;var f=function(){if(!g.naturalWidth)return;g.style.setProperty("--nw",g.naturalWidth);g.style.setProperty("--nh",g.naturalHeight);g.classList.add("cap")};g.onload=f;if(g.complete)f()}catch(e){}}
function openPv(){if(!ed)return;pvRet=document.activeElement;var o=pvProd();pvEl=document.createElement("div");pvEl.className="pv";pvEl.setAttribute("role","dialog");pvEl.setAttribute("aria-modal","true");pvEl.setAttribute("aria-labelledby","pvh");
pvEl.innerHTML='<div class="pv-bar"><p><b id="pvh">Podgląd strony produktu</b><span>'+(ed.isNew?'Produkt nie jest jeszcze zapisany.':'Zmiany nie są jeszcze zapisane.')+' Klienci zobaczą je po kliknięciu „Zapisz”.</span></p><div class="pv-sw" role="group" aria-label="Rozmiar ekranu"><button type="button" class="pill" data-act="pvw:d" aria-pressed="true">Komputer</button><button type="button" class="pill" data-act="pvw:m" aria-pressed="false">Telefon</button></div><button type="button" class="cta" data-act="pvclose">Wróć do edycji</button></div><div class="pv-body"><iframe title="Podgląd strony produktu '+esc(o.n)+'"></iframe></div>';
document.body.appendChild(pvEl);var fr=pvEl.querySelector("iframe");fr.onload=pvFit;fr.srcdoc=pvDoc(o);pvEl.querySelector('[data-act="pvclose"]').focus()}
function closePv(){if(!pvEl)return;pvEl.parentNode.removeChild(pvEl);pvEl=null;var r=pvRet;pvRet=null;if(r&&document.contains(r))r.focus()}
function pvWidth(m){if(!pvEl)return;pvEl.classList.toggle("m",m==="m");Array.prototype.forEach.call(pvEl.querySelectorAll(".pv-sw .pill"),function(b){b.setAttribute("aria-pressed",b.dataset.act==="pvw:"+m)})}
function edBuild(){var e=ed,o={id:e.id,c:e.c,n:e.n.trim(),p:num(e.p),d:e.d.trim(),o:e.o||0};
if(e.promo){o.op=num(e.op);o.lo=num(e.lo)}
if(e.ld.trim())o.ld=e.ld.trim();if(e.fit)o.fit=1;if(e.h)o.h=true;if(e.f)o.f=1;
var st=String(e.st).trim();if(st!=="")o.st=/^\d+$/.test(st)?parseInt(st,10):NaN;
if(e.v.length){o.v=e.v.slice();o.vn=e.vn.trim()||"Wariant"}
var s=e.s.filter(function(r){return r.k.trim()&&r.v.trim()}).map(function(r){return{k:r.k.trim(),v:r.v.trim()}});if(s.length)o.s=s;
if(e.ims[0])Object.assign(o,clone(e.ims[0]));if(e.ims.length>1)o.g=e.ims.slice(1).map(clone);
return o}
function updPrev(){var b=$("edprev");if(!b||!ed)return;var o=edBuild();if(o.p==null||isNaN(o.p))o.p=0;if(o.op!=null&&isNaN(o.op))delete o.op;if(!o.n)o.n="Nazwa produktu";if(isNaN(o.st))delete o.st;b.innerHTML=card(o,1)}
function updIms(){$("edims").innerHTML=imsHtml();updPrev()}
function updVc(){$("edvc").innerHTML=vcHtml();$("edvp").innerHTML=vpHtml();$("e_vn").value=ed.vn;updPrev()}
function vAdd(raw){if(!ed)return 0;var n=0;String(raw).split(",").map(function(s){return s.trim()}).filter(Boolean).forEach(function(v){if(ed.v.indexOf(v)<0&&ed.v.length<40){ed.v.push(v);n++}});if(n)updVc();return n}
function edInput(t){var f=t.dataset.e;if(!ed||!f)return;
if(t.type==="checkbox"){var on=t.checked;if(f==="vis")ed.h=!on;else if(f==="promo"){ed.promo=on;$("edpromo").hidden=!on;if(on){if(!ed.op&&ed.p){ed.op=ed.p;$("e_op").value=ed.op}if(!ed.lo&&ed.op){ed.lo=ed.op;$("e_lo").value=ed.lo}setTimeout(function(){var x=$("e_p");x.focus();x.select()},0);toast("Wpisz nową, niższą cenę w polu „Cena”.")}}else ed[f]=on}
else{ed[f]=t.value;var c=$(t.id+"_c");if(c)c.textContent=t.value.length+"/"+t.maxLength;if(f==="n")$("edh").textContent=t.value.trim()||"Nowy produkt"}
clearFe(t.id);if(f==="p"||f==="op"){clearFe("e_op");clearFe("e_p")}updPrev()}
function edCheck(o){var bad=[];
if(!o.n)bad.push(["e_n","Podaj nazwę produktu."]);
if(!cat(o.c))bad.push(["e_c","Wybierz kategorię."]);
if(o.p==null||isNaN(o.p)||o.p<=0)bad.push(["e_p","Podaj cenę, np. 18 albo 18,50."]);
if(o.st!==undefined&&(isNaN(o.st)||o.st<0))bad.push(["e_st","Wpisz liczbę sztuk albo zostaw pole puste."]);
if(ed.promo){if(o.op==null||isNaN(o.op))bad.push(["e_op","Podaj cenę przed obniżką."]);else if(o.p!=null&&!isNaN(o.p)&&o.op<=o.p)bad.push(["e_op","Musi być wyższa niż obecna cena ("+zl(o.p)+")."]);
if(o.lo==null||isNaN(o.lo)||o.lo<=0)bad.push(["e_lo","Podaj najniższą cenę z 30 dni przed obniżką."])}
return bad}
function edSave(next){if(!ed)return;if(!canW)return toast("Masz dostęp tylko do podglądu.");var o=edBuild(),bad=edCheck(o);showErr(bad);if(bad.length||busy)return;
busy=true;var wasNew=ed.isNew,c=ed.c;if(wasNew)lastNew=Math.max(lastNew,idn(o.id));
store.saveProd(o).then(function(){busy=false;toast((wasNew?"Dodano „":"Zapisano „")+o.n+"”.");
if(next){ed=edFrom(newProd(c),true);edOrig=JSON.stringify(ed);$("slide").innerHTML=edHtml();updPrev();var f=$("e_n");if(f)f.focus();$("slide").querySelector(".sl-b").scrollTop=0}
else{if(wasNew)slOpener="#pn-"+o.id;closeSlide(true);flash(o.id)}},function(){busy=false})}
function addImgs(files){if(!ed)return;files=Array.prototype.filter.call(files||[],function(f){return /^image\//.test(f.type)});if(!files.length)return toast("Wybierz pliki ze zdjęciami (JPG lub PNG).");
var room=8-ed.ims.length;if(room<=0)return toast("Produkt może mieć najwyżej 8 zdjęć.");if(files.length>room){files=files.slice(0,room);toast("Dodam tylko "+room+" – limit to 8 zdjęć.")}
var target=ed,ok=0;toast(files.length>1?"Przygotowuję zdjęcia…":"Przygotowuję zdjęcie…");
seq(files,function(f){return prepImg(f).then(function(r){if(ed===target){ed.ims.push(r);ok++;updIms()}},function(e){toast(e&&e.message==="noassets"?"Wgrywanie zdjęć wymaga roli Edytor na tej stronie.":"Nie udało się wgrać zdjęcia "+f.name+".")})}).then(function(){if(ok&&ed===target)toast(ok>1?"Dodano "+ok+" "+plural(ok,"zdjęcie","zdjęcia","zdjęć")+".":"Zdjęcie dodane.")})}
function resizeImg(file,max){return new Promise(function(res,rej){var u=URL.createObjectURL(file),im=new Image();im.onload=function(){URL.revokeObjectURL(u);var s=Math.min(1,max/Math.max(im.width,im.height)),cv=document.createElement("canvas");cv.width=Math.round(im.width*s);cv.height=Math.round(im.height*s);var cx=cv.getContext("2d");cx.fillStyle="#fff";cx.fillRect(0,0,cv.width,cv.height);cx.drawImage(im,0,0,cv.width,cv.height);var url=cv.toDataURL("image/jpeg",.82);cv.toBlob(function(b){res({blob:b,url:url})},"image/jpeg",.82)};im.onerror=function(){URL.revokeObjectURL(u);rej(new Error("img"))};im.src=u})}
function prepImg(file){if(!/^image\//.test(file.type))return Promise.reject(new Error("type"));
if(MODE==="db"){if(!ASSETS)return Promise.reject(new Error("noassets"));return resizeImg(file,1400).then(function(r){return ASSETS.upload(r.blob)}).then(function(a){return{img:a.id}})}
return resizeImg(file,760).then(function(r){return{src:r.url}})}

/* kategorie */
function catAdm(){var h='<div class="ah"><div><h1>Kategorie</h1><p class="asub">Kolejność tutaj to kolejność w sklepie. Strzałkami przesuwasz kategorię wyżej lub niżej.</p></div><button type="button" class="cta" data-act="cnew"'+(canW?'':' disabled')+'>Dodaj kategorię</button></div>'+modeNote();
return h+'<div class="sgrid">'+C.map(function(c,i){var n=P.filter(function(p){return p.c===c.k}).length;return '<div class="scard'+(c.h?' off':'')+'"><span class="cc sm" aria-hidden="true">'+catVisual(c)+'</span><div class="sci"><b>'+esc(c.n)+'</b><small>'+nProd(n)+(c.h?', ukryta':'')+'</small></div><div class="scact"><button type="button" class="ib2" id="cu-'+c.k+'" data-act="cup:'+i+'" aria-label="Przesuń wyżej: '+esc(c.n)+'"'+(i&&canW?'':' disabled')+'>'+ui("up")+'</button><button type="button" class="ib2" id="cd-'+c.k+'" data-act="cdn:'+i+'" aria-label="Przesuń niżej: '+esc(c.n)+'"'+(i<C.length-1&&canW?'':' disabled')+'>'+ui("down")+'</button><button type="button" class="add sm" data-act="cedit:'+c.k+'">Edytuj</button></div></div>'}).join("")+'</div>'}
function sedFrom(c,isNew){return {k:c.k||"",n:c.n||"",sn:c.sn||"",d:c.d||"",ic:icoKey(c),cp:!!c.cp,img:c.img||null,src:c.src||null,i:c.i||null,fit:!!c.fit,m:c.k?inMenu(c):false,h:!!c.h,o:c.o!=null?c.o:null,isNew:!!isNew}}
function openCat(c,isNew,opener){sed=sedFrom(c,isNew);sedOrig=JSON.stringify(sed);if(opener)slOpener=opener;openSlide(catHtml(),"c_n");catPrev()}
function cphotoHtml(){var s=imgSrc(sed);return '<div class="imgp"><span class="th">'+(s?'<img src="'+s+'" alt="">':ui("image"))+'</span><label class="add sm ghost up">'+ui("image")+'<span>'+(s?'Zmień zdjęcie':'Wgraj zdjęcie')+'</span><input type="file" id="c_file" class="sr" accept="image/*"></label>'+(s?'<button type="button" class="add sm ghost" data-act="cimgdel">Usuń zdjęcie</button>':'')+'</div><p class="ferr" id="c_file_e"></p>'}
function catHtml(){var s=sed;
var h='<div class="sl-back" data-act="gclose"></div><div class="sl-panel" role="dialog" aria-modal="true" aria-labelledby="ceh"><div class="sl-h"><div><p class="sl-k">'+(s.isNew?'Nowa kategoria':'Edycja kategorii')+'</p><h2 id="ceh">'+(esc(s.n)||'Nowa kategoria')+'</h2></div><button type="button" class="x" data-act="gclose" aria-label="Zamknij edycję">'+ui("x")+'</button></div><div class="sl-b"><div class="sl-form">';
h+='<section class="fs" aria-labelledby="cf1"><h3 id="cf1">Nazwa i opis</h3>'+fld("c_n","Nazwa kategorii",'<input id="c_n" data-c="n" maxlength="40" value="'+esc(s.n)+'" autocomplete="off">',{cnt:40,len:s.n.length})+

fld("c_d","Opis",'<textarea id="c_d" data-c="d" rows="3">'+esc(s.d)+'</textarea>',{hint:"Widać go na stronie kategorii, pod jej nazwą."})+'</section>';
h+='<section class="fs" aria-labelledby="cf2"><h3 id="cf2">Wygląd na stronie głównej</h3><div class="seg" role="radiogroup" aria-label="Co pokazać w kółku"><label><input type="radio" name="cvis" value="ic" data-c="cp"'+(s.cp?'':' checked')+'>Ikona</label><label><input type="radio" name="cvis" value="ph" data-c="cp"'+(s.cp?' checked':'')+'>Zdjęcie</label></div>';
h+='<div id="cicons"'+(s.cp?' hidden':'')+'><p class="flab" id="icl">Wybierz ikonę</p><div class="icgrid" role="group" aria-labelledby="icl">'+Object.keys(ICONS).map(function(k){return '<button type="button" class="icb" data-ic="'+k+'" aria-pressed="'+(s.ic===k)+'" aria-label="'+ICONS[k].n+'" title="'+ICONS[k].n+'">'+icon(k)+'</button>'}).join("")+'</div></div><div id="cphoto"'+(s.cp?'':' hidden')+'>'+cphotoHtml()+'</div></section>';
h+='<section class="fs" aria-labelledby="cf3"><h3 id="cf3">Widoczność</h3>'+swt('data-c="vis"',!s.h,'Widoczna w sklepie')+'<p class="hint">Ukryta kategoria znika ze sklepu razem ze swoimi produktami.</p></section>';
h+='</div><aside class="sl-prev" aria-label="Podgląd"><p class="sl-pl">Podgląd na stronie głównej</p><div class="prevc" id="ceprev" inert></div></aside></div>';
return h+slFoot(s.isNew,"cdel2","csave")+'</div>'}
function catPrev(){var b=$("ceprev");if(!b||!sed)return;b.innerHTML='<div class="cat"><span class="cc">'+catVisual({k:sed.k,ic:sed.ic,cp:sed.cp,img:sed.img,src:sed.src,i:sed.i})+'</span><span class="cn">'+(esc(sed.n)||"Nazwa kategorii")+'</span></div>'}
function catInput(t){var f=t.dataset.c;if(!sed||!f)return;
if(f==="cp"){sed.cp=t.value==="ph";$("cicons").hidden=sed.cp;$("cphoto").hidden=!sed.cp}
else if(t.type==="checkbox"){if(f==="vis")sed.h=!t.checked;else sed[f]=t.checked}
else{sed[f]=t.value;var c=$(t.id+"_c");if(c)c.textContent=t.value.length+"/"+t.maxLength;if(f==="n"){$("ceh").textContent=t.value.trim()||"Nowa kategoria"}}
clearFe(t.id);catPrev()}
function catSave(){var s=sed;if(!s)return;if(!canW)return toast("Masz dostęp tylko do podglądu.");var n=s.n.trim(),bad=[];if(!n)bad.push(["c_n","Podaj nazwę kategorii."]);
if(s.cp&&!imgSrc(s))bad.push(["c_file","Wgraj zdjęcie albo wybierz ikonę."]);showErr(bad);if(bad.length||busy)return;
var isNew=!s.k||!cat(s.k),k=s.k||slug(n);
var o={k:k,n:n,d:s.d.trim(),o:s.o!=null?s.o:((C.length?C[C.length-1].o||0:0)+10),ic:s.ic,m:s.m?1:0};
if(s.sn&&s.sn.trim())o.sn=s.sn.trim();if(s.cp)o.cp=1;if(s.h)o.h=true;if(s.img)o.img=s.img;else if(s.src)o.src=s.src;else if(s.i)o.i=s.i;if(s.fit)o.fit=1;
busy=true;store.saveCat(o).then(function(){busy=false;toast((isNew?"Dodano kategorię „":"Zapisano „")+n+"”.");if(isNew)slOpener='[data-act="cedit:'+k+'"]';closeSlide(true)},function(){busy=false})}
function moveCat(i,d){var a=C[i],b=C[i+d];if(!a||!b||busy||!canW)return;var x=clone(a),y=clone(b),t=x.o;x.o=y.o;y.o=t;if(x.o===y.o)x.o=y.o+d;busy=true;
store.saveCat(x).then(function(){return store.saveCat(y)}).then(function(){busy=false;renderPanel();var f=$((d<0?"cu-":"cd-")+a.k);if(f&&!f.disabled)f.focus();else{f=$((d<0?"cd-":"cu-")+a.k);if(f)f.focus()}},function(){busy=false})}
function delCat(k){var c=cat(k);if(!c)return;var n=P.filter(function(p){return p.c===k}).length;
if(n)return toast("W tej kategorii "+plural(n,"jest","są","jest")+" "+nProd(n)+". Przenieś je do innej kategorii albo usuń, zanim usuniesz kategorię.");
var copy=clone(c);closeSlide(true);store.delCat(k).then(function(){toast("Usunięto kategorię „"+copy.n+"”.",{label:"Cofnij",fn:function(){store.saveCat(copy)}})},function(){})}

/* strona główna */
var PHOTOS=[["store","Witryna sklepu"],["display","Wystawa przed sklepem"],["jar","Słoik paprykarza"],["candy","Paprykrówki"],["mug","Kubek „Szczecińska szmula”"],["mugs","Kubki z grafiką"],["pillow","Poduszka"],["shirt","Koszulka"],["fish","Drewniane rybki"]];
function getPath(o,p){return p.split(".").reduce(function(x,k){return x==null?x:x[k]},o)}
function setPath(o,p,v){var k=p.split("."),x=o;for(var i=0;i<k.length-1;i++)x=x[k[i]];x[k[k.length-1]]=v}
function homeDirty(){return !!homeEd&&JSON.stringify(homeEd)!==JSON.stringify(HOME)}
function linkOpts(v){var o=[["produkty","Wszystkie produkty"]].concat(C.map(function(c){return [c.k,"Kategoria: "+c.n]})).concat([["onas","O nas"],["blog","Blog"],["kontakt","Kontakt"],["dla-firm","Upominki dla firm"]]);if(v&&!o.some(function(x){return x[0]===v}))o.push([v,"#"+v]);return o.map(function(x){return '<option value="'+esc(x[0])+'"'+(x[0]===v?' selected':'')+'>'+esc(x[1])+'</option>'}).join("")}
function hf(id,lab,path,o){o=o||{};var v=getPath(homeEd,path)||"";return fld(id,lab,o.ta?'<textarea id="'+id+'" data-h="'+path+'" rows="'+o.ta+'">'+esc(v)+'</textarea>':'<input id="'+id+'" data-h="'+path+'" value="'+esc(v)+'" autocomplete="off">',{hint:o.hint})}
function hl(id,lab,path){return fld(id,lab,'<select id="'+id+'" data-h="'+path+'">'+linkOpts(getPath(homeEd,path))+'</select>')}
function hi(id,lab,path,none){var v=getPath(homeEd,path),own=v&&typeof v==="object",s=imgOf(v);
return '<div class="fld"><label for="'+id+'">'+lab+'</label><div class="imgp"><span class="th">'+(s?'<img src="'+s+'" alt="">':ui("image"))+'</span><select id="'+id+'" data-hs="'+path+'">'+(none?'<option value=""'+(v?'':' selected')+'>'+none+'</option>':'')+(own?'<option value="__own" selected>Własne zdjęcie</option>':'')+PHOTOS.map(function(p){return '<option value="'+p[0]+'"'+(v===p[0]?' selected':'')+'>'+p[1]+'</option>'}).join("")+'</select><label class="add sm ghost up">'+ui("image")+'<span>Wgraj własne</span><input type="file" class="sr" accept="image/*" data-hf="'+path+'" id="'+id+'_f"></label></div></div>'}
function homeAdm(){if(!homeEd)homeEd=clone(HOME);var H=homeEd;
var h='<div class="ah"><div><h1>Strona główna</h1><p class="asub">Teksty, zdjęcia i przyciski na stronie głównej. Polecane produkty zaznaczasz gwiazdką na liście produktów.</p></div><a class="add ghost" href="#">Zobacz stronę</a></div>'+modeNote()+'<div class="hform">';
h+='<section class="fsx" aria-labelledby="hs1"><h2 id="hs1">Pasek na górze strony</h2>'+hf("h_top","Tekst paska","top",{hint:"Zostaw puste, żeby ukryć pasek."})+'</section>';
h+='<section class="fsx" aria-labelledby="hs2"><h2 id="hs2">Baner główny</h2><div class="grid2">'+hf("h_hk","Mały napis nad tytułem","hero.k")+hf("h_ht","Tytuł","hero.t")+'</div>'+hf("h_hd","Opis","hero.d",{ta:2})+'<div class="grid2">'+hf("h_b1","Przycisk 1: tekst","hero.b1")+hl("h_l1","Przycisk 1: prowadzi do","hero.l1")+hf("h_b2","Przycisk 2: tekst","hero.b2",{hint:"Puste pole ukrywa przycisk."})+hl("h_l2","Przycisk 2: prowadzi do","hero.l2")+'</div><div class="grid2">'+hi("h_il","Zdjęcie z lewej","hero.il")+hi("h_ir","Zdjęcie z prawej","hero.ir")+'</div></section>';
H.tiles.forEach(function(t,i){h+='<section class="fsx" aria-labelledby="ht'+i+'"><h2 id="ht'+i+'">Duży kafelek '+(i+1)+'</h2><div class="grid2">'+hf("h_t"+i+"t","Tytuł","tiles."+i+".t")+hf("h_t"+i+"d","Opis","tiles."+i+".d")+hf("h_t"+i+"b","Tekst przycisku","tiles."+i+".b")+hl("h_t"+i+"l","Prowadzi do","tiles."+i+".l")+'</div>'+hi("h_t"+i+"i","Zdjęcie","tiles."+i+".im")+'</section>'});
h+='<section class="fsx" aria-labelledby="hs3"><h2 id="hs3">Oferta specjalna</h2>'+swt('data-hb="sp.on"',H.sp.on,'Pokaż ofertę specjalną')+'<div class="grid2">'+fld("h_sp","Produkt",'<select id="h_sp" data-h="sp.pid"><option value="">Bez produktu</option>'+P.map(function(p){return '<option value="'+p.id+'"'+(H.sp.pid===p.id?' selected':'')+'>'+esc(fn(p))+'</option>'}).join("")+'</select>')+hf("h_sk","Mały napis nad tytułem","sp.k")+hf("h_st","Tytuł","sp.t")+hf("h_sb","Tekst przycisku","sp.b")+hl("h_sl","Przycisk prowadzi do","sp.l")+'</div>'+hf("h_sd","Opis","sp.d",{ta:3})+hi("h_si","Zdjęcie","sp.im","Zdjęcie wybranego produktu")+'</section>';
h+='<section class="fsx" aria-labelledby="hs4"><h2 id="hs4">Sekcje z produktami</h2>'+swt('data-hb="feat"',H.feat!==false,'Pokaż „Polecane produkty”')+swt('data-hb="news"',H.news!==false,'Pokaż „Nowości”')+'<p class="hint">Nowości to ostatnio dodane produkty ze zdjęciem, które nie są w polecanych. Sekcja pojawi się, gdy będą co najmniej 4 takie produkty.</p>'+'</section>';
h+='<div class="hsave"><button type="button" class="cta" data-act="hsave"'+(canW?'':' disabled')+'>Zapisz stronę główną</button><button type="button" class="add ghost" data-act="hreset">Przywróć domyślne</button><span class="asub" id="hstat" role="status">'+(homeDirty()?'Masz niezapisane zmiany.':'')+'</span></div></div>';
return h}
function hstat(){var e=$("hstat");if(e)e.textContent=homeDirty()?"Masz niezapisane zmiany.":""}
function homeSave(){if(!homeEd||busy)return;if(!canW)return toast("Masz dostęp tylko do podglądu.");busy=true;store.saveHome(clone(homeEd)).then(function(){busy=false;homeEd=clone(HOME);toast("Strona główna zapisana.");renderPanel()},function(){busy=false})}

/* ustawienia sklepu */
function setDirty(){return !!setEd&&JSON.stringify(setEd)!==JSON.stringify(SHOP)}
function sfI(id,lab,key,o){o=o||{};var v=setEd[key];if(typeof v==="number")v=dec(v);return fld(id,lab,o.ta?'<textarea id="'+id+'" data-s="'+key+'" rows="'+o.ta+'">'+esc(v)+'</textarea>':'<input id="'+id+'" data-s="'+key+'"'+(o.im?' inputmode="'+o.im+'"':'')+(o.ph?' placeholder="'+esc(o.ph)+'"':'')+' value="'+esc(v)+'" autocomplete="off">',{hint:o.hint})}
function setAdm(){if(!setEd)setEd=clone(SHOP);var miss=[["firm","nazwa firmy"],["nip","NIP"],["pc","kod pocztowy"],["email","e-mail"],["phone","telefon"],["hours","godziny otwarcia"],["bank","numer konta"]].filter(function(m){return !String(SHOP[m[0]]||"").trim()}).map(function(m){return m[1]});
var h='<div class="ah"><div><h1>Ustawienia sklepu</h1><p class="asub">Dane firmy, kontakt, godziny otwarcia i ceny dostaw. Puste pola nie pokazują się w sklepie.</p></div></div>'+modeNote();
if(miss.length)h+='<div class="mnote warn">Do uzupełnienia: '+miss.join(", ")+'.</div>';
h+='<div class="hform"><section class="fsx" aria-labelledby="ss1"><h2 id="ss1">Sklep i firma</h2><div class="grid2">'+sfI("s_firm","Nazwa firmy","firm",{hint:"Pokaże się w stopce i w regulaminie."})+sfI("s_nip","NIP","nip",{im:"numeric"})+sfI("s_street","Ulica i numer","street")+'<div class="grid2">'+sfI("s_pc","Kod pocztowy","pc",{ph:"70-000",im:"numeric"})+sfI("s_city","Miasto","city")+'</div>'+sfI("s_email","E-mail","email",{im:"email"})+sfI("s_phone","Telefon","phone",{im:"tel"})+'</div>'+sfI("s_hours","Godziny otwarcia","hours",{ta:3,hint:"Każdy dzień albo zakres dni w nowej linii, np. Pn–Pt 10–18."})+'</section>';
h+='<section class="fsx" aria-labelledby="ss2"><h2 id="ss2">Dostawa</h2><div class="grid3">'+sfI("s_free","Darmowa dostawa od (zł)","free",{im:"decimal",hint:"0 wyłącza darmową dostawę."})+sfI("s_pk","Paczkomat InPost (zł)","pk",{im:"decimal"})+sfI("s_ku","Kurier (zł)","ku",{im:"decimal"})+'</div><p class="hint">Po zmianie progu darmowej dostawy popraw też tekst paska na górze strony (zakładka Strona główna).</p></section>';
h+='<section class="fsx" aria-labelledby="ss5"><h2 id="ss5">Płatności</h2>'+sfI("s_bank","Numer konta do przelewów","bank",{im:"numeric",hint:"Pokaże się klientom, którzy wybiorą przelew tradycyjny."})+'</section>';
h+='<section class="fsx" aria-labelledby="ss3"><h2 id="ss3">Media społecznościowe</h2><div class="grid2">'+sfI("s_fb","Facebook (adres strony)","fb")+sfI("s_ig","Instagram (adres profilu)","ig")+'</div><p class="hint">Puste pole ukrywa ikonę w stopce.</p></section>';
h+='<section class="fsx" aria-labelledby="ss4"><h2 id="ss4">Hasło do panelu</h2><div class="grid3">'+fld("sp_old","Obecne hasło",'<input id="sp_old" type="password" autocomplete="current-password">')+fld("sp_new","Nowe hasło",'<input id="sp_new" type="password" autocomplete="new-password">',{hint:"Co najmniej 8 znaków."})+fld("sp_new2","Powtórz nowe hasło",'<input id="sp_new2" type="password" autocomplete="new-password">')+'</div><button type="button" class="add ghost" data-act="pwchg">Zmień hasło</button>';
h+='<h3 class="sech">Kod odzyskiwania</h3><p class="hint">'+(DB.rec?'Kod jest ustawiony. Jeśli go zgubiłeś, utwórz nowy – stary przestanie działać.':'Nie masz jeszcze kodu odzyskiwania. Utwórz go, żeby móc odzyskać dostęp, gdy zapomnisz hasła.')+'</p><div class="grid3">'+fld("sp_cur","Hasło do panelu",'<input id="sp_cur" type="password" autocomplete="current-password">')+'</div><button type="button" class="add ghost" data-act="recgen">Utwórz nowy kod odzyskiwania</button></section>';
h+='<div class="hsave"><button type="button" class="cta" data-act="ssave"'+(canW?'':' disabled')+'>Zapisz ustawienia</button><span class="asub" id="sstat" role="status">'+(setDirty()?'Masz niezapisane zmiany.':'')+'</span></div></div>';
return h}
function sstat(){var e=$("sstat");if(e)e.textContent=setDirty()?"Masz niezapisane zmiany.":""}
function shopSave(){if(!setEd||busy)return;if(!canW)return toast("Masz dostęp tylko do podglądu.");var S=clone(setEd),bad=[];
Object.keys(S).forEach(function(k){if(typeof S[k]==="string")S[k]=S[k].trim()});
["free","pk","ku"].forEach(function(k){var n=num(S[k]);if(n==null||isNaN(n)||n<0)bad.push(["s_"+k,"Wpisz kwotę, np. 14,99."]);else S[k]=n});
if(S.nip&&!okNip(S.nip))bad.push(["s_nip","Sprawdź NIP. Powinien mieć 10 cyfr."]);
if(S.pc){if(fmtPc(S.pc))S.pc=fmtPc(S.pc);else bad.push(["s_pc","Kod pocztowy w formacie 00-000."])}
if(S.email&&!okEmail(S.email))bad.push(["s_email","Sprawdź adres e-mail."]);
if(S.bank){var bnr=S.bank.replace(/\s/g,"").toUpperCase().replace(/^PL/,"");if(!/^\d{26}$/.test(bnr))bad.push(["s_bank","Numer konta powinien mieć 26 cyfr."]);else S.bank=bnr}
["fb","ig"].forEach(function(k){if(!S[k])return;S[k]=String(S[k]).trim().replace(/^http:\/\//i,"https://");if(!/^https:\/\//i.test(S[k]))S[k]="https://"+S[k];if(!socOk(S[k]))bad.push(["s_"+k,"Wpisz pełny adres profilu, np. https://www.facebook.com/nazwa-sklepu"])});
showErr(bad,$("pnb"));if(bad.length)return;
busy=true;store.saveShop(S).then(function(){busy=false;setEd=clone(SHOP);renderPanel();toast("Ustawienia zapisane.")},function(){busy=false})}
/* zamówienia, wiadomości, eksport */
function ordersView(){var os=DB.orders.slice().reverse();
var h='<div class="ah"><div><h1>Zamówienia</h1><p class="asub">Wersja demonstracyjna: zamówienia zapisują się tylko w tej przeglądarce.</p></div><button type="button" class="add ghost" data-act="seed">Dodaj przykładowe zamówienia</button></div>';
h+='<div class="stats">'+[[os.length,"Zamówienia"],[os.filter(function(o){return o.st==="Nowe"}).length,"Nowe"],[os.filter(function(o){return o.st==="Odstąpienie zgłoszone"}).length,"Odstąpienia"],[zl(sum(os)),"Przychód"],[DB.users.length,"Klienci z kontem"]].map(function(s){return '<div class="st"><b>'+s[0]+'</b>'+s[1]+'</div>'}).join("")+'</div>';
return h+(os.length?os.map(function(o){return orderCard(o,who(o)+'<label>Status<select data-st="'+o.id+'" id="st-'+o.id+'">'+ST.map(function(s){return '<option'+(s===o.st?' selected':'')+'>'+s+'</option>'}).join("")+'</select></label>')}).join(""):'<div class="aempty">'+ui("list")+'<p>Nie ma jeszcze zamówień.</p></div>')}
function msgView(){var l=DB.leads.slice().reverse(),nl=DB.nl.slice().reverse();
var h='<div class="ah"><div><h1>Wiadomości</h1><p class="asub">Formularz kontaktowy, zapytania od firm i zapisy na newsletter (wersja demonstracyjna).</p></div></div>';
h+='<h2 class="ah2">Wiadomości i zapytania</h2>'+(l.length?l.map(function(x){return '<div class="ord"><div class="oh"><span>'+esc(x.name)+'</span><span class="badge2">'+(x.type==="firma"?"Dla firm":"Kontakt")+', '+dt(x.ts)+'</span></div><div><a href="mailto:'+esc(x.email)+'">'+esc(x.email)+'</a>'+(x.q?', '+esc(x.q):'')+'</div><div>'+esc(x.m)+'</div></div>'}).join(""):'<div class="aempty">'+ui("mail")+'<p>Nie ma jeszcze wiadomości.</p></div>');
h+='<h2 class="ah2">Newsletter: '+nl.length+' '+plural(nl.length,"osoba","osoby","osób")+'</h2>'+(nl.length?'<div class="ord">'+nl.map(function(x){return '<div>'+esc(x.email)+' <small>'+dt(x.ts)+'</small></div>'}).join("")+'</div><button type="button" class="add ghost" data-act="nlcopy">Kopiuj adresy</button>':'<div class="aempty"><p>Nikt jeszcze się nie zapisał.</p></div>');
return h}
function csvCell(v){v=v==null?"":String(v);return /[";\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v}
function toCSV(){var rows=[["kod","nazwa","kategoria","cena_brutto","cena_przed_obnizka","najnizsza_cena_30_dni","opis_krotki","opis","nazwa_wariantu","warianty","stan","specyfikacja","polecany","widoczny"]];
P.forEach(function(p){var c=cat(p.c);rows.push([p.id,p.n,c?c.n:"",dec(p.p),dec(p.op),dec(p.lo),p.d,p.ld||"",p.vn||"",(p.v||[]).join("|"),p.st!=null?p.st:"",(p.s||[]).map(function(r){return r.k+": "+r.v}).join(" | "),p.f?"tak":"nie",p.h||(c&&c.h)?"nie":"tak"])});
return "﻿"+rows.map(function(r){return r.map(csvCell).join(";")}).join("\r\n")}
function noSrc(x){x=clone(x);delete x.src;if(x.g)x.g=x.g.filter(function(g){return !g.src});if(x.g&&!x.g.length)delete x.g;return x}
function toJSON(){var H=clone(HOME);["il","ir"].forEach(function(k){if(H.hero[k]&&H.hero[k].src)H.hero[k]=HOME0.hero[k]});H.tiles.forEach(function(t,i){if(t.im&&t.im.src)t.im=HOME0.tiles[i].im});if(H.sp.im&&H.sp.im.src)H.sp.im=null;
return JSON.stringify({wersja:2,data:new Date().toISOString(),C:C.map(noSrc),P:P.map(noSrc),H:H},null,1)}
function expView(){var h='<div class="two"><div class="box"><h2>Eksport do arkusza</h2><p>Plik CSV ze wszystkimi produktami: kody, ceny, warianty i specyfikacja. Otworzysz go w Excelu albo użyjesz do importu w innej platformie sklepowej.</p><button type="button" class="cta" data-act="xcsv">Pobierz CSV</button></div><div class="box"><h2>Kopia zapasowa</h2><p>Plik JSON z całym katalogiem i ustawieniami strony głównej. Możesz go później wczytać z powrotem.</p><button type="button" class="cta" data-act="xjson">Pobierz kopię</button>'+(canW?'<p style="margin-top:16px"><label class="add ghost up">Wczytaj kopię z pliku<input type="file" id="ximp" class="sr" accept=".json,application/json"></label></p>':'')+'<p class="hint">Zdjęcia dodane w tej przeglądarce nie trafiają do kopii.</p></div></div>';
if(imp)h+='<div class="box wd"><h2>Wczytać kopię?</h2><p>Plik zawiera '+imp.C.length+' '+plural(imp.C.length,"kategorię","kategorie","kategorii")+' i '+nProd(imp.P.length)+'. Obecny katalog zostanie zastąpiony.</p><button type="button" class="add" data-act="impok">Zastąp katalog</button> <button type="button" class="add ghost" data-act="impx">Anuluj</button></div>';
if(MODE!=="db"&&canW)h+='<p><button type="button" class="add ghost" data-act="reset">Przywróć katalog domyślny</button></p>';
return h+'<div id="xout"></div>'}
function offer(name,data){if(DL){DL.save({filename:name,data:data}).then(function(){toast("Plik zapisany.")},function(){showCopy(data)});return}
try{var a=document.createElement("a"),u=URL.createObjectURL(new Blob([data],{type:/\.csv$/.test(name)?"text/csv":"application/json"}));a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000);toast("Pobieranie rozpoczęte.")}catch(e){showCopy(data)}}
function showCopy(data){$("xout").innerHTML='<div class="box"><p>Pobieranie plików nie działa w tym widoku. Skopiuj zawartość i wklej do pliku.</p><textarea id="xta" rows="8" readonly>'+esc(data)+'</textarea><button type="button" class="add" data-act="xcopy">Kopiuj</button></div>'}
async function replaceAll(nc,np,nh){busy=true;try{
if(useDb()){var keepC=nc.map(function(c){return c.k}),keepP=np.map(function(p){return p.id});
await seq(P.filter(function(p){return keepP.indexOf(p.id)<0}),function(p){return store.delProd(p.id)});
await seq(C.filter(function(c){return keepC.indexOf(c.k)<0}),function(c){return store.delCat(c.k)});
await seq(nc,function(c){return store.saveCat(c)});await seq(np,function(p){return store.saveProd(p)})}
else if(MODE==="db"&&dbEmpty){await seq(nc,function(c){return DBX.doc("cats/"+c.k).set(strip(c,"k")).catch(dbErr)});await seq(np,function(p){return DBX.doc("prods/"+p.id).set(strip(p,"id")).catch(dbErr)})}
else{C=nc;P=np;sortAll();saveLocal();refresh()}
if(nh){busy=false;await store.saveHome(mergeHome(nh));homeEd=null}
toast("Katalog zaktualizowany.")}catch(e){}busy=false;imp=null;renderPanel()}
function validCat(x){return x&&Array.isArray(x.C)&&Array.isArray(x.P)&&x.C.every(function(c){return c&&typeof c.k==="string"&&/^[a-z0-9-]+$/.test(c.k)&&c.n})&&x.P.every(function(p){return p&&typeof p.id==="string"&&/^[A-Za-z0-9_-]+$/.test(p.id)&&p.n&&typeof p.p==="number"})}
function seed(){var mk=function(uid,g,ids,st,d,sh){var it=ids.map(function(id){var p=prod(id)||P[0];return{n:fn(p),q:1,p:p.p}}),s=it.reduce(function(a,i){return a+i.p*i.q},0);return{id:"Z-"+(1001+DB.orders.length),ts:Date.now()-d*864e5,uid:uid,g:g,items:it,ship:{n:sh.n,p:shipCost(sh,s)},pay:"BLIK",total:s+shipCost(sh,s),st:st}};
var a={name:"Anna Kowalska (demo)",email:"anna@example.com",addr:"ul. Przykładowa 1, 70-001 Szczecin"},j={name:"Jan Nowak (demo)",email:"jan@example.com",addr:"Paczkomat SZC01M"},k={name:"Klaus Weber (demo)",email:"klaus@example.com",addr:"Odbiór w sklepie"};
if(!DB.users.some(function(u){return u.id==="d1"}))DB.users.push({id:"d1",name:a.name,email:a.email,addr:a.addr,h:"-"});
DB.orders.push(mk("d1",a,["MIS-001","MIS-004"],"Nowe",0,SHIP[1]));DB.orders.push(mk(null,j,["MIS-016","MIS-036","MIS-010"],"Wysłane",2,SHIP[0]));DB.orders.push(mk(null,k,["MIS-030"],"Zrealizowane",9,SHIP[2]));
DB.leads.push({type:"firma",name:"Port Konferencje (demo)",email:"biuro@example.com",q:"60 szt., ok. 70 zł",m:"Zestawy dla gości konferencji w marcu.",ts:Date.now()-864e5});
save();renderPanel();toast("Dodano przykładowe zamówienia.")}
function copyText(t){try{navigator.clipboard.writeText(t).then(function(){toast("Skopiowano.")},function(){toast("Nie udało się skopiować.")})}catch(e){toast("Nie udało się skopiować.")}}

/* ---------- akcje ---------- */
function act(a,t){
var i=a.indexOf(":"),arg=i>-1?a.slice(i+1):null,cmd=i>-1?a.slice(0,i):a;
switch(cmd){
case "pnew":return canW&&openProd(newProd(),true,'[data-act="pnew"]');
case "pedit":var pe=prod(arg);if(pe)openProd(pe,false,"#pn-"+arg);return;
case "pdup":var pd=prod(arg);if(!pd||!canW)return;var cp=clone(pd);cp.id=nextId();cp.n=cp.n+" (kopia)";cp.o=(cp.o||0)+1;return openProd(cp,true,"#pn-"+arg);
case "pdel":return delProd(arg);
case "fclear":adm.q="";adm.cf="";adm.fs="";return renderPanel();
case "gclose":return closeSlide();
case "gdrop":return closeSlide(true);
case "gstay":hideGuard();var f0=$("slide").querySelector("input,select,textarea");if(f0)f0.focus();return;
case "edsave":return edSave(false);
case "eddup":if(!ed)return;if(slideDirty())return showGuard();var cp2=edBuild();cp2.id=nextId();cp2.n=cp2.n+" (kopia)";cp2.o=(cp2.o||0)+1;ed=edFrom(cp2,true);edOrig="";$("slide").innerHTML=edHtml();updPrev();var en=$("e_n");en.focus();en.select();return toast("To jest kopia. Zmień nazwę i zapisz.");
case "ssave":return shopSave();
case "lkfind":return lkFind();
case "lkgeo":return lkGeo();
case "lkpick":return lkPick(+arg);
case "lkchange":return lkChange();
case "lkman":return lkManual();
case "edsave2":return edSave(true);
case "eddel":var id=ed&&ed.id;if(!id)return;slOpener="#aq";closeSlide(true);return delProd(id);
case "imain":var m=ed.ims.splice(+arg,1)[0];ed.ims.unshift(m);return updIms();
case "idel":ed.ims.splice(+arg,1);return updIms();
case "stm":case "stp":var se=$("e_st"),sv=String(se.value).trim();if(sv===""&&cmd==="stm")return;var sn=(parseInt(sv,10)||0)+(cmd==="stp"?1:-1);se.value=ed.st=String(Math.max(0,sn));clearFe("e_st");return updPrev();
case "vdel":ed.v.splice(+arg,1);updVc();return $("e_vi").focus();
case "vset":ed.v=arg.split(",");if(!ed.vn.trim())ed.vn="Rozmiar";return updVc();
case "vclear":ed.v=[];return updVc();
case "tpl":var have=ed.s.map(function(r){return r.k});TPL[arg].forEach(function(k){if(have.indexOf(k)<0)ed.s.push({k:k,v:""})});$("edspec").innerHTML=specHtml();return;
case "srow":ed.s.push({k:"",v:""});$("edspec").innerHTML=specHtml();var rs=$("edspec").querySelectorAll("[data-sk]");rs[rs.length-1].focus();return;
case "sdel":ed.s.splice(+arg,1);$("edspec").innerHTML=specHtml();return;
case "cnew":return canW&&openCat({},true,'[data-act="cnew"]');
case "cedit":var ce=cat(arg);if(ce)openCat(ce,false,'[data-act="cedit:'+arg+'"]');return;
case "csave":return catSave();
case "cdel2":return sed&&delCat(sed.k);
case "cimgdel":sed.img=null;sed.src=null;sed.i=null;$("cphoto").innerHTML=cphotoHtml();return catPrev();
case "cup":return moveCat(+arg,-1);
case "cdn":return moveCat(+arg,1);
case "hsave":return homeSave();
case "hreset":homeEd=clone(HOME0);renderPanel();return toast("Przywrócono domyślne teksty. Kliknij „Zapisz stronę główną”, żeby je opublikować.");
case "nlcopy":return copyText(DB.nl.map(function(x){return x.email}).join(", "));
case "xcsv":return offer("made-in-szczecin-produkty.csv",toCSV());
case "xjson":return offer("made-in-szczecin-kopia.json",toJSON());
case "xcopy":var ta=$("xta");ta.select();return copyText(ta.value);
case "impok":return replaceAll(imp.C,imp.P,imp.H);
case "impx":imp=null;return renderPanel();
case "reset":if(window._rs!==1){window._rs=1;return toast("Kliknij jeszcze raz, aby przywrócić katalog domyślny.")}window._rs=0;try{localStorage.removeItem("mis_cat")}catch(e){}C=clone(C0);P=clone(P0);sortAll();refresh();return toast("Przywrócono katalog domyślny.");
case "seeddb":return replaceAll(clone(C),clone(P));
case "wd":wdOpen=arg;return renderAcct();
case "wdx":wdOpen=null;return renderAcct();
case "wdc":var o=DB.orders.filter(function(x){return x.id===arg})[0];if(!o||!wdApply(o))return;wdOpen=null;renderAcct();return toast("Odstąpienie przyjęte.");
case "seed":return seed();
case "order":return placeOrder();
case "pvopen":return openPv();
case "pvclose":return closePv();
case "pvw":return pvWidth(arg);
case "nfs":var nq=val("nfq");if(!nq){$("nfq").focus();return}$("q").value=nq;return navTo(sKey());
case "nl":var em=val("nle").toLowerCase();if(!okEmail(em))return showErr([["nle","Podaj poprawny adres e-mail, np. jan@example.com."]],$("nlb"));showErr([],$("nlb"));var nk=$("nlok");if(DB.nl.some(function(x){return x.email===em})){nk.textContent="Ten adres jest już na liście.";nk.hidden=false;return}DB.nl.push({email:em,ts:Date.now()});save();$("nle").value="";nk.textContent="Dziękujemy! Zapisaliśmy adres "+em+". Tryb demonstracyjny: lista jest tylko w tej przeglądarce, w działającym sklepie przyjdzie e-mail z potwierdzeniem.";nk.hidden=false;return;
case "wdg":var nr=val("wn").toUpperCase(),we=val("we").toLowerCase(),og=DB.orders.filter(function(x){return x.id===nr&&x.g&&x.g.email===we})[0],wb=[];
if(!nr)wb.push(["wn","Podaj numer zamówienia, np. Z-1001."]);if(!okEmail(we))wb.push(["we","Podaj adres e-mail podany przy zamówieniu."]);
if(!wb.length&&!og)wb.push(["wn","Nie znaleźliśmy zamówienia o tym numerze i adresie e-mail."]);else if(og&&!canWd(og))wb.push(["wn","Dla tego zamówienia nie można już zgłosić odstąpienia online. Napisz do nas."]);
showErr(wb,$("wbox"));if(wb.length)return;
$("wbox").innerHTML=wdStep(og);var wh=$("wbox").querySelector("h2");wh.setAttribute("tabindex","-1");wh.focus();return;
case "wdok":var ow=DB.orders.filter(function(x){return x.id===arg})[0];if(!ow||!wdApply(ow))return;$("wbox").innerHTML=wdDone(ow);var wm=$("wbox").querySelector(".okmsg");if(wm)wm.focus();return;
case "wdback":renderInfo("zwroty");var wn0=$("wn");if(wn0)wn0.focus();return;
case "wdform":return offer("formularz-odstapienia-od-umowy.txt",wdForm().replace(/\n/g,"\r\n"));
case "msg":case "lead":var fl=cmd==="lead",nm=val(fl?"fn":"cn"),ml=val(fl?"fe":"ce"),tx=val(fl?"fm":"cm"),mb=[];
if(!nm)mb.push([fl?"fn":"cn",fl?"Podaj nazwę firmy.":"Podaj imię."]);if(!okEmail(ml))mb.push([fl?"fe":"ce","Podaj poprawny adres e-mail, np. jan@example.com."]);if(!tx&&!fl)mb.push(["cm","Napisz, w czym możemy pomóc."]);
showErr(mb,$(fl?"fbox":"cbox"));if(mb.length)return;
DB.leads.push({type:fl?"firma":"kontakt",name:nm,email:ml,q:fl?val("fq"):"",m:tx,ts:Date.now()});save();renderInfo(fl?"dla-firm":"kontakt");var okb=$(fl?"fbox":"cbox"),okh=okb&&okb.querySelector("h2");if(okh){okh.insertAdjacentHTML("afterend",'<p class="okmsg" role="status">'+(fl?'Dziękujemy! Zapytanie jest zapisane w panelu sklepu. W działającym sklepie odpowiemy z wyceną na adres '+esc(ml)+'.':'Dziękujemy! Wiadomość jest zapisana w panelu sklepu. W działającym sklepie odpowiemy na adres '+esc(ml)+'.')+'</p>');var okm=okb.querySelector(".okmsg");okm.setAttribute("tabindex","-1");okm.focus()}return toast(fl?"Zapytanie zapisane.":"Wiadomość zapisana.");
case "login":showErr([],$("rbx"));var le=val("le").toLowerCase(),lb=[];if(!okEmail(le))lb.push(["le","Podaj adres e-mail, na który założono konto."]);if(!$("lp").value)lb.push(["lp","Podaj hasło."]);showErr(lb,$("lbx"));if(lb.length)return;if(pwWait())return showErr([["lp",pwWait()]],$("lbx"));var lpw=$("lp").value,lu=DB.users.filter(function(u){return u.email===le})[0];return hck(le+"|"+lpw,lu&&lu.h).then(function(okl){if(!okl){pwFail();return showErr([["lp","Nieprawidłowy e-mail lub hasło."]],$("lbx"))}pwTries=0;var fin=function(){DB.uid=lu.id;save();renderAcct()};if(String(lu.h).indexOf("p2$")!==0)return hs(le+"|"+lpw).then(function(y){lu.h=y;fin()});fin()});
case "reg":showErr([],$("lbx"));var n2=val("rn"),e2=val("re").toLowerCase(),p2=$("rp").value,rb=[];
if(!n2)rb.push(["rn","Podaj imię i nazwisko."]);if(!okEmail(e2))rb.push(["re","Podaj poprawny adres e-mail, np. jan@example.com."]);else if(DB.users.some(function(u){return u.email===e2}))rb.push(["re","Konto z tym adresem już istnieje. Zaloguj się."]);if(p2.length<8)rb.push(["rp","Hasło musi mieć co najmniej 8 znaków."]);
showErr(rb,$("rbx"));if(rb.length)return;
return hs(e2+"|"+p2).then(function(x){var u={id:"u"+Date.now(),name:n2,email:e2,addr:val("ra"),h:x};DB.users.push(u);DB.uid=u.id;save();renderAcct();toast("Konto zostało założone.")});
case "out":DB.uid=null;save();return renderAcct();
case "undo":var uf=undoFn;hideUndo();if(uf)uf();return;
case "navsearch":window.scrollTo({top:0,behavior:RM?"auto":"smooth"});setTimeout(function(){$("q").focus()},RM?0:350);return;
case "cforgot":var fg=$("lfgt");if(fg){fg.hidden=!fg.hidden;t.setAttribute("aria-expanded",!fg.hidden)}return;
case "sbuy":var mb2=document.querySelector("#pdp .addb[data-pdp]");return mb2&&addFromPdp(mb2);
case "gosum":var sm=document.querySelector("#chb .sum"),h4=$("ck4");if(sm){sm.scrollIntoView({block:"start",behavior:RM?"auto":"smooth"});h4.setAttribute("tabindex","-1");h4.focus({preventScroll:true})}return;
case "addr":var ab=[],atl=val("at"),apc=val("apc");if(atl&&!okPhone(atl))ab.push(["at","Sprawdź numer telefonu, np. 600 100 200 albo +49 151 2345678."]);if(apc&&!fmtPc(apc))ab.push(["apc","Kod pocztowy w formacie 00-000."]);showErr(ab,$("abx"));if(ab.length)return;
var mu=me();mu.tel=atl;mu.street=val("aa");mu.pc=apc?fmtPc(apc):"";mu.city=val("ac");delete mu.addr;save();["kt","ka","kpc","kc"].forEach(function(k){delete chk.f[k]});return toast("Dane zapisane.");
case "copy":return copyText(arg);
case "sset":var sp=$("spw").value;if(sp.length<8)return err("serr","Hasło musi mieć co najmniej 8 znaków.");return hs("seller|"+sp).then(function(x){DB.seller=x;isSeller=true;save();return recNew()});
case "lforgot":lmode="forgot";return renderPanel();
case "lback":lmode="";return renderPanel();
case "recreset":if(!$("rconf").checked)return err("serr","Zaznacz pole potwierdzenia.");DB.seller=null;DB.rec=null;save();lmode="";renderPanel();return toast("Stare hasło usunięte. Ustaw nowe.");
case "recuse":if(Date.now()<recLock)return err("serr","Za dużo prób. Spróbuj ponownie za "+Math.ceil((recLock-Date.now())/1000)+" s.");var rn=$("rnew").value;if(rn.length<8)return err("serr","Nowe hasło musi mieć co najmniej 8 znaków.");if(rn!==$("rnew2").value)return err("serr","Hasła nie są takie same.");
return hck("rec|"+recNorm(val("rcode")),DB.rec).then(function(okr){if(!okr){recTries++;if(recTries>=5){recLock=Date.now()+30000;recTries=0}return err("serr","Nieprawidłowy kod odzyskiwania.")}recTries=0;return hs("seller|"+rn).then(function(y){DB.seller=y;isSeller=true;lmode="";save();toast("Hasło zmienione. Stary kod już nie działa – zapisz nowy.");return recNew()})});
case "reccopy":return copyText(recShow);
case "recfile":return offer("made-in-szczecin-kod-odzyskiwania.txt","Kod odzyskiwania do panelu sklepu Made in Szczecin:\r\n"+recShow+"\r\n");
case "recok":if(!$("recsaved").checked)return err("serr","Zaznacz, że kod jest zapisany. Bez niego nie odzyskasz hasła.");recShow=null;if(recBack)adm.tab=recBack;recBack=null;return renderPanel();
case "pwchg":var po=$("sp_old").value,pn=$("sp_new").value;return hck("seller|"+po,DB.seller).then(function(okp){if(!okp)return showErr([["sp_old","Nieprawidłowe obecne hasło."]],$("pnb"));if(pn.length<8)return showErr([["sp_new","Nowe hasło musi mieć co najmniej 8 znaków."]],$("pnb"));if(pn!==$("sp_new2").value)return showErr([["sp_new2","Hasła nie są takie same."]],$("pnb"));return hs("seller|"+pn).then(function(y){DB.seller=y;save();renderPanel();toast("Hasło zmienione.")})});
case "recgen":return hck("seller|"+$("sp_cur").value,DB.seller).then(function(okg){if(!okg)return showErr([["sp_cur","Nieprawidłowe hasło."]],$("pnb"));toast("Nowy kod gotowy. Poprzedni przestał działać.");return recNew("set")});
case "slog":if(pwWait())return err("serr",pwWait());var slp=$("spw").value;return hck("seller|"+slp,DB.seller).then(function(oks){if(!oks){pwFail();return err("serr","Nieprawidłowe hasło.")}pwTries=0;var fin=function(){isSeller=true;renderPanel()};if(String(DB.seller).indexOf("p2$")!==0)return hs("seller|"+slp).then(function(y){DB.seller=y;save();fin()});fin()});
case "sout":closeSlide(true);isSeller=false;homeEd=null;setEd=null;return renderPanel();
}}

/* ---------- zdarzenia ---------- */
var SEL="[data-act],[data-tab],[data-id],[data-fav],[data-pdp],[data-p],[data-m],[data-v],[data-qd],[data-gi],[data-fs],[data-ic],[data-q],[data-qf],[data-open-cart],.arr,#openMenu,#closeMenu,#closeCart,#shade,#pay,#openSearch,#ddb,#tact,.skip,[data-rm],[data-sg],#closeCart2";
document.addEventListener("click",function(e){
var t=e.target.closest(SEL);
if(ddOpen()&&!e.target.closest(".dd"))ddSet(false);
if(!e.target.closest(".hsearch"))sgClose();
if(PATHMODE&&!e.defaultPrevented&&e.button===0&&!(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)){var la=e.target.closest("a[href]");if(la&&!la.dataset.act&&!la.target&&!la.hasAttribute("download")&&!la.classList.contains("skip")){var lk=hrefKey(la);if(lk!=null){e.preventDefault();navTo(lk);return}}}
if(!t)return;
if(t.disabled)return;
if(t.classList.contains("skip")){e.preventDefault();var v=VIEWS.filter(function(id){return !$(id).hidden})[0],h1=v&&$(v).querySelector("h1");if(h1){h1.setAttribute("tabindex","-1");h1.focus()}return}
if(t.id==="tact"){var f=toast.fn;$("toast").classList.remove("on","hasact");toast.fn=null;if(f)f();return}
if(t.id==="ddb"){if(HOVER&&e.detail>0){navTo("produkty");return}ddSet(!ddOpen());return}
if(t.dataset.tab){var nt=t.dataset.tab;if(adm.tab==="home"&&nt!=="home"&&homeDirty())toast("Zmiany na stronie głównej nie są jeszcze zapisane.");if(adm.tab==="set"&&nt!=="set"&&setDirty())toast("Ustawienia sklepu nie są jeszcze zapisane.");adm.tab=nt;imp=null;renderPanel();var tb=$("tab-"+nt);if(tb)tb.focus();window.scrollTo(0,0);return}
if(t.dataset.act){if(t.tagName==="A")e.preventDefault();act(t.dataset.act,t);return}
if(t.dataset.id){var inX=!!t.closest(".xs"),xid=t.dataset.id;addCart(xid,1,t);if(inX){var xpl=$("items").querySelector('.it[data-ck="'+xid+'"] a.pl');if(xpl)xpl.focus()}return}
if(t.dataset.fav){toggleFav(t.dataset.fav,t);return}
if(t.dataset.pdp){addFromPdp(t);return}
if(t.dataset.rm){rmCart(t.dataset.rm);return}
if(t.dataset.sg!=null&&t.classList.contains("sgo")){sgGo(+t.dataset.sg);return}
if(t.id==="closeCart2"){setOpen(false);return}
if(t.dataset.p){var pk2=t.dataset.p;addCart(pk2,1,null,true);if(!$("checkout").hidden)renderCheckout();var pb=$("items").querySelector('[data-p="'+pk2.replace(/"/g,'\\"')+'"]');if(pb&&document.body.classList.contains("open"))pb.focus();return}
if(t.dataset.m){var mk=t.dataset.m,mix=Object.keys(cart).indexOf(mk);if(cart[mk]<=1){rmCart(mk);return}cart[mk]--;if(cart[mk]<1)delete cart[mk];renderCart();if(!$("checkout").hidden)renderCheckout();if(document.body.classList.contains("open")){var mb=cart[mk]&&$("items").querySelector('[data-m="'+mk.replace(/"/g,'\\"')+'"]');if(mb)mb.focus();else cartFocus(mix)}return}
if(t.dataset.v!=null&&t.classList.contains("vopt")){pickVar(t);return}
if(t.dataset.qd){setQty(+t.dataset.qd);return}
if(t.dataset.gi){pickImg(+t.dataset.gi);return}
if(t.dataset.fs!=null&&t.classList.contains("fc")){adm.fs=t.dataset.fs;renderPanel();return}
if(t.dataset.ic){sed.ic=t.dataset.ic;Array.prototype.forEach.call(document.querySelectorAll(".icb"),function(b){b.setAttribute("aria-pressed",b===t)});catPrev();return}
if(t.dataset.q){$("q").value=t.dataset.q;doSearch();return}
if(t.dataset.qf){qFeat(t);return}
if(t.hasAttribute("data-open-cart")){setOpen(true);return}
if(t.classList.contains("arr")){var tr=t.parentNode.querySelector(".track");tr.scrollBy({left:(t.classList.contains("next")?1:-1)*tr.clientWidth*.9,behavior:RM?"auto":"smooth"});return}
if(t.id==="openMenu"){setMenu(true);return}
if(t.id==="closeMenu"){setMenu(false);return}
if(t.id==="closeCart"){setOpen(false);return}
if(t.id==="shade"){setOpen(false);setMenu(false);return}
if(t.id==="openSearch"){setSearch(!$("hdtop").classList.contains("so"));return}
if(t.id==="pay"){if(!Object.keys(cart).length)return toast("Najpierw dodaj coś do koszyka.");chk.done=null;setOpen(false,true);if(rKey()==="kasa")renderCheckout();else navTo("kasa")}
});
function trapEl(){var b=document.body;if(pvEl)return pvEl;if(slideOpen())return $("slide").querySelector(".sl-panel");if(b.classList.contains("open"))return $("drawer");if(b.classList.contains("mo"))return $("mdrawer");return null}
function focusables(el){return Array.prototype.filter.call(el.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])'),function(x){return x.getClientRects().length&&!x.closest("[inert],[hidden]")})}
document.addEventListener("keydown",function(e){var t=e.target;
if(e.key==="Escape"){if(pvEl){closePv();return}if(slideOpen()){var g=$("sguard");if(g&&!g.hidden)act("gstay");else closeSlide();return}
if(document.body.classList.contains("open"))return setOpen(false);if(document.body.classList.contains("mo"))return setMenu(false);
if(sgOpen()){sgClose();return}if(ddOpen()){ddSet(false);$("ddb").focus();return}if($("hdtop").classList.contains("so")){setSearch(false);$("openSearch").focus()}return}
if(e.key==="Tab"){var el=trapEl();if(!el)return;var f=focusables(el);if(!f.length)return;var a=document.activeElement;
if(!el.contains(a)){e.preventDefault();f[0].focus();return}if(e.shiftKey&&a===f[0]){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&a===f[f.length-1]){e.preventDefault();f[0].focus()}return}
if((e.ctrlKey||e.metaKey)&&(e.key==="s"||e.key==="S")){if(ed){e.preventDefault();edSave(false)}else if(sed){e.preventDefault();catSave()}else if(!$("panel").hidden&&adm.tab==="home"&&isSeller){e.preventDefault();homeSave()}else if(!$("panel").hidden&&adm.tab==="set"&&isSeller){e.preventDefault();shopSave()}return}
if(e.key!=="Enter")return;
if(t.id==="e_vi"){e.preventDefault();if(t.value.trim()){vAdd(t.value);t.value=""}return}
if(t.id==="lkq"){e.preventDefault();lkFind();return}
if(t.id==="lkman"){e.preventDefault();lkManual();return}
if(t.classList&&t.classList.contains("qin")){e.preventDefault();t.blur();return}
if(t.tagName==="INPUT"&&["checkbox","radio","file"].indexOf(t.type)<0&&!t.closest(".sl-form,.hform,.cof")){var bx=t.closest(".box,.lbox,.nlf"),bt=bx&&bx.querySelector("[data-act]");if(bt){e.preventDefault();bt.click()}}});
document.addEventListener("keydown",function(e){var t=e.target;if(t.id!=="e_vi")return;
if(e.key===","){e.preventDefault();if(t.value.trim()){vAdd(t.value);t.value=""}}
else if(e.key==="Backspace"&&!t.value&&ed&&ed.v.length){ed.v.pop();updVc()}});
document.addEventListener("focusout",function(e){var t=e.target;
if(t.id==="e_vi"&&t.value.trim()){vAdd(t.value);t.value=""}
var d=$("dd");if(d&&ddOpen()&&e.relatedTarget&&!d.contains(e.relatedTarget))ddSet(false)});
document.addEventListener("change",function(e){var t=e.target,id=t.dataset.st;
if(id){var o=DB.orders.filter(function(o){return o.id===id})[0];o.st=t.value;save();renderPanel();return toast("Status zamówienia "+id+": "+t.value+".")}
if(t.name==="ship"){chk.s=t.value;chkSave();return updCheckout()}
if(t.id==="kinv"){chk.inv=t.checked;chkSave();$("kinvf").hidden=!t.checked;if(t.checked){var kf=$("kfn");if(kf)kf.focus()}return}
if(t.id==="kreg"){clearFe("kreg");chkClr();return}
if(t.name==="pay"){chk.pay=t.value;chkSave();return}
if(t.id==="sortsel"){var sk0=rKey().split("?")[0],sk1=sk0+(t.value?"?sort="+t.value:"");history.replaceState(history.state,"",PATHMODE?k2p(sk1):"#"+sk1);route(true);var ss1=$("sortsel");if(ss1)ss1.focus();return}
if(t.id==="acf"){adm.cf=t.value;return renderPanel()}
if(t.dataset.qp)return qPrice(t);
if(t.dataset.qs)return qStock(t);
if(t.dataset.qh)return qVis(t);
if(t.id==="e_files"){addImgs(t.files);t.value="";return}
if(t.dataset.e&&(t.type==="checkbox"||t.tagName==="SELECT"))return edInput(t);
if(t.dataset.c&&(t.type==="checkbox"||t.type==="radio"))return catInput(t);
if(t.id==="c_file"&&t.files[0]){var cf=t.files[0];t.value="";return prepImg(cf).then(function(r){if(!sed)return;sed.img=r.img||null;sed.src=r.src||null;sed.i=null;$("cphoto").innerHTML=cphotoHtml();catPrev();toast("Zdjęcie dodane.")},function(er){toast(er&&er.message==="noassets"?"Wgrywanie zdjęć wymaga roli Edytor na tej stronie.":"Nie udało się wgrać zdjęcia.")})}
if(t.dataset.h&&t.tagName==="SELECT"){setPath(homeEd,t.dataset.h,t.value);return hstat()}
if(t.dataset.hb){setPath(homeEd,t.dataset.hb,t.checked);return hstat()}
if(t.dataset.hs){if(t.value==="__own")return;setPath(homeEd,t.dataset.hs,t.value||null);return renderPanel()}
if(t.dataset.hf&&t.files[0]){var hp=t.dataset.hf,hfile=t.files[0];t.value="";return prepImg(hfile).then(function(r){setPath(homeEd,hp,r);renderPanel();toast("Zdjęcie dodane. Kliknij „Zapisz stronę główną”.")},function(er){toast(er&&er.message==="noassets"?"Wgrywanie zdjęć wymaga roli Edytor na tej stronie.":"Nie udało się wgrać zdjęcia.")})}
if(t.id==="ximp"&&t.files[0]){var rd=new FileReader();rd.onload=function(){try{var x=JSON.parse(rd.result);if(!validCat(x))throw 0;imp={C:x.C,P:x.P,H:x.H||null};renderPanel()}catch(er){toast("To nie jest poprawna kopia katalogu.")}};rd.readAsText(t.files[0]);t.value=""}});
document.addEventListener("input",function(e){var t=e.target;if(t.id&&!t.dataset.cf&&t.getAttribute("aria-invalid")==="true")clearFe(t.id);
if(t.id==="aq"){adm.q=t.value;clearTimeout(aqT);aqT=setTimeout(renderPanel,200);return}
if(t.dataset.cf){chk.f[t.dataset.cf]=t.value;chkSave();clearFe(t.id);chkClr();return}
if(t.dataset.s&&setEd){setEd[t.dataset.s]=t.value;clearFe(t.id);return sstat()}
if(t.dataset.e&&t.type!=="checkbox"&&t.tagName!=="SELECT")return edInput(t);
if(t.dataset.sk!=null&&ed){ed.s[+t.dataset.sk].k=t.value;return}
if(t.dataset.sv!=null&&ed){ed.s[+t.dataset.sv].v=t.value;return}
if(t.dataset.c&&t.type!=="checkbox"&&t.type!=="radio")return catInput(t);
if(t.dataset.h&&t.tagName!=="SELECT"){setPath(homeEd,t.dataset.h,t.value);return hstat()}});
document.addEventListener("dragover",function(e){if(!ed)return;e.preventDefault();var d=e.target.closest&&e.target.closest(".drop");if(d)d.classList.add("over")});
document.addEventListener("dragleave",function(e){var d=e.target.closest&&e.target.closest(".drop");if(d&&!d.contains(e.relatedTarget))d.classList.remove("over")});
document.addEventListener("drop",function(e){if(!ed)return;e.preventDefault();var d=e.target.closest&&e.target.closest(".drop");if(d){d.classList.remove("over");addImgs(e.dataTransfer.files)}else toast("Upuść zdjęcia w polu „Dodaj zdjęcia”.")});
document.addEventListener("scroll",function(e){var t=e.target;if(t&&t.classList&&t.classList.contains("track"))carUpd(t)},true);
$("navlinks").addEventListener("mouseover",function(e){if(!HOVER)return;if(e.target.closest(".dd")){clearTimeout(ddT);ddSet(true)}});
$("navlinks").addEventListener("mouseout",function(e){if(!HOVER)return;var d=e.target.closest(".dd");if(d&&!d.contains(e.relatedTarget)){clearTimeout(ddT);ddT=setTimeout(function(){ddSet(false)},180)}});
$("q").addEventListener("input",function(){clearTimeout(qT);qT=setTimeout(doSearch,220)});
$("q").addEventListener("keydown",function(e){var open=sgOpen();
if(e.key==="ArrowDown"){if(!open)sgRender();if(sgOpen()){e.preventDefault();sgMove(1)}return}
if(e.key==="ArrowUp"&&open){e.preventDefault();sgMove(-1);return}
if(e.key==="Enter"){e.preventDefault();clearTimeout(qT);if(open&&sgIdx>-1)return sgGo(sgIdx);sgClose();if(!$("srch").hidden||$("q").value.trim())navTo(sKey(),!$("srch").hidden)}});
$("q").addEventListener("blur",function(e){if(!e.relatedTarget||!e.relatedTarget.closest||!e.relatedTarget.closest(".hsearch"))setTimeout(sgClose,120)});
$("sgl").addEventListener("mousedown",function(e){e.preventDefault()});
window.addEventListener("hashchange",function(){if(!PATHMODE)route();else if(location.href!==lastHref)route()});
window.addEventListener("popstate",function(){if(PATHMODE&&location.href!==lastHref)route()});
window.addEventListener("beforeunload",function(e){if((slideOpen()&&slideDirty())||homeDirty()||setDirty()){e.preventDefault();e.returnValue=""}});
var rzT=null;window.addEventListener("resize",function(){clearTimeout(rzT);rzT=setTimeout(carAll,150)});

/* ---------- start ---------- */
Array.prototype.forEach.call(document.querySelectorAll("[data-ui]"),function(el){el.innerHTML=ui(el.dataset.ui)});
Array.prototype.forEach.call(document.querySelectorAll("[data-img]"),function(el){var k=el.dataset.img;el.src=IMG[k];if(window.IMGS&&IMGS[k]&&el.dataset.sizes){el.srcset=IMGS[k];el.sizes=el.dataset.sizes}});
["drawer","mdrawer"].forEach(function(id){var d=$(id);d.setAttribute("role","dialog");d.setAttribute("aria-modal","true")});
if("IntersectionObserver" in window)new IntersectionObserver(function(en){$("nav").classList.toggle("stuck",!en[0].isIntersecting)}).observe($("hdtop"));
renderShopInfo();renderNav();renderHome();renderCart();updFavCount();fixLinks(document.body);route();

