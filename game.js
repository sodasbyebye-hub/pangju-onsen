"use strict";(()=>{var Jt=(e,t,i)=>'<svg aria-hidden="true" class="'+i+'" viewBox="'+e+'" fill="none" stroke="#63382e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+t+"</svg>",Qo=Jt("0 0 120 86",`
<g class="nod">
 <path fill="#ffae45" d="M14 42Q8 18 17 10Q23 6 39 19Q60 11 81 19Q98 5 104 11Q110 18 106 42C126 83 86 81 60 81S-5 83 14 42Z"/>
 <path fill="#ff917a" stroke="none" d="M20 32Q17 11 31 23ZM100 32Q103 11 89 23Z"/>
 <path fill="#ffefcc" stroke="none" d="M13 60Q22 43 39 48Q60 27 81 48Q98 43 107 60Q108 79 60 79T13 60"/>
 <path stroke="#cf632f" stroke-width="5" d="M50 22l2 6m8-7v10m10-9-2 6M14 47l7 2m85-2-7 2"/>
 <g fill="#ff9789" stroke="none"><ellipse cx="30" cy="59" rx="9" ry="5"/><ellipse cx="90" cy="59" rx="9" ry="5"/></g>
 <g class="blink" fill="#472e2c" stroke="none"><ellipse cx="38" cy="48" rx="4.4" ry="6"/><ellipse cx="82" cy="48" rx="4.4" ry="6"/><circle cx="37" cy="46" r="1.6" fill="white"/><circle cx="81" cy="46" r="1.6" fill="white"/></g>
 <path d="M29 50q8-11 16 0m30 0q8-11 16 0" class="smile" stroke-width="4"/>
 <path fill="#fa8073" d="M54 58Q60 77 66 58"/><path fill="#fff4d9" d="M48 54q3 9 12 1q9 8 12-1"/><path fill="#64362c" d="M57 52h6l-3 3z"/>
 <path d="M21 57L9 55m13 7L11 65m88-8 12-2m-13 7 11 3" stroke-width="2"/>
 <g class="towel"><path fill="#fffdf1" d="M40 18Q38 6 46 5L73 2Q81 1 82 15Q66 22 40 18Z"/><path stroke="#82c9c5" d="M46 11q18 1 31-3"/><path stroke-width="2" d="M46 18l27-3"/></g>
</g>`,"boss"),Ua=Jt("0 0 34 29",'<path fill="#fff0cd" d="M2 15C2-2 32-3 32 15Q32 27 17 27T2 15Z"/><path d="M11 24v-6m11 6v-6" stroke-width="2"/>',"paw"),Vr=Jt("-14 -14 28 28",'<path fill="#ffacc0" stroke="#983f43" stroke-width="1.4" d="M0-7C6-19 13-7 7-4C19-3 12 9 6 5C9 16-6 16-5 5C-15 11-18-5-7-4C-13-10-2-17 0-7Z"/><circle r="3.8" fill="#ffe38c" stroke="none"/>',"blossom"),Jo=Qo,L5=Qo+"<strong>\u5408 \u6210</strong>"+Ua+Ua+Vr,Ko=Vr;var yc=Jt("0 0 80 76",`
<path fill="#e8564b" d="M26 22L18 9Q26 2 39 10Q50-1 62 8L54 22Z"/>
<path fill="#ff8271" d="M28 18C5 35-13 70 41 70S74 32 52 18Z"/>
<path stroke="#c84944" stroke-width="6" d="M14 55Q28 74 64 56"/>
<rect fill="#ffdc68" x="23" y="15" width="34" height="8" rx="4"/>
<g stroke="#8c462b" fill="#ffcf51"><circle cx="40" cy="46" r="16"/><path stroke="#fff6a9" d="M29 44Q32 33 43 35"/></g>
<path fill="#e99841" stroke="#ad592b" d="M36 42h8v8h-8z"/>
<path stroke="#ffe3ac" d="M19 39l5-6"/>
`,"purse");function $o(e,t,i=!1){if(!e||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let r=e.getBoundingClientRect(),a=t.getBoundingClientRect(),n=t.querySelector(".counter").getBoundingClientRect(),s=r.x+r.width/2-a.x,o=r.y+r.height/2-a.y;for(let l=0;l<11;l++){let h=document.createElement("i"),c=l*2.4,u=(.09+.12*(l%4)/3)*a.width;h.className="confetti",h.innerHTML=i?t.querySelector(".counter img").outerHTML:l%3===0?Ko:l%3===1?"<b>\u2665</b>":"<em>\u2726</em>",h.style.left=s+"px",h.style.top=o+"px",t.append(h);let d=Math.sin(c)*u,f=Math.cos(c)*u;h.animate([{transform:"scale(.1)"},{transform:"translate("+d+"px,"+(f-18)+"px) scale(1.1)",offset:.4},{opacity:0,transform:"translate("+(i?n.x-a.x-s:d*1.4)+"px,"+(i?n.y-a.y-o:f-55)+"px) scale(.55) rotate(40deg)"}],{duration:680+l*29,delay:l*14,fill:"both",easing:"ease-out"}).onfinish=()=>h.remove()}}var F1=Jt("0 0 128 104",`
<path fill="#88b66b" d="M65 88Q28 116 3 75Q17 75 22 60Q48 54 65 88ZM65 87Q91 104 116 76Q77 65 65 87Z"/>
<path stroke="#537d57" stroke-width="2" d="M12 78L57 89M78 87L102 80"/>
<path fill="#edbd83" d="M19 34Q15 13 30 8Q43 3 60 10C77 15 111 32 119 46Q128 63 110 72Q75 93 44 98C25 103 19 91 18 75Z"/>
<path fill="#fff4d5" d="M19 33Q18 8 33 6Q54 2 88 21C110 32 135 50 109 65Q55 95 32 91Q14 89 19 33Z"/>
<path fill="#fffef6" stroke="none" d="M25 34Q25 6 45 11C69 13 113 37 115 48Q115 59 87 70L34 83Z"/>
<path fill="#325457" d="M18 28Q28 25 42 29L40 77Q25 81 18 76Q14 51 18 28Z"/>
<path stroke="#628282" stroke-width="3" d="M23 34L21 56M29 34L28 41M35 65L35 73"/>
<path stroke="#dca678" stroke-width="2.1" d="M46 19l4-1m5 9 1-3m20 1 4 2m15 5 2 3m8 15 2-3M51 78l5-2m10 3 4-2m-22-12 1-3m0-21 3-3m44 22 2-2"/>
<g class="ume"><path fill="#d74b34" d="M56 37Q56 23 68 29L95 44Q104 51 94 57L66 71Q56 75 56 65Z"/>
<path fill="#ff7651" stroke="none" d="M59 36Q59 27 68 32L93 46Q99 50 91 53L63 66Q59 68 59 61Z"/>
<path stroke="#ffe2a4" stroke-width="4" d="M64 44L64 36L74 41"/></g>`,"rice"),Mc=Qo+F1+Ua+Ua+Vr+Jt("0 0 40 45",'<path fill="#ffe36e" stroke-width="2" d="M13 2Q14 15 24 16Q15 17 12 31Q11 19 2 17Q12 14 13 2ZM30 23Q31 31 38 32Q31 33 29 42Q28 34 22 33Q29 30 30 23Z"/>',"glints"),k0="M20 14Q36 9 53 12L91 9L109 11Q161 7 203 12L259 10L271 13L318 10L353 14Q376 16 374 35L377 64L374 82L376 125L373 139L375 162Q374 185 351 184L300 187L276 185Q223 190 175 185L132 187L85 184L41 188L24 184Q4 183 6 162L4 131L7 112L4 72L7 56L6 33Q5 18 20 14Z",k1=Jt("0 0 380 196",`
<defs>
<pattern id="fiber" width="41" height="36" patternUnits="userSpaceOnUse"><path stroke="#dcb270" opacity=".22" stroke-width="1" d="M8 13l3-1M29 30l2 1M23 3l1 1M4 26h1"/></pattern>
<linearGradient id="wash" x2=".15" y2="1"><stop stop-color="#ffeaba"/><stop offset=".26" stop-color="#fffbed"/><stop offset=".75" stop-color="#fff9e6"/><stop offset="1" stop-color="#ffe6bb"/></linearGradient>
</defs>
<path d="${k0}" transform="translate(0 4)" fill="#d6a26b" stroke-width="2"/>
<path d="${k0}" fill="url(#wash)" stroke="#855239" stroke-width="2.4"/>
<path d="${k0}" fill="url(#fiber)"/>
<path d="${k0}" transform="translate(8 7) scale(.958 .925)" stroke="#d59860" stroke-dasharray="4 5 6 4" stroke-width="1.3"/>
<path fill="#eb9269" opacity=".22" stroke="none" d="M13 142Q22 153 39 149Q65 144 71 163Q99 151 110 178L26 180Q10 174 13 142"/>
<g stroke="#ad6550" stroke-width="1.8"><path d="M6 183Q25 161 74 157M36 165L34 149M52 161L65 171"/>
<path fill="#8bb69a" d="M20 173Q9 164 16 152Q26 157 20 173ZM44 163Q47 147 60 145Q58 157 44 163Z"/></g>
<path fill="#ffaab0" stroke="none" d="M82 148q14-7 8 1q-8 8-8-1M111 172q-10-11 0-8q6 2 0 8M313 35q10-13 12-6q0 6-12 6"/>
`,"stationery").replace("<svg ",'<svg preserveAspectRatio="none" '),bc=Jt("0 0 96 34",'<path fill="#85c6b9" opacity=".82" stroke="none" d="M1 5L94 2L91 7L95 12L91 16L94 23L91 28L3 32L5 27L1 21L4 15L1 11L4 8Z"/><path stroke="#f5f4cd" opacity=".8" stroke-width="4" d="M11 24L20 10M26 23L35 9M41 22L50 8M56 21L65 7M71 20L80 6"/>',"tape"),Sc=Jt("0 0 144 52",'<path fill="#ae5538" d="M20 23L2 26L10 35L4 47L29 43L117 41L141 45L134 32L141 23L121 20Z"/><path fill="currentColor" d="M15 10Q66 1 127 7L131 40Q77 35 16 45Z"/><path stroke="#ffe6b2" stroke-width="1.4" stroke-dasharray="3 4" d="M20 14Q69 6 123 11M22 40Q77 31 126 36"/>',"nameBand"),wc=Jt("0 0 36 32",'<path fill="currentColor" stroke="none" d="M8 21C15 8 21 10 28 21Q33 32 21 29Q18 27 14 29Q2 32 8 21ZM2 12C0 5 7 6 9 13S3 21 2 12ZM10 7C9-2 17-1 17 7S10 13 10 7ZM20 6C22-2 29 1 26 8S18 13 20 6ZM28 13C30 6 37 8 34 15S26 20 28 13Z"/>',"print"),el=k1+bc+Vr+Vr,Tc=(e,t)=>"<b>"+Sc+"<i>"+e+"</i>"+(t?Ua+Ua:"")+"</b>",tl="<em>\u8F7B\u89E6\u7EE7\u7EED"+wc+"</em>",z1=Jt("0 0 360 490",`
<defs>
 <pattern id="fleck" width="47" height="39" patternUnits="userSpaceOnUse"><path d="M6 12l3 1m26 19 2-1M28 4l1 1M4 25l1 1" stroke="#b7884b" stroke-width=".85" opacity=".18"/></pattern>
 <linearGradient id="linen" x2=".1" y2="1"><stop stop-color="#ffe7be"/><stop offset=".23" stop-color="#fffaf0"/><stop offset=".74" stop-color="#fff9e9"/><stop offset="1" stop-color="#ffeac7"/></linearGradient>
 <path id="pageEdge" d="M27 13Q41 8 77 12L121 9Q209 14 259 10L324 12Q353 8 351 41L353 130L351 178L354 275L352 340L353 453Q352 481 329 477L265 480L182 477Q130 481 105 478L36 480Q5 481 8 452L6 361L8 308L6 231L9 174L7 103L9 36Q8 17 27 13Z"/>
</defs>
<use href="#pageEdge" transform="translate(0 4)" stroke="#66372c" fill="#cb875a" stroke-width="4"/>
<use href="#pageEdge" fill="url(#linen)" stroke="#724531" stroke-width="2.4"/>
<use href="#pageEdge" fill="url(#fleck)"/>
<use href="#pageEdge" transform="translate(6 7) scale(.967 .971)" stroke="#cb9161" stroke-width="1.2" stroke-dasharray="4 5 6 4"/>
`,"folio").replace("<svg ",'<svg preserveAspectRatio="none" '),G1=Jt("0 0 85 58",`<path d="M3 51Q26 20 79 16M32 29L39 7M53 22L72 38" stroke="#8d533d" stroke-width="3"/>
<path d="M16 36Q2 27 14 8Q29 23 16 36M49 20Q58 3 72 5Q69 16 49 20M36 28Q40 46 56 46Q52 31 36 28" fill="#90b67a" stroke="#597057" stroke-width="1.7"/>
<path d="M15 16l1 15M64 10l-11 8M49 41l-10-9" stroke="#fff2be" stroke-width="1.6"/>`,"twig"),H1=Jt("0 0 50 52",`<path fill="#c44f43" d="M9 16Q5 6 11 5Q17 5 22 11Q27 9 32 11Q44-2 42 16Q49 25 45 36Q42 46 24 46Q3 46 4 31Q4 21 9 16Z"/>
<path fill="#ee7c62" stroke="none" d="M10 20Q18 11 34 14Q44 16 43 29Q39 40 25 40Q-1 38 10 20"/>
<path d="M18 21l14 14m0-14L18 35" stroke="#fffdeb" stroke-width="4.6"/><path d="M11 15l2-5 4 4m18 0 4-4v6" fill="#ffc297" stroke="none"/>`,"knot"),V1=Sc.replace("<svg ",'<svg preserveAspectRatio="none" '),_c=G1+Vr+Vr,W1=Jt("0 0 46 40",'<path d="M18 7 4 21l15 12-1-7q17-4 23 8Q39 15 18 15Z" fill="#f9b660"/>',"backArrow");function Ec(e,t){return z1+"<h2>"+(t?'<button aria-label="\u8FD4\u56DE\u4E0A\u4E00\u7EA7" data-key="'+t+'">'+W1+"</button>":"<i>"+_c+"</i>")+'<strong class="'+(e.length>=8?"longTitle":e.length>5?"midTitle":"")+'">'+V1+"<span>"+e+'</span></strong><button aria-label="\u5173\u95ED" data-key="close">'+H1+'</button></h2><i class="footSprig">'+_c+"</i>"+bc}var z0=wc,Ac="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 120" stroke="#643a33" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round">
<defs>
 <linearGradient id="red" x2=".24" y2="1"><stop stop-color="#ffaf78"/><stop offset=".45" stop-color="#f87559"/><stop offset="1" stop-color="#cf443d"/></linearGradient>
 <g id="b" stroke="none"><path fill="#fff2c4" d="M0 -3C-9 -12 7 -14 4 -4C14 -9 16 4 5 3C12 13 -2 15 -1 6C-9 16 -15 1 -6 1C-17 -5 -5 -13 0 -3"/><circle r="2.7" fill="#ffad50"/></g>
</defs>
<path fill="#86ae6d" d="M75 40Q85 14 119 21Q114 42 75 40"/><path stroke="#527056" fill="none" stroke-width="2" d="M82 36l26-10"/>
<path fill="url(#red)" d="M60 41C44 39 27 29 23 12Q34 14 38 6Q57 5 65 31Q80 3 98 7Q99 15 107 16Q102 35 73 43Z"/>
<path fill="none" stroke="#b54038" d="M40 19L57 33M92 18Q80 21 72 34"/>
<path fill="#43616a" d="M15 79L117 78Q130 103 107 110Q67 119 25 111Q7 107 15 79"/>
<path fill="url(#red)" d="M57 31Q24 36 17 56Q7 60 9 79Q4 92 21 100Q62 114 109 100Q126 96 121 76Q123 57 110 54Q98 38 74 33Z"/>
<path fill="#ffb27f" stroke="none" d="M15 69Q18 42 57 34Q30 52 15 69"/>
<path fill="none" stroke="#b13e37" stroke-width="3" d="M18 58Q31 57 49 45M35 69Q47 64 56 44M76 47Q81 58 109 55M95 86Q116 86 120 77"/>
<use href="#b" transform="translate(26 77) rotate(15)"/><use href="#b" transform="translate(53 91) scale(.69)"/><use href="#b" transform="translate(104 68) scale(.74)"/><use href="#b" transform="translate(56 60) scale(.6)"/>
<path fill="none" stroke="#ffdf97" stroke-dasharray="2 5" stroke-width="2.3" d="M19 93Q59 111 112 94"/>
<path fill="#fdb03e" d="M65 37Q102 51 86 65L80 62Q93 51 61 42Z"/>
<g transform="rotate(12 82 80)"><path fill="#ffce76" d="M62 66L73 57H89L101 66L99 97Q80 101 62 97Z"/><path fill="#fff1ba" stroke="none" d="M66 68L75 61H87L97 68L95 93H66Z"/>
<path fill="#ad5538" stroke="none" d="M70 86Q80 70 90 86Q94 93 82 91Q66 95 70 86M68 76a3 4 0 1 0 6 0a3 4 0 1 0-6 0M76 71a3 4 0 1 0 6 0a3 4 0 1 0-6 0M85 73a3 4 0 1 0 6 0a3 4 0 1 0-6 0"/></g>
<path fill="#e75c48" d="M50 33Q55 23 70 26Q83 31 74 42Q62 52 51 43Z"/><path fill="none" stroke="#ffbd7d" d="M56 35l9-5"/>
</svg>`),Cc=Jt("0 0 320 130",`
<path stroke="none" fill="#f9d9a3" d="M4 93Q20 74 51 85Q47 33 95 38Q129 -5 174 20Q222 2 246 43Q306 31 307 85Q325 87 315 112L5 113Z"/>
<path fill="#fff3cd" stroke="none" d="M16 84Q12 66 41 68Q69 14 117 48Q134 54 118 72L51 85M201 64Q207 38 230 54Q248 19 272 52Q312 54 303 67Z"/>
<path fill="#9dc3ab" stroke="none" d="M6 102Q24 66 55 79Q81 49 127 86L204 102Q258 32 307 89L316 112L6 113Z"/>
<path fill="#609888" stroke="none" d="M6 102Q33 75 70 97Q83 82 102 96L234 100Q255 85 277 96Q295 73 312 96L317 111H5Z"/>
<path stroke="#92533c" stroke-width="2" fill="#c05540" d="M251 101V63H256V101ZM281 101V63H286V101ZM246 70H291V74H246ZM240 57Q266 62 297 57L294 63Q270 67 243 63Z"/>
<path fill="#ffdda0" stroke="#ab7047" d="M7 105Q153 110 313 105L310 117Q170 122 10 117Z"/>
<ellipse fill="#bf7752" stroke="none" cx="159" cy="111" rx="65" ry="6"/>
<path stroke="#fffcde" stroke-width="4" d="M21 111h31m209 1h18m-229-9h8"/>
<path fill="#fff6b5" stroke="#c8873f" stroke-width="1.5" d="M86 30Q86 41 96 43Q86 43 84 56Q84 44 74 43Q84 40 86 30M224 21Q225 28 232 29Q225 30 223 37Q223 30 216 29Q223 28 224 21"/>
`,"hills");var Vi=[null,{title:"\u7AF9\u7B52\u91CC\u7684\u56DE\u4FE1",at:1,guest:0,icon:64,item:"\u5F15\u6CC9\u7AF9\u7B52",scene:"\u77F3\u6C60\u8FB9",intro:"\u80D6\u6A58\uFF0C\u8FD9\u5C01\u4FE1\u5728\u90AE\u5C40\u8EBA\u4E86\u5341\u5E74\u3002\u6536\u4EF6\u4EBA\u5199\u7684\u662F\u300C\u7B2C\u4E00\u4E2A\u56DE\u6765\u64E6\u4EAE\u62DB\u724C\u7684\u732B\u300D\u3002",question:"\u4FE1\u91CC\u753B\u4E86\u534A\u622A\u7AF9\u7B52\uFF0C\u548C\u4F60\u722A\u5B50\u5E95\u4E0B\u90A3\u622A\u4E00\u6A21\u4E00\u6837\u3002",replies:[["\u54A6\uFF0C\u91CC\u9762\u597D\u50CF\u6709\u58F0\u97F3","\u5618\u2026\u2026\u6709\u6C34\u58F0\uFF01\u628A\u7AF9\u7B52\u63A5\u56DE\u77F3\u6C60\uFF0C\u5C71\u6CC9\u5C31\u80FD\u81EA\u5DF1\u627E\u5230\u8DEF\u3002"],["\u7FFB\u8FC7\u6765\u770B\u770B\u80CC\u9762","\u80CC\u9762\u523B\u7740\u7BAD\u5934\uFF0C\u6307\u5411\u5C71\u6CC9\u3002\u539F\u6765\u8FD9\u622A\u7AF9\u7B52\u662F\u9732\u5929\u6C60\u7684\u8FDB\u6C34\u53E3\uFF01"]],end:"\u4FE1\u672B\u8FD8\u6709\u4E00\u53E5\uFF0C\u6CC9\u6C34\u518D\u54CD\u7684\u65F6\u5019\uFF0C\u8BB0\u5F97\u70B9\u4EAE\u7B49\u5BA2\u4EBA\u7684\u706F\u3002"},{title:"\u4E3A\u665A\u5F52\u7684\u4EBA\u7559\u706F",at:5,guest:1,icon:62,item:"\u67AB\u53F6\u8FCE\u5BA2\u706F",scene:"\u65E7\u5927\u5385",intro:"\u6211\u5C0F\u65F6\u5019\uFF0C\u70E4\u574F\u4E86\u7B2C\u4E00\u76D8\u5C0F\u997C\u5E72\u3002\u90A3\u665A\u6211\u8EB2\u5728\u95E8\u5916\uFF0C\u76F4\u5230\u4F60\u5916\u5A46\u70B9\u4EAE\u4E86\u8FD9\u76CF\u706F\u3002",question:"\u6211\u8BB0\u5F97\u90A3\u76CF\u706F\u3002\u53EF\u5B83\u7684\u706F\u7F69\u600E\u4E48\u5C11\u4E86\u4E00\u89D2\uFF1F",replies:[["\u662F\u88AB\u4F60\u54AC\u6389\u7684\u5417\uFF1F","\u624D\u6CA1\u6709\uFF01\u90A3\u662F\u7ED9\u706F\u5149\u7559\u7684\u5C0F\u7A97\u3002\u7167\u5728\u5730\u4E0A\uFF0C\u4F1A\u6709\u4E00\u7247\u67AB\u53F6\u3002"],["\u8BA9\u5149\u4ECE\u7F3A\u53E3\u900F\u51FA\u53BB\u5427","\u5BF9\u5566\uFF01\u8BA9\u665A\u5F52\u7684\u5BA2\u4EBA\u8DDF\u7740\u90A3\u7247\u5C0F\u5C0F\u7684\u5149\uFF0C\u627E\u5230\u5927\u5385\u91CC\u7684\u70ED\u8336\u3002"]],end:"\u628A\u706F\u6302\u56DE\u5927\u5385\u5427\u3002\u90A3\u5929\u5916\u5A46\u8FD8\u628A\u4E00\u9897\u6A31\u6843\u6838\uFF0C\u57CB\u5728\u4E86\u7A97\u5916\u3002"},{title:"\u7A97\u5916\u7684\u7B2C\u5341\u4E2A\u6625\u5929",at:12,guest:4,icon:79,item:"\u8001\u6A31\u6811\u82D7",scene:"\u957F\u6EE1\u9752\u82D4\u7684\u540E\u9662",intro:"\u679C\u519C\u6258\u6211\u628A\u8FD9\u76C6\u6811\u9001\u6765\u3002\u5341\u5E74\u524D\u7A97\u5916\u90A3\u9897\u6A31\u6843\u6838\uFF0C\u5DF2\u7ECF\u957F\u5F97\u5FEB\u628A\u82B1\u76C6\u6491\u7834\u5566\u3002",question:"\u5B83\u7684\u679D\u5934\u7CFB\u7740\u5C0F\u7EB8\u6761\uFF0C\u5199\u7740\u300C\u82B1\u5F00\u7684\u65F6\u5019\uFF0C\u5927\u5BB6\u4E00\u8D77\u5403\u996D\u300D\u3002",replies:[["\u6211\u4EEC\u628A\u5B83\u79CD\u5728\u5C0F\u6865\u8FB9\u5427","\u90A3\u513F\u671D\u5357\uFF0C\u9C7C\u6E38\u8FC7\u6765\u65F6\uFF0C\u8FD8\u80FD\u8EB2\u5728\u82B1\u5F71\u91CC\u4E58\u51C9\u3002"],["\u7ED9\u6811\u4E0B\u7559\u4E00\u5F20\u957F\u684C","\u6211\u6765\u91CF\u5730\u65B9\u3002\u684C\u8FB9\u8981\u591A\u7559\u4E00\u4E2A\u4F4D\u7F6E\uFF0C\u7ED9\u6700\u540E\u4E0A\u83DC\u7684\u90A3\u53EA\u732B\u3002"]],end:"\u6811\u4EA4\u7ED9\u4F60\u4E86\u3002\u7B49\u9662\u5B50\u6536\u62FE\u597D\uFF0C\u8BB0\u5F97\u8BF7\u753B\u5BB6\u6765\u753B\u4E00\u5E45\u5F00\u82B1\u7684\u6837\u5B50\u3002"},{title:"\u8FDF\u5230\u5341\u5E74\u7684\u6625\u591C\u5BB4",at:20,guest:3,icon:63,item:"\u6625\u5BB4\u6696\u5E18",scene:"\u6599\u7406\u5E97\u95E8\u524D",intro:"\u6211\u7167\u7740\u5EAD\u9662\u7684\u82B1\u753B\u4E86\u8FD9\u5E45\u6696\u5E18\u3002\u9ED1\u732B\u6559\u6388\u5728\u65E7\u8D26\u672C\u91CC\u627E\u5230\u4E86\u5F53\u5E74\u7684\u83DC\u5355\uFF0C\u6700\u540E\u4E00\u9053\u83DC\u8FD8\u7A7A\u7740\u3002",question:"\u5916\u5A46\u6BCF\u5E74\u90FD\u628A\u6700\u540E\u4E00\u9053\u83DC\u7559\u7ED9\u5BA2\u4EBA\u8D77\u540D\u5B57\u3002\u8FD9\u6B21\uFF0C\u8F6E\u5230\u6211\u4EEC\u5566\u3002",replies:[["\u53EB\u5B83\u300C\u56DE\u5BB6\u7684\u8DEF\u300D","\u597D\uFF0C\u6211\u5C31\u628A\u7AF9\u7B52\u3001\u706F\u548C\u5C0F\u6865\u90FD\u7EE3\u4E0A\u53BB\u3002\u987A\u7740\u8FD9\u6761\u8DEF\uFF0C\u8C01\u90FD\u627E\u5F97\u5230\u5BB6\u3002"],["\u53EB\u5B83\u300C\u591A\u4E00\u53CC\u7B77\u5B50\u300D","\u597D\uFF0C\u6211\u5728\u5E18\u89D2\u6DFB\u4E86\u4E00\u53CC\u5C0F\u7B77\u5B50\u3002\u4EE5\u540E\u4E34\u65F6\u8D76\u6765\u7684\u670B\u53CB\uFF0C\u4E5F\u80FD\u5750\u4E0B\u6765\u5403\u996D\u3002"]],end:"\u6302\u4E0A\u6696\u5E18\uFF0C\u5F00\u95E8\u5427\u3002\u7B2C\u4E00\u684C\u5BA2\u4EBA\uFF0C\u5DF2\u7ECF\u7B49\u5728\u6A31\u82B1\u6811\u4E0B\u4E86\u3002"}],Wr=(e,t)=>t>e.area&&!!e.replies?.[t-1],G0=(e,t)=>!!Vi[t]&&t===e.area+1&&e.done>=Vi[t].at&&!Wr(e,t);function Rc(e,t,i){if(!G0(e,t)||![1,2].includes(i))return"\u8FD9\u6BB5\u6545\u4E8B\u5C1A\u672A\u5F00\u542F\u6216\u5DF2\u7ECF\u5B8C\u6210";e.replies??=[0,0,0,0],e.replies[t-1]=i}function Lc(e){let t=e.replies;return t===void 0||Array.isArray(t)&&t.length===4&&t.every((i,r)=>[0,1,2].includes(i)&&(!i||r<=e.area&&(r===0||e.done>=Vi[r+1].at)))}function Pc(e,t,i,r){return Vi.slice(1).map((a,n)=>{let s=n+1,o=s<=e.area,l=Wr(e,s),h=G0(e,s),c=o?"\u5DF2\u7528\u4E8E"+t.areas[s].name:l?"\u5DF2\u6536\u597D \xB7 "+t.areas[s].name:h?"\u6709\u65B0\u7684\u5BF9\u8BDD":s>e.area+1?"\u5148\u5F00\u653E"+t.areas[s-1].name:"\u4EA4\u4ED8 "+a.at+" \u5355\u5F00\u542F";return r("tale:"+s,i(a.icon)+"<span>"+a.title+"<small>"+a.item+" \xB7 "+c+"</small></span><b>"+(o||l?"\u56DE\u770B":"\u672A\u5F00\u542F")+"</b>","memory",!o&&!l&&!h)}).join("")}function H0(e,t){let i=Vi[e],r=i.replies[t-1];return[[i.guest,i.intro],[6,i.question+r[0]+(r[0].endsWith("\uFF1F")?"":"\u3002")],[i.guest,r[1]],[i.guest,i.end]]}function Ic(e,t,i,r,a,n,s){let o=Vi[i],l=t.areas[i],h=H0(i,e.replies?.[i-1]||1);if(r===h.length)return n("advance",'<span class="souvenir">'+el+"<small>\u6625\u591C\u5BB4 \xB7 \u7B2C "+i+" \u5E55</small>"+a(o.icon)+"<b>\u83B7\u5F97"+o.item+"</b><span>\u5DF2\u5B58\u5165\u624B\u8D26<br>\u6269\u5EFA"+l.name+"\u65F6\u4F7F\u7528</span>"+tl+"</span>","sceneTap");let[c,u]=h[r],d=c===6;return n("advance",a(d?46:48+c,r===3?"actor stay":"actor")+'<span class="speech">'+el+Tc(d?"\u80D6\u6A58":s[c],d)+"<small>"+o.title+"</small><span>"+u+"</span>"+tl+"</span>","sceneTap "+(d?"fromRight":"fromLeft"))}function il(e){let[t,i,r,a,n]=e?["#874008","#cf740c","#ffbd28","#fff6a3","#bb5a06"]:["#354f6d","#6883a7","#d0e2f6","#ffffff","#59779c"],s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
 <defs><linearGradient id="m" x2=".35" y2="1"><stop stop-color="${a}"/><stop offset=".46" stop-color="${r}"/><stop offset=".55" stop-color="${a}"/><stop offset="1" stop-color="${r}"/></linearGradient></defs>
 <circle cx="50" cy="52" r="45" fill="${i}" stroke="${t}" stroke-width="4"/>
 <circle cx="50" cy="48" r="45" fill="url(#m)" stroke="${t}" stroke-width="4"/>
 <circle cx="50" cy="48" r="37" fill="${r}" stroke="${i}" stroke-width="2.6"/>
 <path d="M19 31A36 36 0 0 1 67 17" fill="none" stroke="${a}" stroke-width="3" stroke-linecap="round"/>
 <g transform="translate(10 10) scale(.8)">
 <g fill="${n}" stroke="${a}" stroke-width="2.6">
 <ellipse cx="22" cy="36" rx="7" ry="10" transform="rotate(-28 22 36)"/>
 <ellipse cx="39" cy="24" rx="8" ry="11" transform="rotate(-10 39 24)"/>
 <ellipse cx="61" cy="24" rx="8" ry="11" transform="rotate(10 61 24)"/>
 <ellipse cx="78" cy="36" rx="7" ry="10" transform="rotate(28 78 36)"/>
 <path d="M32 53Q50 28 68 53C95 80 68 83 50 75C26 85 8 75 32 53Z"/></g>
 <path d="M75 48l2 6 7 2-7 2-2 7-2-7-7-2 7-2Z" fill="#fff"/></g></svg>`;return"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s)}function rl(e,t){let i="#55342f",r=["#a6b8ce","#fffaf5","#ffbb6c","#fff7e8","#f9e4c9","#4a4862"][e],a=["#41639a","#fc94a4","#8cb85a","#568fa6","#e984a8","#8572a8"][e],n=c=>e===4?"#775342":e===3?c?"#444459":"#e58038":r,s=e===5?"#ffda77":"#38242a",o=['<path d="M37 22l4 12m9-13v15m13-14-4 12" stroke="#6a7f9a" stroke-width="5"/>',"",'<path d="M36 23l5 11m9-14v14m14-11-5 11M11 51l10 3M89 51l-10 3" stroke="#dc7630" stroke-width="5"/>','<path fill="#ee9849" d="M13 39Q25 15 47 23Q46 38 13 44Z"/><path fill="#464355" d="M58 22Q81 23 88 45Q62 44 58 22Z"/>','<path fill="#866254" d="M17 47Q21 30 42 40Q50 43 58 40Q81 30 83 49Q79 61 50 65Q18 59 17 47Z"/>',""][e],l=['<path fill="#395a8b" d="M23 22Q20 3 50 5Q80 3 77 22Z"/><path fill="#4b76b4" d="M23 21H77Q65 35 23 21"/><circle fill="#ffcc62" cx="50" cy="14" r="5"/>','<path fill="#fa7298" d="M71 21Q47 5 55 30L70 27Q94 41 84 17Z"/><circle fill="#ffd472" cx="70" cy="24" r="4"/>','<circle fill="#ffa829" cx="50" cy="16" r="11"/><path fill="#7bb745" d="M50 9Q52 0 65 5Q60 12 50 9Z"/>','<path fill="#356595" d="M47 11l3-6m-26 19Q22 10 50 10Q85 5 75 23Q53 29 24 24Z"/>','<g fill="#ff8cb6" stroke-width="1.5">'+Array.from({length:5},(c,u)=>'<ellipse cx="71" cy="15" rx="6" ry="8" transform="rotate('+u*72+' 71 23)"/>').join("")+'<circle cx="71" cy="23" r="5" fill="#ffcf58"/></g>','<g fill="none" stroke="#ebad4f" stroke-width="3"><circle cx="31" cy="48" r="12"/><circle cx="69" cy="48" r="12"/><path d="M43 48h14"/></g>'][e],h=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 ${t?80:118}"><g stroke="${i}" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" fill="${r}">
 ${t?"":`<path d="M70 94Q94 94 85 74Q79 70 77 78Q81 88 69 86Z"/><ellipse cx="36" cy="109" rx="10" ry="6"/><ellipse cx="64" cy="109" rx="10" ry="6"/><path fill="${a}" d="M31 63Q18 76 22 104Q50 114 78 104Q82 76 69 63Z"/><path fill="#fff3dc" d="M32 72L54 100L67 72H58L46 98L39 72Z"/><path fill="#ffca64" d="M23 91H77V99H23Z"/><ellipse cx="25" cy="85" rx="8" ry="11"/><ellipse cx="75" cy="85" rx="8" ry="11"/>`}
 <path fill="${n(0)}" d="M12 45Q8 9 15 10Q21 9 39 25"/><path fill="${n(1)}" d="M88 45Q92 9 85 10Q79 9 61 25"/>
 <g stroke="none"><path fill="#ffacaf" d="M17 36V17L32 29M83 36V17L68 29"/></g>
 <path d="M12 36Q25 20 50 20Q75 20 88 36C106 66 79 76 50 76S-6 66 12 36" stroke="none"/>
 <g stroke="none">${o}<ellipse fill="#fff4da" cx="50" cy="62" rx="23" ry="12"/><g fill="#ff9c94"><ellipse cx="21" cy="56" rx="7" ry="4"/><ellipse cx="79" cy="56" rx="7" ry="4"/></g></g>
 <path d="M12 36C-6 66 21 76 50 76S106 66 88 36M34 22Q50 18 66 22" fill="none"/>
 <g stroke="${s}" stroke-width="4" fill="none">${e===1||e===3?'<path d="M26 49q5-8 10 0m28 0q5-8 10 0"/>':'<path d="M31 45v5M69 45v5"/>'}</g>
 <path d="M42 58q4 7 8-1q4 8 8 1M48 54h4l-2 2Z" fill="none"/><path stroke-width="2" d="M14 56l-11-2m12 7L5 64m81-8 11-2m-12 7 10 3"/>${l}</g></svg>`;return"data:image/svg+xml;charset=UTF-8,"+encodeURIComponent(h)}var Uc=[["\u6850\u6728\u5C0F\u67DC","\u53CC\u5C42\u5E03\u67DC","\u5377\u5DFE\u6597\u67DC","\u84DD\u5E18\u8863\u67DC","\u91D1\u6885\u5927\u8863\u6A71"],["\u7682\u9999\u85E4\u7BEE","\u63D0\u6881\u6D74\u7BEE","\u82B1\u9999\u6D74\u7BEE","\u53CC\u5C42\u6C64\u6D74\u67B6","\u6A31\u82B1\u6D74\u5177\u8F66"],["\u9752\u53F6\u8336\u76D2","\u539F\u53F6\u8336\u7BB1","\u53CC\u7F50\u8336\u5323","\u56DB\u5B63\u8336\u67DC","\u7389\u58F6\u8336\u9601"],["\u5E03\u4E01\u63A8\u8F66","\u53CC\u62FC\u70B9\u5FC3\u8F66","\u6761\u7EB9\u7BF7\u8F66","\u53CC\u5C42\u86CB\u7CD5\u8F66","\u8349\u8393\u751C\u54C1\u94FA"],["\u7D20\u84DD\u82B1\u6D12","\u94DC\u5634\u82B1\u6D12","\u96CF\u83CA\u82B1\u6D12","\u6A31\u82B1\u82B1\u6D12","\u938F\u91D1\u5FA1\u82B1\u6D12"],["\u5C0F\u996D\u53F0","\u5907\u6599\u53F0","\u5BFF\u53F8\u6848\u53F0","\u6696\u5E18\u98DF\u644A","\u9752\u74E6\u6599\u7406\u5C4B"],["\u9C9C\u9C7C\u6728\u7BB1","\u51B0\u9C9C\u9C7C\u7BB1","\u9C7C\u867E\u9C9C\u6876","\u53CC\u5C42\u6D77\u9C9C\u67B6","\u6D6A\u82B1\u6D77\u9C9C\u94FA"]],Da=(e,t)=>Uc[e][t-1],Ln=(e,t)=>104+e*5+t-1;function Dc({G:e,s:t,focus:i,slot:r,preview:a,pic:n,btn:s,title:o,wide:l}){let h=e.machines[i],c=t.cells[r]===h?e.levelAt(t,r):e.rank(t,i),u=t.cells.includes(h),d=a||Math.min(5,c+1),f=u&&c<5,_=(F,C)=>"<figure><small>"+C+"</small>"+n(Ln(i,F))+"<figcaption>"+Da(i,F)+"</figcaption></figure>",x=_(c,u?"\u5F53\u524D \xB7 "+c+" \u7EA7":"\u521D\u59CB \xB7 1 \u7EA7"),g=c===d?x:x+"<b>\u279C</b>"+_(d,d+" \u7EA7"+(c+1===d?" \xB7 \u4E0B\u4E00\u7EA7":" \xB7 \u9884\u89C8")),m=Uc[i].map((F,C)=>{let L=C+1;return s("look:"+L,n(Ln(i,L))+"<span>"+L+" \u7EA7</span>",(u&&L===c?"owned ":"")+(L===d?"picked":""))}).join(""),M=(F,C)=>"<div>"+F+"<strong>"+C(c)+"%</strong>"+(d!==c?"<span>\u2192</span><strong>"+C(d)+"%</strong>":"")+"</div>",y=M("\u53CC\u4EFD\u6982\u7387",F=>e.chance(t,i,F))+M("\u76F4\u63A5\u4EA7\u51FA\u4E8C\u9636\u53CA\u4EE5\u4E0A",F=>(F-1)*10)+M("\u5176\u4E2D\u76F4\u63A5\u4EA7\u51FA\u4E09\u9636",F=>Math.max(0,F-3)*4),b=f?l("gifts","\u67E5\u770B\u8865\u7ED9\u793C \xB7 "+e.gifts(t)+" \u5305","ok"):l("close",u?"\u5DF2\u6EE1\u7EA7":"\u5C1A\u672A\u89E3\u9501");return o(e.items[h]+" \xB7 \u53D1\u5C04\u5668")+'<div class="workshop"><div class="compare">'+g+'</div><div class="variants">'+m+'</div><div class="rates">'+y+"</div><p>\u628A\u4E24\u53F0\u540C\u6B3E\u540C\u7EA7\u53D1\u5C04\u5668\u62D6\u5230\u4E00\u8D77\uFF0C\u5408\u6210\u66F4\u9AD8\u4E00\u7EA7\u3002\u6BCF\u53F0\u90FD\u80FD\u72EC\u7ACB\u751F\u4EA7\u3002</p>"+b+"</div>"}var Sr=e=>(e.chapters||0).toString(2).split("1").length-1;function wr(e){let t=new Set(e.seen),i=(o,l,h,c="work")=>({name:o,value:Math.min(l,h),target:h,go:c,done:l>=h}),r=(o,l)=>i(o,+(e.area>=l),1,l===3?"garden":l===4?"diner":"home"),a=(o,l,h)=>i(o,[...t].filter(c=>c>=l&&c<l+8).length,h),n=e.decor.reduce((o,l)=>o+l,0);return[["\u5C71\u95E8\u8FCE\u5BA2",60,[i("\u63A5\u5F85\u9996\u6279\u5BA2\u4EBA",e.done,3),r("\u4FEE\u597D\u9732\u5929\u6E29\u6CC9",1),i("\u7D2F\u8BA1\u4EA4\u4ED8\u4E94\u4EFD\u59D4\u6258",e.done,5)],30,1],["\u5348\u540E\u8336\u9999",19,[r("\u5F00\u653E\u4F11\u606F\u5927\u5385",2),a("\u53D1\u73B0\u8336\u996E\u56FE\u9274",16,4),i("\u6DFB\u7F6E\u5BB6\u5177",n,2,"home")],60,2],["\u6A31\u6811\u521D\u5F00",75,[r("\u5F00\u8F9F\u6A31\u82B1\u5EAD\u9662",3),a("\u53D1\u73B0\u82B1\u827A\u56FE\u9274",72,4),i("\u5EAD\u9662\u6DFB\u7F6E\u77F3\u706F",e.decor[3]||0,1,"garden")],90,2],["\u6696\u5E18\u5F00\u5F20",86,[r("\u65E5\u5F0F\u6599\u7406\u5E97\u5F00\u4E1A",4),a("\u53D1\u73B0\u6599\u7406\u56FE\u9274",88,4),a("\u53D1\u73B0\u6D77\u9C9C\u56FE\u9274",96,4)],120,3],["\u719F\u5BA2\u6EE1\u5802",48,[i("\u89E3\u9501\u5BA2\u4EBA\u7559\u8A00",e.love.filter(o=>o>=3).length,6,"people"),i("\u53D1\u5C04\u5668\u5347\u5230 3 \u7EA7",(e.ranks||[]).filter(o=>o>=3).length,3,"book"),i("\u6DFB\u7F6E\u5BB6\u5177",n,12,"home")],160,4],["\u5C71\u95F4\u540D\u5BBF",95,[i("\u6536\u96C6\u5BA2\u4EBA\u7EAA\u5FF5\u7167",e.love.filter(o=>o>=15).length,6,"people"),i("\u70B9\u4EAE\u7269\u54C1\u56FE\u9274",t.size,56,"book"),i("\u6DFB\u7F6E\u5168\u90E8\u5BB6\u5177",n,20,"home")],300,8]].map(([o,l,h,c,u],d)=>({name:o,icon:l,tasks:h,silver:c,gold:u,done:h.every(f=>f.done),claimed:!!(e.chapters&1<<d)}))}function Nc(e,t){let i=wr(e)[t];if(!i?.done||i.claimed)return"\u5956\u52B1\u672A\u8FBE\u6210\u6216\u5DF2\u7ECF\u9886\u53D6";e.chapters=(e.chapters||0)|1<<t,e.coins+=i.silver,e.gold+=i.gold}function Oc(e){return["chapters","letters"].every(t=>e[t]===void 0||Number.isInteger(e[t])&&e[t]>=0&&e[t]<=63)}function X1(e,t=e.destination){let i=e.createGain(),r=e.createBiquadFilter(),a=e.createDynamicsCompressor();i.gain.value=.71,r.frequency.value=3900,r.Q.value=.45,a.threshold.value=-14,a.knee.value=10,a.ratio.value=4,i.connect(r).connect(a).connect(t);let n=e.createGain();n.gain.value=.71,n.connect(a);let s=e.createBuffer(1,Math.ceil(.014*e.sampleRate),e.sampleRate),o=s.getChannelData(0),l=41,h=0;for(let C=0;C<o.length;C++){l=Math.imul(l,1664525)+1013904223>>>0;let L=l/2147483648-1;o[C]=(L-h)*.145*Math.exp(-C/(e.sampleRate*.0023)),h=L}let c=e.createDelay(),u=e.createGain();c.delayTime.value=.137,u.gain.value=.105,i.connect(c).connect(u).connect(r);let d=[293.665,329.628,369.994,440,493.883,587.33,659.255,739.99,880,987.77,1174.66,1318.51],f=-100,_=0,x=0,g=-100,m=0,M=0,y=0;function b(C,L,G,E,S=.007,B=1,R=0,N=i){let U=e.createOscillator(),W=e.createGain(),j=e.createStereoPanner();j.pan.value=R,U.frequency.setValueAtTime(L*B,C),U.frequency.exponentialRampToValueAtTime(L,C+Math.min(.067,G*.32)),W.gain.setValueAtTime(1e-5,C),W.gain.linearRampToValueAtTime(E,C+S),W.gain.exponentialRampToValueAtTime(1e-5,C+G),U.connect(W).connect(j).connect(N),U.start(C),U.stop(C+G+.01)}function F(C,L,G,E){b(C,L,1.27,G,.013,1.006,E),b(C,L*2.006,.74,.19*G,.009,1,-E),b(C,L*3.01,.31,.064*G,.004,1,E)}return(C,L=1,G=e.currentTime,E=0)=>{let S=G+.005;if(C==="stop"){for(let R of[i,n])R.gain.setTargetAtTime(1e-4,S,.012);return}if(i.gain.setTargetAtTime(.71,S,.015),C==="tap"){x=S-f<.18?Math.min(4,x+1):0,f=S;let N=([659.26,493.88,783.99][L]||659.26)*[1,1.045,.976,1.022,.99][_++%5],U=.166/(1+x*.26);b(S,N,.143,U,.009,.48),b(S+.003,N*.5,.092,U*.58,.004,.71),b(S+.012,N*2.01,.088,U*.21,.005,.53);return}if(C==="deliver"){n.gain.setTargetAtTime(.71,S,.001);let R=e.createBufferSource();R.buffer=s,R.connect(n),R.start(S),b(S,928,.105,.1,45e-5,1.09,0,n),b(S,1864.66,2.36,.237,8e-4,1,-.08,n),b(S,1871.1,1.8,.104,.001,1,.1,n),b(S,3653,.93,.124,5e-4,1,.14,n),b(S,3665,.68,.063,7e-4,1,-.16,n),b(S,4981,.62,.112,45e-5,1,-.07,n),b(S,6714,.37,.082,36e-5,1,.09,n),b(S,8977,.19,.055,3e-4,1,-.03,n);return}if(C==="spawn"){let R=d[[0,2,1,3,2,0][y++%6]];b(S,R,.29,.124,.006,.66),b(S+.025,R*1.998,.18,.046,.01,.87);return}if(C==="move"){b(S,268,.136,.066,.006,1.26);return}if(C==="merge"){m=S-g<1.45?(m+1)%6:0;let R=S-g<.29?.62:1;g=S;let N=Math.min(7,[0,2,1,3,2,4][M++%6]+Math.floor((L-1)/2)+Math.min(2,m)),U=d[N],W=.146*R;if(b(S,[185,247,164,220,293,196,233][E],.24,W,.006,1.38),E===0)b(S+.025,U,.55,W,.02,.89,-.13),b(S+.074,U*.5,.64,W*.55,.026,1,.11);else if(E===1)for(let j=0;j<3;j++)b(S+.028+j*.051,d[N+j],.28,W*(1-j*.23),.007,.47,j*.2-.2);else if(E===2)b(S+.019,U*.5,.52,W,.004,1.06),b(S+.023,U*2.77,.132,W*.42,.003,1),b(S+.088,U,.42,W*.77,.005,1.01);else if(E===3)F(S+.023,U,W,-.22),b(S+.105,U*1.5,.64,W*.52,.014,1,.24);else if(E===5)b(S+.02,U,.32,W,.004,1.15),b(S+.085,U*1.5,.26,W*.7,.006,1.05);else if(E===6)b(S+.025,U,.43,W,.013,.42),b(S+.095,U*2,.37,W*.59,.012,.69);else{for(let j=0;j<3;j++)F(S+.039+j*.09,d[N+2*j],W*(.81-j*.19),j*.25-.25);return}F(S+.125,d[N+2],.117*R,.18),(m||L>=3)&&F(S+.215,d[N+4],.058*R,-.22);return}(C==="upgrade"?[0,2,4,7]:[1,3,6]).forEach((R,N)=>F(S+N*.087,d[R],.119-N*.012,N%2?.22:-.22))}}var Dt,nl,Na,jr=70;try{let e=Number(localStorage.getItem("onsen-volume")??70);e>=0&&e<=100&&(jr=e)}catch{}function Bc(e){jr=e,Na&&Na.gain.setTargetAtTime(e/70,Dt.currentTime,.015);try{localStorage.setItem("onsen-volume",String(e))}catch{}}function Pn(){try{Dt||(Dt=new(window.AudioContext||window.webkitAudioContext),Na=Dt.createGain(),Na.gain.value=jr/70,Na.connect(Dt.destination),nl=X1(Dt,Na)),Dt.state!=="running"&&Dt.resume().catch(()=>{})}catch{}}function In(e,t,i){if(nl){if(e==="deliver"&&rr&&Si&&jr>0){let r=Dt.currentTime,a=rr.gain,n=Wi/115;a.cancelScheduledValues(r),a.setTargetAtTime(n*.57,r,.012),a.setTargetAtTime(n,r+.13,.105)}nl(e,t,void 0,i)}}var rr,Xr,al,Fc=!1,Si=!0,Wi=36;try{Si=localStorage.getItem("onsen-music")!=="off";let e=Number(localStorage.getItem("onsen-music-volume")??36);e>=0&&e<=100&&(Wi=e)}catch{}function kc(){rr&&(rr.gain.cancelScheduledValues(Dt.currentTime),rr.gain.setTargetAtTime(Si?Wi/115:0,Dt.currentTime,.055))}async function zc(){if(!(!Dt||!Si||al||Xr||document.hidden)){al=!0;try{let e=await fetch("./afternoon.mp3");if(!e.ok)throw Error("Music unavailable");let t=await Dt.decodeAudioData(await e.arrayBuffer());rr=Dt.createGain(),rr.gain.value=0,rr.connect(Dt.destination),Xr=Dt.createBufferSource(),Xr.buffer=t,Xr.loop=!0,Xr.connect(rr),Xr.start(),kc()}catch(e){Xr=null,console.warn("\u80CC\u666F\u97F3\u4E50\u6682\u65F6\u65E0\u6CD5\u64AD\u653E",e)}finally{al=!1}}}function sl(e){Fc=!0,(!e||Si)&&(Pn(),zc())}function ol(e,t=Wi){Si=e,Wi=Math.max(0,Math.min(100,t));try{localStorage.setItem("onsen-music",e?"on":"off"),localStorage.setItem("onsen-music-volume",String(Wi))}catch{}e&&sl(!1),kc()}function Gc(){Dt?.state==="running"&&Dt.suspend().catch(()=>{})}function Hc(){Fc&&Dt&&!document.hidden&&(Pn(),zc())}document.addEventListener("visibilitychange",()=>document.hidden?Gc():Hc());window.addEventListener("pagehide",Gc);window.addEventListener("pageshow",Hc);function Vc(e,t,i,r){let a=e.querySelector("img");if(!a)return;let n=e.getBoundingClientRect(),s=r.left+r.width/2-n.left-n.width/2,o=r.top+r.height/2-n.top-n.height/2;for(let c of[1,-1]){let u=new Image;u.src=i,u.className="echo",e.append(u);let d=Math.hypot(s,o),f=d<22?c*n.width*.32:c>0?s:0,_=d<22?0:c>0?o:0;u.animate([{transform:"translate("+f+"px,"+_+"px) scale(.91)"},{transform:"scale(.56)",opacity:.82}],{duration:102,easing:"ease-in",fill:"both"}).onfinish=()=>u.remove()}a.animate([{transform:"scale(.52,.36)",filter:"brightness(1.65)"},{transform:"translateY(-14%) scale(1.11,1.26)",offset:.32},{transform:"translateY(4%) scale(1.08,.9)",offset:.57},{transform:"translateY(-3%) scale(.98,1.055)",offset:.78},{transform:"none"}],{delay:94,fill:"backwards",duration:390,easing:"ease-out"});let l=document.createElement("i");l.className="ripple",e.append(l),l.animate([{transform:"scale(.24)",opacity:1},{transform:"scale(1.6)",opacity:0}],{delay:98,fill:"both",duration:420,easing:"ease-out"}).onfinish=()=>l.remove();let h=6+Math.min(t,5);for(let c=0;c<h;c++){let u=2*Math.PI*c/h+.17*t,d=e.clientWidth*(.57+.17*(c%3)),f=document.createElement("i");f.className="mote "+(c%3===1?"glint":"dew"),e.append(f);let _=(x,g)=>"translate("+Math.cos(u)*d*x+"px,"+(Math.sin(u)*d*x+g)+"px) scale("+(1.45-.93*x)+")";f.animate([{transform:_(.18,0),opacity:0},{transform:_(.69,-7),opacity:1,offset:.37},{transform:_(1,5),opacity:0}],{duration:430+c%4*55,delay:115+c*5,easing:"ease-out",fill:"both"}).onfinish=()=>f.remove()}}var j1=Object.defineProperty,q1=(e,t)=>{for(var i in t)j1(e,i,{get:t[i],enumerable:!0})},Y1=`# Exported by sculta-core 0.4
v 1.300000 0.000000 0.030000
v 1.280250 0.225743 0.030000
v 1.221600 0.444626 0.030000
v 1.125833 0.650000 0.030000
v 0.995858 0.835624 0.030000
v 0.835624 0.995858 0.030000
v 0.650000 1.125833 0.030000
v 0.444626 1.221600 0.030000
v 0.225743 1.280250 0.030000
v 0.000000 1.300000 0.030000
v -0.225743 1.280250 0.030000
v -0.444626 1.221600 0.030000
v -0.650000 1.125833 0.030000
v -0.835624 0.995858 0.030000
v -0.995858 0.835624 0.030000
v -1.125833 0.650000 0.030000
v -1.221600 0.444626 0.030000
v -1.280250 0.225743 0.030000
v -1.300000 0.000000 0.030000
v -1.280250 -0.225743 0.030000
v -1.221600 -0.444626 0.030000
v -1.125833 -0.650000 0.030000
v -0.995858 -0.835624 0.030000
v -0.835624 -0.995858 0.030000
v -0.650000 -1.125833 0.030000
v -0.444626 -1.221600 0.030000
v -0.225743 -1.280250 0.030000
v -0.000000 -1.300000 0.030000
v 0.225743 -1.280250 0.030000
v 0.444626 -1.221600 0.030000
v 0.650000 -1.125833 0.030000
v 0.835624 -0.995858 0.030000
v 0.995858 -0.835624 0.030000
v 1.125833 -0.650000 0.030000
v 1.221600 -0.444626 0.030000
v 1.280250 -0.225743 0.030000
v 1.450000 0.000000 0.030000
v 1.427971 0.251790 0.030000
v 1.362554 0.495929 0.030000
v 1.255737 0.725000 0.030000
v 1.110764 0.932042 0.030000
v 0.932042 1.110764 0.030000
v 0.725000 1.255737 0.030000
v 0.495929 1.362554 0.030000
v 0.251790 1.427971 0.030000
v 0.000000 1.450000 0.030000
v -0.251790 1.427971 0.030000
v -0.495929 1.362554 0.030000
v -0.725000 1.255737 0.030000
v -0.932042 1.110764 0.030000
v -1.110764 0.932042 0.030000
v -1.255737 0.725000 0.030000
v -1.362554 0.495929 0.030000
v -1.427971 0.251790 0.030000
v -1.450000 0.000000 0.030000
v -1.427971 -0.251790 0.030000
v -1.362554 -0.495929 0.030000
v -1.255737 -0.725000 0.030000
v -1.110764 -0.932042 0.030000
v -0.932042 -1.110764 0.030000
v -0.725000 -1.255737 0.030000
v -0.495929 -1.362554 0.030000
v -0.251790 -1.427971 0.030000
v -0.000000 -1.450000 0.030000
v 0.251790 -1.427971 0.030000
v 0.495929 -1.362554 0.030000
v 0.725000 -1.255737 0.030000
v 0.932042 -1.110764 0.030000
v 1.110764 -0.932042 0.030000
v 1.255737 -0.725000 0.030000
v 1.362554 -0.495929 0.030000
v 1.427971 -0.251790 0.030000
v 1.570000 0.000000 0.530000
v 1.546148 0.272628 0.530000
v 1.475317 0.536972 0.530000
v 1.359660 0.785000 0.530000
v 1.202690 1.009177 0.530000
v 1.009177 1.202690 0.530000
v 0.785000 1.359660 0.530000
v 0.536972 1.475317 0.530000
v 0.272628 1.546148 0.530000
v 0.000000 1.570000 0.530000
v -0.272628 1.546148 0.530000
v -0.536972 1.475317 0.530000
v -0.785000 1.359660 0.530000
v -1.009177 1.202690 0.530000
v -1.202690 1.009177 0.530000
v -1.359660 0.785000 0.530000
v -1.475317 0.536972 0.530000
v -1.546148 0.272628 0.530000
v -1.570000 0.000000 0.530000
v -1.546148 -0.272628 0.530000
v -1.475317 -0.536972 0.530000
v -1.359660 -0.785000 0.530000
v -1.202690 -1.009177 0.530000
v -1.009177 -1.202690 0.530000
v -0.785000 -1.359660 0.530000
v -0.536972 -1.475317 0.530000
v -0.272628 -1.546148 0.530000
v -0.000000 -1.570000 0.530000
v 0.272628 -1.546148 0.530000
v 0.536972 -1.475317 0.530000
v 0.785000 -1.359660 0.530000
v 1.009177 -1.202690 0.530000
v 1.202690 -1.009177 0.530000
v 1.359660 -0.785000 0.530000
v 1.475317 -0.536972 0.530000
v 1.546148 -0.272628 0.530000
v 1.630000 0.000000 0.550000
v 1.605237 0.283047 0.550000
v 1.531699 0.557493 0.550000
v 1.411621 0.815000 0.550000
v 1.248652 1.047744 0.550000
v 1.047744 1.248652 0.550000
v 0.815000 1.411621 0.550000
v 0.557493 1.531699 0.550000
v 0.283047 1.605237 0.550000
v 0.000000 1.630000 0.550000
v -0.283047 1.605237 0.550000
v -0.557493 1.531699 0.550000
v -0.815000 1.411621 0.550000
v -1.047744 1.248652 0.550000
v -1.248652 1.047744 0.550000
v -1.411621 0.815000 0.550000
v -1.531699 0.557493 0.550000
v -1.605237 0.283047 0.550000
v -1.630000 0.000000 0.550000
v -1.605237 -0.283047 0.550000
v -1.531699 -0.557493 0.550000
v -1.411621 -0.815000 0.550000
v -1.248652 -1.047744 0.550000
v -1.047744 -1.248652 0.550000
v -0.815000 -1.411621 0.550000
v -0.557493 -1.531699 0.550000
v -0.283047 -1.605237 0.550000
v -0.000000 -1.630000 0.550000
v 0.283047 -1.605237 0.550000
v 0.557493 -1.531699 0.550000
v 0.815000 -1.411621 0.550000
v 1.047744 -1.248652 0.550000
v 1.248652 -1.047744 0.550000
v 1.411621 -0.815000 0.550000
v 1.531699 -0.557493 0.550000
v 1.605237 -0.283047 0.550000
v 1.650000 0.000000 0.630000
v 1.624933 0.286519 0.630000
v 1.550493 0.564333 0.630000
v 1.428942 0.825000 0.630000
v 1.263973 1.060600 0.630000
v 1.060600 1.263973 0.630000
v 0.825000 1.428942 0.630000
v 0.564333 1.550493 0.630000
v 0.286519 1.624933 0.630000
v 0.000000 1.650000 0.630000
v -0.286519 1.624933 0.630000
v -0.564333 1.550493 0.630000
v -0.825000 1.428942 0.630000
v -1.060600 1.263973 0.630000
v -1.263973 1.060600 0.630000
v -1.428942 0.825000 0.630000
v -1.550493 0.564333 0.630000
v -1.624933 0.286519 0.630000
v -1.650000 0.000000 0.630000
v -1.624933 -0.286519 0.630000
v -1.550493 -0.564333 0.630000
v -1.428942 -0.825000 0.630000
v -1.263973 -1.060600 0.630000
v -1.060600 -1.263973 0.630000
v -0.825000 -1.428942 0.630000
v -0.564333 -1.550493 0.630000
v -0.286519 -1.624933 0.630000
v -0.000000 -1.650000 0.630000
v 0.286519 -1.624933 0.630000
v 0.564333 -1.550493 0.630000
v 0.825000 -1.428942 0.630000
v 1.060600 -1.263973 0.630000
v 1.263973 -1.060600 0.630000
v 1.428942 -0.825000 0.630000
v 1.550493 -0.564333 0.630000
v 1.624933 -0.286519 0.630000
v 1.610000 0.000000 0.690000
v 1.585540 0.279574 0.690000
v 1.512905 0.550652 0.690000
v 1.394301 0.805000 0.690000
v 1.233332 1.034888 0.690000
v 1.034888 1.233332 0.690000
v 0.805000 1.394301 0.690000
v 0.550652 1.512905 0.690000
v 0.279574 1.585540 0.690000
v 0.000000 1.610000 0.690000
v -0.279574 1.585540 0.690000
v -0.550652 1.512905 0.690000
v -0.805000 1.394301 0.690000
v -1.034888 1.233332 0.690000
v -1.233332 1.034888 0.690000
v -1.394301 0.805000 0.690000
v -1.512905 0.550652 0.690000
v -1.585540 0.279574 0.690000
v -1.610000 0.000000 0.690000
v -1.585540 -0.279574 0.690000
v -1.512905 -0.550652 0.690000
v -1.394301 -0.805000 0.690000
v -1.233332 -1.034888 0.690000
v -1.034888 -1.233332 0.690000
v -0.805000 -1.394301 0.690000
v -0.550652 -1.512905 0.690000
v -0.279574 -1.585540 0.690000
v -0.000000 -1.610000 0.690000
v 0.279574 -1.585540 0.690000
v 0.550652 -1.512905 0.690000
v 0.805000 -1.394301 0.690000
v 1.034888 -1.233332 0.690000
v 1.233332 -1.034888 0.690000
v 1.394301 -0.805000 0.690000
v 1.512905 -0.550652 0.690000
v 1.585540 -0.279574 0.690000
v 1.440000 0.000000 0.690000
v 1.418123 0.250053 0.690000
v 1.353157 0.492509 0.690000
v 1.247077 0.720000 0.690000
v 1.103104 0.925614 0.690000
v 0.925614 1.103104 0.690000
v 0.720000 1.247077 0.690000
v 0.492509 1.353157 0.690000
v 0.250053 1.418123 0.690000
v 0.000000 1.440000 0.690000
v -0.250053 1.418123 0.690000
v -0.492509 1.353157 0.690000
v -0.720000 1.247077 0.690000
v -0.925614 1.103104 0.690000
v -1.103104 0.925614 0.690000
v -1.247077 0.720000 0.690000
v -1.353157 0.492509 0.690000
v -1.418123 0.250053 0.690000
v -1.440000 0.000000 0.690000
v -1.418123 -0.250053 0.690000
v -1.353157 -0.492509 0.690000
v -1.247077 -0.720000 0.690000
v -1.103104 -0.925614 0.690000
v -0.925614 -1.103104 0.690000
v -0.720000 -1.247077 0.690000
v -0.492509 -1.353157 0.690000
v -0.250053 -1.418123 0.690000
v -0.000000 -1.440000 0.690000
v 0.250053 -1.418123 0.690000
v 0.492509 -1.353157 0.690000
v 0.720000 -1.247077 0.690000
v 0.925614 -1.103104 0.690000
v 1.103104 -0.925614 0.690000
v 1.247077 -0.720000 0.690000
v 1.353157 -0.492509 0.690000
v 1.418123 -0.250053 0.690000
v 1.400000 0.000000 0.640000
v 1.378731 0.243107 0.640000
v 1.315570 0.478828 0.640000
v 1.212436 0.700000 0.640000
v 1.072462 0.899903 0.640000
v 0.899903 1.072462 0.640000
v 0.700000 1.212436 0.640000
v 0.478828 1.315570 0.640000
v 0.243107 1.378731 0.640000
v 0.000000 1.400000 0.640000
v -0.243107 1.378731 0.640000
v -0.478828 1.315570 0.640000
v -0.700000 1.212436 0.640000
v -0.899903 1.072462 0.640000
v -1.072462 0.899903 0.640000
v -1.212436 0.700000 0.640000
v -1.315570 0.478828 0.640000
v -1.378731 0.243107 0.640000
v -1.400000 0.000000 0.640000
v -1.378731 -0.243107 0.640000
v -1.315570 -0.478828 0.640000
v -1.212436 -0.700000 0.640000
v -1.072462 -0.899903 0.640000
v -0.899903 -1.072462 0.640000
v -0.700000 -1.212436 0.640000
v -0.478828 -1.315570 0.640000
v -0.243107 -1.378731 0.640000
v -0.000000 -1.400000 0.640000
v 0.243107 -1.378731 0.640000
v 0.478828 -1.315570 0.640000
v 0.700000 -1.212436 0.640000
v 0.899903 -1.072462 0.640000
v 1.072462 -0.899903 0.640000
v 1.212436 -0.700000 0.640000
v 1.315570 -0.478828 0.640000
v 1.378731 -0.243107 0.640000
v 1.390000 0.000000 0.540000
v 1.368883 0.241371 0.540000
v 1.306173 0.475408 0.540000
v 1.203775 0.695000 0.540000
v 1.064802 0.893475 0.540000
v 0.893475 1.064802 0.540000
v 0.695000 1.203775 0.540000
v 0.475408 1.306173 0.540000
v 0.241371 1.368883 0.540000
v 0.000000 1.390000 0.540000
v -0.241371 1.368883 0.540000
v -0.475408 1.306173 0.540000
v -0.695000 1.203775 0.540000
v -0.893475 1.064802 0.540000
v -1.064802 0.893475 0.540000
v -1.203775 0.695000 0.540000
v -1.306173 0.475408 0.540000
v -1.368883 0.241371 0.540000
v -1.390000 0.000000 0.540000
v -1.368883 -0.241371 0.540000
v -1.306173 -0.475408 0.540000
v -1.203775 -0.695000 0.540000
v -1.064802 -0.893475 0.540000
v -0.893475 -1.064802 0.540000
v -0.695000 -1.203775 0.540000
v -0.475408 -1.306173 0.540000
v -0.241371 -1.368883 0.540000
v -0.000000 -1.390000 0.540000
v 0.241371 -1.368883 0.540000
v 0.475408 -1.306173 0.540000
v 0.695000 -1.203775 0.540000
v 0.893475 -1.064802 0.540000
v 1.064802 -0.893475 0.540000
v 1.203775 -0.695000 0.540000
v 1.306173 -0.475408 0.540000
v 1.368883 -0.241371 0.540000
f 1 2 38 37
f 2 3 39 38
f 3 4 40 39
f 4 5 41 40
f 5 6 42 41
f 6 7 43 42
f 7 8 44 43
f 8 9 45 44
f 9 10 46 45
f 10 11 47 46
f 11 12 48 47
f 12 13 49 48
f 13 14 50 49
f 14 15 51 50
f 15 16 52 51
f 16 17 53 52
f 17 18 54 53
f 18 19 55 54
f 19 20 56 55
f 20 21 57 56
f 21 22 58 57
f 22 23 59 58
f 23 24 60 59
f 24 25 61 60
f 25 26 62 61
f 26 27 63 62
f 27 28 64 63
f 28 29 65 64
f 29 30 66 65
f 30 31 67 66
f 31 32 68 67
f 32 33 69 68
f 33 34 70 69
f 34 35 71 70
f 35 36 72 71
f 36 1 37 72
f 37 38 74 73
f 38 39 75 74
f 39 40 76 75
f 40 41 77 76
f 41 42 78 77
f 42 43 79 78
f 43 44 80 79
f 44 45 81 80
f 45 46 82 81
f 46 47 83 82
f 47 48 84 83
f 48 49 85 84
f 49 50 86 85
f 50 51 87 86
f 51 52 88 87
f 52 53 89 88
f 53 54 90 89
f 54 55 91 90
f 55 56 92 91
f 56 57 93 92
f 57 58 94 93
f 58 59 95 94
f 59 60 96 95
f 60 61 97 96
f 61 62 98 97
f 62 63 99 98
f 63 64 100 99
f 64 65 101 100
f 65 66 102 101
f 66 67 103 102
f 67 68 104 103
f 68 69 105 104
f 69 70 106 105
f 70 71 107 106
f 71 72 108 107
f 72 37 73 108
f 73 74 110 109
f 74 75 111 110
f 75 76 112 111
f 76 77 113 112
f 77 78 114 113
f 78 79 115 114
f 79 80 116 115
f 80 81 117 116
f 81 82 118 117
f 82 83 119 118
f 83 84 120 119
f 84 85 121 120
f 85 86 122 121
f 86 87 123 122
f 87 88 124 123
f 88 89 125 124
f 89 90 126 125
f 90 91 127 126
f 91 92 128 127
f 92 93 129 128
f 93 94 130 129
f 94 95 131 130
f 95 96 132 131
f 96 97 133 132
f 97 98 134 133
f 98 99 135 134
f 99 100 136 135
f 100 101 137 136
f 101 102 138 137
f 102 103 139 138
f 103 104 140 139
f 104 105 141 140
f 105 106 142 141
f 106 107 143 142
f 107 108 144 143
f 108 73 109 144
f 109 110 146 145
f 110 111 147 146
f 111 112 148 147
f 112 113 149 148
f 113 114 150 149
f 114 115 151 150
f 115 116 152 151
f 116 117 153 152
f 117 118 154 153
f 118 119 155 154
f 119 120 156 155
f 120 121 157 156
f 121 122 158 157
f 122 123 159 158
f 123 124 160 159
f 124 125 161 160
f 125 126 162 161
f 126 127 163 162
f 127 128 164 163
f 128 129 165 164
f 129 130 166 165
f 130 131 167 166
f 131 132 168 167
f 132 133 169 168
f 133 134 170 169
f 134 135 171 170
f 135 136 172 171
f 136 137 173 172
f 137 138 174 173
f 138 139 175 174
f 139 140 176 175
f 140 141 177 176
f 141 142 178 177
f 142 143 179 178
f 143 144 180 179
f 144 109 145 180
f 145 146 182 181
f 146 147 183 182
f 147 148 184 183
f 148 149 185 184
f 149 150 186 185
f 150 151 187 186
f 151 152 188 187
f 152 153 189 188
f 153 154 190 189
f 154 155 191 190
f 155 156 192 191
f 156 157 193 192
f 157 158 194 193
f 158 159 195 194
f 159 160 196 195
f 160 161 197 196
f 161 162 198 197
f 162 163 199 198
f 163 164 200 199
f 164 165 201 200
f 165 166 202 201
f 166 167 203 202
f 167 168 204 203
f 168 169 205 204
f 169 170 206 205
f 170 171 207 206
f 171 172 208 207
f 172 173 209 208
f 173 174 210 209
f 174 175 211 210
f 175 176 212 211
f 176 177 213 212
f 177 178 214 213
f 178 179 215 214
f 179 180 216 215
f 180 145 181 216
f 181 182 218 217
f 182 183 219 218
f 183 184 220 219
f 184 185 221 220
f 185 186 222 221
f 186 187 223 222
f 187 188 224 223
f 188 189 225 224
f 189 190 226 225
f 190 191 227 226
f 191 192 228 227
f 192 193 229 228
f 193 194 230 229
f 194 195 231 230
f 195 196 232 231
f 196 197 233 232
f 197 198 234 233
f 198 199 235 234
f 199 200 236 235
f 200 201 237 236
f 201 202 238 237
f 202 203 239 238
f 203 204 240 239
f 204 205 241 240
f 205 206 242 241
f 206 207 243 242
f 207 208 244 243
f 208 209 245 244
f 209 210 246 245
f 210 211 247 246
f 211 212 248 247
f 212 213 249 248
f 213 214 250 249
f 214 215 251 250
f 215 216 252 251
f 216 181 217 252
f 217 218 254 253
f 218 219 255 254
f 219 220 256 255
f 220 221 257 256
f 221 222 258 257
f 222 223 259 258
f 223 224 260 259
f 224 225 261 260
f 225 226 262 261
f 226 227 263 262
f 227 228 264 263
f 228 229 265 264
f 229 230 266 265
f 230 231 267 266
f 231 232 268 267
f 232 233 269 268
f 233 234 270 269
f 234 235 271 270
f 235 236 272 271
f 236 237 273 272
f 237 238 274 273
f 238 239 275 274
f 239 240 276 275
f 240 241 277 276
f 241 242 278 277
f 242 243 279 278
f 243 244 280 279
f 244 245 281 280
f 245 246 282 281
f 246 247 283 282
f 247 248 284 283
f 248 249 285 284
f 249 250 286 285
f 250 251 287 286
f 251 252 288 287
f 252 217 253 288
f 253 254 290 289
f 254 255 291 290
f 255 256 292 291
f 256 257 293 292
f 257 258 294 293
f 258 259 295 294
f 259 260 296 295
f 260 261 297 296
f 261 262 298 297
f 262 263 299 298
f 263 264 300 299
f 264 265 301 300
f 265 266 302 301
f 266 267 303 302
f 267 268 304 303
f 268 269 305 304
f 269 270 306 305
f 270 271 307 306
f 271 272 308 307
f 272 273 309 308
f 273 274 310 309
f 274 275 311 310
f 275 276 312 311
f 276 277 313 312
f 277 278 314 313
f 278 279 315 314
f 279 280 316 315
f 280 281 317 316
f 281 282 318 317
f 282 283 319 318
f 283 284 320 319
f 284 285 321 320
f 285 286 322 321
f 286 287 323 322
f 287 288 324 323
f 288 253 289 324
f 289 290 2 1
f 290 291 3 2
f 291 292 4 3
f 292 293 5 4
f 293 294 6 5
f 294 295 7 6
f 295 296 8 7
f 296 297 9 8
f 297 298 10 9
f 298 299 11 10
f 299 300 12 11
f 300 301 13 12
f 301 302 14 13
f 302 303 15 14
f 303 304 16 15
f 304 305 17 16
f 305 306 18 17
f 306 307 19 18
f 307 308 20 19
f 308 309 21 20
f 309 310 22 21
f 310 311 23 22
f 311 312 24 23
f 312 313 25 24
f 313 314 26 25
f 314 315 27 26
f 315 316 28 27
f 316 317 29 28
f 317 318 30 29
f 318 319 31 30
f 319 320 32 31
f 320 321 33 32
f 321 322 34 33
f 322 323 35 34
f 323 324 36 35
f 324 289 1 36
`,Z1=`# Exported by sculta-core 0.4
v -0.260000 0.000000 -0.140000
v -0.226771 -0.045312 -0.140000
v -0.193543 -0.090624 -0.140000
v -0.160314 -0.135936 -0.140000
v -0.111251 -0.150000 -0.140000
v -0.055061 -0.150000 -0.140000
v 0.001129 -0.150000 -0.140000
v 0.057319 -0.150000 -0.140000
v 0.113509 -0.150000 -0.140000
v 0.158553 -0.126809 -0.140000
v 0.193654 -0.082932 -0.140000
v 0.228756 -0.039055 -0.140000
v 0.256075 0.004767 -0.140000
v 0.220354 0.048141 -0.140000
v 0.184634 0.091516 -0.140000
v 0.148913 0.134891 -0.140000
v 0.109292 0.170000 -0.140000
v 0.053102 0.170000 -0.140000
v -0.003087 0.170000 -0.140000
v -0.059277 0.170000 -0.140000
v -0.115467 0.170000 -0.140000
v -0.152839 0.130124 -0.140000
v -0.188559 0.086749 -0.140000
v -0.224280 0.043375 -0.140000
v -0.140000 0.000000 0.120000
v -0.121728 -0.028931 0.120000
v -0.103455 -0.057862 0.120000
v -0.085183 -0.086794 0.120000
v -0.055488 -0.095000 0.120000
v -0.021269 -0.095000 0.120000
v 0.012949 -0.095000 0.120000
v 0.047167 -0.095000 0.120000
v 0.081386 -0.095000 0.120000
v 0.106492 -0.075415 0.120000
v 0.128534 -0.049241 0.120000
v 0.150575 -0.023067 0.120000
v 0.167463 0.003172 0.120000
v 0.146087 0.029892 0.120000
v 0.124711 0.056612 0.120000
v 0.103335 0.083332 0.120000
v 0.077128 0.100000 0.120000
v 0.042909 0.100000 0.120000
v 0.008691 0.100000 0.120000
v -0.025527 0.100000 0.120000
v -0.059746 0.100000 0.120000
v -0.087184 0.088026 0.120000
v -0.104790 0.058684 0.120000
v -0.122395 0.029342 0.120000
v 0.020000 0.000000 0.340000
v 0.025583 -0.008374 0.340000
v 0.031166 -0.016749 0.340000
v 0.036749 -0.025123 0.340000
v 0.044203 -0.030000 0.340000
v 0.054268 -0.030000 0.340000
v 0.064333 -0.030000 0.340000
v 0.074398 -0.030000 0.340000
v 0.082475 -0.026287 0.340000
v 0.088058 -0.017913 0.340000
v 0.093641 -0.009538 0.340000
v 0.099224 -0.001164 0.340000
v 0.096125 0.007751 0.340000
v 0.091623 0.016753 0.340000
v 0.087122 0.025755 0.340000
v 0.082621 0.034757 0.340000
v 0.075797 0.040000 0.340000
v 0.065732 0.040000 0.340000
v 0.055667 0.040000 0.340000
v 0.045602 0.040000 0.340000
v 0.038004 0.036009 0.340000
v 0.033503 0.027007 0.340000
v 0.029002 0.018004 0.340000
v 0.024501 0.009002 0.340000
f 1 2 26 25
f 2 3 27 26
f 3 4 28 27
f 4 5 29 28
f 5 6 30 29
f 6 7 31 30
f 7 8 32 31
f 8 9 33 32
f 9 10 34 33
f 10 11 35 34
f 11 12 36 35
f 12 13 37 36
f 13 14 38 37
f 14 15 39 38
f 15 16 40 39
f 16 17 41 40
f 17 18 42 41
f 18 19 43 42
f 19 20 44 43
f 20 21 45 44
f 21 22 46 45
f 22 23 47 46
f 23 24 48 47
f 24 1 25 48
f 25 26 50 49
f 26 27 51 50
f 27 28 52 51
f 28 29 53 52
f 29 30 54 53
f 30 31 55 54
f 31 32 56 55
f 32 33 57 56
f 33 34 58 57
f 34 35 59 58
f 35 36 60 59
f 36 37 61 60
f 37 38 62 61
f 38 39 63 62
f 39 40 64 63
f 40 41 65 64
f 41 42 66 65
f 42 43 67 66
f 43 44 68 67
f 44 45 69 68
f 45 46 70 69
f 46 47 71 70
f 47 48 72 71
f 48 25 49 72
f 24 23 22 21 20 19 18 17 16 15 14 13 12 11 10 9 8 7 6 5 4 3 2 1
f 49 50 51 52 53 54 55 56 57 58 59 60 61 62 63 64 65 66 67 68 69 70 71 72
`,Q1=`# Exported by sculta-core 0.4
v 0.000000 0.000000 0.000000
v 0.001000 0.000000 0.000000
v 0.000966 0.000259 0.000000
v 0.000866 0.000500 0.000000
v 0.000707 0.000707 0.000000
v 0.000500 0.000866 0.000000
v 0.000259 0.000966 0.000000
v 0.000000 0.001000 0.000000
v -0.000259 0.000966 0.000000
v -0.000500 0.000866 0.000000
v -0.000707 0.000707 0.000000
v -0.000866 0.000500 0.000000
v -0.000966 0.000259 0.000000
v -0.001000 0.000000 0.000000
v -0.000966 -0.000259 0.000000
v -0.000866 -0.000500 0.000000
v -0.000707 -0.000707 0.000000
v -0.000500 -0.000866 0.000000
v -0.000259 -0.000966 0.000000
v -0.000000 -0.001000 0.000000
v 0.000259 -0.000966 0.000000
v 0.000500 -0.000866 0.000000
v 0.000707 -0.000707 0.000000
v 0.000866 -0.000500 0.000000
v 0.000966 -0.000259 0.000000
v 0.110000 0.000000 0.000000
v 0.106252 0.028470 0.000000
v 0.095263 0.055000 0.000000
v 0.077782 0.077782 0.000000
v 0.055000 0.095263 0.000000
v 0.028470 0.106252 0.000000
v 0.000000 0.110000 0.000000
v -0.028470 0.106252 0.000000
v -0.055000 0.095263 0.000000
v -0.077782 0.077782 0.000000
v -0.095263 0.055000 0.000000
v -0.106252 0.028470 0.000000
v -0.110000 0.000000 0.000000
v -0.106252 -0.028470 0.000000
v -0.095263 -0.055000 0.000000
v -0.077782 -0.077782 0.000000
v -0.055000 -0.095263 0.000000
v -0.028470 -0.106252 0.000000
v -0.000000 -0.110000 0.000000
v 0.028470 -0.106252 0.000000
v 0.055000 -0.095263 0.000000
v 0.077782 -0.077782 0.000000
v 0.095263 -0.055000 0.000000
v 0.106252 -0.028470 0.000000
v 0.120000 0.000000 0.040000
v 0.115911 0.031058 0.040000
v 0.103923 0.060000 0.040000
v 0.084853 0.084853 0.040000
v 0.060000 0.103923 0.040000
v 0.031058 0.115911 0.040000
v 0.000000 0.120000 0.040000
v -0.031058 0.115911 0.040000
v -0.060000 0.103923 0.040000
v -0.084853 0.084853 0.040000
v -0.103923 0.060000 0.040000
v -0.115911 0.031058 0.040000
v -0.120000 0.000000 0.040000
v -0.115911 -0.031058 0.040000
v -0.103923 -0.060000 0.040000
v -0.084853 -0.084853 0.040000
v -0.060000 -0.103923 0.040000
v -0.031058 -0.115911 0.040000
v -0.000000 -0.120000 0.040000
v 0.031058 -0.115911 0.040000
v 0.060000 -0.103923 0.040000
v 0.084853 -0.084853 0.040000
v 0.103923 -0.060000 0.040000
v 0.115911 -0.031058 0.040000
v 0.190000 0.000000 0.070000
v 0.183526 0.049176 0.070000
v 0.164545 0.095000 0.070000
v 0.134350 0.134350 0.070000
v 0.095000 0.164545 0.070000
v 0.049176 0.183526 0.070000
v 0.000000 0.190000 0.070000
v -0.049176 0.183526 0.070000
v -0.095000 0.164545 0.070000
v -0.134350 0.134350 0.070000
v -0.164545 0.095000 0.070000
v -0.183526 0.049176 0.070000
v -0.190000 0.000000 0.070000
v -0.183526 -0.049176 0.070000
v -0.164545 -0.095000 0.070000
v -0.134350 -0.134350 0.070000
v -0.095000 -0.164545 0.070000
v -0.049176 -0.183526 0.070000
v -0.000000 -0.190000 0.070000
v 0.049176 -0.183526 0.070000
v 0.095000 -0.164545 0.070000
v 0.134350 -0.134350 0.070000
v 0.164545 -0.095000 0.070000
v 0.183526 -0.049176 0.070000
v 0.260000 0.000000 0.150000
v 0.251141 0.067293 0.150000
v 0.225167 0.130000 0.150000
v 0.183848 0.183848 0.150000
v 0.130000 0.225167 0.150000
v 0.067293 0.251141 0.150000
v 0.000000 0.260000 0.150000
v -0.067293 0.251141 0.150000
v -0.130000 0.225167 0.150000
v -0.183848 0.183848 0.150000
v -0.225167 0.130000 0.150000
v -0.251141 0.067293 0.150000
v -0.260000 0.000000 0.150000
v -0.251141 -0.067293 0.150000
v -0.225167 -0.130000 0.150000
v -0.183848 -0.183848 0.150000
v -0.130000 -0.225167 0.150000
v -0.067293 -0.251141 0.150000
v -0.000000 -0.260000 0.150000
v 0.067293 -0.251141 0.150000
v 0.130000 -0.225167 0.150000
v 0.183848 -0.183848 0.150000
v 0.225167 -0.130000 0.150000
v 0.251141 -0.067293 0.150000
v 0.290000 0.000000 0.260000
v 0.280118 0.075058 0.260000
v 0.251147 0.145000 0.260000
v 0.205061 0.205061 0.260000
v 0.145000 0.251147 0.260000
v 0.075058 0.280118 0.260000
v 0.000000 0.290000 0.260000
v -0.075058 0.280118 0.260000
v -0.145000 0.251147 0.260000
v -0.205061 0.205061 0.260000
v -0.251147 0.145000 0.260000
v -0.280118 0.075058 0.260000
v -0.290000 0.000000 0.260000
v -0.280118 -0.075058 0.260000
v -0.251147 -0.145000 0.260000
v -0.205061 -0.205061 0.260000
v -0.145000 -0.251147 0.260000
v -0.075058 -0.280118 0.260000
v -0.000000 -0.290000 0.260000
v 0.075058 -0.280118 0.260000
v 0.145000 -0.251147 0.260000
v 0.205061 -0.205061 0.260000
v 0.251147 -0.145000 0.260000
v 0.280118 -0.075058 0.260000
v 0.290000 0.000000 0.300000
v 0.280118 0.075058 0.300000
v 0.251147 0.145000 0.300000
v 0.205061 0.205061 0.300000
v 0.145000 0.251147 0.300000
v 0.075058 0.280118 0.300000
v 0.000000 0.290000 0.300000
v -0.075058 0.280118 0.300000
v -0.145000 0.251147 0.300000
v -0.205061 0.205061 0.300000
v -0.251147 0.145000 0.300000
v -0.280118 0.075058 0.300000
v -0.290000 0.000000 0.300000
v -0.280118 -0.075058 0.300000
v -0.251147 -0.145000 0.300000
v -0.205061 -0.205061 0.300000
v -0.145000 -0.251147 0.300000
v -0.075058 -0.280118 0.300000
v -0.000000 -0.290000 0.300000
v 0.075058 -0.280118 0.300000
v 0.145000 -0.251147 0.300000
v 0.205061 -0.205061 0.300000
v 0.251147 -0.145000 0.300000
v 0.280118 -0.075058 0.300000
v 0.260000 0.000000 0.300000
v 0.251141 0.067293 0.300000
v 0.225167 0.130000 0.300000
v 0.183848 0.183848 0.300000
v 0.130000 0.225167 0.300000
v 0.067293 0.251141 0.300000
v 0.000000 0.260000 0.300000
v -0.067293 0.251141 0.300000
v -0.130000 0.225167 0.300000
v -0.183848 0.183848 0.300000
v -0.225167 0.130000 0.300000
v -0.251141 0.067293 0.300000
v -0.260000 0.000000 0.300000
v -0.251141 -0.067293 0.300000
v -0.225167 -0.130000 0.300000
v -0.183848 -0.183848 0.300000
v -0.130000 -0.225167 0.300000
v -0.067293 -0.251141 0.300000
v -0.000000 -0.260000 0.300000
v 0.067293 -0.251141 0.300000
v 0.130000 -0.225167 0.300000
v 0.183848 -0.183848 0.300000
v 0.225167 -0.130000 0.300000
v 0.251141 -0.067293 0.300000
v 0.230000 0.000000 0.170000
v 0.222163 0.059528 0.170000
v 0.199186 0.115000 0.170000
v 0.162635 0.162635 0.170000
v 0.115000 0.199186 0.170000
v 0.059528 0.222163 0.170000
v 0.000000 0.230000 0.170000
v -0.059528 0.222163 0.170000
v -0.115000 0.199186 0.170000
v -0.162635 0.162635 0.170000
v -0.199186 0.115000 0.170000
v -0.222163 0.059528 0.170000
v -0.230000 0.000000 0.170000
v -0.222163 -0.059528 0.170000
v -0.199186 -0.115000 0.170000
v -0.162635 -0.162635 0.170000
v -0.115000 -0.199186 0.170000
v -0.059528 -0.222163 0.170000
v -0.000000 -0.230000 0.170000
v 0.059528 -0.222163 0.170000
v 0.115000 -0.199186 0.170000
v 0.162635 -0.162635 0.170000
v 0.199186 -0.115000 0.170000
v 0.222163 -0.059528 0.170000
v 0.150000 0.000000 0.100000
v 0.144889 0.038823 0.100000
v 0.129904 0.075000 0.100000
v 0.106066 0.106066 0.100000
v 0.075000 0.129904 0.100000
v 0.038823 0.144889 0.100000
v 0.000000 0.150000 0.100000
v -0.038823 0.144889 0.100000
v -0.075000 0.129904 0.100000
v -0.106066 0.106066 0.100000
v -0.129904 0.075000 0.100000
v -0.144889 0.038823 0.100000
v -0.150000 0.000000 0.100000
v -0.144889 -0.038823 0.100000
v -0.129904 -0.075000 0.100000
v -0.106066 -0.106066 0.100000
v -0.075000 -0.129904 0.100000
v -0.038823 -0.144889 0.100000
v -0.000000 -0.150000 0.100000
v 0.038823 -0.144889 0.100000
v 0.075000 -0.129904 0.100000
v 0.106066 -0.106066 0.100000
v 0.129904 -0.075000 0.100000
v 0.144889 -0.038823 0.100000
v 0.001000 0.000000 0.080000
v 0.000966 0.000259 0.080000
v 0.000866 0.000500 0.080000
v 0.000707 0.000707 0.080000
v 0.000500 0.000866 0.080000
v 0.000259 0.000966 0.080000
v 0.000000 0.001000 0.080000
v -0.000259 0.000966 0.080000
v -0.000500 0.000866 0.080000
v -0.000707 0.000707 0.080000
v -0.000866 0.000500 0.080000
v -0.000966 0.000259 0.080000
v -0.001000 0.000000 0.080000
v -0.000966 -0.000259 0.080000
v -0.000866 -0.000500 0.080000
v -0.000707 -0.000707 0.080000
v -0.000500 -0.000866 0.080000
v -0.000259 -0.000966 0.080000
v -0.000000 -0.001000 0.080000
v 0.000259 -0.000966 0.080000
v 0.000500 -0.000866 0.080000
v 0.000707 -0.000707 0.080000
v 0.000866 -0.000500 0.080000
v 0.000966 -0.000259 0.080000
v 0.000000 0.000000 0.080000
f 1 3 2
f 1 4 3
f 1 5 4
f 1 6 5
f 1 7 6
f 1 8 7
f 1 9 8
f 1 10 9
f 1 11 10
f 1 12 11
f 1 13 12
f 1 14 13
f 1 15 14
f 1 16 15
f 1 17 16
f 1 18 17
f 1 19 18
f 1 20 19
f 1 21 20
f 1 22 21
f 1 23 22
f 1 24 23
f 1 25 24
f 1 2 25
f 2 3 27 26
f 3 4 28 27
f 4 5 29 28
f 5 6 30 29
f 6 7 31 30
f 7 8 32 31
f 8 9 33 32
f 9 10 34 33
f 10 11 35 34
f 11 12 36 35
f 12 13 37 36
f 13 14 38 37
f 14 15 39 38
f 15 16 40 39
f 16 17 41 40
f 17 18 42 41
f 18 19 43 42
f 19 20 44 43
f 20 21 45 44
f 21 22 46 45
f 22 23 47 46
f 23 24 48 47
f 24 25 49 48
f 25 2 26 49
f 26 27 51 50
f 27 28 52 51
f 28 29 53 52
f 29 30 54 53
f 30 31 55 54
f 31 32 56 55
f 32 33 57 56
f 33 34 58 57
f 34 35 59 58
f 35 36 60 59
f 36 37 61 60
f 37 38 62 61
f 38 39 63 62
f 39 40 64 63
f 40 41 65 64
f 41 42 66 65
f 42 43 67 66
f 43 44 68 67
f 44 45 69 68
f 45 46 70 69
f 46 47 71 70
f 47 48 72 71
f 48 49 73 72
f 49 26 50 73
f 50 51 75 74
f 51 52 76 75
f 52 53 77 76
f 53 54 78 77
f 54 55 79 78
f 55 56 80 79
f 56 57 81 80
f 57 58 82 81
f 58 59 83 82
f 59 60 84 83
f 60 61 85 84
f 61 62 86 85
f 62 63 87 86
f 63 64 88 87
f 64 65 89 88
f 65 66 90 89
f 66 67 91 90
f 67 68 92 91
f 68 69 93 92
f 69 70 94 93
f 70 71 95 94
f 71 72 96 95
f 72 73 97 96
f 73 50 74 97
f 74 75 99 98
f 75 76 100 99
f 76 77 101 100
f 77 78 102 101
f 78 79 103 102
f 79 80 104 103
f 80 81 105 104
f 81 82 106 105
f 82 83 107 106
f 83 84 108 107
f 84 85 109 108
f 85 86 110 109
f 86 87 111 110
f 87 88 112 111
f 88 89 113 112
f 89 90 114 113
f 90 91 115 114
f 91 92 116 115
f 92 93 117 116
f 93 94 118 117
f 94 95 119 118
f 95 96 120 119
f 96 97 121 120
f 97 74 98 121
f 98 99 123 122
f 99 100 124 123
f 100 101 125 124
f 101 102 126 125
f 102 103 127 126
f 103 104 128 127
f 104 105 129 128
f 105 106 130 129
f 106 107 131 130
f 107 108 132 131
f 108 109 133 132
f 109 110 134 133
f 110 111 135 134
f 111 112 136 135
f 112 113 137 136
f 113 114 138 137
f 114 115 139 138
f 115 116 140 139
f 116 117 141 140
f 117 118 142 141
f 118 119 143 142
f 119 120 144 143
f 120 121 145 144
f 121 98 122 145
f 122 123 147 146
f 123 124 148 147
f 124 125 149 148
f 125 126 150 149
f 126 127 151 150
f 127 128 152 151
f 128 129 153 152
f 129 130 154 153
f 130 131 155 154
f 131 132 156 155
f 132 133 157 156
f 133 134 158 157
f 134 135 159 158
f 135 136 160 159
f 136 137 161 160
f 137 138 162 161
f 138 139 163 162
f 139 140 164 163
f 140 141 165 164
f 141 142 166 165
f 142 143 167 166
f 143 144 168 167
f 144 145 169 168
f 145 122 146 169
f 146 147 171 170
f 147 148 172 171
f 148 149 173 172
f 149 150 174 173
f 150 151 175 174
f 151 152 176 175
f 152 153 177 176
f 153 154 178 177
f 154 155 179 178
f 155 156 180 179
f 156 157 181 180
f 157 158 182 181
f 158 159 183 182
f 159 160 184 183
f 160 161 185 184
f 161 162 186 185
f 162 163 187 186
f 163 164 188 187
f 164 165 189 188
f 165 166 190 189
f 166 167 191 190
f 167 168 192 191
f 168 169 193 192
f 169 146 170 193
f 170 171 195 194
f 171 172 196 195
f 172 173 197 196
f 173 174 198 197
f 174 175 199 198
f 175 176 200 199
f 176 177 201 200
f 177 178 202 201
f 178 179 203 202
f 179 180 204 203
f 180 181 205 204
f 181 182 206 205
f 182 183 207 206
f 183 184 208 207
f 184 185 209 208
f 185 186 210 209
f 186 187 211 210
f 187 188 212 211
f 188 189 213 212
f 189 190 214 213
f 190 191 215 214
f 191 192 216 215
f 192 193 217 216
f 193 170 194 217
f 194 195 219 218
f 195 196 220 219
f 196 197 221 220
f 197 198 222 221
f 198 199 223 222
f 199 200 224 223
f 200 201 225 224
f 201 202 226 225
f 202 203 227 226
f 203 204 228 227
f 204 205 229 228
f 205 206 230 229
f 206 207 231 230
f 207 208 232 231
f 208 209 233 232
f 209 210 234 233
f 210 211 235 234
f 211 212 236 235
f 212 213 237 236
f 213 214 238 237
f 214 215 239 238
f 215 216 240 239
f 216 217 241 240
f 217 194 218 241
f 218 219 243 242
f 219 220 244 243
f 220 221 245 244
f 221 222 246 245
f 222 223 247 246
f 223 224 248 247
f 224 225 249 248
f 225 226 250 249
f 226 227 251 250
f 227 228 252 251
f 228 229 253 252
f 229 230 254 253
f 230 231 255 254
f 231 232 256 255
f 232 233 257 256
f 233 234 258 257
f 234 235 259 258
f 235 236 260 259
f 236 237 261 260
f 237 238 262 261
f 238 239 263 262
f 239 240 264 263
f 240 241 265 264
f 241 218 242 265
f 242 243 266
f 243 244 266
f 244 245 266
f 245 246 266
f 246 247 266
f 247 248 266
f 248 249 266
f 249 250 266
f 250 251 266
f 251 252 266
f 252 253 266
f 253 254 266
f 254 255 266
f 255 256 266
f 256 257 266
f 257 258 266
f 258 259 266
f 259 260 266
f 260 261 266
f 261 262 266
f 262 263 266
f 263 264 266
f 264 265 266
f 265 242 266
`;function J1({world:e,group:t,batch:i,mesh:r,shape:a,soft:n,box:s,cyl:o,oval:l,tree:h,lantern:c,pet:u,pose:d,props:f}){let _=r(Q1),x=()=>t(e),g=x(),m=x(),M=x(),y=x(),b=x(),F=x(),C=x();f.push(y,b,F,C);let L=(R,N,U,W,j,ee,$,he)=>n(R,he,N,$,U,W,ee,j),G=(R,N,U,W)=>{a(R,_,3489884,N,U,W,1,1,1),l(R,16774620,N,U+.29,W,.25,.093,.25);for(let j=0;j<6;j++)l(R,9548365,N+.12*Math.sin(j),U+.38,W+.08*Math.cos(j),.029,.021,.037)},E=(R,N,U,W,j)=>{if(n(R,16772028,N,U+.08,W,.34,.16,.44),n(R,[16742229,16237639,15490138][j%3],N,U+.18,W,.38,.09,.51),j%3===1)s(R,3158067,N,U+.15,W,.39,.18,.12);else for(let ee of[-.11,.06])s(R,16767152,N,U+.229,W+ee,.345,.011,.029).rotation.y=-.33};s(g,9419107,0,-.2,3.5,34,.36,24),s(g,9916209,0,.09,0,8.7,.3,10);for(let R=0;R<28;R++)s(g,R%2?15115366:15576944,0,.24,R*.355-4.8,8.62,.06,.34);for(let R of[-1,1]){for(let N=-4.8;N<5;N+=1.2)s(g,9916209,R*4.21,.75,N,.14,1,.14),s(g,16772028,R*4.21,1.26,N,.15,.055,.15);for(let N of[.5,1.11])s(g,9916209,R*4.21,N,0,.12,.1,9.8);for(let N=0;N<4;N++){let U=R*(1.55+.7*N);l(g,5802091,U,.38,4.69,.49,.39,.51);for(let W=0;W<6;W++)l(g,W%2?16759492:16745577,U+.27*Math.sin(W),.69,4.65+.24*Math.cos(W),.12)}for(let N=0;N<3;N++)s(m,13204807,R*2.08,.51+N*.23,-1.54,2.25,.19,.56);for(let N of[-2.5,.44])o(m,9916209,R*3,.83,N,.09,1.1)}for(let R=0;R<8;R++)a(g,_,12629145,.31*Math.sin(R),-.13,5.34+R*.62,1.83,.56,1.36);for(let R=0;R<3;R++)L(g,0,5.25+R*.29,2.5,.32,.16,.18-R*.075,15179096);for(let R=0;R<12;R++)s(m,R%2?16772028:12862007,-2.75+R*.5,1.04,.42,.51,.22,.09);L(M,0,-4.68,8.4,.21,2.52,1.49,16772028);for(let R=-8;R<=8;R++)s(M,9916209,R*.5,1.52,-4.54,.061,2.53,.12);for(let R of[.4,1.45,2.67])s(M,9916209,0,R,-4.47,8.35,.105,.13);for(let R of[-3.46,3.46]){s(M,6501932,R,1.89,-2.8,.23,3.36,.23);for(let N=0;N<4;N++)s(M,12862007,R,.83+N*.18,-2.8,.25,.067,.25);a(y,c,16737341,R,1.94,-2.28,1.58,1.58,1.58);for(let N of[1.94,2.83])o(y,6501932,R,N,-2.28,.27,.11);for(let N of[2.19,2.42,2.59])o(y,16757842,R,N,-2.28,.405,.038);o(y,6501932,R,3.04,-2.28,.045,.44),L(M,R,-3.81,1.03,.82,1.02,.78,9916209);for(let N=0;N<4;N++)a(M,_,N%2?16772028:3489884,R,1.29+N*.11,-3.81,1,1,1)}L(M,0,-1.95,6.68,1,1.01,.78,9916209);for(let R=0;R<31;R++)s(M,13204807,-3.13+R*.208,.79,-1.43,.151,1.02,.072);L(M,0,-1.91,6.95,1.28,.19,1.35,15179096);for(let R of[-1,1]){L(M,R*2.19,-1.94,1.9,.83,.058,1.47,6501932);for(let N=0;N<3;N++)G(M,R*(1.62+N*.58),1.51,-1.96)}L(M,0,-1.88,1.99,.7,.066,1.49,16772028);for(let R=0;R<4;R++)E(M,-.69+R*.46,1.53,-1.88,R);for(let R of[-2.48,0,2.48]){o(b,6501932,R,.65,-.57,.17,.77),o(b,12862007,R,1,-.57,.43,.16),L(b,R,-1.36,1.38,.47,.1,1.49,3489884);for(let N=-1;N<2;N++)E(b,R+N*.44,1.55,-1.36,N+1)}for(let R of[-1,1]){let N=R*2.08;L(F,N,2.54,2.84,3.46,.09,.32,10926449);for(let U of[1.39,3.65])L(F,N,U,1.17,.88,.19,.46,12862007);o(F,9916209,N,.65,2.54,.32,.68),o(F,6501932,N,.99,2.54,.95,.14),o(F,13204807,N,1.07,2.54,.88,.049),G(F,N-.37,1.1,2.53);for(let U=0;U<2;U++)E(F,N+.26,1.1,2.21+U*.59,U)}for(let R of[-1,1]){s(C,3489884,0,3.51,-3.61+R*.59,8.73,.17,1.41).rotation.x=R*.39;for(let N=-18;N<=18;N++)o(C,N%2?4544378:5465219,N*.236,3.61,-3.61+R*.59,.108,1.46).rotation.x=1.57+R*.39}o(C,3489884,0,4,-3.61,.18,8.99).rotation.z=1.57;for(let R=-3;R<=3;R++){L(C,R*.68,-2.74,.651,.059,.57,3.05,12862007);for(let N=0;N<5;N++)l(C,16772028,R*.68+.102*Math.sin(N*1.257),3.01+.105*Math.cos(N*1.257),-2.69,.065,.076,.028)}for(let R of[g,m,M,y,b,F,C])i(R),R.position.z=31;let S=u(6),B=u(1);return S.root.position.set(-.27,.4,31-2.93),B.root.position.set(2.08,.55,31+1.39),{closed:m,kitchen:M,frame(R,N){S.root.visible=N.area>=4,B.root.visible=N.decor[4]>=3,S.root.visible&&(d(S,R),S.head.rotation.x-=.17*Math.sin(R*2),S.arms[1].rotation.x=-1+.6*Math.sin(R*3)),B.root.visible&&(d(B,R+1,0,0,1),B.head.rotation.y=.22*Math.sin(R))}}}var ha={desk:{x:-1.56,z:5.86,yaw:-2.82,wait:17},bridge:{x:.29,z:9.13,yaw:1.26,wait:21},tea:{x:2.88,z:1.55,yaw:-2.93,wait:31}},wd=e=>Math.min(1,Math.max(0,e)),Nr=e=>{let t=wd(e);return t*t*(3-2*t)};function To(e,t,i){let r=[ha[e]];for(let[n,s,o,l,h=ha[t].x,c=ha[t].z]of i){let u=r.at(-1);for(let d=1;d<=40;d++){let f=d/40,_=1-f,x=(y,b,F,C)=>_*_*_*y+3*_*_*f*b+3*_*f*f*F+f*f*f*C,g=r.at(-1),m=x(u.x,n,o,h),M=x(u.z,s,l,c);r.push({x:m,z:M,d:(g.d||0)+Math.hypot(m-g.x,M-g.z)})}}let a=r.at(-1).d;return{to:t,length:a,sample(n){let s=r.findIndex(c=>c.d>=n),o=r[s<0?r.length-1:s],l=r[s<0?r.length-2:s-1],h=wd((n-(l.d||0))/(o.d-(l.d||0)));return{x:l.x+(o.x-l.x)*h,z:l.z+(o.z-l.z)*h,yaw:Math.atan2(o.x-l.x,o.z-l.z)}}}}var K1=To("desk","bridge",[[-.2,5.9,0,6.74,.03,7.53],[.04,8,.26,8.58]]),$1=To("bridge","desk",[[.26,8.58,.04,8,.03,7.53],[0,6.74,-.2,5.9]]),em=To("bridge","tea",[[.2,8.43,0,7.34,.42,6.41],[.89,5.34,2.86,5.06,2.88,3.22],[2.89,2.61,2.88,2.02]]),tm=To("tea","desk",[[2.88,2.41,2.84,3.67,1.94,4.56],[.98,5.52,-.14,5.86]]);function im(){let e="desk",t=-10,i=null,r=0,a=0,n=0,s=ha.desk.yaw,o=0;return(l,h)=>{let c=Math.max(0,l-o);o=l,!i&&l-t>=ha[e].wait+a*7%9&&(i=e==="desk"?K1:e==="tea"?tm:h>=2?em:$1,r=l);let u=0,d=ha[e],f=e==="tea"?1:0;if(i){let g=l-r,m=i.length/1.12+.48,M=Math.max(0,g-.85),y=Math.max(0,m-M);u=Math.min(1,M/.48,y/.48);let b=1.12*(M<.48?M*M/.96:y<.48?m-.48-y*y/.96:M-.24);d=i.sample(b),n+=c*6.5*u,f=e==="tea"?1-Nr(g/.7):i.to==="tea"?Nr(1-y/.58):0,M>=m&&(e=i.to,i=null,t=l,a++,d=ha[e])}let _=d.yaw+(i?0:.19*Math.sin(l*.52));s+=Math.atan2(Math.sin(_-s),Math.cos(_-s))*(1-Math.exp(-5*c));let x=.026+.09*Nr((2.28-d.z)/.52)+.194*Nr((1.91-d.z)/.36);return{...d,yaw:s,move:u,sit:f,height:x,footfall:n,stop:i?"walking":e,rest:l-t}}}var rm=`# Exported by sculta-core 0.4
v 0.000000 0.000000 0.000000
v 0.001000 0.000000 0.000000
v 0.000707 0.000707 0.000000
v 0.000000 0.001000 0.000000
v -0.000707 0.000707 0.000000
v -0.001000 0.000000 0.000000
v -0.000707 -0.000707 0.000000
v -0.000000 -0.001000 0.000000
v 0.000707 -0.000707 0.000000
v 1.430000 0.000000 0.000000
v 1.011163 1.011163 0.000000
v 0.000000 1.430000 0.000000
v -1.011163 1.011163 0.000000
v -1.430000 0.000000 0.000000
v -1.011163 -1.011163 0.000000
v -0.000000 -1.430000 0.000000
v 1.011163 -1.011163 0.000000
v 1.490000 0.000000 0.090000
v 1.053589 1.053589 0.090000
v 0.000000 1.490000 0.090000
v -1.053589 1.053589 0.090000
v -1.490000 0.000000 0.090000
v -1.053589 -1.053589 0.090000
v -0.000000 -1.490000 0.090000
v 1.053589 -1.053589 0.090000
v 1.480000 0.000000 0.150000
v 1.046518 1.046518 0.150000
v 0.000000 1.480000 0.150000
v -1.046518 1.046518 0.150000
v -1.480000 0.000000 0.150000
v -1.046518 -1.046518 0.150000
v -0.000000 -1.480000 0.150000
v 1.046518 -1.046518 0.150000
v 1.240000 0.000000 0.180000
v 0.876812 0.876812 0.180000
v 0.000000 1.240000 0.180000
v -0.876812 0.876812 0.180000
v -1.240000 0.000000 0.180000
v -0.876812 -0.876812 0.180000
v -0.000000 -1.240000 0.180000
v 0.876812 -0.876812 0.180000
v 0.890000 0.000000 0.290000
v 0.629325 0.629325 0.290000
v 0.000000 0.890000 0.290000
v -0.629325 0.629325 0.290000
v -0.890000 0.000000 0.290000
v -0.629325 -0.629325 0.290000
v -0.000000 -0.890000 0.290000
v 0.629325 -0.629325 0.290000
v 0.520000 0.000000 0.520000
v 0.367696 0.367696 0.520000
v 0.000000 0.520000 0.520000
v -0.367696 0.367696 0.520000
v -0.520000 0.000000 0.520000
v -0.367696 -0.367696 0.520000
v -0.000000 -0.520000 0.520000
v 0.367696 -0.367696 0.520000
v 0.210000 0.000000 0.820000
v 0.148492 0.148492 0.820000
v 0.000000 0.210000 0.820000
v -0.148492 0.148492 0.820000
v -0.210000 0.000000 0.820000
v -0.148492 -0.148492 0.820000
v -0.000000 -0.210000 0.820000
v 0.148492 -0.148492 0.820000
v 0.150000 0.000000 0.950000
v 0.106066 0.106066 0.950000
v 0.000000 0.150000 0.950000
v -0.106066 0.106066 0.950000
v -0.150000 0.000000 0.950000
v -0.106066 -0.106066 0.950000
v -0.000000 -0.150000 0.950000
v 0.106066 -0.106066 0.950000
v 0.001000 0.000000 0.950000
v 0.000707 0.000707 0.950000
v 0.000000 0.001000 0.950000
v -0.000707 0.000707 0.950000
v -0.001000 0.000000 0.950000
v -0.000707 -0.000707 0.950000
v -0.000000 -0.001000 0.950000
v 0.000707 -0.000707 0.950000
v 0.000000 0.000000 0.950000
f 1 3 2
f 1 4 3
f 1 5 4
f 1 6 5
f 1 7 6
f 1 8 7
f 1 9 8
f 1 2 9
f 2 3 11 10
f 3 4 12 11
f 4 5 13 12
f 5 6 14 13
f 6 7 15 14
f 7 8 16 15
f 8 9 17 16
f 9 2 10 17
f 10 11 19 18
f 11 12 20 19
f 12 13 21 20
f 13 14 22 21
f 14 15 23 22
f 15 16 24 23
f 16 17 25 24
f 17 10 18 25
f 18 19 27 26
f 19 20 28 27
f 20 21 29 28
f 21 22 30 29
f 22 23 31 30
f 23 24 32 31
f 24 25 33 32
f 25 18 26 33
f 26 27 35 34
f 27 28 36 35
f 28 29 37 36
f 29 30 38 37
f 30 31 39 38
f 31 32 40 39
f 32 33 41 40
f 33 26 34 41
f 34 35 43 42
f 35 36 44 43
f 36 37 45 44
f 37 38 46 45
f 38 39 47 46
f 39 40 48 47
f 40 41 49 48
f 41 34 42 49
f 42 43 51 50
f 43 44 52 51
f 44 45 53 52
f 45 46 54 53
f 46 47 55 54
f 47 48 56 55
f 48 49 57 56
f 49 42 50 57
f 50 51 59 58
f 51 52 60 59
f 52 53 61 60
f 53 54 62 61
f 54 55 63 62
f 55 56 64 63
f 56 57 65 64
f 57 50 58 65
f 58 59 67 66
f 59 60 68 67
f 60 61 69 68
f 61 62 70 69
f 62 63 71 70
f 63 64 72 71
f 64 65 73 72
f 65 58 66 73
f 66 67 75 74
f 67 68 76 75
f 68 69 77 76
f 69 70 78 77
f 70 71 79 78
f 71 72 80 79
f 72 73 81 80
f 73 66 74 81
f 74 75 82
f 75 76 82
f 76 77 82
f 77 78 82
f 78 79 82
f 79 80 82
f 80 81 82
f 81 74 82
`,Td=`# Exported by sculta-core 0.4
v 0.000000 0.000000 0.000000
v 0.001000 0.000000 0.000000
v 0.000981 0.000195 0.000000
v 0.000924 0.000383 0.000000
v 0.000831 0.000556 0.000000
v 0.000707 0.000707 0.000000
v 0.000556 0.000831 0.000000
v 0.000383 0.000924 0.000000
v 0.000195 0.000981 0.000000
v 0.000000 0.001000 0.000000
v -0.000195 0.000981 0.000000
v -0.000383 0.000924 0.000000
v -0.000556 0.000831 0.000000
v -0.000707 0.000707 0.000000
v -0.000831 0.000556 0.000000
v -0.000924 0.000383 0.000000
v -0.000981 0.000195 0.000000
v -0.001000 0.000000 0.000000
v -0.000981 -0.000195 0.000000
v -0.000924 -0.000383 0.000000
v -0.000831 -0.000556 0.000000
v -0.000707 -0.000707 0.000000
v -0.000556 -0.000831 0.000000
v -0.000383 -0.000924 0.000000
v -0.000195 -0.000981 0.000000
v -0.000000 -0.001000 0.000000
v 0.000195 -0.000981 0.000000
v 0.000383 -0.000924 0.000000
v 0.000556 -0.000831 0.000000
v 0.000707 -0.000707 0.000000
v 0.000831 -0.000556 0.000000
v 0.000924 -0.000383 0.000000
v 0.000981 -0.000195 0.000000
v 0.140000 0.000000 0.000000
v 0.137310 0.027313 0.000000
v 0.129343 0.053576 0.000000
v 0.116406 0.077780 0.000000
v 0.098995 0.098995 0.000000
v 0.077780 0.116406 0.000000
v 0.053576 0.129343 0.000000
v 0.027313 0.137310 0.000000
v 0.000000 0.140000 0.000000
v -0.027313 0.137310 0.000000
v -0.053576 0.129343 0.000000
v -0.077780 0.116406 0.000000
v -0.098995 0.098995 0.000000
v -0.116406 0.077780 0.000000
v -0.129343 0.053576 0.000000
v -0.137310 0.027313 0.000000
v -0.140000 0.000000 0.000000
v -0.137310 -0.027313 0.000000
v -0.129343 -0.053576 0.000000
v -0.116406 -0.077780 0.000000
v -0.098995 -0.098995 0.000000
v -0.077780 -0.116406 0.000000
v -0.053576 -0.129343 0.000000
v -0.027313 -0.137310 0.000000
v -0.000000 -0.140000 0.000000
v 0.027313 -0.137310 0.000000
v 0.053576 -0.129343 0.000000
v 0.077780 -0.116406 0.000000
v 0.098995 -0.098995 0.000000
v 0.116406 -0.077780 0.000000
v 0.129343 -0.053576 0.000000
v 0.137310 -0.027313 0.000000
v 0.150000 0.000000 0.030000
v 0.147118 0.029264 0.030000
v 0.138582 0.057403 0.030000
v 0.124720 0.083336 0.030000
v 0.106066 0.106066 0.030000
v 0.083336 0.124720 0.030000
v 0.057403 0.138582 0.030000
v 0.029264 0.147118 0.030000
v 0.000000 0.150000 0.030000
v -0.029264 0.147118 0.030000
v -0.057403 0.138582 0.030000
v -0.083336 0.124720 0.030000
v -0.106066 0.106066 0.030000
v -0.124720 0.083336 0.030000
v -0.138582 0.057403 0.030000
v -0.147118 0.029264 0.030000
v -0.150000 0.000000 0.030000
v -0.147118 -0.029264 0.030000
v -0.138582 -0.057403 0.030000
v -0.124720 -0.083336 0.030000
v -0.106066 -0.106066 0.030000
v -0.083336 -0.124720 0.030000
v -0.057403 -0.138582 0.030000
v -0.029264 -0.147118 0.030000
v -0.000000 -0.150000 0.030000
v 0.029264 -0.147118 0.030000
v 0.057403 -0.138582 0.030000
v 0.083336 -0.124720 0.030000
v 0.106066 -0.106066 0.030000
v 0.124720 -0.083336 0.030000
v 0.138582 -0.057403 0.030000
v 0.147118 -0.029264 0.030000
v 0.220000 0.000000 0.060000
v 0.215773 0.042920 0.060000
v 0.203253 0.084190 0.060000
v 0.182923 0.122225 0.060000
v 0.155563 0.155563 0.060000
v 0.122225 0.182923 0.060000
v 0.084190 0.203253 0.060000
v 0.042920 0.215773 0.060000
v 0.000000 0.220000 0.060000
v -0.042920 0.215773 0.060000
v -0.084190 0.203253 0.060000
v -0.122225 0.182923 0.060000
v -0.155563 0.155563 0.060000
v -0.182923 0.122225 0.060000
v -0.203253 0.084190 0.060000
v -0.215773 0.042920 0.060000
v -0.220000 0.000000 0.060000
v -0.215773 -0.042920 0.060000
v -0.203253 -0.084190 0.060000
v -0.182923 -0.122225 0.060000
v -0.155563 -0.155563 0.060000
v -0.122225 -0.182923 0.060000
v -0.084190 -0.203253 0.060000
v -0.042920 -0.215773 0.060000
v -0.000000 -0.220000 0.060000
v 0.042920 -0.215773 0.060000
v 0.084190 -0.203253 0.060000
v 0.122225 -0.182923 0.060000
v 0.155563 -0.155563 0.060000
v 0.182923 -0.122225 0.060000
v 0.203253 -0.084190 0.060000
v 0.215773 -0.042920 0.060000
v 0.280000 0.000000 0.130000
v 0.274620 0.054625 0.130000
v 0.258686 0.107151 0.130000
v 0.232811 0.155560 0.130000
v 0.197990 0.197990 0.130000
v 0.155560 0.232811 0.130000
v 0.107151 0.258686 0.130000
v 0.054625 0.274620 0.130000
v 0.000000 0.280000 0.130000
v -0.054625 0.274620 0.130000
v -0.107151 0.258686 0.130000
v -0.155560 0.232811 0.130000
v -0.197990 0.197990 0.130000
v -0.232811 0.155560 0.130000
v -0.258686 0.107151 0.130000
v -0.274620 0.054625 0.130000
v -0.280000 0.000000 0.130000
v -0.274620 -0.054625 0.130000
v -0.258686 -0.107151 0.130000
v -0.232811 -0.155560 0.130000
v -0.197990 -0.197990 0.130000
v -0.155560 -0.232811 0.130000
v -0.107151 -0.258686 0.130000
v -0.054625 -0.274620 0.130000
v -0.000000 -0.280000 0.130000
v 0.054625 -0.274620 0.130000
v 0.107151 -0.258686 0.130000
v 0.155560 -0.232811 0.130000
v 0.197990 -0.197990 0.130000
v 0.232811 -0.155560 0.130000
v 0.258686 -0.107151 0.130000
v 0.274620 -0.054625 0.130000
v 0.290000 0.000000 0.220000
v 0.284428 0.056576 0.220000
v 0.267925 0.110978 0.220000
v 0.241126 0.161115 0.220000
v 0.205061 0.205061 0.220000
v 0.161115 0.241126 0.220000
v 0.110978 0.267925 0.220000
v 0.056576 0.284428 0.220000
v 0.000000 0.290000 0.220000
v -0.056576 0.284428 0.220000
v -0.110978 0.267925 0.220000
v -0.161115 0.241126 0.220000
v -0.205061 0.205061 0.220000
v -0.241126 0.161115 0.220000
v -0.267925 0.110978 0.220000
v -0.284428 0.056576 0.220000
v -0.290000 0.000000 0.220000
v -0.284428 -0.056576 0.220000
v -0.267925 -0.110978 0.220000
v -0.241126 -0.161115 0.220000
v -0.205061 -0.205061 0.220000
v -0.161115 -0.241126 0.220000
v -0.110978 -0.267925 0.220000
v -0.056576 -0.284428 0.220000
v -0.000000 -0.290000 0.220000
v 0.056576 -0.284428 0.220000
v 0.110978 -0.267925 0.220000
v 0.161115 -0.241126 0.220000
v 0.205061 -0.205061 0.220000
v 0.241126 -0.161115 0.220000
v 0.267925 -0.110978 0.220000
v 0.284428 -0.056576 0.220000
v 0.260000 0.000000 0.300000
v 0.255004 0.050723 0.300000
v 0.240209 0.099498 0.300000
v 0.216182 0.144448 0.300000
v 0.183848 0.183848 0.300000
v 0.144448 0.216182 0.300000
v 0.099498 0.240209 0.300000
v 0.050723 0.255004 0.300000
v 0.000000 0.260000 0.300000
v -0.050723 0.255004 0.300000
v -0.099498 0.240209 0.300000
v -0.144448 0.216182 0.300000
v -0.183848 0.183848 0.300000
v -0.216182 0.144448 0.300000
v -0.240209 0.099498 0.300000
v -0.255004 0.050723 0.300000
v -0.260000 0.000000 0.300000
v -0.255004 -0.050723 0.300000
v -0.240209 -0.099498 0.300000
v -0.216182 -0.144448 0.300000
v -0.183848 -0.183848 0.300000
v -0.144448 -0.216182 0.300000
v -0.099498 -0.240209 0.300000
v -0.050723 -0.255004 0.300000
v -0.000000 -0.260000 0.300000
v 0.050723 -0.255004 0.300000
v 0.099498 -0.240209 0.300000
v 0.144448 -0.216182 0.300000
v 0.183848 -0.183848 0.300000
v 0.216182 -0.144448 0.300000
v 0.240209 -0.099498 0.300000
v 0.255004 -0.050723 0.300000
v 0.180000 0.000000 0.350000
v 0.176541 0.035116 0.350000
v 0.166298 0.068883 0.350000
v 0.149665 0.100003 0.350000
v 0.127279 0.127279 0.350000
v 0.100003 0.149665 0.350000
v 0.068883 0.166298 0.350000
v 0.035116 0.176541 0.350000
v 0.000000 0.180000 0.350000
v -0.035116 0.176541 0.350000
v -0.068883 0.166298 0.350000
v -0.100003 0.149665 0.350000
v -0.127279 0.127279 0.350000
v -0.149665 0.100003 0.350000
v -0.166298 0.068883 0.350000
v -0.176541 0.035116 0.350000
v -0.180000 0.000000 0.350000
v -0.176541 -0.035116 0.350000
v -0.166298 -0.068883 0.350000
v -0.149665 -0.100003 0.350000
v -0.127279 -0.127279 0.350000
v -0.100003 -0.149665 0.350000
v -0.068883 -0.166298 0.350000
v -0.035116 -0.176541 0.350000
v -0.000000 -0.180000 0.350000
v 0.035116 -0.176541 0.350000
v 0.068883 -0.166298 0.350000
v 0.100003 -0.149665 0.350000
v 0.127279 -0.127279 0.350000
v 0.149665 -0.100003 0.350000
v 0.166298 -0.068883 0.350000
v 0.176541 -0.035116 0.350000
v 0.180000 0.000000 0.380000
v 0.176541 0.035116 0.380000
v 0.166298 0.068883 0.380000
v 0.149665 0.100003 0.380000
v 0.127279 0.127279 0.380000
v 0.100003 0.149665 0.380000
v 0.068883 0.166298 0.380000
v 0.035116 0.176541 0.380000
v 0.000000 0.180000 0.380000
v -0.035116 0.176541 0.380000
v -0.068883 0.166298 0.380000
v -0.100003 0.149665 0.380000
v -0.127279 0.127279 0.380000
v -0.149665 0.100003 0.380000
v -0.166298 0.068883 0.380000
v -0.176541 0.035116 0.380000
v -0.180000 0.000000 0.380000
v -0.176541 -0.035116 0.380000
v -0.166298 -0.068883 0.380000
v -0.149665 -0.100003 0.380000
v -0.127279 -0.127279 0.380000
v -0.100003 -0.149665 0.380000
v -0.068883 -0.166298 0.380000
v -0.035116 -0.176541 0.380000
v -0.000000 -0.180000 0.380000
v 0.035116 -0.176541 0.380000
v 0.068883 -0.166298 0.380000
v 0.100003 -0.149665 0.380000
v 0.127279 -0.127279 0.380000
v 0.149665 -0.100003 0.380000
v 0.166298 -0.068883 0.380000
v 0.176541 -0.035116 0.380000
v 0.001000 0.000000 0.380000
v 0.000981 0.000195 0.380000
v 0.000924 0.000383 0.380000
v 0.000831 0.000556 0.380000
v 0.000707 0.000707 0.380000
v 0.000556 0.000831 0.380000
v 0.000383 0.000924 0.380000
v 0.000195 0.000981 0.380000
v 0.000000 0.001000 0.380000
v -0.000195 0.000981 0.380000
v -0.000383 0.000924 0.380000
v -0.000556 0.000831 0.380000
v -0.000707 0.000707 0.380000
v -0.000831 0.000556 0.380000
v -0.000924 0.000383 0.380000
v -0.000981 0.000195 0.380000
v -0.001000 0.000000 0.380000
v -0.000981 -0.000195 0.380000
v -0.000924 -0.000383 0.380000
v -0.000831 -0.000556 0.380000
v -0.000707 -0.000707 0.380000
v -0.000556 -0.000831 0.380000
v -0.000383 -0.000924 0.380000
v -0.000195 -0.000981 0.380000
v -0.000000 -0.001000 0.380000
v 0.000195 -0.000981 0.380000
v 0.000383 -0.000924 0.380000
v 0.000556 -0.000831 0.380000
v 0.000707 -0.000707 0.380000
v 0.000831 -0.000556 0.380000
v 0.000924 -0.000383 0.380000
v 0.000981 -0.000195 0.380000
v 0.000000 0.000000 0.380000
f 1 3 2
f 1 4 3
f 1 5 4
f 1 6 5
f 1 7 6
f 1 8 7
f 1 9 8
f 1 10 9
f 1 11 10
f 1 12 11
f 1 13 12
f 1 14 13
f 1 15 14
f 1 16 15
f 1 17 16
f 1 18 17
f 1 19 18
f 1 20 19
f 1 21 20
f 1 22 21
f 1 23 22
f 1 24 23
f 1 25 24
f 1 26 25
f 1 27 26
f 1 28 27
f 1 29 28
f 1 30 29
f 1 31 30
f 1 32 31
f 1 33 32
f 1 2 33
f 2 3 35 34
f 3 4 36 35
f 4 5 37 36
f 5 6 38 37
f 6 7 39 38
f 7 8 40 39
f 8 9 41 40
f 9 10 42 41
f 10 11 43 42
f 11 12 44 43
f 12 13 45 44
f 13 14 46 45
f 14 15 47 46
f 15 16 48 47
f 16 17 49 48
f 17 18 50 49
f 18 19 51 50
f 19 20 52 51
f 20 21 53 52
f 21 22 54 53
f 22 23 55 54
f 23 24 56 55
f 24 25 57 56
f 25 26 58 57
f 26 27 59 58
f 27 28 60 59
f 28 29 61 60
f 29 30 62 61
f 30 31 63 62
f 31 32 64 63
f 32 33 65 64
f 33 2 34 65
f 34 35 67 66
f 35 36 68 67
f 36 37 69 68
f 37 38 70 69
f 38 39 71 70
f 39 40 72 71
f 40 41 73 72
f 41 42 74 73
f 42 43 75 74
f 43 44 76 75
f 44 45 77 76
f 45 46 78 77
f 46 47 79 78
f 47 48 80 79
f 48 49 81 80
f 49 50 82 81
f 50 51 83 82
f 51 52 84 83
f 52 53 85 84
f 53 54 86 85
f 54 55 87 86
f 55 56 88 87
f 56 57 89 88
f 57 58 90 89
f 58 59 91 90
f 59 60 92 91
f 60 61 93 92
f 61 62 94 93
f 62 63 95 94
f 63 64 96 95
f 64 65 97 96
f 65 34 66 97
f 66 67 99 98
f 67 68 100 99
f 68 69 101 100
f 69 70 102 101
f 70 71 103 102
f 71 72 104 103
f 72 73 105 104
f 73 74 106 105
f 74 75 107 106
f 75 76 108 107
f 76 77 109 108
f 77 78 110 109
f 78 79 111 110
f 79 80 112 111
f 80 81 113 112
f 81 82 114 113
f 82 83 115 114
f 83 84 116 115
f 84 85 117 116
f 85 86 118 117
f 86 87 119 118
f 87 88 120 119
f 88 89 121 120
f 89 90 122 121
f 90 91 123 122
f 91 92 124 123
f 92 93 125 124
f 93 94 126 125
f 94 95 127 126
f 95 96 128 127
f 96 97 129 128
f 97 66 98 129
f 98 99 131 130
f 99 100 132 131
f 100 101 133 132
f 101 102 134 133
f 102 103 135 134
f 103 104 136 135
f 104 105 137 136
f 105 106 138 137
f 106 107 139 138
f 107 108 140 139
f 108 109 141 140
f 109 110 142 141
f 110 111 143 142
f 111 112 144 143
f 112 113 145 144
f 113 114 146 145
f 114 115 147 146
f 115 116 148 147
f 116 117 149 148
f 117 118 150 149
f 118 119 151 150
f 119 120 152 151
f 120 121 153 152
f 121 122 154 153
f 122 123 155 154
f 123 124 156 155
f 124 125 157 156
f 125 126 158 157
f 126 127 159 158
f 127 128 160 159
f 128 129 161 160
f 129 98 130 161
f 130 131 163 162
f 131 132 164 163
f 132 133 165 164
f 133 134 166 165
f 134 135 167 166
f 135 136 168 167
f 136 137 169 168
f 137 138 170 169
f 138 139 171 170
f 139 140 172 171
f 140 141 173 172
f 141 142 174 173
f 142 143 175 174
f 143 144 176 175
f 144 145 177 176
f 145 146 178 177
f 146 147 179 178
f 147 148 180 179
f 148 149 181 180
f 149 150 182 181
f 150 151 183 182
f 151 152 184 183
f 152 153 185 184
f 153 154 186 185
f 154 155 187 186
f 155 156 188 187
f 156 157 189 188
f 157 158 190 189
f 158 159 191 190
f 159 160 192 191
f 160 161 193 192
f 161 130 162 193
f 162 163 195 194
f 163 164 196 195
f 164 165 197 196
f 165 166 198 197
f 166 167 199 198
f 167 168 200 199
f 168 169 201 200
f 169 170 202 201
f 170 171 203 202
f 171 172 204 203
f 172 173 205 204
f 173 174 206 205
f 174 175 207 206
f 175 176 208 207
f 176 177 209 208
f 177 178 210 209
f 178 179 211 210
f 179 180 212 211
f 180 181 213 212
f 181 182 214 213
f 182 183 215 214
f 183 184 216 215
f 184 185 217 216
f 185 186 218 217
f 186 187 219 218
f 187 188 220 219
f 188 189 221 220
f 189 190 222 221
f 190 191 223 222
f 191 192 224 223
f 192 193 225 224
f 193 162 194 225
f 194 195 227 226
f 195 196 228 227
f 196 197 229 228
f 197 198 230 229
f 198 199 231 230
f 199 200 232 231
f 200 201 233 232
f 201 202 234 233
f 202 203 235 234
f 203 204 236 235
f 204 205 237 236
f 205 206 238 237
f 206 207 239 238
f 207 208 240 239
f 208 209 241 240
f 209 210 242 241
f 210 211 243 242
f 211 212 244 243
f 212 213 245 244
f 213 214 246 245
f 214 215 247 246
f 215 216 248 247
f 216 217 249 248
f 217 218 250 249
f 218 219 251 250
f 219 220 252 251
f 220 221 253 252
f 221 222 254 253
f 222 223 255 254
f 223 224 256 255
f 224 225 257 256
f 225 194 226 257
f 226 227 259 258
f 227 228 260 259
f 228 229 261 260
f 229 230 262 261
f 230 231 263 262
f 231 232 264 263
f 232 233 265 264
f 233 234 266 265
f 234 235 267 266
f 235 236 268 267
f 236 237 269 268
f 237 238 270 269
f 238 239 271 270
f 239 240 272 271
f 240 241 273 272
f 241 242 274 273
f 242 243 275 274
f 243 244 276 275
f 244 245 277 276
f 245 246 278 277
f 246 247 279 278
f 247 248 280 279
f 248 249 281 280
f 249 250 282 281
f 250 251 283 282
f 251 252 284 283
f 252 253 285 284
f 253 254 286 285
f 254 255 287 286
f 255 256 288 287
f 256 257 289 288
f 257 226 258 289
f 258 259 291 290
f 259 260 292 291
f 260 261 293 292
f 261 262 294 293
f 262 263 295 294
f 263 264 296 295
f 264 265 297 296
f 265 266 298 297
f 266 267 299 298
f 267 268 300 299
f 268 269 301 300
f 269 270 302 301
f 270 271 303 302
f 271 272 304 303
f 272 273 305 304
f 273 274 306 305
f 274 275 307 306
f 275 276 308 307
f 276 277 309 308
f 277 278 310 309
f 278 279 311 310
f 279 280 312 311
f 280 281 313 312
f 281 282 314 313
f 282 283 315 314
f 283 284 316 315
f 284 285 317 316
f 285 286 318 317
f 286 287 319 318
f 287 288 320 319
f 288 289 321 320
f 289 258 290 321
f 290 291 322
f 291 292 322
f 292 293 322
f 293 294 322
f 294 295 322
f 295 296 322
f 296 297 322
f 297 298 322
f 298 299 322
f 299 300 322
f 300 301 322
f 301 302 322
f 302 303 322
f 303 304 322
f 304 305 322
f 305 306 322
f 306 307 322
f 307 308 322
f 308 309 322
f 309 310 322
f 310 311 322
f 311 312 322
f 312 313 322
f 313 314 322
f 314 315 322
f 315 316 322
f 316 317 322
f 317 318 322
f 318 319 322
f 319 320 322
f 320 321 322
f 321 290 322
`,Ed=`# Exported by sculta-core 0.4
v 0.000000 0.000000 0.000000
v 0.001000 0.000000 0.000000
v 0.000707 0.000707 0.000000
v 0.000000 0.001000 0.000000
v -0.000707 0.000707 0.000000
v -0.001000 0.000000 0.000000
v -0.000707 -0.000707 0.000000
v -0.000000 -0.001000 0.000000
v 0.000707 -0.000707 0.000000
v 0.330000 0.000000 0.000000
v 0.233345 0.233345 0.000000
v 0.000000 0.330000 0.000000
v -0.233345 0.233345 0.000000
v -0.330000 0.000000 0.000000
v -0.233345 -0.233345 0.000000
v -0.000000 -0.330000 0.000000
v 0.233345 -0.233345 0.000000
v 0.340000 0.000000 0.070000
v 0.240416 0.240416 0.070000
v 0.000000 0.340000 0.070000
v -0.240416 0.240416 0.070000
v -0.340000 0.000000 0.070000
v -0.240416 -0.240416 0.070000
v -0.000000 -0.340000 0.070000
v 0.240416 -0.240416 0.070000
v 0.290000 0.000000 0.100000
v 0.205061 0.205061 0.100000
v 0.000000 0.290000 0.100000
v -0.205061 0.205061 0.100000
v -0.290000 0.000000 0.100000
v -0.205061 -0.205061 0.100000
v -0.000000 -0.290000 0.100000
v 0.205061 -0.205061 0.100000
v 0.280000 0.000000 0.180000
v 0.197990 0.197990 0.180000
v 0.000000 0.280000 0.180000
v -0.197990 0.197990 0.180000
v -0.280000 0.000000 0.180000
v -0.197990 -0.197990 0.180000
v -0.000000 -0.280000 0.180000
v 0.197990 -0.197990 0.180000
v 0.170000 0.000000 0.220000
v 0.120208 0.120208 0.220000
v 0.000000 0.170000 0.220000
v -0.120208 0.120208 0.220000
v -0.170000 0.000000 0.220000
v -0.120208 -0.120208 0.220000
v -0.000000 -0.170000 0.220000
v 0.120208 -0.120208 0.220000
v 0.120000 0.000000 0.290000
v 0.084853 0.084853 0.290000
v 0.000000 0.120000 0.290000
v -0.084853 0.084853 0.290000
v -0.120000 0.000000 0.290000
v -0.084853 -0.084853 0.290000
v -0.000000 -0.120000 0.290000
v 0.084853 -0.084853 0.290000
v 0.110000 0.000000 0.630000
v 0.077782 0.077782 0.630000
v 0.000000 0.110000 0.630000
v -0.077782 0.077782 0.630000
v -0.110000 0.000000 0.630000
v -0.077782 -0.077782 0.630000
v -0.000000 -0.110000 0.630000
v 0.077782 -0.077782 0.630000
v 0.180000 0.000000 0.720000
v 0.127279 0.127279 0.720000
v 0.000000 0.180000 0.720000
v -0.127279 0.127279 0.720000
v -0.180000 0.000000 0.720000
v -0.127279 -0.127279 0.720000
v -0.000000 -0.180000 0.720000
v 0.127279 -0.127279 0.720000
v 0.260000 0.000000 0.750000
v 0.183848 0.183848 0.750000
v 0.000000 0.260000 0.750000
v -0.183848 0.183848 0.750000
v -0.260000 0.000000 0.750000
v -0.183848 -0.183848 0.750000
v -0.000000 -0.260000 0.750000
v 0.183848 -0.183848 0.750000
v 0.280000 0.000000 0.840000
v 0.197990 0.197990 0.840000
v 0.000000 0.280000 0.840000
v -0.197990 0.197990 0.840000
v -0.280000 0.000000 0.840000
v -0.197990 -0.197990 0.840000
v -0.000000 -0.280000 0.840000
v 0.197990 -0.197990 0.840000
v 0.310000 0.000000 0.870000
v 0.219203 0.219203 0.870000
v 0.000000 0.310000 0.870000
v -0.219203 0.219203 0.870000
v -0.310000 0.000000 0.870000
v -0.219203 -0.219203 0.870000
v -0.000000 -0.310000 0.870000
v 0.219203 -0.219203 0.870000
v 0.310000 0.000000 0.930000
v 0.219203 0.219203 0.930000
v 0.000000 0.310000 0.930000
v -0.219203 0.219203 0.930000
v -0.310000 0.000000 0.930000
v -0.219203 -0.219203 0.930000
v -0.000000 -0.310000 0.930000
v 0.219203 -0.219203 0.930000
v 0.001000 0.000000 0.930000
v 0.000707 0.000707 0.930000
v 0.000000 0.001000 0.930000
v -0.000707 0.000707 0.930000
v -0.001000 0.000000 0.930000
v -0.000707 -0.000707 0.930000
v -0.000000 -0.001000 0.930000
v 0.000707 -0.000707 0.930000
v 0.000000 0.000000 0.930000
f 1 3 2
f 1 4 3
f 1 5 4
f 1 6 5
f 1 7 6
f 1 8 7
f 1 9 8
f 1 2 9
f 2 3 11 10
f 3 4 12 11
f 4 5 13 12
f 5 6 14 13
f 6 7 15 14
f 7 8 16 15
f 8 9 17 16
f 9 2 10 17
f 10 11 19 18
f 11 12 20 19
f 12 13 21 20
f 13 14 22 21
f 14 15 23 22
f 15 16 24 23
f 16 17 25 24
f 17 10 18 25
f 18 19 27 26
f 19 20 28 27
f 20 21 29 28
f 21 22 30 29
f 22 23 31 30
f 23 24 32 31
f 24 25 33 32
f 25 18 26 33
f 26 27 35 34
f 27 28 36 35
f 28 29 37 36
f 29 30 38 37
f 30 31 39 38
f 31 32 40 39
f 32 33 41 40
f 33 26 34 41
f 34 35 43 42
f 35 36 44 43
f 36 37 45 44
f 37 38 46 45
f 38 39 47 46
f 39 40 48 47
f 40 41 49 48
f 41 34 42 49
f 42 43 51 50
f 43 44 52 51
f 44 45 53 52
f 45 46 54 53
f 46 47 55 54
f 47 48 56 55
f 48 49 57 56
f 49 42 50 57
f 50 51 59 58
f 51 52 60 59
f 52 53 61 60
f 53 54 62 61
f 54 55 63 62
f 55 56 64 63
f 56 57 65 64
f 57 50 58 65
f 58 59 67 66
f 59 60 68 67
f 60 61 69 68
f 61 62 70 69
f 62 63 71 70
f 63 64 72 71
f 64 65 73 72
f 65 58 66 73
f 66 67 75 74
f 67 68 76 75
f 68 69 77 76
f 69 70 78 77
f 70 71 79 78
f 71 72 80 79
f 72 73 81 80
f 73 66 74 81
f 74 75 83 82
f 75 76 84 83
f 76 77 85 84
f 77 78 86 85
f 78 79 87 86
f 79 80 88 87
f 80 81 89 88
f 81 74 82 89
f 82 83 91 90
f 83 84 92 91
f 84 85 93 92
f 85 86 94 93
f 86 87 95 94
f 87 88 96 95
f 88 89 97 96
f 89 82 90 97
f 90 91 99 98
f 91 92 100 99
f 92 93 101 100
f 93 94 102 101
f 94 95 103 102
f 95 96 104 103
f 96 97 105 104
f 97 90 98 105
f 98 99 107 106
f 99 100 108 107
f 100 101 109 108
f 101 102 110 109
f 102 103 111 110
f 103 104 112 111
f 104 105 113 112
f 105 98 106 113
f 106 107 114
f 107 108 114
f 108 109 114
f 109 110 114
f 110 111 114
f 111 112 114
f 112 113 114
f 113 106 114
`,Ad=`# Exported by sculta-core 0.4
v 0.000000 0.000000 0.000000
v 0.001000 0.000000 0.000000
v 0.000707 0.000707 0.000000
v 0.000000 0.001000 0.000000
v -0.000707 0.000707 0.000000
v -0.001000 0.000000 0.000000
v -0.000707 -0.000707 0.000000
v -0.000000 -0.001000 0.000000
v 0.000707 -0.000707 0.000000
v 0.430000 0.000000 0.000000
v 0.304056 0.304056 0.000000
v 0.000000 0.430000 0.000000
v -0.304056 0.304056 0.000000
v -0.430000 0.000000 0.000000
v -0.304056 -0.304056 0.000000
v -0.000000 -0.430000 0.000000
v 0.304056 -0.304056 0.000000
v 0.470000 0.000000 0.070000
v 0.332340 0.332340 0.070000
v 0.000000 0.470000 0.070000
v -0.332340 0.332340 0.070000
v -0.470000 0.000000 0.070000
v -0.332340 -0.332340 0.070000
v -0.000000 -0.470000 0.070000
v 0.332340 -0.332340 0.070000
v 0.360000 0.000000 0.100000
v 0.254558 0.254558 0.100000
v 0.000000 0.360000 0.100000
v -0.254558 0.254558 0.100000
v -0.360000 0.000000 0.100000
v -0.254558 -0.254558 0.100000
v -0.000000 -0.360000 0.100000
v 0.254558 -0.254558 0.100000
v 0.170000 0.000000 0.220000
v 0.120208 0.120208 0.220000
v 0.000000 0.170000 0.220000
v -0.120208 0.120208 0.220000
v -0.170000 0.000000 0.220000
v -0.120208 -0.120208 0.220000
v -0.000000 -0.170000 0.220000
v 0.120208 -0.120208 0.220000
v 0.090000 0.000000 0.290000
v 0.063640 0.063640 0.290000
v 0.000000 0.090000 0.290000
v -0.063640 0.063640 0.290000
v -0.090000 0.000000 0.290000
v -0.063640 -0.063640 0.290000
v -0.000000 -0.090000 0.290000
v 0.063640 -0.063640 0.290000
v 0.140000 0.000000 0.340000
v 0.098995 0.098995 0.340000
v 0.000000 0.140000 0.340000
v -0.098995 0.098995 0.340000
v -0.140000 0.000000 0.340000
v -0.098995 -0.098995 0.340000
v -0.000000 -0.140000 0.340000
v 0.098995 -0.098995 0.340000
v 0.140000 0.000000 0.380000
v 0.098995 0.098995 0.380000
v 0.000000 0.140000 0.380000
v -0.098995 0.098995 0.380000
v -0.140000 0.000000 0.380000
v -0.098995 -0.098995 0.380000
v -0.000000 -0.140000 0.380000
v 0.098995 -0.098995 0.380000
v 0.080000 0.000000 0.420000
v 0.056569 0.056569 0.420000
v 0.000000 0.080000 0.420000
v -0.056569 0.056569 0.420000
v -0.080000 0.000000 0.420000
v -0.056569 -0.056569 0.420000
v -0.000000 -0.080000 0.420000
v 0.056569 -0.056569 0.420000
v 0.110000 0.000000 0.470000
v 0.077782 0.077782 0.470000
v 0.000000 0.110000 0.470000
v -0.077782 0.077782 0.470000
v -0.110000 0.000000 0.470000
v -0.077782 -0.077782 0.470000
v -0.000000 -0.110000 0.470000
v 0.077782 -0.077782 0.470000
v 0.090000 0.000000 0.560000
v 0.063640 0.063640 0.560000
v 0.000000 0.090000 0.560000
v -0.063640 0.063640 0.560000
v -0.090000 0.000000 0.560000
v -0.063640 -0.063640 0.560000
v -0.000000 -0.090000 0.560000
v 0.063640 -0.063640 0.560000
v 0.001000 0.000000 0.640000
v 0.000707 0.000707 0.640000
v 0.000000 0.001000 0.640000
v -0.000707 0.000707 0.640000
v -0.001000 0.000000 0.640000
v -0.000707 -0.000707 0.640000
v -0.000000 -0.001000 0.640000
v 0.000707 -0.000707 0.640000
v 0.000000 0.000000 0.640000
f 1 3 2
f 1 4 3
f 1 5 4
f 1 6 5
f 1 7 6
f 1 8 7
f 1 9 8
f 1 2 9
f 2 3 11 10
f 3 4 12 11
f 4 5 13 12
f 5 6 14 13
f 6 7 15 14
f 7 8 16 15
f 8 9 17 16
f 9 2 10 17
f 10 11 19 18
f 11 12 20 19
f 12 13 21 20
f 13 14 22 21
f 14 15 23 22
f 15 16 24 23
f 16 17 25 24
f 17 10 18 25
f 18 19 27 26
f 19 20 28 27
f 20 21 29 28
f 21 22 30 29
f 22 23 31 30
f 23 24 32 31
f 24 25 33 32
f 25 18 26 33
f 26 27 35 34
f 27 28 36 35
f 28 29 37 36
f 29 30 38 37
f 30 31 39 38
f 31 32 40 39
f 32 33 41 40
f 33 26 34 41
f 34 35 43 42
f 35 36 44 43
f 36 37 45 44
f 37 38 46 45
f 38 39 47 46
f 39 40 48 47
f 40 41 49 48
f 41 34 42 49
f 42 43 51 50
f 43 44 52 51
f 44 45 53 52
f 45 46 54 53
f 46 47 55 54
f 47 48 56 55
f 48 49 57 56
f 49 42 50 57
f 50 51 59 58
f 51 52 60 59
f 52 53 61 60
f 53 54 62 61
f 54 55 63 62
f 55 56 64 63
f 56 57 65 64
f 57 50 58 65
f 58 59 67 66
f 59 60 68 67
f 60 61 69 68
f 61 62 70 69
f 62 63 71 70
f 63 64 72 71
f 64 65 73 72
f 65 58 66 73
f 66 67 75 74
f 67 68 76 75
f 68 69 77 76
f 69 70 78 77
f 70 71 79 78
f 71 72 80 79
f 72 73 81 80
f 73 66 74 81
f 74 75 83 82
f 75 76 84 83
f 76 77 85 84
f 77 78 86 85
f 78 79 87 86
f 79 80 88 87
f 80 81 89 88
f 81 74 82 89
f 82 83 91 90
f 83 84 92 91
f 84 85 93 92
f 85 86 94 93
f 86 87 95 94
f 87 88 96 95
f 88 89 97 96
f 89 82 90 97
f 90 91 98
f 91 92 98
f 92 93 98
f 93 94 98
f 94 95 98
f 95 96 98
f 96 97 98
f 97 90 98
`,Cd=`# Exported by sculta-core 0.4
v 0.000000 0.000000 0.000000
v 0.001000 0.000000 0.000000
v 0.000966 0.000259 0.000000
v 0.000866 0.000500 0.000000
v 0.000707 0.000707 0.000000
v 0.000500 0.000866 0.000000
v 0.000259 0.000966 0.000000
v 0.000000 0.001000 0.000000
v -0.000259 0.000966 0.000000
v -0.000500 0.000866 0.000000
v -0.000707 0.000707 0.000000
v -0.000866 0.000500 0.000000
v -0.000966 0.000259 0.000000
v -0.001000 0.000000 0.000000
v -0.000966 -0.000259 0.000000
v -0.000866 -0.000500 0.000000
v -0.000707 -0.000707 0.000000
v -0.000500 -0.000866 0.000000
v -0.000259 -0.000966 0.000000
v -0.000000 -0.001000 0.000000
v 0.000259 -0.000966 0.000000
v 0.000500 -0.000866 0.000000
v 0.000707 -0.000707 0.000000
v 0.000866 -0.000500 0.000000
v 0.000966 -0.000259 0.000000
v 0.270000 0.000000 0.000000
v 0.260800 0.069881 0.000000
v 0.233827 0.135000 0.000000
v 0.190919 0.190919 0.000000
v 0.135000 0.233827 0.000000
v 0.069881 0.260800 0.000000
v 0.000000 0.270000 0.000000
v -0.069881 0.260800 0.000000
v -0.135000 0.233827 0.000000
v -0.190919 0.190919 0.000000
v -0.233827 0.135000 0.000000
v -0.260800 0.069881 0.000000
v -0.270000 0.000000 0.000000
v -0.260800 -0.069881 0.000000
v -0.233827 -0.135000 0.000000
v -0.190919 -0.190919 0.000000
v -0.135000 -0.233827 0.000000
v -0.069881 -0.260800 0.000000
v -0.000000 -0.270000 0.000000
v 0.069881 -0.260800 0.000000
v 0.135000 -0.233827 0.000000
v 0.190919 -0.190919 0.000000
v 0.233827 -0.135000 0.000000
v 0.260800 -0.069881 0.000000
v 0.340000 0.000000 0.480000
v 0.328415 0.087998 0.480000
v 0.294449 0.170000 0.480000
v 0.240416 0.240416 0.480000
v 0.170000 0.294449 0.480000
v 0.087998 0.328415 0.480000
v 0.000000 0.340000 0.480000
v -0.087998 0.328415 0.480000
v -0.170000 0.294449 0.480000
v -0.240416 0.240416 0.480000
v -0.294449 0.170000 0.480000
v -0.328415 0.087998 0.480000
v -0.340000 0.000000 0.480000
v -0.328415 -0.087998 0.480000
v -0.294449 -0.170000 0.480000
v -0.240416 -0.240416 0.480000
v -0.170000 -0.294449 0.480000
v -0.087998 -0.328415 0.480000
v -0.000000 -0.340000 0.480000
v 0.087998 -0.328415 0.480000
v 0.170000 -0.294449 0.480000
v 0.240416 -0.240416 0.480000
v 0.294449 -0.170000 0.480000
v 0.328415 -0.087998 0.480000
v 0.310000 0.000000 0.480000
v 0.299437 0.080234 0.480000
v 0.268468 0.155000 0.480000
v 0.219203 0.219203 0.480000
v 0.155000 0.268468 0.480000
v 0.080234 0.299437 0.480000
v 0.000000 0.310000 0.480000
v -0.080234 0.299437 0.480000
v -0.155000 0.268468 0.480000
v -0.219203 0.219203 0.480000
v -0.268468 0.155000 0.480000
v -0.299437 0.080234 0.480000
v -0.310000 0.000000 0.480000
v -0.299437 -0.080234 0.480000
v -0.268468 -0.155000 0.480000
v -0.219203 -0.219203 0.480000
v -0.155000 -0.268468 0.480000
v -0.080234 -0.299437 0.480000
v -0.000000 -0.310000 0.480000
v 0.080234 -0.299437 0.480000
v 0.155000 -0.268468 0.480000
v 0.219203 -0.219203 0.480000
v 0.268468 -0.155000 0.480000
v 0.299437 -0.080234 0.480000
v 0.235000 0.000000 0.060000
v 0.226993 0.060822 0.060000
v 0.203516 0.117500 0.060000
v 0.166170 0.166170 0.060000
v 0.117500 0.203516 0.060000
v 0.060822 0.226993 0.060000
v 0.000000 0.235000 0.060000
v -0.060822 0.226993 0.060000
v -0.117500 0.203516 0.060000
v -0.166170 0.166170 0.060000
v -0.203516 0.117500 0.060000
v -0.226993 0.060822 0.060000
v -0.235000 0.000000 0.060000
v -0.226993 -0.060822 0.060000
v -0.203516 -0.117500 0.060000
v -0.166170 -0.166170 0.060000
v -0.117500 -0.203516 0.060000
v -0.060822 -0.226993 0.060000
v -0.000000 -0.235000 0.060000
v 0.060822 -0.226993 0.060000
v 0.117500 -0.203516 0.060000
v 0.166170 -0.166170 0.060000
v 0.203516 -0.117500 0.060000
v 0.226993 -0.060822 0.060000
v 0.001000 0.000000 0.060000
v 0.000966 0.000259 0.060000
v 0.000866 0.000500 0.060000
v 0.000707 0.000707 0.060000
v 0.000500 0.000866 0.060000
v 0.000259 0.000966 0.060000
v 0.000000 0.001000 0.060000
v -0.000259 0.000966 0.060000
v -0.000500 0.000866 0.060000
v -0.000707 0.000707 0.060000
v -0.000866 0.000500 0.060000
v -0.000966 0.000259 0.060000
v -0.001000 0.000000 0.060000
v -0.000966 -0.000259 0.060000
v -0.000866 -0.000500 0.060000
v -0.000707 -0.000707 0.060000
v -0.000500 -0.000866 0.060000
v -0.000259 -0.000966 0.060000
v -0.000000 -0.001000 0.060000
v 0.000259 -0.000966 0.060000
v 0.000500 -0.000866 0.060000
v 0.000707 -0.000707 0.060000
v 0.000866 -0.000500 0.060000
v 0.000966 -0.000259 0.060000
v 0.000000 0.000000 0.060000
f 1 3 2
f 1 4 3
f 1 5 4
f 1 6 5
f 1 7 6
f 1 8 7
f 1 9 8
f 1 10 9
f 1 11 10
f 1 12 11
f 1 13 12
f 1 14 13
f 1 15 14
f 1 16 15
f 1 17 16
f 1 18 17
f 1 19 18
f 1 20 19
f 1 21 20
f 1 22 21
f 1 23 22
f 1 24 23
f 1 25 24
f 1 2 25
f 2 3 27 26
f 3 4 28 27
f 4 5 29 28
f 5 6 30 29
f 6 7 31 30
f 7 8 32 31
f 8 9 33 32
f 9 10 34 33
f 10 11 35 34
f 11 12 36 35
f 12 13 37 36
f 13 14 38 37
f 14 15 39 38
f 15 16 40 39
f 16 17 41 40
f 17 18 42 41
f 18 19 43 42
f 19 20 44 43
f 20 21 45 44
f 21 22 46 45
f 22 23 47 46
f 23 24 48 47
f 24 25 49 48
f 25 2 26 49
f 26 27 51 50
f 27 28 52 51
f 28 29 53 52
f 29 30 54 53
f 30 31 55 54
f 31 32 56 55
f 32 33 57 56
f 33 34 58 57
f 34 35 59 58
f 35 36 60 59
f 36 37 61 60
f 37 38 62 61
f 38 39 63 62
f 39 40 64 63
f 40 41 65 64
f 41 42 66 65
f 42 43 67 66
f 43 44 68 67
f 44 45 69 68
f 45 46 70 69
f 46 47 71 70
f 47 48 72 71
f 48 49 73 72
f 49 26 50 73
f 50 51 75 74
f 51 52 76 75
f 52 53 77 76
f 53 54 78 77
f 54 55 79 78
f 55 56 80 79
f 56 57 81 80
f 57 58 82 81
f 58 59 83 82
f 59 60 84 83
f 60 61 85 84
f 61 62 86 85
f 62 63 87 86
f 63 64 88 87
f 64 65 89 88
f 65 66 90 89
f 66 67 91 90
f 67 68 92 91
f 68 69 93 92
f 69 70 94 93
f 70 71 95 94
f 71 72 96 95
f 72 73 97 96
f 73 50 74 97
f 74 75 99 98
f 75 76 100 99
f 76 77 101 100
f 77 78 102 101
f 78 79 103 102
f 79 80 104 103
f 80 81 105 104
f 81 82 106 105
f 82 83 107 106
f 83 84 108 107
f 84 85 109 108
f 85 86 110 109
f 86 87 111 110
f 87 88 112 111
f 88 89 113 112
f 89 90 114 113
f 90 91 115 114
f 91 92 116 115
f 92 93 117 116
f 93 94 118 117
f 94 95 119 118
f 95 96 120 119
f 96 97 121 120
f 97 74 98 121
f 98 99 123 122
f 99 100 124 123
f 100 101 125 124
f 101 102 126 125
f 102 103 127 126
f 103 104 128 127
f 104 105 129 128
f 105 106 130 129
f 106 107 131 130
f 107 108 132 131
f 108 109 133 132
f 109 110 134 133
f 110 111 135 134
f 111 112 136 135
f 112 113 137 136
f 113 114 138 137
f 114 115 139 138
f 115 116 140 139
f 116 117 141 140
f 117 118 142 141
f 118 119 143 142
f 119 120 144 143
f 120 121 145 144
f 121 98 122 145
f 122 123 146
f 123 124 146
f 124 125 146
f 125 126 146
f 126 127 146
f 127 128 146
f 128 129 146
f 129 130 146
f 130 131 146
f 131 132 146
f 132 133 146
f 133 134 146
f 134 135 146
f 135 136 146
f 136 137 146
f 137 138 146
f 138 139 146
f 139 140 146
f 140 141 146
f 141 142 146
f 142 143 146
f 143 144 146
f 144 145 146
f 145 122 146
`;function am({T:e,env:t,world:i,shape:r,box:a,oval:n,cyl:s,soft:o,mesh:l,water:h,group:c,wood:u,oak:d,ivory:f,navy:_,dark:x,mint:g,red:m}){let M=500,y=()=>(M=M*16807%2147483647)/2147483647,b=new e.SphereGeometry(1,8,5),F=new e.IcosahedronGeometry(1,1),C=(U,W,j,ee,$,he=$,ye=$)=>r(t,b,U,W,j,ee,$,he,ye),L=(U,W,j,ee)=>{let $=new e.Vector3(...j).sub(new e.Vector3(...W));s(t,U,...W.map((he,ye)=>(he+j[ye])/2),ee,$.length).quaternion.setFromUnitVectors(new e.Vector3(0,1,0),$.normalize())},G=(U,W,j,ee,$)=>{for(let he=0;he<5;he++){let ye=he*1.25664;C($,U+Math.sin(ye)*ee,W,j+Math.cos(ye)*ee,.7*ee,.44*ee,1.03*ee).rotation.y=ye}C(16764514,U,W+.32*ee,j,.5*ee)},E=l(Ed),S=l(Ad),B=l(Cd);function R(U,W){r(t,E,9077620,U,0,W,1,1,1),o(t,16767361,U,1.14,W,.4,.45,.4);for(let j of[-1,1])for(let ee of[-1,1])a(t,7694679,U+j*.18,1.14,W+ee*.18,.06,.48,.06);r(t,S,7564642,U,1.36,W,1,1,1);for(let j=0;j<4;j++)C(7574615,U+.22*Math.sin(j),.12,W+.24*Math.cos(j),.17,.105,.15)}R(-4.14,-2.68),R(4.1,-2.87),R(-3.86,6.31),R(3.86,6.31);for(let[U,W]of[[2.97,-3.87],[3.68,-4.25],[-3.17,-2.56]]){r(t,B,15907702,U,.01,W,1,1,1);for(let j of[.11,.375])s(t,6768695,U,j,W,.283+j*.15,.038);s(t,8771534,U,.428,W,.293,.014),o(t,16774617,U+.16,.53,W,.31,.08,.58)}for(let U of[-1,1])s(t,9345092,2.96,.67,-5.75+U*.24,.095,1.45);L(10792019,[3.65,1.49,-5.75],[1.78,1.27,-5.75],.18);for(let U=0;U<4;U++)L(5527079,[2.8+U*.077,1.387+U*.009,-5.75],[2.85+U*.077,1.393+U*.009,-5.75],.203);L(4739899,[1.78,1.27,-5.75],[1.75,1.265,-5.75],.13),L(10676968,[1.77,1.24,-5.75],[1.54,.39,-5.75],.083);for(let U=0;U<12;U++)C(14942202,1.54+y()*.32-.16,.417,-5.75+y()*.34-.17,.065,.035,.055);for(let U=0;U<140;U++){let W=y()*6.28,j=-.65+Math.sin(W)*3.67,ee=-5.44+Math.cos(W)*2.75,$=.065+y()*.17;if(r(t,F,[9670782,12235420,7573337][U%3],j,.09,ee,$,$*.72,$*.86),U%4===0){for(let he=-2;he<=2;he++)C(5407835,j+he*.055,.26,ee,.06,.24,.054).rotation.z=-he*.46;U%8===0&&G(j,.45,ee,.09,16757933)}}for(let U=0;U<64;U++){let W=3.52+y()*.7,j=-7.35+y()*2.1,ee=.7+y()*1.94;C(6390608,W,ee,j,.058,.046,.34).rotation.set(y()-.45,y()*5,0)}for(let U of[-1,1]){o(t,9122856,-2+U*.29,1.345,4.29,.61,.067,.74),o(t,16773572,-2+U*.28,1.395,4.29,.537,.055,.675).rotation.z=-U*.065;for(let W=0;W<5;W++)a(t,11504485,-2+U*.28,1.43,4.05+W*.101,.21+y()*.21,.007,.018)}L(6435362,[-1.31,1.34,4.64],[-1.16,1.34,4.05],.036);for(let U=0;U<3;U++)a(t,11243178,-3.51,1.39+U*.16,4.512,.044,.13,.015);r(t,l(Td),4353138,2.74,.78,-.22,1,1,1),s(t,f,2.74,1.17,-.22,.18,.05),n(t,12085814,2.74,1.23,-.22,.056),r(t,new e.TorusGeometry(.27,.034,8,22,Math.PI),x,2.74,1.02,-.22,1,1.13,1),L(4353138,[2.91,.9,-.22],[3.2,1.11,-.22],.085),s(t,f,2.17,.8,-.36,.26,.045);for(let U=0;U<3;U++)C([15764625,16765593,9090383][U],2.17+.126*Math.sin(2*U),.883,-.36+.125*Math.cos(U*2),.099);for(let U of[0,1.57,3.14,4.71]){let W=2.88+1.44*Math.cos(U),j=-.1+1.44*Math.sin(U);o(t,16043651,W,.205,j,.83,.034,.83);for(let ee of[-1,1])for(let $ of[-1,1])C(16768125,W+ee*.4,.19,j+$*.4,.053)}for(let U=0;U<38;U++){let W=-9+U*.431,j=(U%3-1)*2.97;a(t,12879441,j,.006,W,.024,.005,.407);for(let ee=0;ee<9;ee++)a(t,ee%3?14588256:15907712,y()*8-4,.007,W+(y()-.5)*.35,.25+y()*1.14,.003,.009+y()*.01);for(let ee of[-1,1])s(t,11036481,j+ee*.1,.011,W,.023,.007)}for(let U of[-1,1]){for(let W=0;W<12;W++){let j=7.3+W*.29;a(t,10041132,U*1.3,.46,j,.063,.5,.06)}a(t,9450280,U*1.3,.22,8.7,.124,.095,3.66);for(let W of[7.1,8.7,10.3])s(t,x,U*1.3,.93,W,.14,.08),C(15115595,U*1.3,1.054,W,.105,.15,.105)}o(t,u,-3,.36,-.45,2.54,.64,.91);for(let U=0;U<12;U++)a(t,d,-4.15+U*.21,.37,.015,.177,.52,.05);for(let U=0;U<96;U++){let W=-4.16+y()*2.31,j=-.77+y()*.66,ee=.69+y()*.38;C(U%2?4818781:8628817,W,ee,j,.105,.21,.09).rotation.z=y()*1.4-.7,U%3===0&&G(W,ee+.19,j,.084,[16742787,16771018,16760001,15178673][U%4])}let N={value:0};return h.onBeforeCompile=U=>{U.uniforms.uClock=N,U.vertexShader=`varying vec3 poolPoint;
`+U.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 poolPoint=position;`),U.fragmentShader=`varying vec3 poolPoint;uniform float uClock;
`+U.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec2 p=poolPoint.xz*vec2(15.,11.);
   float t=uClock*.8;
   float wave=sin(p.x+t+sin(p.y*.65+t))+cos(p.y-t*.65+sin(p.x*.61))+sin(dot(p,vec2(.76,.68))+t);
   float edge=smoothstep(.46,1.,length(poolPoint.xz));
   diffuseColor.rgb*=.87+.085*wave+.14*edge;
   diffuseColor.rgb+=vec3(.4,.96,.94)*(.135*pow(max(0.,1.-abs(wave)*.99),7.)+.11*edge);
  `)},U=>N.value=U}var Rd={};q1(Rd,{ACESFilmicToneMapping:()=>tf,AddEquation:()=>Ur,AddOperation:()=>Jd,AdditiveAnimationBlendMode:()=>Th,AdditiveBlending:()=>Jl,AgXToneMapping:()=>af,AlphaFormat:()=>_h,AlwaysCompare:()=>_f,AlwaysDepth:()=>Gs,AlwaysStencilFunc:()=>th,AmbientLight:()=>n1,AnimationAction:()=>g1,AnimationClip:()=>b0,AnimationLoader:()=>fy,AnimationMixer:()=>Hy,AnimationObjectGroup:()=>zy,AnimationUtils:()=>hy,ArcCurve:()=>sp,ArrayCamera:()=>Vf,ArrowHelper:()=>u5,AttachedBindMode:()=>eh,Audio:()=>p1,AudioAnalyser:()=>Ly,AudioContext:()=>rc,AudioListener:()=>Ay,AudioLoader:()=>wy,AxesHelper:()=>d5,BackSide:()=>ii,BasicDepthPacking:()=>cf,BasicShadowMap:()=>lm,BatchedMesh:()=>ip,Bone:()=>Bh,BooleanKeyframeTrack:()=>Ea,Box2:()=>Jy,Box3:()=>ri,Box3Helper:()=>h5,BoxGeometry:()=>Ta,BoxHelper:()=>l5,BufferAttribute:()=>pt,BufferGeometry:()=>tt,BufferGeometryLoader:()=>d1,ByteType:()=>gh,Cache:()=>dr,Camera:()=>Bo,CameraHelper:()=>o5,CanvasTexture:()=>np,CapsuleGeometry:()=>dp,CatmullRomCurve3:()=>op,CineonToneMapping:()=>ef,CircleGeometry:()=>pp,ClampToEdgeWrapping:()=>Ei,Clock:()=>f1,Color:()=>Ie,ColorKeyframeTrack:()=>Kh,ColorManagement:()=>at,CompressedArrayTexture:()=>I_,CompressedCubeTexture:()=>U_,CompressedTexture:()=>zo,CompressedTextureLoader:()=>py,ConeGeometry:()=>qh,ConstantAlphaFactor:()=>Yd,ConstantColorFactor:()=>jd,Controls:()=>p5,CubeCamera:()=>Df,CubeReflectionMapping:()=>vr,CubeRefractionMapping:()=>Br,CubeTexture:()=>A0,CubeTextureLoader:()=>my,CubeUVReflectionMapping:()=>dn,CubicBezierCurve:()=>Gh,CubicBezierCurve3:()=>lp,CubicInterpolant:()=>$p,CullFaceBack:()=>Ql,CullFaceFront:()=>Pd,CullFaceFrontBack:()=>om,CullFaceNone:()=>Ld,Curve:()=>Bi,CurvePath:()=>cp,CustomBlending:()=>Id,CustomToneMapping:()=>rf,CylinderGeometry:()=>P0,Cylindrical:()=>Zy,Data3DTexture:()=>Ch,DataArrayTexture:()=>No,DataTexture:()=>Zi,DataTextureLoader:()=>gy,DataUtils:()=>b2,DecrementStencilOp:()=>bm,DecrementWrapStencilOp:()=>wm,DefaultLoadingManager:()=>i1,DepthFormat:()=>va,DepthStencilFormat:()=>ba,DepthTexture:()=>Ih,DetachedBindMode:()=>sf,DirectionalLight:()=>ic,DirectionalLightHelper:()=>s5,DiscreteInterpolant:()=>e1,DodecahedronGeometry:()=>_p,DoubleSide:()=>ji,DstAlphaFactor:()=>Gd,DstColorFactor:()=>Vd,DynamicCopyUsage:()=>km,DynamicDrawUsage:()=>Um,DynamicReadUsage:()=>Om,EdgesGeometry:()=>Mp,EllipseCurve:()=>Go,EqualCompare:()=>mf,EqualDepth:()=>Vs,EqualStencilFunc:()=>Cm,EquirectangularReflectionMapping:()=>n0,EquirectangularRefractionMapping:()=>s0,Euler:()=>Ni,EventDispatcher:()=>Ji,ExtrudeGeometry:()=>Ep,FileLoader:()=>_r,Float16BufferAttribute:()=>C2,Float32BufferAttribute:()=>Ge,FloatType:()=>ui,Fog:()=>qf,FogExp2:()=>Xf,FramebufferTexture:()=>P_,FrontSide:()=>gr,Frustum:()=>C0,GLBufferAttribute:()=>qy,GLSL1:()=>Gm,GLSL3:()=>ih,GreaterCompare:()=>gf,GreaterDepth:()=>Xs,GreaterEqualCompare:()=>xf,GreaterEqualDepth:()=>Ws,GreaterEqualStencilFunc:()=>Im,GreaterStencilFunc:()=>Lm,GridHelper:()=>a5,Group:()=>fa,HalfFloatType:()=>fn,HemisphereLight:()=>ec,HemisphereLightHelper:()=>r5,IcosahedronGeometry:()=>wo,ImageBitmapLoader:()=>Sy,ImageLoader:()=>S0,ImageUtils:()=>wf,IncrementStencilOp:()=>Mm,IncrementWrapStencilOp:()=>Sm,InstancedBufferAttribute:()=>un,InstancedBufferGeometry:()=>u1,InstancedInterleavedBuffer:()=>jy,InstancedMesh:()=>Fh,Int16BufferAttribute:()=>E2,Int32BufferAttribute:()=>A2,Int8BufferAttribute:()=>S2,IntType:()=>Co,InterleavedBuffer:()=>ko,InterleavedBufferAttribute:()=>p0,Interpolant:()=>I0,InterpolateDiscrete:()=>h0,InterpolateLinear:()=>yo,InterpolateSmooth:()=>Ds,InvertStencilOp:()=>Tm,KeepStencilOp:()=>sa,KeyframeTrack:()=>Fi,LOD:()=>Kf,LatheGeometry:()=>jh,Layers:()=>Oo,LessCompare:()=>pf,LessDepth:()=>Hs,LessEqualCompare:()=>Eh,LessEqualDepth:()=>ya,LessEqualStencilFunc:()=>Rm,LessStencilFunc:()=>Am,Light:()=>zr,LightProbe:()=>l1,Line:()=>Fr,Line3:()=>Ky,LineBasicMaterial:()=>ai,LineCurve:()=>Hh,LineCurve3:()=>hp,LineDashedMaterial:()=>Qp,LineLoop:()=>rp,LineSegments:()=>Ki,LinearFilter:()=>Nt,LinearInterpolant:()=>Jh,LinearMipMapLinearFilter:()=>dm,LinearMipMapNearestFilter:()=>um,LinearMipmapLinearFilter:()=>qi,LinearMipmapNearestFilter:()=>Zn,LinearSRGBColorSpace:()=>wa,LinearToneMapping:()=>Kd,LinearTransfer:()=>E0,Loader:()=>fi,LoaderUtils:()=>uh,LoadingManager:()=>$h,LoopOnce:()=>of,LoopPingPong:()=>hf,LoopRepeat:()=>lf,LuminanceAlphaFormat:()=>bh,LuminanceFormat:()=>Mh,MOUSE:()=>nm,Material:()=>Zt,MaterialLoader:()=>h1,MathUtils:()=>a2,Matrix2:()=>Qy,Matrix3:()=>et,Matrix4:()=>Je,MaxEquation:()=>Od,Mesh:()=>Lt,MeshBasicMaterial:()=>Ai,MeshDepthMaterial:()=>Uh,MeshDistanceMaterial:()=>Dh,MeshLambertMaterial:()=>Yp,MeshMatcapMaterial:()=>Zp,MeshNormalMaterial:()=>qp,MeshPhongMaterial:()=>Xp,MeshPhysicalMaterial:()=>Wp,MeshStandardMaterial:()=>pa,MeshToonMaterial:()=>jp,MinEquation:()=>Nd,MirroredRepeatWrapping:()=>l0,MixOperation:()=>Qd,MultiplyBlending:()=>$l,MultiplyOperation:()=>w0,NearestFilter:()=>Vt,NearestMipMapLinearFilter:()=>cm,NearestMipMapNearestFilter:()=>hm,NearestMipmapLinearFilter:()=>rn,NearestMipmapNearestFilter:()=>mh,NeutralToneMapping:()=>nf,NeverCompare:()=>ff,NeverDepth:()=>zs,NeverStencilFunc:()=>Em,NoBlending:()=>fr,NoColorSpace:()=>cr,NoToneMapping:()=>pr,NormalAnimationBlendMode:()=>Do,NormalBlending:()=>ga,NotEqualCompare:()=>vf,NotEqualDepth:()=>js,NotEqualStencilFunc:()=>Pm,NumberKeyframeTrack:()=>y0,Object3D:()=>ft,ObjectLoader:()=>My,ObjectSpaceNormalMap:()=>df,OctahedronGeometry:()=>Yh,OneFactor:()=>Fd,OneMinusConstantAlphaFactor:()=>Zd,OneMinusConstantColorFactor:()=>qd,OneMinusDstAlphaFactor:()=>Hd,OneMinusDstColorFactor:()=>Wd,OneMinusSrcAlphaFactor:()=>ks,OneMinusSrcColorFactor:()=>zd,OrthographicCamera:()=>L0,PCFShadowMap:()=>fh,PCFSoftShadowMap:()=>ph,PMREMGenerator:()=>ah,Path:()=>m0,PerspectiveCamera:()=>Ht,Plane:()=>Ir,PlaneGeometry:()=>R0,PlaneHelper:()=>c5,PointLight:()=>a1,PointLightHelper:()=>t5,Points:()=>ap,PointsMaterial:()=>kh,PolarGridHelper:()=>n5,PolyhedronGeometry:()=>gn,PositionalAudio:()=>Ry,PropertyBinding:()=>mt,PropertyMixer:()=>m1,QuadraticBezierCurve:()=>Vh,QuadraticBezierCurve3:()=>Wh,Quaternion:()=>di,QuaternionKeyframeTrack:()=>U0,QuaternionLinearInterpolant:()=>t1,RED_GREEN_RGTC2_Format:()=>xo,RED_RGTC1_Format:()=>wh,REVISION:()=>Eo,RGBADepthPacking:()=>uf,RGBAFormat:()=>ti,RGBAIntegerFormat:()=>Uo,RGBA_ASTC_10x10_Format:()=>uo,RGBA_ASTC_10x5_Format:()=>lo,RGBA_ASTC_10x6_Format:()=>ho,RGBA_ASTC_10x8_Format:()=>co,RGBA_ASTC_12x10_Format:()=>fo,RGBA_ASTC_12x12_Format:()=>po,RGBA_ASTC_4x4_Format:()=>eo,RGBA_ASTC_5x4_Format:()=>to,RGBA_ASTC_5x5_Format:()=>io,RGBA_ASTC_6x5_Format:()=>ro,RGBA_ASTC_6x6_Format:()=>ao,RGBA_ASTC_8x5_Format:()=>no,RGBA_ASTC_8x6_Format:()=>so,RGBA_ASTC_8x8_Format:()=>oo,RGBA_BPTC_Format:()=>e0,RGBA_ETC2_EAC_Format:()=>$s,RGBA_PVRTC_2BPPV1_Format:()=>Qs,RGBA_PVRTC_4BPPV1_Format:()=>Zs,RGBA_S3TC_DXT1_Format:()=>Jn,RGBA_S3TC_DXT3_Format:()=>Kn,RGBA_S3TC_DXT5_Format:()=>$n,RGBDepthPacking:()=>vm,RGBFormat:()=>yh,RGBIntegerFormat:()=>fm,RGB_BPTC_SIGNED_Format:()=>mo,RGB_BPTC_UNSIGNED_Format:()=>go,RGB_ETC1_Format:()=>Js,RGB_ETC2_Format:()=>Ks,RGB_PVRTC_2BPPV1_Format:()=>Ys,RGB_PVRTC_4BPPV1_Format:()=>qs,RGB_S3TC_DXT1_Format:()=>Qn,RGDepthPacking:()=>xm,RGFormat:()=>Sh,RGIntegerFormat:()=>Io,RawShaderMaterial:()=>Vp,Ray:()=>pn,Raycaster:()=>x1,RectAreaLight:()=>s1,RedFormat:()=>Po,RedIntegerFormat:()=>T0,ReinhardToneMapping:()=>$d,RenderTarget:()=>Ef,RepeatWrapping:()=>o0,ReplaceStencilOp:()=>ym,ReverseSubtractEquation:()=>Dd,RingGeometry:()=>Zh,SIGNED_RED_GREEN_RGTC2_Format:()=>_o,SIGNED_RED_RGTC1_Format:()=>vo,SRGBColorSpace:()=>ci,SRGBTransfer:()=>dt,Scene:()=>Nh,ShaderChunk:()=>$e,ShaderLib:()=>Ui,ShaderMaterial:()=>Oi,ShadowMaterial:()=>Hp,Shape:()=>_a,ShapeGeometry:()=>Pp,ShapePath:()=>f5,ShapeUtils:()=>Or,ShortType:()=>vh,Skeleton:()=>ep,SkeletonHelper:()=>e5,SkinnedMesh:()=>$f,Source:()=>da,Sphere:()=>Yt,SphereGeometry:()=>_0,Spherical:()=>Yy,SphericalHarmonics3:()=>o1,SplineCurve:()=>Xh,SpotLight:()=>r1,SpotLightHelper:()=>$y,Sprite:()=>Jf,SpriteMaterial:()=>Oh,SrcAlphaFactor:()=>Fs,SrcAlphaSaturateFactor:()=>Xd,SrcColorFactor:()=>kd,StaticCopyUsage:()=>Fm,StaticDrawUsage:()=>u0,StaticReadUsage:()=>Nm,StereoCamera:()=>Ty,StreamCopyUsage:()=>zm,StreamDrawUsage:()=>Dm,StreamReadUsage:()=>Bm,StringKeyframeTrack:()=>Aa,SubtractEquation:()=>Ud,SubtractiveBlending:()=>Kl,TOUCH:()=>sm,TangentSpaceNormalMap:()=>kr,TetrahedronGeometry:()=>Dp,Texture:()=>zt,TextureLoader:()=>vy,TextureUtils:()=>u_,TorusGeometry:()=>a0,TorusKnotGeometry:()=>Bp,Triangle:()=>Dr,TriangleFanDrawMode:()=>gm,TriangleStripDrawMode:()=>mm,TrianglesDrawMode:()=>pm,TubeGeometry:()=>kp,UVMapping:()=>Ao,Uint16BufferAttribute:()=>Rh,Uint32BufferAttribute:()=>Lh,Uint8BufferAttribute:()=>w2,Uint8ClampedBufferAttribute:()=>T2,Uniform:()=>Vy,UniformsGroup:()=>Xy,UniformsLib:()=>Ce,UniformsUtils:()=>Uf,UnsignedByteType:()=>Qi,UnsignedInt248Type:()=>Ma,UnsignedInt5999Type:()=>xh,UnsignedIntType:()=>xr,UnsignedShort4444Type:()=>Ro,UnsignedShort5551Type:()=>Lo,UnsignedShortType:()=>ln,VSMShadowMap:()=>Xi,Vector2:()=>fe,Vector3:()=>O,Vector4:()=>lt,VectorKeyframeTrack:()=>M0,VideoTexture:()=>L_,WebGL3DRenderTarget:()=>d2,WebGLArrayRenderTarget:()=>u2,WebGLCoordinateSystem:()=>Yi,WebGLCubeRenderTarget:()=>Nf,WebGLMultipleRenderTargets:()=>m5,WebGLRenderTarget:()=>Di,WebGLRenderer:()=>Wf,WebGLUtils:()=>Hf,WebGPUCoordinateSystem:()=>d0,WireframeGeometry:()=>Gp,WrapAroundEnding:()=>c0,ZeroCurvatureEnding:()=>ca,ZeroFactor:()=>Bd,ZeroSlopeEnding:()=>ua,ZeroStencilOp:()=>_m,createCanvasElement:()=>Sf});var Eo="170",nm={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},sm={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ld=0,Ql=1,Pd=2,om=3,lm=0,fh=1,ph=2,Xi=3,gr=0,ii=1,ji=2,fr=0,ga=1,Jl=2,Kl=3,$l=4,Id=5,Ur=100,Ud=101,Dd=102,Nd=103,Od=104,Bd=200,Fd=201,kd=202,zd=203,Fs=204,ks=205,Gd=206,Hd=207,Vd=208,Wd=209,Xd=210,jd=211,qd=212,Yd=213,Zd=214,zs=0,Gs=1,Hs=2,ya=3,Vs=4,Ws=5,Xs=6,js=7,w0=0,Qd=1,Jd=2,pr=0,Kd=1,$d=2,ef=3,tf=4,rf=5,af=6,nf=7,eh="attached",sf="detached",Ao=300,vr=301,Br=302,n0=303,s0=304,dn=306,o0=1e3,Ei=1001,l0=1002,Vt=1003,mh=1004,hm=1004,rn=1005,cm=1005,Nt=1006,Zn=1007,um=1007,qi=1008,dm=1008,Qi=1009,gh=1010,vh=1011,ln=1012,Co=1013,xr=1014,ui=1015,fn=1016,Ro=1017,Lo=1018,Ma=1020,xh=35902,_h=1021,yh=1022,ti=1023,Mh=1024,bh=1025,va=1026,ba=1027,Po=1028,T0=1029,Sh=1030,Io=1031,fm=1032,Uo=1033,Qn=33776,Jn=33777,Kn=33778,$n=33779,qs=35840,Ys=35841,Zs=35842,Qs=35843,Js=36196,Ks=37492,$s=37496,eo=37808,to=37809,io=37810,ro=37811,ao=37812,no=37813,so=37814,oo=37815,lo=37816,ho=37817,co=37818,uo=37819,fo=37820,po=37821,e0=36492,mo=36494,go=36495,wh=36283,vo=36284,xo=36285,_o=36286,of=2200,lf=2201,hf=2202,h0=2300,yo=2301,Ds=2302,ca=2400,ua=2401,c0=2402,Do=2500,Th=2501,pm=0,mm=1,gm=2,cf=3200,uf=3201,vm=3202,xm=3203,kr=0,df=1,cr="",ci="srgb",wa="srgb-linear",E0="linear",dt="srgb",_m=0,sa=7680,ym=7681,Mm=7682,bm=7683,Sm=34055,wm=34056,Tm=5386,Em=512,Am=513,Cm=514,Rm=515,Lm=516,Pm=517,Im=518,th=519,ff=512,pf=513,mf=514,Eh=515,gf=516,vf=517,xf=518,_f=519,u0=35044,Um=35048,Dm=35040,Nm=35045,Om=35049,Bm=35041,Fm=35046,km=35050,zm=35042,Gm="100",ih="300 es",Yi=2e3,d0=2001,Ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wc=1234567,xa=Math.PI/180,hn=180/Math.PI;function yi(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Xt[e&255]+Xt[e>>8&255]+Xt[e>>16&255]+Xt[e>>24&255]+"-"+Xt[t&255]+Xt[t>>8&255]+"-"+Xt[t>>16&15|64]+Xt[t>>24&255]+"-"+Xt[i&63|128]+Xt[i>>8&255]+"-"+Xt[i>>16&255]+Xt[i>>24&255]+Xt[r&255]+Xt[r>>8&255]+Xt[r>>16&255]+Xt[r>>24&255]).toLowerCase()}function wt(e,t,i){return Math.max(t,Math.min(i,e))}function Ah(e,t){return(e%t+t)%t}function Hm(e,t,i,r,a){return r+(e-t)*(a-r)/(i-t)}function Vm(e,t,i){return e!==t?(i-e)/(t-e):0}function t0(e,t,i){return(1-i)*e+i*t}function Wm(e,t,i,r){return t0(e,t,1-Math.exp(-i*r))}function Xm(e,t=1){return t-Math.abs(Ah(e,t*2)-t)}function jm(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*(3-2*e))}function qm(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*e*(e*(e*6-15)+10))}function Ym(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Zm(e,t){return e+Math.random()*(t-e)}function Qm(e){return e*(.5-Math.random())}function Jm(e){e!==void 0&&(Wc=e);let t=Wc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Km(e){return e*xa}function $m(e){return e*hn}function e2(e){return(e&e-1)===0&&e!==0}function t2(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function i2(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function r2(e,t,i,r,a){let n=Math.cos,s=Math.sin,o=n(i/2),l=s(i/2),h=n((t+r)/2),c=s((t+r)/2),u=n((t-r)/2),d=s((t-r)/2),f=n((r-t)/2),_=s((r-t)/2);switch(a){case"XYX":e.set(o*c,l*u,l*d,o*h);break;case"YZY":e.set(l*d,o*c,l*u,o*h);break;case"ZXZ":e.set(l*u,l*d,o*c,o*h);break;case"XZX":e.set(o*c,l*_,l*f,o*h);break;case"YXY":e.set(l*f,o*c,l*_,o*h);break;case"ZYZ":e.set(l*_,l*f,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function ei(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Ke(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var a2={DEG2RAD:xa,RAD2DEG:hn,generateUUID:yi,clamp:wt,euclideanModulo:Ah,mapLinear:Hm,inverseLerp:Vm,lerp:t0,damp:Wm,pingpong:Xm,smoothstep:jm,smootherstep:qm,randInt:Ym,randFloat:Zm,randFloatSpread:Qm,seededRandom:Jm,degToRad:Km,radToDeg:$m,isPowerOfTwo:e2,ceilPowerOfTwo:t2,floorPowerOfTwo:i2,setQuaternionFromProperEuler:r2,normalize:Ke,denormalize:ei},fe=class yf{constructor(t=0,i=0){yf.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(wt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),a=Math.sin(i),n=this.x-t.x,s=this.y-t.y;return this.x=n*r-s*a+t.x,this.y=n*a+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},et=class Mf{constructor(t,i,r,a,n,s,o,l,h){Mf.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h)}set(t,i,r,a,n,s,o,l,h){let c=this.elements;return c[0]=t,c[1]=a,c[2]=o,c[3]=i,c[4]=n,c[5]=l,c[6]=r,c[7]=s,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[3],l=r[6],h=r[1],c=r[4],u=r[7],d=r[2],f=r[5],_=r[8],x=a[0],g=a[3],m=a[6],M=a[1],y=a[4],b=a[7],F=a[2],C=a[5],L=a[8];return n[0]=s*x+o*M+l*F,n[3]=s*g+o*y+l*C,n[6]=s*m+o*b+l*L,n[1]=h*x+c*M+u*F,n[4]=h*g+c*y+u*C,n[7]=h*m+c*b+u*L,n[2]=d*x+f*M+_*F,n[5]=d*g+f*y+_*C,n[8]=d*m+f*b+_*L,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return i*s*c-i*o*h-r*n*c+r*o*l+a*n*h-a*s*l}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*s-o*h,d=o*l-c*n,f=h*n-s*l,_=i*u+r*d+a*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return t[0]=u*x,t[1]=(a*h-c*r)*x,t[2]=(o*r-a*s)*x,t[3]=d*x,t[4]=(c*i-a*l)*x,t[5]=(a*n-o*i)*x,t[6]=f*x,t[7]=(r*l-h*i)*x,t[8]=(s*i-r*n)*x,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,n,s,o){let l=Math.cos(n),h=Math.sin(n);return this.set(r*l,r*h,-r*(l*s+h*o)+s+t,-a*h,a*l,-a*(-h*s+l*o)+o+i,0,0,1),this}scale(t,i){return this.premultiply(ll.makeScale(t,i)),this}rotate(t){return this.premultiply(ll.makeRotation(-t)),this}translate(t,i){return this.premultiply(ll.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ll=new et;function bf(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var n2={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function an(e,t){return new n2[e](t)}function f0(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Sf(){let e=f0("canvas");return e.style.display="block",e}var Xc={};function jn(e){e in Xc||(Xc[e]=!0,console.warn(e))}function s2(e,t,i){return new Promise(function(r,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}function o2(e){let t=e.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function l2(e){let t=e.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var at={enabled:!0,workingColorSpace:wa,spaces:{},convert:function(e,t,i){return this.enabled===!1||t===i||!t||!i||(this.spaces[t].transfer===dt&&(e.r=mr(e.r),e.g=mr(e.g),e.b=mr(e.b)),this.spaces[t].primaries!==this.spaces[i].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===dt&&(e.r=on(e.r),e.g=on(e.g),e.b=on(e.b))),e},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===cr?E0:this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,i){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}};function mr(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function on(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var jc=[.64,.33,.3,.6,.15,.06],qc=[.2126,.7152,.0722],Yc=[.3127,.329],Zc=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qc=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);at.define({[wa]:{primaries:jc,whitePoint:Yc,transfer:E0,toXYZ:Zc,fromXYZ:Qc,luminanceCoefficients:qc,workingColorSpaceConfig:{unpackColorSpace:ci},outputColorSpaceConfig:{drawingBufferColorSpace:ci}},[ci]:{primaries:jc,whitePoint:Yc,transfer:dt,toXYZ:Zc,fromXYZ:Qc,luminanceCoefficients:qc,outputColorSpaceConfig:{drawingBufferColorSpace:ci}}});var Oa,wf=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Oa===void 0&&(Oa=f0("canvas")),Oa.width=e.width,Oa.height=e.height;let i=Oa.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Oa}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/webp")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=f0("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=mr(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(mr(t[i]/255)*255):t[i]=mr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},h2=0,da=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:h2++}),this.uuid=yi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(hl(r[n].image)):a.push(hl(r[n]))}else a=hl(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function hl(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?wf.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var c2=0,zt=class Ns extends Ji{constructor(t=Ns.DEFAULT_IMAGE,i=Ns.DEFAULT_MAPPING,r=Ei,a=Ei,n=Nt,s=qi,o=ti,l=Qi,h=Ns.DEFAULT_ANISOTROPY,c=cr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:c2++}),this.uuid=yi(),this.name="",this.source=new da(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ao)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case o0:t.x=t.x-Math.floor(t.x);break;case Ei:t.x=t.x<0?0:1;break;case l0:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case o0:t.y=t.y-Math.floor(t.y);break;case Ei:t.y=t.y<0?0:1;break;case l0:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=Ao;zt.DEFAULT_ANISOTROPY=1;var lt=class Tf{constructor(t=0,i=0,r=0,a=1){Tf.prototype.isVector4=!0,this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=this.w,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*a+s[12]*n,this.y=s[1]*i+s[5]*r+s[9]*a+s[13]*n,this.z=s[2]*i+s[6]*r+s[10]*a+s[14]*n,this.w=s[3]*i+s[7]*r+s[11]*a+s[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,a,n,s=t.elements,o=s[0],l=s[4],h=s[8],c=s[1],u=s[5],d=s[9],f=s[2],_=s[6],x=s[10];if(Math.abs(l-c)<.01&&Math.abs(h-f)<.01&&Math.abs(d-_)<.01){if(Math.abs(l+c)<.1&&Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(o+u+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let m=(o+1)/2,M=(u+1)/2,y=(x+1)/2,b=(l+c)/4,F=(h+f)/4,C=(d+_)/4;return m>M&&m>y?m<.01?(r=0,a=.707106781,n=.707106781):(r=Math.sqrt(m),a=b/r,n=F/r):M>y?M<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(M),r=b/a,n=C/a):y<.01?(r=.707106781,a=.707106781,n=0):(n=Math.sqrt(y),r=F/n,a=C/n),this.set(r,a,n,i),this}let g=Math.sqrt((_-d)*(_-d)+(h-f)*(h-f)+(c-l)*(c-l));return Math.abs(g)<.001&&(g=1),this.x=(_-d)/g,this.y=(h-f)/g,this.z=(c-l)/g,this.w=Math.acos((o+u+x-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ef=class extends Ji{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new zt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=a.clone(),this.textures[s].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new da(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Di=class extends Ef{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},No=class extends zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},u2=class extends Di{constructor(e=1,t=1,i=1,r={}){super(e,t,r),this.isWebGLArrayRenderTarget=!0,this.depth=i,this.texture=new No(null,e,t,i),this.texture.isRenderTargetTexture=!0}},Ch=class extends zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},d2=class extends Di{constructor(e=1,t=1,i=1,r={}){super(e,t,r),this.isWebGL3DRenderTarget=!0,this.depth=i,this.texture=new Ch(null,e,t,i),this.texture.isRenderTargetTexture=!0}},di=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let o=i[r+0],l=i[r+1],h=i[r+2],c=i[r+3],u=a[n+0],d=a[n+1],f=a[n+2],_=a[n+3];if(s===0){e[t+0]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c;return}if(s===1){e[t+0]=u,e[t+1]=d,e[t+2]=f,e[t+3]=_;return}if(c!==_||o!==u||l!==d||h!==f){let x=1-s,g=o*u+l*d+h*f+c*_,m=g>=0?1:-1,M=1-g*g;if(M>Number.EPSILON){let b=Math.sqrt(M),F=Math.atan2(b,g*m);x=Math.sin(x*F)/b,s=Math.sin(s*F)/b}let y=s*m;if(o=o*x+u*y,l=l*x+d*y,h=h*x+f*y,c=c*x+_*y,x===1-s){let b=1/Math.sqrt(o*o+l*l+h*h+c*c);o*=b,l*=b,h*=b,c*=b}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],h=i[r+3],c=a[n],u=a[n+1],d=a[n+2],f=a[n+3];return e[t]=s*f+h*c+o*d-l*u,e[t+1]=o*f+h*u+l*c-s*d,e[t+2]=l*f+h*d+s*u-o*c,e[t+3]=h*f-s*c-o*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(i/2),h=s(r/2),c=s(a/2),u=o(i/2),d=o(r/2),f=o(a/2);switch(n){case"XYZ":this._x=u*h*c+l*d*f,this._y=l*d*c-u*h*f,this._z=l*h*f+u*d*c,this._w=l*h*c-u*d*f;break;case"YXZ":this._x=u*h*c+l*d*f,this._y=l*d*c-u*h*f,this._z=l*h*f-u*d*c,this._w=l*h*c+u*d*f;break;case"ZXY":this._x=u*h*c-l*d*f,this._y=l*d*c+u*h*f,this._z=l*h*f+u*d*c,this._w=l*h*c-u*d*f;break;case"ZYX":this._x=u*h*c-l*d*f,this._y=l*d*c+u*h*f,this._z=l*h*f-u*d*c,this._w=l*h*c+u*d*f;break;case"YZX":this._x=u*h*c+l*d*f,this._y=l*d*c+u*h*f,this._z=l*h*f-u*d*c,this._w=l*h*c-u*d*f;break;case"XZY":this._x=u*h*c-l*d*f,this._y=l*d*c-u*h*f,this._z=l*h*f+u*d*c,this._w=l*h*c+u*d*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],c=t[10],u=i+s+c;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-o)*d,this._y=(a-l)*d,this._z=(n-r)*d}else if(i>s&&i>c){let d=2*Math.sqrt(1+i-s-c);this._w=(h-o)/d,this._x=.25*d,this._y=(r+n)/d,this._z=(a+l)/d}else if(s>c){let d=2*Math.sqrt(1+s-i-c);this._w=(a-l)/d,this._x=(r+n)/d,this._y=.25*d,this._z=(o+h)/d}else{let d=2*Math.sqrt(1+c-i-s);this._w=(n-r)/d,this._x=(a+l)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,h=t._w;return this._x=i*h+n*s+r*l-a*o,this._y=r*h+n*o+a*s-i*l,this._z=a*h+n*l+i*o-r*s,this._w=n*h-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,n=this._w,s=n*e._w+i*e._x+r*e._y+a*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=n,this._x=i,this._y=r,this._z=a,this;let o=1-s*s;if(o<=Number.EPSILON){let d=1-t;return this._w=d*n+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*a+t*this._z,this.normalize(),this}let l=Math.sqrt(o),h=Math.atan2(l,s),c=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=n*c+this._w*u,this._x=i*c+this._x*u,this._y=r*c+this._y*u,this._z=a*c+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class Af{constructor(t=0,i=0,r=0){Af.prototype.isVector3=!0,this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Jc.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Jc.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[3]*r+n[6]*a,this.y=n[1]*i+n[4]*r+n[7]*a,this.z=n[2]*i+n[5]*r+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=t.elements,s=1/(n[3]*i+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*i+n[4]*r+n[8]*a+n[12])*s,this.y=(n[1]*i+n[5]*r+n[9]*a+n[13])*s,this.z=(n[2]*i+n[6]*r+n[10]*a+n[14])*s,this}applyQuaternion(t){let i=this.x,r=this.y,a=this.z,n=t.x,s=t.y,o=t.z,l=t.w,h=2*(s*a-o*r),c=2*(o*i-n*a),u=2*(n*r-s*i);return this.x=i+l*h+s*u-o*c,this.y=r+l*c+o*h-n*u,this.z=a+l*u+n*c-s*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[4]*r+n[8]*a,this.y=n[1]*i+n[5]*r+n[9]*a,this.z=n[2]*i+n[6]*r+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,a=t.y,n=t.z,s=i.x,o=i.y,l=i.z;return this.x=a*l-n*o,this.y=n*s-r*l,this.z=r*o-a*s,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return cl.copy(this).projectOnVector(t),this.sub(cl)}reflect(t){return this.sub(cl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(wt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cl=new O,Jc=new di,ri=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,Li):Li.fromBufferAttribute(a,n),Li.applyMatrix4(e.matrixWorld),this.expandByPoint(Li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),V0.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),V0.copy(i.boundingBox)),V0.applyMatrix4(e.matrixWorld),this.union(V0)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Li),Li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Un),W0.subVectors(this.max,Un),Ba.subVectors(e.a,Un),Fa.subVectors(e.b,Un),ka.subVectors(e.c,Un),Tr.subVectors(Fa,Ba),Er.subVectors(ka,Fa),qr.subVectors(Ba,ka);let t=[0,-Tr.z,Tr.y,0,-Er.z,Er.y,0,-qr.z,qr.y,Tr.z,0,-Tr.x,Er.z,0,-Er.x,qr.z,0,-qr.x,-Tr.y,Tr.x,0,-Er.y,Er.x,0,-qr.y,qr.x,0];return!ul(t,Ba,Fa,ka,W0)||(t=[1,0,0,0,1,0,0,0,1],!ul(t,Ba,Fa,ka,W0))?!1:(X0.crossVectors(Tr,Er),t=[X0.x,X0.y,X0.z],ul(t,Ba,Fa,ka,W0))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ar[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ar[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ar[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ar[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ar[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ar[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ar[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ar[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ar),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ar=[new O,new O,new O,new O,new O,new O,new O,new O],Li=new O,V0=new ri,Ba=new O,Fa=new O,ka=new O,Tr=new O,Er=new O,qr=new O,Un=new O,W0=new O,X0=new O,Yr=new O;function ul(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){Yr.fromArray(e,n);let o=a.x*Math.abs(Yr.x)+a.y*Math.abs(Yr.y)+a.z*Math.abs(Yr.z),l=t.dot(Yr),h=i.dot(Yr),c=r.dot(Yr);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var f2=new ri,Dn=new O,dl=new O,Yt=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):f2.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Dn.subVectors(e,this.center);let t=Dn.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Dn,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Dn.copy(e.center).add(dl)),this.expandByPoint(Dn.copy(e.center).sub(dl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},nr=new O,fl=new O,j0=new O,Ar=new O,pl=new O,q0=new O,ml=new O,pn=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,nr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=nr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(nr.copy(this.origin).addScaledVector(this.direction,t),nr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){fl.copy(e).add(t).multiplyScalar(.5),j0.copy(t).sub(e).normalize(),Ar.copy(this.origin).sub(fl);let a=e.distanceTo(t)*.5,n=-this.direction.dot(j0),s=Ar.dot(this.direction),o=-Ar.dot(j0),l=Ar.lengthSq(),h=Math.abs(1-n*n),c,u,d,f;if(h>0)if(c=n*o-s,u=n*s-o,f=a*h,c>=0)if(u>=-f)if(u<=f){let _=1/h;c*=_,u*=_,d=c*(c+n*u+2*s)+u*(n*c+u+2*o)+l}else u=a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;else u=-a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;else u<=-f?(c=Math.max(0,-(-n*a+s)),u=c>0?-a:Math.min(Math.max(-a,-o),a),d=-c*c+u*(u+2*o)+l):u<=f?(c=0,u=Math.min(Math.max(-a,-o),a),d=u*(u+2*o)+l):(c=Math.max(0,-(n*a+s)),u=c>0?a:Math.min(Math.max(-a,-o),a),d=-c*c+u*(u+2*o)+l);else u=n>0?-a:a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(fl).addScaledVector(j0,u),d}intersectSphere(e,t){nr.subVectors(e.center,this.origin);let i=nr.dot(this.direction),r=nr.dot(nr)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,o,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),h>=0?(a=(e.min.y-u.y)*h,n=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,n=(e.min.y-u.y)*h),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),c>=0?(s=(e.min.z-u.z)*c,o=(e.max.z-u.z)*c):(s=(e.max.z-u.z)*c,o=(e.min.z-u.z)*c),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,nr)!==null}intersectTriangle(e,t,i,r,a){pl.subVectors(t,e),q0.subVectors(i,e),ml.crossVectors(pl,q0);let n=this.direction.dot(ml),s;if(n>0){if(r)return null;s=1}else if(n<0)s=-1,n=-n;else return null;Ar.subVectors(this.origin,e);let o=s*this.direction.dot(q0.crossVectors(Ar,q0));if(o<0)return null;let l=s*this.direction.dot(pl.cross(Ar));if(l<0||o+l>n)return null;let h=-s*Ar.dot(ml);return h<0?null:this.at(h/n,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class rh{constructor(t,i,r,a,n,s,o,l,h,c,u,d,f,_,x,g){rh.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h,c,u,d,f,_,x,g)}set(t,i,r,a,n,s,o,l,h,c,u,d,f,_,x,g){let m=this.elements;return m[0]=t,m[4]=i,m[8]=r,m[12]=a,m[1]=n,m[5]=s,m[9]=o,m[13]=l,m[2]=h,m[6]=c,m[10]=u,m[14]=d,m[3]=f,m[7]=_,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rh().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){let i=this.elements,r=t.elements,a=1/za.setFromMatrixColumn(t,0).length(),n=1/za.setFromMatrixColumn(t,1).length(),s=1/za.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),h=Math.sin(a),c=Math.cos(n),u=Math.sin(n);if(t.order==="XYZ"){let d=s*c,f=s*u,_=o*c,x=o*u;i[0]=l*c,i[4]=-l*u,i[8]=h,i[1]=f+_*h,i[5]=d-x*h,i[9]=-o*l,i[2]=x-d*h,i[6]=_+f*h,i[10]=s*l}else if(t.order==="YXZ"){let d=l*c,f=l*u,_=h*c,x=h*u;i[0]=d+x*o,i[4]=_*o-f,i[8]=s*h,i[1]=s*u,i[5]=s*c,i[9]=-o,i[2]=f*o-_,i[6]=x+d*o,i[10]=s*l}else if(t.order==="ZXY"){let d=l*c,f=l*u,_=h*c,x=h*u;i[0]=d-x*o,i[4]=-s*u,i[8]=_+f*o,i[1]=f+_*o,i[5]=s*c,i[9]=x-d*o,i[2]=-s*h,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let d=s*c,f=s*u,_=o*c,x=o*u;i[0]=l*c,i[4]=_*h-f,i[8]=d*h+x,i[1]=l*u,i[5]=x*h+d,i[9]=f*h-_,i[2]=-h,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let d=s*l,f=s*h,_=o*l,x=o*h;i[0]=l*c,i[4]=x-d*u,i[8]=_*u+f,i[1]=u,i[5]=s*c,i[9]=-o*c,i[2]=-h*c,i[6]=f*u+_,i[10]=d-x*u}else if(t.order==="XZY"){let d=s*l,f=s*h,_=o*l,x=o*h;i[0]=l*c,i[4]=-u,i[8]=h*c,i[1]=d*u+x,i[5]=s*c,i[9]=f*u-_,i[2]=_*u-f,i[6]=o*c,i[10]=x*u+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(p2,t,m2)}lookAt(t,i,r){let a=this.elements;return xi.subVectors(t,i),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),Cr.crossVectors(r,xi),Cr.lengthSq()===0&&(Math.abs(r.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),Cr.crossVectors(r,xi)),Cr.normalize(),Y0.crossVectors(xi,Cr),a[0]=Cr.x,a[4]=Y0.x,a[8]=xi.x,a[1]=Cr.y,a[5]=Y0.y,a[9]=xi.y,a[2]=Cr.z,a[6]=Y0.z,a[10]=xi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],h=r[12],c=r[1],u=r[5],d=r[9],f=r[13],_=r[2],x=r[6],g=r[10],m=r[14],M=r[3],y=r[7],b=r[11],F=r[15],C=a[0],L=a[4],G=a[8],E=a[12],S=a[1],B=a[5],R=a[9],N=a[13],U=a[2],W=a[6],j=a[10],ee=a[14],$=a[3],he=a[7],ye=a[11],De=a[15];return n[0]=s*C+o*S+l*U+h*$,n[4]=s*L+o*B+l*W+h*he,n[8]=s*G+o*R+l*j+h*ye,n[12]=s*E+o*N+l*ee+h*De,n[1]=c*C+u*S+d*U+f*$,n[5]=c*L+u*B+d*W+f*he,n[9]=c*G+u*R+d*j+f*ye,n[13]=c*E+u*N+d*ee+f*De,n[2]=_*C+x*S+g*U+m*$,n[6]=_*L+x*B+g*W+m*he,n[10]=_*G+x*R+g*j+m*ye,n[14]=_*E+x*N+g*ee+m*De,n[3]=M*C+y*S+b*U+F*$,n[7]=M*L+y*B+b*W+F*he,n[11]=M*G+y*R+b*j+F*ye,n[15]=M*E+y*N+b*ee+F*De,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],f=t[14],_=t[3],x=t[7],g=t[11],m=t[15];return _*(+n*l*u-a*h*u-n*o*d+r*h*d+a*o*f-r*l*f)+x*(+i*l*f-i*h*d+n*s*d-a*s*f+a*h*c-n*l*c)+g*(+i*h*u-i*o*f-n*s*u+r*s*f+n*o*c-r*h*c)+m*(-a*o*c-i*l*u+i*o*d+a*s*u-r*s*d+r*l*c)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],f=t[11],_=t[12],x=t[13],g=t[14],m=t[15],M=u*g*h-x*d*h+x*l*f-o*g*f-u*l*m+o*d*m,y=_*d*h-c*g*h-_*l*f+s*g*f+c*l*m-s*d*m,b=c*x*h-_*u*h+_*o*f-s*x*f-c*o*m+s*u*m,F=_*u*l-c*x*l-_*o*d+s*x*d+c*o*g-s*u*g,C=i*M+r*y+a*b+n*F;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/C;return t[0]=M*L,t[1]=(x*d*n-u*g*n-x*a*f+r*g*f+u*a*m-r*d*m)*L,t[2]=(o*g*n-x*l*n+x*a*h-r*g*h-o*a*m+r*l*m)*L,t[3]=(u*l*n-o*d*n-u*a*h+r*d*h+o*a*f-r*l*f)*L,t[4]=y*L,t[5]=(c*g*n-_*d*n+_*a*f-i*g*f-c*a*m+i*d*m)*L,t[6]=(_*l*n-s*g*n-_*a*h+i*g*h+s*a*m-i*l*m)*L,t[7]=(s*d*n-c*l*n+c*a*h-i*d*h-s*a*f+i*l*f)*L,t[8]=b*L,t[9]=(_*u*n-c*x*n-_*r*f+i*x*f+c*r*m-i*u*m)*L,t[10]=(s*x*n-_*o*n+_*r*h-i*x*h-s*r*m+i*o*m)*L,t[11]=(c*o*n-s*u*n-c*r*h+i*u*h+s*r*f-i*o*f)*L,t[12]=F*L,t[13]=(c*x*a-_*u*a+_*r*d-i*x*d-c*r*g+i*u*g)*L,t[14]=(_*o*a-s*x*a-_*r*l+i*x*l+s*r*g-i*o*g)*L,t[15]=(s*u*a-c*o*a+c*r*l-i*u*l-s*r*d+i*o*d)*L,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,o=t.y,l=t.z,h=n*s,c=n*o;return this.set(h*s+r,h*o-a*l,h*l+a*o,0,h*o+a*l,c*o+r,c*l-a*s,0,h*l-a*o,c*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,h=n+n,c=s+s,u=o+o,d=n*h,f=n*c,_=n*u,x=s*c,g=s*u,m=o*u,M=l*h,y=l*c,b=l*u,F=r.x,C=r.y,L=r.z;return a[0]=(1-(x+m))*F,a[1]=(f+b)*F,a[2]=(_-y)*F,a[3]=0,a[4]=(f-b)*C,a[5]=(1-(d+m))*C,a[6]=(g+M)*C,a[7]=0,a[8]=(_+y)*L,a[9]=(g-M)*L,a[10]=(1-(d+x))*L,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements,n=za.set(a[0],a[1],a[2]).length(),s=za.set(a[4],a[5],a[6]).length(),o=za.set(a[8],a[9],a[10]).length();this.determinant()<0&&(n=-n),t.x=a[12],t.y=a[13],t.z=a[14],Pi.copy(this);let l=1/n,h=1/s,c=1/o;return Pi.elements[0]*=l,Pi.elements[1]*=l,Pi.elements[2]*=l,Pi.elements[4]*=h,Pi.elements[5]*=h,Pi.elements[6]*=h,Pi.elements[8]*=c,Pi.elements[9]*=c,Pi.elements[10]*=c,i.setFromRotationMatrix(Pi),r.x=n,r.y=s,r.z=o,this}makePerspective(t,i,r,a,n,s,o=Yi){let l=this.elements,h=2*n/(i-t),c=2*n/(r-a),u=(i+t)/(i-t),d=(r+a)/(r-a),f,_;if(o===Yi)f=-(s+n)/(s-n),_=-2*s*n/(s-n);else if(o===d0)f=-s/(s-n),_=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,i,r,a,n,s,o=Yi){let l=this.elements,h=1/(i-t),c=1/(r-a),u=1/(s-n),d=(i+t)*h,f=(r+a)*c,_,x;if(o===Yi)_=(s+n)*u,x=-2*u;else if(o===d0)_=n*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},za=new O,Pi=new Je,p2=new O(0,0,0),m2=new O(1,1,1),Cr=new O,Y0=new O,xi=new O,Kc=new Je,$c=new di,Ni=class Cf{constructor(t=0,i=0,r=0,a=Cf.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],h=a[5],c=a[9],u=a[2],d=a[6],f=a[10];switch(i){case"XYZ":this._y=Math.asin(wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,n),this._z=0);break;case"ZXY":this._x=Math.asin(wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,n)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-wt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return Kc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kc,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return $c.setFromEuler(this),this.setFromQuaternion($c,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ni.DEFAULT_ORDER="XYZ";var Oo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},g2=0,eu=new O,Ga=new di,sr=new Je,Z0=new O,Nn=new O,v2=new O,x2=new di,tu=new O(1,0,0),iu=new O(0,1,0),ru=new O(0,0,1),au={type:"added"},_2={type:"removed"},Ha={type:"childadded",child:null},gl={type:"childremoved",child:null},ft=class Os extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:g2++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Os.DEFAULT_UP.clone();let t=new O,i=new Ni,r=new di,a=new O(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Je},normalMatrix:{value:new et}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=Os.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Os.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Ga.setFromAxisAngle(t,i),this.quaternion.multiply(Ga),this}rotateOnWorldAxis(t,i){return Ga.setFromAxisAngle(t,i),this.quaternion.premultiply(Ga),this}rotateX(t){return this.rotateOnAxis(tu,t)}rotateY(t){return this.rotateOnAxis(iu,t)}rotateZ(t){return this.rotateOnAxis(ru,t)}translateOnAxis(t,i){return eu.copy(t).applyQuaternion(this.quaternion),this.position.add(eu.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(tu,t)}translateY(t){return this.translateOnAxis(iu,t)}translateZ(t){return this.translateOnAxis(ru,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(sr.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?Z0.copy(t):Z0.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),Nn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sr.lookAt(Nn,Z0,this.up):sr.lookAt(Z0,Nn,this.up),this.quaternion.setFromRotationMatrix(sr),a&&(sr.extractRotation(a.matrixWorld),Ga.setFromRotationMatrix(sr),this.quaternion.premultiply(Ga.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(au),Ha.child=t,this.dispatchEvent(Ha),Ha.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(_2),gl.child=t,this.dispatchEvent(gl),gl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),sr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),sr.multiply(t.parent.matrixWorld)),t.applyMatrix4(sr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(au),Ha.child=t,this.dispatchEvent(Ha),Ha.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nn,t,v2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nn,x2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].updateWorldMatrix(!1,!0)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];n(t.shapes,u)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),h=s(t.textures),c=s(t.images),u=s(t.shapes),d=s(t.skeletons),f=s(t.animations),_=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),h.length>0&&(r.textures=h),c.length>0&&(r.images=c),u.length>0&&(r.shapes=u),d.length>0&&(r.skeletons=d),f.length>0&&(r.animations=f),_.length>0&&(r.nodes=_)}return r.object=a,r;function s(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}};ft.DEFAULT_UP=new O(0,1,0);ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ii=new O,or=new O,vl=new O,lr=new O,Va=new O,Wa=new O,nu=new O,xl=new O,_l=new O,yl=new O,Ml=new lt,bl=new lt,Sl=new lt,Dr=class en{constructor(t=new O,i=new O,r=new O){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),Ii.subVectors(t,i),a.cross(Ii);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){Ii.subVectors(a,i),or.subVectors(r,i),vl.subVectors(t,i);let s=Ii.dot(Ii),o=Ii.dot(or),l=Ii.dot(vl),h=or.dot(or),c=or.dot(vl),u=s*h-o*o;if(u===0)return n.set(0,0,0),null;let d=1/u,f=(h*l-o*c)*d,_=(s*c-o*l)*d;return n.set(1-f-_,_,f)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,lr)===null?!1:lr.x>=0&&lr.y>=0&&lr.x+lr.y<=1}static getInterpolation(t,i,r,a,n,s,o,l){return this.getBarycoord(t,i,r,a,lr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,lr.x),l.addScaledVector(s,lr.y),l.addScaledVector(o,lr.z),l)}static getInterpolatedAttribute(t,i,r,a,n,s){return Ml.setScalar(0),bl.setScalar(0),Sl.setScalar(0),Ml.fromBufferAttribute(t,i),bl.fromBufferAttribute(t,r),Sl.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(Ml,n.x),s.addScaledVector(bl,n.y),s.addScaledVector(Sl,n.z),s}static isFrontFacing(t,i,r,a){return Ii.subVectors(r,i),or.subVectors(t,i),Ii.cross(or).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ii.subVectors(this.c,this.b),or.subVectors(this.a,this.b),Ii.cross(or).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return en.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return en.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return en.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return en.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return en.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,o;Va.subVectors(a,r),Wa.subVectors(n,r),xl.subVectors(t,r);let l=Va.dot(xl),h=Wa.dot(xl);if(l<=0&&h<=0)return i.copy(r);_l.subVectors(t,a);let c=Va.dot(_l),u=Wa.dot(_l);if(c>=0&&u<=c)return i.copy(a);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return s=l/(l-c),i.copy(r).addScaledVector(Va,s);yl.subVectors(t,n);let f=Va.dot(yl),_=Wa.dot(yl);if(_>=0&&f<=_)return i.copy(n);let x=f*h-l*_;if(x<=0&&h>=0&&_<=0)return o=h/(h-_),i.copy(r).addScaledVector(Wa,o);let g=c*_-f*u;if(g<=0&&u-c>=0&&f-_>=0)return nu.subVectors(n,a),o=(u-c)/(u-c+(f-_)),i.copy(a).addScaledVector(nu,o);let m=1/(g+x+d);return s=x*m,o=d*m,i.copy(r).addScaledVector(Va,s).addScaledVector(Wa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rr={h:0,s:0,l:0},Q0={h:0,s:0,l:0};function wl(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var Ie=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ci){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=at.workingColorSpace){if(e=Ah(e,1),t=wt(t,0,1),i=wt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=wl(n,a,e+1/3),this.g=wl(n,a,e),this.b=wl(n,a,e-1/3)}return at.toWorkingColorSpace(this,r),this}setStyle(e,t=ci){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ci){let i=Rf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}copyLinearToSRGB(e){return this.r=on(e.r),this.g=on(e.g),this.b=on(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ci){return at.fromWorkingColorSpace(jt.copy(this),e),Math.round(wt(jt.r*255,0,255))*65536+Math.round(wt(jt.g*255,0,255))*256+Math.round(wt(jt.b*255,0,255))}getHexString(e=ci){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.fromWorkingColorSpace(jt.copy(this),t);let i=jt.r,r=jt.g,a=jt.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,h=(s+n)/2;if(s===n)o=0,l=0;else{let c=n-s;switch(l=h<=.5?c/(n+s):c/(2-n-s),n){case i:o=(r-a)/c+(r<a?6:0);break;case r:o=(a-i)/c+2;break;case a:o=(i-r)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.fromWorkingColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=ci){at.fromWorkingColorSpace(jt.copy(this),e);let t=jt.r,i=jt.g,r=jt.b;return e!==ci?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Rr),this.setHSL(Rr.h+e,Rr.s+t,Rr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Rr),e.getHSL(Q0);let i=t0(Rr.h,Q0.h,t),r=t0(Rr.s,Q0.s,t),a=t0(Rr.l,Q0.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new Ie;Ie.NAMES=Rf;var y2=0,Zt=class extends Ji{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:y2++}),this.uuid=yi(),this.name="",this.blending=ga,this.side=gr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fs,this.blendDst=ks,this.blendEquation=Ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=ya,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=th,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sa,this.stencilZFail=sa,this.stencilZPass=sa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ga&&(i.blending=this.blending),this.side!==gr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Fs&&(i.blendSrc=this.blendSrc),this.blendDst!==ks&&(i.blendDst=this.blendDst),this.blendEquation!==Ur&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ya&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==th&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==sa&&(i.stencilFail=this.stencilFail),this.stencilZFail!==sa&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==sa&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ai=class extends Zt{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=w0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ur=M2();function M2(){let e=new ArrayBuffer(4),t=new Float32Array(e),i=new Uint32Array(e),r=new Uint32Array(512),a=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(r[l]=0,r[l|256]=32768,a[l]=24,a[l|256]=24):h<-14?(r[l]=1024>>-h-14,r[l|256]=1024>>-h-14|32768,a[l]=-h-1,a[l|256]=-h-1):h<=15?(r[l]=h+15<<10,r[l|256]=h+15<<10|32768,a[l]=13,a[l|256]=13):h<128?(r[l]=31744,r[l|256]=64512,a[l]=24,a[l|256]=24):(r[l]=31744,r[l|256]=64512,a[l]=13,a[l|256]=13)}let n=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,c=0;for(;(h&8388608)===0;)h<<=1,c-=8388608;h&=-8388609,c+=947912704,n[l]=h|c}for(let l=1024;l<2048;++l)n[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:i,baseTable:r,shiftTable:a,mantissaTable:n,exponentTable:s,offsetTable:o}}function hi(e){Math.abs(e)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),e=wt(e,-65504,65504),ur.floatView[0]=e;let t=ur.uint32View[0],i=t>>23&511;return ur.baseTable[i]+((t&8388607)>>ur.shiftTable[i])}function qn(e){let t=e>>10;return ur.uint32View[0]=ur.mantissaTable[ur.offsetTable[t]+(e&1023)]+ur.exponentTable[t],ur.floatView[0]}var b2={toHalfFloat:hi,fromHalfFloat:qn},Ut=new O,J0=new fe,pt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=u0,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)J0.fromBufferAttribute(this,t),J0.applyMatrix3(e),this.setXY(t,J0.x,J0.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ei(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ke(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ei(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ei(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ei(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ei(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),i=Ke(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),i=Ke(i,this.array),r=Ke(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),i=Ke(i,this.array),r=Ke(r,this.array),a=Ke(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==u0&&(e.usage=this.usage),e}},S2=class extends pt{constructor(e,t,i){super(new Int8Array(e),t,i)}},w2=class extends pt{constructor(e,t,i){super(new Uint8Array(e),t,i)}},T2=class extends pt{constructor(e,t,i){super(new Uint8ClampedArray(e),t,i)}},E2=class extends pt{constructor(e,t,i){super(new Int16Array(e),t,i)}},Rh=class extends pt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},A2=class extends pt{constructor(e,t,i){super(new Int32Array(e),t,i)}},Lh=class extends pt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},C2=class extends pt{constructor(e,t,i){super(new Uint16Array(e),t,i),this.isFloat16BufferAttribute=!0}getX(e){let t=qn(this.array[e*this.itemSize]);return this.normalized&&(t=ei(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize]=hi(t),this}getY(e){let t=qn(this.array[e*this.itemSize+1]);return this.normalized&&(t=ei(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+1]=hi(t),this}getZ(e){let t=qn(this.array[e*this.itemSize+2]);return this.normalized&&(t=ei(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+2]=hi(t),this}getW(e){let t=qn(this.array[e*this.itemSize+3]);return this.normalized&&(t=ei(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+3]=hi(t),this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),i=Ke(i,this.array)),this.array[e+0]=hi(t),this.array[e+1]=hi(i),this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),i=Ke(i,this.array),r=Ke(r,this.array)),this.array[e+0]=hi(t),this.array[e+1]=hi(i),this.array[e+2]=hi(r),this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),i=Ke(i,this.array),r=Ke(r,this.array),a=Ke(a,this.array)),this.array[e+0]=hi(t),this.array[e+1]=hi(i),this.array[e+2]=hi(r),this.array[e+3]=hi(a),this}},Ge=class extends pt{constructor(e,t,i){super(new Float32Array(e),t,i)}},R2=0,wi=new Je,Tl=new ft,Xa=new O,_i=new ri,On=new ri,kt=new O,tt=class Lf extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:R2++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bf(t)?Lh:Rh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new et().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return wi.makeRotationFromQuaternion(t),this.applyMatrix4(wi),this}rotateX(t){return wi.makeRotationX(t),this.applyMatrix4(wi),this}rotateY(t){return wi.makeRotationY(t),this.applyMatrix4(wi),this}rotateZ(t){return wi.makeRotationZ(t),this.applyMatrix4(wi),this}translate(t,i,r){return wi.makeTranslation(t,i,r),this.applyMatrix4(wi),this}scale(t,i,r){return wi.makeScale(t,i,r),this.applyMatrix4(wi),this}lookAt(t){return Tl.lookAt(t),Tl.updateMatrix(),this.applyMatrix4(Tl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xa).negate(),this.translate(Xa.x,Xa.y,Xa.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ge(r,3))}else{for(let r=0,a=i.count;r<a;r++){let n=t[r];i.setXYZ(r,n.x,n.y,n.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];_i.setFromBufferAttribute(n),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,_i.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yt);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let r=this.boundingSphere.center;if(_i.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];On.setFromBufferAttribute(o),this.morphTargetsRelative?(kt.addVectors(_i.min,On.min),_i.expandByPoint(kt),kt.addVectors(_i.max,On.max),_i.expandByPoint(kt)):(_i.expandByPoint(On.min),_i.expandByPoint(On.max))}_i.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)kt.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(kt));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)kt.fromBufferAttribute(o,h),l&&(Xa.fromBufferAttribute(t,h),kt.add(Xa)),a=Math.max(a,r.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pt(new Float32Array(4*r.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let G=0;G<r.count;G++)o[G]=new O,l[G]=new O;let h=new O,c=new O,u=new O,d=new fe,f=new fe,_=new fe,x=new O,g=new O;function m(G,E,S){h.fromBufferAttribute(r,G),c.fromBufferAttribute(r,E),u.fromBufferAttribute(r,S),d.fromBufferAttribute(n,G),f.fromBufferAttribute(n,E),_.fromBufferAttribute(n,S),c.sub(h),u.sub(h),f.sub(d),_.sub(d);let B=1/(f.x*_.y-_.x*f.y);isFinite(B)&&(x.copy(c).multiplyScalar(_.y).addScaledVector(u,-f.y).multiplyScalar(B),g.copy(u).multiplyScalar(f.x).addScaledVector(c,-_.x).multiplyScalar(B),o[G].add(x),o[E].add(x),o[S].add(x),l[G].add(g),l[E].add(g),l[S].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let G=0,E=M.length;G<E;++G){let S=M[G],B=S.start,R=S.count;for(let N=B,U=B+R;N<U;N+=3)m(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let y=new O,b=new O,F=new O,C=new O;function L(G){F.fromBufferAttribute(a,G),C.copy(F);let E=o[G];y.copy(E),y.sub(F.multiplyScalar(F.dot(E))).normalize(),b.crossVectors(C,E);let S=b.dot(l[G])<0?-1:1;s.setXYZW(G,y.x,y.y,y.z,S)}for(let G=0,E=M.length;G<E;++G){let S=M[G],B=S.start,R=S.count;for(let N=B,U=B+R;N<U;N+=3)L(t.getX(N+0)),L(t.getX(N+1)),L(t.getX(N+2))}}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new pt(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let d=0,f=r.count;d<f;d++)r.setXYZ(d,0,0,0);let a=new O,n=new O,s=new O,o=new O,l=new O,h=new O,c=new O,u=new O;if(t)for(let d=0,f=t.count;d<f;d+=3){let _=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);a.fromBufferAttribute(i,_),n.fromBufferAttribute(i,x),s.fromBufferAttribute(i,g),c.subVectors(s,n),u.subVectors(a,n),c.cross(u),o.fromBufferAttribute(r,_),l.fromBufferAttribute(r,x),h.fromBufferAttribute(r,g),o.add(c),l.add(c),h.add(c),r.setXYZ(_,o.x,o.y,o.z),r.setXYZ(x,l.x,l.y,l.z),r.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,f=i.count;d<f;d+=3)a.fromBufferAttribute(i,d+0),n.fromBufferAttribute(i,d+1),s.fromBufferAttribute(i,d+2),c.subVectors(s,n),u.subVectors(a,n),c.cross(u),r.setXYZ(d+0,c.x,c.y,c.z),r.setXYZ(d+1,c.x,c.y,c.z),r.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)kt.fromBufferAttribute(t,i),kt.normalize(),t.setXYZ(i,kt.x,kt.y,kt.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c),f=0,_=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*c;for(let m=0;m<c;m++)d[_++]=h[f++]}return new pt(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new Lf,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],h=t(l,r);i.setAttribute(o,h)}let n=this.morphAttributes;for(let o in n){let l=[],h=n[o];for(let c=0,u=h.length;c<u;c++){let d=h[c],f=t(d,r);l.push(f)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let h=s[o];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let h=r[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let f=h[u];c.push(f.toJSON(t.data))}c.length>0&&(a[l]=c,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone(i));let a=t.attributes;for(let h in a){let c=a[h];this.setAttribute(h,c.clone(i))}let n=t.morphAttributes;for(let h in n){let c=[],u=n[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(i));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,c=s.length;h<c;h++){let u=s[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},su=new Je,Zr=new pn,K0=new Yt,ou=new O,$0=new O,es=new O,ts=new O,El=new O,is=new O,lu=new O,rs=new O,Lt=class extends ft{constructor(e=new tt,t=new Ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,n=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let s=this.morphTargetInfluences;if(a&&s){is.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let h=s[o],c=a[o];h!==0&&(El.fromBufferAttribute(c,e),n?is.addScaledVector(El,h):is.addScaledVector(El.sub(t),h))}t.add(is)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),K0.copy(i.boundingSphere),K0.applyMatrix4(a),Zr.copy(e.ray).recast(e.near),!(K0.containsPoint(Zr.origin)===!1&&(Zr.intersectSphere(K0,ou)===null||Zr.origin.distanceToSquared(ou)>(e.far-e.near)**2))&&(su.copy(a).invert(),Zr.copy(e.ray).applyMatrix4(su),!(i.boundingBox!==null&&Zr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Zr)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,c=a.attributes.normal,u=a.groups,d=a.drawRange;if(s!==null)if(Array.isArray(n))for(let f=0,_=u.length;f<_;f++){let x=u[f],g=n[x.materialIndex],m=Math.max(x.start,d.start),M=Math.min(s.count,Math.min(x.start+x.count,d.start+d.count));for(let y=m,b=M;y<b;y+=3){let F=s.getX(y),C=s.getX(y+1),L=s.getX(y+2);r=as(this,g,e,i,l,h,c,F,C,L),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let f=Math.max(0,d.start),_=Math.min(s.count,d.start+d.count);for(let x=f,g=_;x<g;x+=3){let m=s.getX(x),M=s.getX(x+1),y=s.getX(x+2);r=as(this,n,e,i,l,h,c,m,M,y),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let f=0,_=u.length;f<_;f++){let x=u[f],g=n[x.materialIndex],m=Math.max(x.start,d.start),M=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let y=m,b=M;y<b;y+=3){let F=y,C=y+1,L=y+2;r=as(this,g,e,i,l,h,c,F,C,L),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let f=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let x=f,g=_;x<g;x+=3){let m=x,M=x+1,y=x+2;r=as(this,n,e,i,l,h,c,m,M,y),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};function L2(e,t,i,r,a,n,s,o){let l;if(t.side===ii?l=r.intersectTriangle(s,n,a,!0,o):l=r.intersectTriangle(a,n,s,t.side===gr,o),l===null)return null;rs.copy(o),rs.applyMatrix4(e.matrixWorld);let h=i.ray.origin.distanceTo(rs);return h<i.near||h>i.far?null:{distance:h,point:rs.clone(),object:e}}function as(e,t,i,r,a,n,s,o,l,h){e.getVertexPosition(o,$0),e.getVertexPosition(l,es),e.getVertexPosition(h,ts);let c=L2(e,t,i,r,$0,es,ts,lu);if(c){let u=new O;Dr.getBarycoord(lu,$0,es,ts,u),a&&(c.uv=Dr.getInterpolatedAttribute(a,o,l,h,u,new fe)),n&&(c.uv1=Dr.getInterpolatedAttribute(n,o,l,h,u,new fe)),s&&(c.normal=Dr.getInterpolatedAttribute(s,o,l,h,u,new O),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new O,materialIndex:0};Dr.getNormal($0,es,ts,d.normal),c.face=d,c.barycoord=u}return c}var Ta=class Pf extends tt{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],h=[],c=[],u=[],d=0,f=0;_("z","y","x",-1,-1,r,i,t,s,n,0),_("z","y","x",1,-1,r,i,-t,s,n,1),_("x","z","y",1,1,t,r,i,a,s,2),_("x","z","y",1,-1,t,r,-i,a,s,3),_("x","y","z",1,-1,t,i,r,a,n,4),_("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new Ge(h,3)),this.setAttribute("normal",new Ge(c,3)),this.setAttribute("uv",new Ge(u,2));function _(x,g,m,M,y,b,F,C,L,G,E){let S=b/L,B=F/G,R=b/2,N=F/2,U=C/2,W=L+1,j=G+1,ee=0,$=0,he=new O;for(let ye=0;ye<j;ye++){let De=ye*B-N;for(let qe=0;qe<W;qe++){let re=qe*S-R;he[x]=re*M,he[g]=De*y,he[m]=U,h.push(he.x,he.y,he.z),he[x]=0,he[g]=0,he[m]=C>0?1:-1,c.push(he.x,he.y,he.z),u.push(qe/L),u.push(1-ye/G),ee+=1}}for(let ye=0;ye<G;ye++)for(let De=0;De<L;De++){let qe=d+De+W*ye,re=d+De+W*(ye+1),_e=d+(De+1)+W*(ye+1),Ne=d+(De+1)+W*ye;l.push(qe,re,Ne),l.push(re,_e,Ne),$+=6}o.addGroup(f,$,E),f+=$,d+=ee}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pf(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function cn(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone():Array.isArray(a)?t[i][r]=a.slice():t[i][r]=a}}return t}function $t(e){let t={};for(let i=0;i<e.length;i++){let r=cn(e[i]);for(let a in r)t[a]=r[a]}return t}function P2(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function If(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:at.workingColorSpace}var Uf={clone:cn,merge:$t},I2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,U2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oi=class extends Zt{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=I2,this.fragmentShader=U2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cn(e.uniforms),this.uniformsGroups=P2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Bo=class extends ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Yi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Lr=new O,hu=new fe,cu=new fe,Ht=class extends Bo{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hn*2*Math.atan(Math.tan(xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Lr.x,Lr.y).multiplyScalar(-e/Lr.z),Lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Lr.x,Lr.y).multiplyScalar(-e/Lr.z)}getViewSize(e,t){return this.getViewBounds(e,hu,cu),t.subVectors(cu,hu)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xa*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,t-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ja=-90,qa=1,Df=class extends ft{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ht(ja,qa,e,t);r.layers=this.layers,this.add(r);let a=new Ht(ja,qa,e,t);a.layers=this.layers,this.add(a);let n=new Ht(ja,qa,e,t);n.layers=this.layers,this.add(n);let s=new Ht(ja,qa,e,t);s.layers=this.layers,this.add(s);let o=new Ht(ja,qa,e,t);o.layers=this.layers,this.add(o);let l=new Ht(ja,qa,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===Yi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===d0)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,h]=this.children,c=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,n),e.setRenderTarget(i,2,r),e.render(t,s),e.setRenderTarget(i,3,r),e.render(t,o),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(c,u,d),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},A0=class extends zt{constructor(e,t,i,r,a,n,s,o,l,h){e=e!==void 0?e:[],t=t!==void 0?t:vr,super(e,t,i,r,a,n,s,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Nf=class extends Di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new A0(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Nt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ta(5,5,5),a=new Oi({name:"CubemapFromEquirect",uniforms:cn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ii,blending:fr});a.uniforms.tEquirect.value=t;let n=new Lt(r,a),s=t.minFilter;return t.minFilter===qi&&(t.minFilter=Nt),new Df(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},Al=new O,D2=new O,N2=new et,Ir=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Al.subVectors(i,t).cross(D2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Al),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||N2.getNormalMatrix(e),r=this.coplanarPoint(Al).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qr=new Yt,ns=new O,C0=class{constructor(e=new Ir,t=new Ir,i=new Ir,r=new Ir,a=new Ir,n=new Ir){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Yi){let i=this.planes,r=e.elements,a=r[0],n=r[1],s=r[2],o=r[3],l=r[4],h=r[5],c=r[6],u=r[7],d=r[8],f=r[9],_=r[10],x=r[11],g=r[12],m=r[13],M=r[14],y=r[15];if(i[0].setComponents(o-a,u-l,x-d,y-g).normalize(),i[1].setComponents(o+a,u+l,x+d,y+g).normalize(),i[2].setComponents(o+n,u+h,x+f,y+m).normalize(),i[3].setComponents(o-n,u-h,x-f,y-m).normalize(),i[4].setComponents(o-s,u-c,x-_,y-M).normalize(),t===Yi)i[5].setComponents(o+s,u+c,x+_,y+M).normalize();else if(t===d0)i[5].setComponents(s,c,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qr)}intersectsSprite(e){return Qr.center.set(0,0,0),Qr.radius=.7071067811865476,Qr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(ns.x=r.normal.x>0?e.max.x:e.min.x,ns.y=r.normal.y>0?e.max.y:e.min.y,ns.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ns)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Of(){let e=null,t=!1,i=null,r=null;function a(n,s){i(n,s),r=e.requestAnimationFrame(a)}return{start:function(){t!==!0&&i!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function O2(e){let t=new WeakMap;function i(o,l){let h=o.array,c=o.usage,u=h.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,h,c),o.onUploadCallback();let f;if(h instanceof Float32Array)f=e.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?f=e.HALF_FLOAT:f=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=e.SHORT;else if(h instanceof Uint32Array)f=e.UNSIGNED_INT;else if(h instanceof Int32Array)f=e.INT;else if(h instanceof Int8Array)f=e.BYTE;else if(h instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function r(o,l,h){let c=l.array,u=l.updateRanges;if(e.bindBuffer(h,o),u.length===0)e.bufferSubData(h,0,c);else{u.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<u.length;f++){let _=u[d],x=u[f];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,_=u.length;f<_;f++){let x=u[f];e.bufferSubData(h,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,i(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,o,l),h.version=o.version}}return{get:a,remove:n,update:s}}var R0=class Bf extends tt{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,o=Math.floor(r),l=Math.floor(a),h=o+1,c=l+1,u=t/o,d=i/l,f=[],_=[],x=[],g=[];for(let m=0;m<c;m++){let M=m*d-s;for(let y=0;y<h;y++){let b=y*u-n;_.push(b,-M,0),x.push(0,0,1),g.push(y/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let y=M+h*m,b=M+h*(m+1),F=M+1+h*(m+1),C=M+1+h*m;f.push(y,b,C),f.push(b,F,C)}this.setIndex(f),this.setAttribute("position",new Ge(_,3)),this.setAttribute("normal",new Ge(x,3)),this.setAttribute("uv",new Ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bf(t.width,t.height,t.widthSegments,t.heightSegments)}},B2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,F2=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,k2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,z2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,G2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,H2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,V2=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,W2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,X2=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,j2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,q2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Y2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Z2=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Q2=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,J2=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,K2=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,$2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ig=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ag=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ng=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,sg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,og=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,lg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,hg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ug=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fg="gl_FragColor = linearToOutputTexel( gl_FragColor );",pg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,gg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,xg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_g=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,yg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Eg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Rg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Lg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ig=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ng=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Og=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Bg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Fg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,jg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,$g=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ev=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,tv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,iv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,av=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,sv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ov=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,dv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,_v=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,yv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Mv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,bv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sv=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,wv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ev=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Av=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Pv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Nv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ov=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Vv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Wv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Xv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Zv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Qv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Jv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$v=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,e3=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,t3=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,i3=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,r3=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,a3=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,n3=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,s3=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,o3=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,l3=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,h3=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,c3=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,u3=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,d3=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,f3=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,p3=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,m3=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$e={alphahash_fragment:B2,alphahash_pars_fragment:F2,alphamap_fragment:k2,alphamap_pars_fragment:z2,alphatest_fragment:G2,alphatest_pars_fragment:H2,aomap_fragment:V2,aomap_pars_fragment:W2,batching_pars_vertex:X2,batching_vertex:j2,begin_vertex:q2,beginnormal_vertex:Y2,bsdfs:Z2,iridescence_fragment:Q2,bumpmap_pars_fragment:J2,clipping_planes_fragment:K2,clipping_planes_pars_fragment:$2,clipping_planes_pars_vertex:eg,clipping_planes_vertex:tg,color_fragment:ig,color_pars_fragment:rg,color_pars_vertex:ag,color_vertex:ng,common:sg,cube_uv_reflection_fragment:og,defaultnormal_vertex:lg,displacementmap_pars_vertex:hg,displacementmap_vertex:cg,emissivemap_fragment:ug,emissivemap_pars_fragment:dg,colorspace_fragment:fg,colorspace_pars_fragment:pg,envmap_fragment:mg,envmap_common_pars_fragment:gg,envmap_pars_fragment:vg,envmap_pars_vertex:xg,envmap_physical_pars_fragment:Rg,envmap_vertex:_g,fog_vertex:yg,fog_pars_vertex:Mg,fog_fragment:bg,fog_pars_fragment:Sg,gradientmap_pars_fragment:wg,lightmap_pars_fragment:Tg,lights_lambert_fragment:Eg,lights_lambert_pars_fragment:Ag,lights_pars_begin:Cg,lights_toon_fragment:Lg,lights_toon_pars_fragment:Pg,lights_phong_fragment:Ig,lights_phong_pars_fragment:Ug,lights_physical_fragment:Dg,lights_physical_pars_fragment:Ng,lights_fragment_begin:Og,lights_fragment_maps:Bg,lights_fragment_end:Fg,logdepthbuf_fragment:kg,logdepthbuf_pars_fragment:zg,logdepthbuf_pars_vertex:Gg,logdepthbuf_vertex:Hg,map_fragment:Vg,map_pars_fragment:Wg,map_particle_fragment:Xg,map_particle_pars_fragment:jg,metalnessmap_fragment:qg,metalnessmap_pars_fragment:Yg,morphinstance_vertex:Zg,morphcolor_vertex:Qg,morphnormal_vertex:Jg,morphtarget_pars_vertex:Kg,morphtarget_vertex:$g,normal_fragment_begin:ev,normal_fragment_maps:tv,normal_pars_fragment:iv,normal_pars_vertex:rv,normal_vertex:av,normalmap_pars_fragment:nv,clearcoat_normal_fragment_begin:sv,clearcoat_normal_fragment_maps:ov,clearcoat_pars_fragment:lv,iridescence_pars_fragment:hv,opaque_fragment:cv,packing:uv,premultiplied_alpha_fragment:dv,project_vertex:fv,dithering_fragment:pv,dithering_pars_fragment:mv,roughnessmap_fragment:gv,roughnessmap_pars_fragment:vv,shadowmap_pars_fragment:xv,shadowmap_pars_vertex:_v,shadowmap_vertex:yv,shadowmask_pars_fragment:Mv,skinbase_vertex:bv,skinning_pars_vertex:Sv,skinning_vertex:wv,skinnormal_vertex:Tv,specularmap_fragment:Ev,specularmap_pars_fragment:Av,tonemapping_fragment:Cv,tonemapping_pars_fragment:Rv,transmission_fragment:Lv,transmission_pars_fragment:Pv,uv_pars_fragment:Iv,uv_pars_vertex:Uv,uv_vertex:Dv,worldpos_vertex:Nv,background_vert:Ov,background_frag:Bv,backgroundCube_vert:Fv,backgroundCube_frag:kv,cube_vert:zv,cube_frag:Gv,depth_vert:Hv,depth_frag:Vv,distanceRGBA_vert:Wv,distanceRGBA_frag:Xv,equirect_vert:jv,equirect_frag:qv,linedashed_vert:Yv,linedashed_frag:Zv,meshbasic_vert:Qv,meshbasic_frag:Jv,meshlambert_vert:Kv,meshlambert_frag:$v,meshmatcap_vert:e3,meshmatcap_frag:t3,meshnormal_vert:i3,meshnormal_frag:r3,meshphong_vert:a3,meshphong_frag:n3,meshphysical_vert:s3,meshphysical_frag:o3,meshtoon_vert:l3,meshtoon_frag:h3,points_vert:c3,points_frag:u3,shadow_vert:d3,shadow_frag:f3,sprite_vert:p3,sprite_frag:m3},Ce={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Ui={basic:{uniforms:$t([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:$t([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ie(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:$t([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:$t([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:$t([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Ie(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:$t([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:$t([Ce.points,Ce.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:$t([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:$t([Ce.common,Ce.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:$t([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:$t([Ce.sprite,Ce.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:$t([Ce.common,Ce.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:$t([Ce.lights,Ce.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Ui.physical={uniforms:$t([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var ss={r:0,b:0,g:0},Jr=new Ni,g3=new Je;function v3(e,t,i,r,a,n,s){let o=new Ie(0),l=n===!0?0:1,h,c,u=null,d=0,f=null;function _(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?i:t).get(y)),y}function x(M){let y=!1,b=_(M);b===null?m(o,l):b&&b.isColor&&(m(b,1),y=!0);let F=e.xr.getEnvironmentBlendMode();F==="additive"?r.buffers.color.setClear(0,0,0,1,s):F==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,s),(e.autoClear||y)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(M,y){let b=_(y);b&&(b.isCubeTexture||b.mapping===dn)?(c===void 0&&(c=new Lt(new Ta(1,1,1),new Oi({name:"BackgroundCubeMaterial",uniforms:cn(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(F,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(c)),Jr.copy(y.backgroundRotation),Jr.x*=-1,Jr.y*=-1,Jr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Jr.y*=-1,Jr.z*=-1),c.material.uniforms.envMap.value=b,c.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(g3.makeRotationFromEuler(Jr)),c.material.toneMapped=at.getTransfer(b.colorSpace)!==dt,(u!==b||d!==b.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,f=e.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(h===void 0&&(h=new Lt(new R0(2,2),new Oi({name:"BackgroundMaterial",uniforms:cn(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:gr,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(h)),h.material.uniforms.t2D.value=b,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.toneMapped=at.getTransfer(b.colorSpace)!==dt,b.matrixAutoUpdate===!0&&b.updateMatrix(),h.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||f!==e.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,f=e.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null))}function m(M,y){M.getRGB(ss,If(e)),r.buffers.color.setClear(ss.r,ss.g,ss.b,y,s)}return{getClearColor:function(){return o},setClearColor:function(M,y=1){o.set(M),l=y,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,m(o,l)},render:x,addToRenderList:g}}function x3(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=d(null),n=a,s=!1;function o(S,B,R,N,U){let W=!1,j=u(N,R,B);n!==j&&(n=j,h(n.object)),W=f(S,N,R,U),W&&_(S,N,R,U),U!==null&&t.update(U,e.ELEMENT_ARRAY_BUFFER),(W||s)&&(s=!1,b(S,B,R,N),U!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return e.createVertexArray()}function h(S){return e.bindVertexArray(S)}function c(S){return e.deleteVertexArray(S)}function u(S,B,R){let N=R.wireframe===!0,U=r[S.id];U===void 0&&(U={},r[S.id]=U);let W=U[B.id];W===void 0&&(W={},U[B.id]=W);let j=W[N];return j===void 0&&(j=d(l()),W[N]=j),j}function d(S){let B=[],R=[],N=[];for(let U=0;U<i;U++)B[U]=0,R[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:R,attributeDivisors:N,object:S,attributes:{},index:null}}function f(S,B,R,N){let U=n.attributes,W=B.attributes,j=0,ee=R.getAttributes();for(let $ in ee)if(ee[$].location>=0){let he=U[$],ye=W[$];if(ye===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(ye=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(ye=S.instanceColor)),he===void 0||he.attribute!==ye||ye&&he.data!==ye.data)return!0;j++}return n.attributesNum!==j||n.index!==N}function _(S,B,R,N){let U={},W=B.attributes,j=0,ee=R.getAttributes();for(let $ in ee)if(ee[$].location>=0){let he=W[$];he===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(he=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(he=S.instanceColor));let ye={};ye.attribute=he,he&&he.data&&(ye.data=he.data),U[$]=ye,j++}n.attributes=U,n.attributesNum=j,n.index=N}function x(){let S=n.newAttributes;for(let B=0,R=S.length;B<R;B++)S[B]=0}function g(S){m(S,0)}function m(S,B){let R=n.newAttributes,N=n.enabledAttributes,U=n.attributeDivisors;R[S]=1,N[S]===0&&(e.enableVertexAttribArray(S),N[S]=1),U[S]!==B&&(e.vertexAttribDivisor(S,B),U[S]=B)}function M(){let S=n.newAttributes,B=n.enabledAttributes;for(let R=0,N=B.length;R<N;R++)B[R]!==S[R]&&(e.disableVertexAttribArray(R),B[R]=0)}function y(S,B,R,N,U,W,j){j===!0?e.vertexAttribIPointer(S,B,R,U,W):e.vertexAttribPointer(S,B,R,N,U,W)}function b(S,B,R,N){x();let U=N.attributes,W=R.getAttributes(),j=B.defaultAttributeValues;for(let ee in W){let $=W[ee];if($.location>=0){let he=U[ee];if(he===void 0&&(ee==="instanceMatrix"&&S.instanceMatrix&&(he=S.instanceMatrix),ee==="instanceColor"&&S.instanceColor&&(he=S.instanceColor)),he!==void 0){let ye=he.normalized,De=he.itemSize,qe=t.get(he);if(qe===void 0)continue;let re=qe.buffer,_e=qe.type,Ne=qe.bytesPerElement,Ue=_e===e.INT||_e===e.UNSIGNED_INT||he.gpuType===Co;if(he.isInterleavedBufferAttribute){let be=he.data,He=be.stride,Ze=he.offset;if(be.isInstancedInterleavedBuffer){for(let We=0;We<$.locationSize;We++)m($.location+We,be.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let We=0;We<$.locationSize;We++)g($.location+We);e.bindBuffer(e.ARRAY_BUFFER,re);for(let We=0;We<$.locationSize;We++)y($.location+We,De/$.locationSize,_e,ye,He*Ne,(Ze+De/$.locationSize*We)*Ne,Ue)}else{if(he.isInstancedBufferAttribute){for(let be=0;be<$.locationSize;be++)m($.location+be,he.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let be=0;be<$.locationSize;be++)g($.location+be);e.bindBuffer(e.ARRAY_BUFFER,re);for(let be=0;be<$.locationSize;be++)y($.location+be,De/$.locationSize,_e,ye,De*Ne,De/$.locationSize*be*Ne,Ue)}}else if(j!==void 0){let ye=j[ee];if(ye!==void 0)switch(ye.length){case 2:e.vertexAttrib2fv($.location,ye);break;case 3:e.vertexAttrib3fv($.location,ye);break;case 4:e.vertexAttrib4fv($.location,ye);break;default:e.vertexAttrib1fv($.location,ye)}}}}M()}function F(){G();for(let S in r){let B=r[S];for(let R in B){let N=B[R];for(let U in N)c(N[U].object),delete N[U];delete B[R]}delete r[S]}}function C(S){if(r[S.id]===void 0)return;let B=r[S.id];for(let R in B){let N=B[R];for(let U in N)c(N[U].object),delete N[U];delete B[R]}delete r[S.id]}function L(S){for(let B in r){let R=r[B];if(R[S.id]===void 0)continue;let N=R[S.id];for(let U in N)c(N[U].object),delete N[U];delete R[S.id]}}function G(){E(),s=!0,n!==a&&(n=a,h(n.object))}function E(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:G,resetDefaultState:E,dispose:F,releaseStatesOfGeometry:C,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function _3(e,t,i){let r;function a(h){r=h}function n(h,c){e.drawArrays(r,h,c),i.update(c,r,1)}function s(h,c,u){u!==0&&(e.drawArraysInstanced(r,h,c,u),i.update(c,r,u))}function o(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,h,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];i.update(d,r,1)}function l(h,c,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<h.length;_++)s(h[_],c[_],d[_]);else{f.multiDrawArraysInstancedWEBGL(r,h,0,c,0,d,0,u);let _=0;for(let x=0;x<u;x++)_+=c[x]*d[x];i.update(_,r,1)}}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function y3(e,t,i,r){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(L){return!(L!==ti&&r.convert(L)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){let G=L===fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==Qi&&r.convert(L)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==ui&&!G)}function l(L){if(L==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=i.logarithmicDepthBuffer===!0,d=i.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),F=_>0,C=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:F,maxSamples:C}}function M3(e){let t=this,i=null,r=0,a=!1,n=!1,s=new Ir,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||r!==0||a;return a=d,r=u.length,f},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(u,d){i=c(u,d,0)},this.setState=function(u,d,f){let _=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=e.get(u);if(!a||_===null||_.length===0||n&&!g)n?c(null):h();else{let M=n?0:r,y=M*4,b=m.clippingState||null;l.value=b,b=c(_,d,y,f);for(let F=0;F!==y;++F)b[F]=i[F];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function c(u,d,f,_){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,_!==!0||g===null){let m=f+x*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,b=f;y!==x;++y,b+=4)s.copy(u[y]).applyMatrix4(M,o),s.normal.toArray(g,b),g[b+3]=s.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function b3(e){let t=new WeakMap;function i(s,o){return o===n0?s.mapping=vr:o===s0&&(s.mapping=Br),s}function r(s){if(s&&s.isTexture){let o=s.mapping;if(o===n0||o===s0)if(t.has(s)){let l=t.get(s).texture;return i(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let h=new Nf(l.height);return h.fromEquirectangularTexture(e,s),t.set(s,h),s.addEventListener("dispose",a),i(h.texture,s.mapping)}else return null}}return s}function a(s){let o=s.target;o.removeEventListener("dispose",a);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function n(){t=new WeakMap}return{get:r,dispose:n}}var L0=class extends Bo{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=h*this.view.offsetY,o=s-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nn=4,uu=[.125,.215,.35,.446,.526,.582],la=20,Cl=new L0,du=new Ie,Rl=null,Ll=0,Pl=0,Il=!1,oa=(1+Math.sqrt(5))/2,Ya=1/oa,fu=[new O(-oa,Ya,0),new O(oa,Ya,0),new O(-Ya,0,oa),new O(Ya,0,oa),new O(0,oa,-Ya),new O(0,oa,Ya),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],ah=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Rl=this._renderer.getRenderTarget(),Ll=this._renderer.getActiveCubeFace(),Pl=this._renderer.getActiveMipmapLevel(),Il=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Rl,Ll,Pl),this._renderer.xr.enabled=Il,e.scissorTest=!1,os(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vr||e.mapping===Br?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Rl=this._renderer.getRenderTarget(),Ll=this._renderer.getActiveCubeFace(),Pl=this._renderer.getActiveMipmapLevel(),Il=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Nt,minFilter:Nt,generateMipmaps:!1,type:fn,format:ti,colorSpace:wa,depthBuffer:!1},r=pu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pu(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=S3(a)),this._blurMaterial=w3(a,e,t)}return r}_compileMaterial(e){let t=new Lt(this._lodPlanes[0],e);this._renderer.compile(t,Cl)}_sceneToCubeUV(e,t,i,r){let a=new Ht(90,1,t,i),n=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],o=this._renderer,l=o.autoClear,h=o.toneMapping;o.getClearColor(du),o.toneMapping=pr,o.autoClear=!1;let c=new Ai({name:"PMREM.Background",side:ii,depthWrite:!1,depthTest:!1}),u=new Lt(new Ta,c),d=!1,f=e.background;f?f.isColor&&(c.color.copy(f),e.background=null,d=!0):(c.color.copy(du),d=!0);for(let _=0;_<6;_++){let x=_%3;x===0?(a.up.set(0,n[_],0),a.lookAt(s[_],0,0)):x===1?(a.up.set(0,0,n[_]),a.lookAt(0,s[_],0)):(a.up.set(0,n[_],0),a.lookAt(0,0,s[_]));let g=this._cubeSize;os(r,x*g,_>2?g:0,g,g),o.setRenderTarget(r),d&&o.render(u,a),o.render(e,a)}u.geometry.dispose(),u.material.dispose(),o.toneMapping=h,o.autoClear=l,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===vr||e.mapping===Br;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=gu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mu());let a=r?this._cubemapMaterial:this._equirectMaterial,n=new Lt(this._lodPlanes[0],a),s=a.uniforms;s.envMap.value=e;let o=this._cubeSize;os(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(n,Cl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let n=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),s=fu[(r-a-1)%fu.length];this._blur(e,a-1,a,n,s)}t.autoClear=i}_blur(e,t,i,r,a){let n=this._pingPongRenderTarget;this._halfBlur(e,n,t,i,r,"latitudinal",a),this._halfBlur(n,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,n,s){let o=this._renderer,l=this._blurMaterial;n!=="latitudinal"&&n!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,c=new Lt(this._lodPlanes[r],l),u=l.uniforms,d=this._sizeLods[i]-1,f=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*la-1),_=a/f,x=isFinite(a)?1+Math.floor(h*_):la;x>la&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${la}`);let g=[],m=0;for(let C=0;C<la;++C){let L=C/_,G=Math.exp(-L*L/2);g.push(G),C===0?m+=G:C<x&&(m+=2*G)}for(let C=0;C<g.length;C++)g[C]=g[C]/m;u.envMap.value=e.texture,u.samples.value=x,u.weights.value=g,u.latitudinal.value=n==="latitudinal",s&&(u.poleAxis.value=s);let{_lodMax:M}=this;u.dTheta.value=f,u.mipInt.value=M-i;let y=this._sizeLods[r],b=3*y*(r>M-nn?r-M+nn:0),F=4*(this._cubeSize-y);os(t,b,F,3*y,2*y),o.setRenderTarget(t),o.render(c,Cl)}};function S3(e){let t=[],i=[],r=[],a=e,n=e-nn+1+uu.length;for(let s=0;s<n;s++){let o=Math.pow(2,a);i.push(o);let l=1/o;s>e-nn?l=uu[s-e+nn-1]:s===0&&(l=0),r.push(l);let h=1/(o-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],f=6,_=6,x=3,g=2,m=1,M=new Float32Array(x*_*f),y=new Float32Array(g*_*f),b=new Float32Array(m*_*f);for(let C=0;C<f;C++){let L=C%3*2/3-1,G=C>2?0:-1,E=[L,G,0,L+2/3,G,0,L+2/3,G+1,0,L,G,0,L+2/3,G+1,0,L,G+1,0];M.set(E,x*_*C),y.set(d,g*_*C);let S=[C,C,C,C,C,C];b.set(S,m*_*C)}let F=new tt;F.setAttribute("position",new pt(M,x)),F.setAttribute("uv",new pt(y,g)),F.setAttribute("faceIndex",new pt(b,m)),t.push(F),a>nn&&a--}return{lodPlanes:t,sizeLods:i,sigmas:r}}function pu(e,t,i){let r=new Di(e,t,i);return r.texture.mapping=dn,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function os(e,t,i,r,a){e.viewport.set(t,i,r,a),e.scissor.set(t,i,r,a)}function w3(e,t,i){let r=new Float32Array(la),a=new O(0,1,0);return new Oi({name:"SphericalGaussianBlur",defines:{n:la,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:fr,depthTest:!1,depthWrite:!1})}function mu(){return new Oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:fr,depthTest:!1,depthWrite:!1})}function gu(){return new Oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fr,depthTest:!1,depthWrite:!1})}function Ph(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function T3(e){let t=new WeakMap,i=null;function r(o){if(o&&o.isTexture){let l=o.mapping,h=l===n0||l===s0,c=l===vr||l===Br;if(h||c){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return i===null&&(i=new ah(e)),u=h?i.fromEquirectangular(o,u):i.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return h&&f&&f.height>0||c&&f&&a(f)?(i===null&&(i=new ah(e)),u=h?i.fromEquirectangular(o):i.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",n),u.texture):null}}}return o}function a(o){let l=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function n(o){let l=o.target;l.removeEventListener("dispose",n);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function s(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:s}}function E3(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a;switch(r){case"WEBGL_depth_texture":a=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=e.getExtension(r)}return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&jn("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function A3(e,t,i,r){let a={},n=new WeakMap;function s(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let _ in d.attributes)t.remove(d.attributes[_]);for(let _ in d.morphAttributes){let x=d.morphAttributes[_];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}d.removeEventListener("dispose",s),delete a[d.id];let f=n.get(d);f&&(t.remove(f),n.delete(d)),r.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,i.memory.geometries--}function o(u,d){return a[d.id]===!0||(d.addEventListener("dispose",s),a[d.id]=!0,i.memory.geometries++),d}function l(u){let d=u.attributes;for(let _ in d)t.update(d[_],e.ARRAY_BUFFER);let f=u.morphAttributes;for(let _ in f){let x=f[_];for(let g=0,m=x.length;g<m;g++)t.update(x[g],e.ARRAY_BUFFER)}}function h(u){let d=[],f=u.index,_=u.attributes.position,x=0;if(f!==null){let M=f.array;x=f.version;for(let y=0,b=M.length;y<b;y+=3){let F=M[y+0],C=M[y+1],L=M[y+2];d.push(F,C,C,L,L,F)}}else if(_!==void 0){let M=_.array;x=_.version;for(let y=0,b=M.length/3-1;y<b;y+=3){let F=y+0,C=y+1,L=y+2;d.push(F,C,C,L,L,F)}}else return;let g=new(bf(d)?Lh:Rh)(d,1);g.version=x;let m=n.get(u);m&&t.remove(m),n.set(u,g)}function c(u){let d=n.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&h(u)}else h(u);return n.get(u)}return{get:o,update:l,getWireframeAttribute:c}}function C3(e,t,i){let r;function a(d){r=d}let n,s;function o(d){n=d.type,s=d.bytesPerElement}function l(d,f){e.drawElements(r,f,n,d*s),i.update(f,r,1)}function h(d,f,_){_!==0&&(e.drawElementsInstanced(r,f,n,d*s,_),i.update(f,r,_))}function c(d,f,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,f,0,n,d,0,_);let x=0;for(let g=0;g<_;g++)x+=f[g];i.update(x,r,1)}function u(d,f,_,x){if(_===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)h(d[m]/s,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(r,f,0,n,d,0,x,0,_);let m=0;for(let M=0;M<_;M++)m+=f[M]*x[M];i.update(m,r,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function R3(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(n/3);break;case e.LINES:i.lines+=o*(n/2);break;case e.LINE_STRIP:i.lines+=o*(n-1);break;case e.LINE_LOOP:i.lines+=o*n;break;case e.POINTS:i.points+=o*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function L3(e,t,i){let r=new WeakMap,a=new lt;function n(s,o,l){let h=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,d=r.get(o);if(d===void 0||d.count!==u){let f=function(){G.dispose(),r.delete(o),o.removeEventListener("dispose",f)};d!==void 0&&d.texture.dispose();let _=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;_===!0&&(b=1),x===!0&&(b=2),g===!0&&(b=3);let F=o.attributes.position.count*b,C=1;F>t.maxTextureSize&&(C=Math.ceil(F/t.maxTextureSize),F=t.maxTextureSize);let L=new Float32Array(F*C*4*u),G=new No(L,F,C,u);G.type=ui,G.needsUpdate=!0;let E=b*4;for(let S=0;S<u;S++){let B=m[S],R=M[S],N=y[S],U=F*C*4*S;for(let W=0;W<B.count;W++){let j=W*E;_===!0&&(a.fromBufferAttribute(B,W),L[U+j+0]=a.x,L[U+j+1]=a.y,L[U+j+2]=a.z,L[U+j+3]=0),x===!0&&(a.fromBufferAttribute(R,W),L[U+j+4]=a.x,L[U+j+5]=a.y,L[U+j+6]=a.z,L[U+j+7]=0),g===!0&&(a.fromBufferAttribute(N,W),L[U+j+8]=a.x,L[U+j+9]=a.y,L[U+j+10]=a.z,L[U+j+11]=N.itemSize===4?a.w:1)}}d={count:u,texture:G,size:new fe(F,C)},r.set(o,d),o.addEventListener("dispose",f)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let f=0;for(let x=0;x<h.length;x++)f+=h[x];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:n}}function P3(e,t,i,r){let a=new WeakMap;function n(l){let h=r.render.frame,c=l.geometry,u=t.get(l,c);if(a.get(u)!==h&&(t.update(u),a.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==h&&(i.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&i.update(l.instanceColor,e.ARRAY_BUFFER),a.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;a.get(d)!==h&&(d.update(),a.set(d,h))}return u}function s(){a=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),i.remove(h.instanceMatrix),h.instanceColor!==null&&i.remove(h.instanceColor)}return{update:n,dispose:s}}var Ih=class extends zt{constructor(e,t,i,r,a,n,s,o,l,h=va){if(h!==va&&h!==ba)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===va&&(i=xr),i===void 0&&h===ba&&(i=Ma),super(null,r,a,n,s,o,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=s!==void 0?s:Vt,this.minFilter=o!==void 0?o:Vt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ff=new zt,vu=new Ih(1,1),kf=new No,zf=new Ch,Gf=new A0,xu=[],_u=[],yu=new Float32Array(16),Mu=new Float32Array(9),bu=new Float32Array(4);function mn(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=xu[a];if(n===void 0&&(n=new Float32Array(a),xu[a]=n),t!==0){r.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function Ot(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function Bt(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function Fo(e,t){let i=_u[t];i===void 0&&(i=new Int32Array(t),_u[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function I3(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function U3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Ot(i,t))return;e.uniform2fv(this.addr,t),Bt(i,t)}}function D3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Ot(i,t))return;e.uniform3fv(this.addr,t),Bt(i,t)}}function N3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Ot(i,t))return;e.uniform4fv(this.addr,t),Bt(i,t)}}function O3(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Ot(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),Bt(i,t)}else{if(Ot(i,r))return;bu.set(r),e.uniformMatrix2fv(this.addr,!1,bu),Bt(i,r)}}function B3(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Ot(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),Bt(i,t)}else{if(Ot(i,r))return;Mu.set(r),e.uniformMatrix3fv(this.addr,!1,Mu),Bt(i,r)}}function F3(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Ot(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),Bt(i,t)}else{if(Ot(i,r))return;yu.set(r),e.uniformMatrix4fv(this.addr,!1,yu),Bt(i,r)}}function k3(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function z3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Ot(i,t))return;e.uniform2iv(this.addr,t),Bt(i,t)}}function G3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Ot(i,t))return;e.uniform3iv(this.addr,t),Bt(i,t)}}function H3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Ot(i,t))return;e.uniform4iv(this.addr,t),Bt(i,t)}}function V3(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function W3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Ot(i,t))return;e.uniform2uiv(this.addr,t),Bt(i,t)}}function X3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Ot(i,t))return;e.uniform3uiv(this.addr,t),Bt(i,t)}}function j3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Ot(i,t))return;e.uniform4uiv(this.addr,t),Bt(i,t)}}function q3(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?(vu.compareFunction=Eh,n=vu):n=Ff,i.setTexture2D(t||n,a)}function Y3(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||zf,a)}function Z3(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTextureCube(t||Gf,a)}function Q3(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||kf,a)}function J3(e){switch(e){case 5126:return I3;case 35664:return U3;case 35665:return D3;case 35666:return N3;case 35674:return O3;case 35675:return B3;case 35676:return F3;case 5124:case 35670:return k3;case 35667:case 35671:return z3;case 35668:case 35672:return G3;case 35669:case 35673:return H3;case 5125:return V3;case 36294:return W3;case 36295:return X3;case 36296:return j3;case 35678:case 36198:case 36298:case 36306:case 35682:return q3;case 35679:case 36299:case 36307:return Y3;case 35680:case 36300:case 36308:case 36293:return Z3;case 36289:case 36303:case 36311:case 36292:return Q3}}function K3(e,t){e.uniform1fv(this.addr,t)}function $3(e,t){let i=mn(t,this.size,2);e.uniform2fv(this.addr,i)}function ex(e,t){let i=mn(t,this.size,3);e.uniform3fv(this.addr,i)}function tx(e,t){let i=mn(t,this.size,4);e.uniform4fv(this.addr,i)}function ix(e,t){let i=mn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function rx(e,t){let i=mn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function ax(e,t){let i=mn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function nx(e,t){e.uniform1iv(this.addr,t)}function sx(e,t){e.uniform2iv(this.addr,t)}function ox(e,t){e.uniform3iv(this.addr,t)}function lx(e,t){e.uniform4iv(this.addr,t)}function hx(e,t){e.uniform1uiv(this.addr,t)}function cx(e,t){e.uniform2uiv(this.addr,t)}function ux(e,t){e.uniform3uiv(this.addr,t)}function dx(e,t){e.uniform4uiv(this.addr,t)}function fx(e,t,i){let r=this.cache,a=t.length,n=Fo(i,a);Ot(r,n)||(e.uniform1iv(this.addr,n),Bt(r,n));for(let s=0;s!==a;++s)i.setTexture2D(t[s]||Ff,n[s])}function px(e,t,i){let r=this.cache,a=t.length,n=Fo(i,a);Ot(r,n)||(e.uniform1iv(this.addr,n),Bt(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||zf,n[s])}function mx(e,t,i){let r=this.cache,a=t.length,n=Fo(i,a);Ot(r,n)||(e.uniform1iv(this.addr,n),Bt(r,n));for(let s=0;s!==a;++s)i.setTextureCube(t[s]||Gf,n[s])}function gx(e,t,i){let r=this.cache,a=t.length,n=Fo(i,a);Ot(r,n)||(e.uniform1iv(this.addr,n),Bt(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||kf,n[s])}function vx(e){switch(e){case 5126:return K3;case 35664:return $3;case 35665:return ex;case 35666:return tx;case 35674:return ix;case 35675:return rx;case 35676:return ax;case 5124:case 35670:return nx;case 35667:case 35671:return sx;case 35668:case 35672:return ox;case 35669:case 35673:return lx;case 5125:return hx;case 36294:return cx;case 36295:return ux;case 36296:return dx;case 35678:case 36198:case 36298:case 36306:case 35682:return fx;case 35679:case 36299:case 36307:return px;case 35680:case 36300:case 36308:case 36293:return mx;case 36289:case 36303:case 36311:case 36292:return gx}}var xx=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=J3(t.type)}},_x=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vx(t.type)}},yx=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},Ul=/(\w+)(\])?(\[|\.)?/g;function Su(e,t){e.seq.push(t),e.map[t.id]=t}function Mx(e,t,i){let r=e.name,a=r.length;for(Ul.lastIndex=0;;){let n=Ul.exec(r),s=Ul.lastIndex,o=n[1],l=n[2]==="]",h=n[3];if(l&&(o=o|0),h===void 0||h==="["&&s+2===a){Su(i,h===void 0?new xx(o,e,t):new _x(o,e,t));break}else{let c=i.map[o];c===void 0&&(c=new yx(o),Su(i,c)),i=c}}}var Bs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r),n=e.getUniformLocation(t,a.name);Mx(a,n,this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};function wu(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var bx=37297,Sx=0;function wx(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=a;s<n;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}var Tu=new et;function Tx(e){at._getMatrix(Tu,at.workingColorSpace,e);let t=`mat3( ${Tu.elements.map(i=>i.toFixed(4))} )`;switch(at.getTransfer(e)){case E0:return[t,"LinearTransferOETF"];case dt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Eu(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=e.getShaderInfoLog(t).trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+wx(e.getShaderSource(t),s)}else return a}function Ex(e,t){let i=Tx(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function Ax(e,t){let i;switch(t){case Kd:i="Linear";break;case $d:i="Reinhard";break;case ef:i="Cineon";break;case tf:i="ACESFilmic";break;case af:i="AgX";break;case nf:i="Neutral";break;case rf:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var ls=new O;function Cx(){at.getLuminanceCoefficients(ls);let e=ls.x.toFixed(4),t=ls.y.toFixed(4),i=ls.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rx(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yn).join(`
`)}function Lx(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function Px(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function Yn(e){return e!==""}function Au(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ix=/^[ \t]*#include +<([\w\d./]+)>/gm;function nh(e){return e.replace(Ix,Dx)}var Ux=new Map;function Dx(e,t){let i=$e[t];if(i===void 0){let r=Ux.get(t);if(r!==void 0)i=$e[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return nh(i)}var Nx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ru(e){return e.replace(Nx,Ox)}function Ox(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function Lu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Bx(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===fh?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===ph?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Xi&&(t="SHADOWMAP_TYPE_VSM"),t}function Fx(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case vr:case Br:t="ENVMAP_TYPE_CUBE";break;case dn:t="ENVMAP_TYPE_CUBE_UV";break}return t}function kx(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case Br:t="ENVMAP_MODE_REFRACTION";break}return t}function zx(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case w0:t="ENVMAP_BLENDING_MULTIPLY";break;case Qd:t="ENVMAP_BLENDING_MIX";break;case Jd:t="ENVMAP_BLENDING_ADD";break}return t}function Gx(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),7*16)),texelHeight:r,maxMip:i}}function Hx(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=Bx(i),h=Fx(i),c=kx(i),u=zx(i),d=Gx(i),f=Rx(i),_=Lx(n),x=a.createProgram(),g,m,M=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(g=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,_].filter(Yn).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,_].filter(Yn).join(`
`),m.length>0&&(m+=`
`)):(g=[Lu(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,_,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yn).join(`
`),m=[Lu(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,_,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+c:"",i.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==pr?"#define TONE_MAPPING":"",i.toneMapping!==pr?$e.tonemapping_pars_fragment:"",i.toneMapping!==pr?Ax("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,Ex("linearToOutputTexel",i.outputColorSpace),Cx(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Yn).join(`
`)),s=nh(s),s=Au(s,i),s=Cu(s,i),o=nh(o),o=Au(o,i),o=Cu(o,i),s=Ru(s),o=Ru(o),i.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",i.glslVersion===ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=M+g+s,b=M+m+o,F=wu(a,a.VERTEX_SHADER,y),C=wu(a,a.FRAGMENT_SHADER,b);a.attachShader(x,F),a.attachShader(x,C),i.index0AttributeName!==void 0?a.bindAttribLocation(x,0,i.index0AttributeName):i.morphTargets===!0&&a.bindAttribLocation(x,0,"position"),a.linkProgram(x);function L(B){if(e.debug.checkShaderErrors){let R=a.getProgramInfoLog(x).trim(),N=a.getShaderInfoLog(F).trim(),U=a.getShaderInfoLog(C).trim(),W=!0,j=!0;if(a.getProgramParameter(x,a.LINK_STATUS)===!1)if(W=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,x,F,C);else{let ee=Eu(a,F,"vertex"),$=Eu(a,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(x,a.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+R+`
`+ee+`
`+$)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(N===""||U==="")&&(j=!1);j&&(B.diagnostics={runnable:W,programLog:R,vertexShader:{log:N,prefix:g},fragmentShader:{log:U,prefix:m}})}a.deleteShader(F),a.deleteShader(C),G=new Bs(a,x),E=Px(a,x)}let G;this.getUniforms=function(){return G===void 0&&L(this),G};let E;this.getAttributes=function(){return E===void 0&&L(this),E};let S=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=a.getProgramParameter(x,bx)),S},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(x),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Sx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=F,this.fragmentShader=C,this}var Vx=0,Wx=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),n=this._getShaderCacheForMaterial(e);return n.has(r)===!1&&(n.add(r),r.usedTimes++),n.has(a)===!1&&(n.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Xx(e),t.set(e,i)),i}},Xx=class{constructor(e){this.id=Vx++,this.code=e,this.usedTimes=0}};function jx(e,t,i,r,a,n,s){let o=new Oo,l=new Wx,h=new Set,c=[],u=a.logarithmicDepthBuffer,d=a.vertexTextures,f=a.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return h.add(E),E===0?"uv":`uv${E}`}function g(E,S,B,R,N){let U=R.fog,W=N.geometry,j=E.isMeshStandardMaterial?R.environment:null,ee=(E.isMeshStandardMaterial?i:t).get(E.envMap||j),$=ee&&ee.mapping===dn?ee.image.height:null,he=_[E.type];E.precision!==null&&(f=a.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));let ye=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,De=ye!==void 0?ye.length:0,qe=0;W.morphAttributes.position!==void 0&&(qe=1),W.morphAttributes.normal!==void 0&&(qe=2),W.morphAttributes.color!==void 0&&(qe=3);let re,_e,Ne,Ue;if(he){let nt=Ui[he];re=nt.vertexShader,_e=nt.fragmentShader}else re=E.vertexShader,_e=E.fragmentShader,l.update(E),Ne=l.getVertexShaderID(E),Ue=l.getFragmentShaderID(E);let be=e.getRenderTarget(),He=e.state.buffers.depth.getReversed(),Ze=N.isInstancedMesh===!0,We=N.isBatchedMesh===!0,se=!!E.map,Se=!!E.matcap,k=!!ee,Pe=!!E.aoMap,Me=!!E.lightMap,we=!!E.bumpMap,ve=!!E.normalMap,Ye=!!E.displacementMap,Ee=!!E.emissiveMap,Oe=!!E.metalnessMap,z=!!E.roughnessMap,A=E.anisotropy>0,Z=E.clearcoat>0,ae=E.dispersion>0,pe=E.iridescence>0,v=E.sheen>0,Y=E.transmission>0,X=A&&!!E.anisotropyMap,J=Z&&!!E.clearcoatMap,ne=Z&&!!E.clearcoatNormalMap,te=Z&&!!E.clearcoatRoughnessMap,le=pe&&!!E.iridescenceMap,oe=pe&&!!E.iridescenceThicknessMap,Te=v&&!!E.sheenColorMap,xe=v&&!!E.sheenRoughnessMap,Le=!!E.specularMap,Fe=!!E.specularColorMap,rt=!!E.specularIntensityMap,V=Y&&!!E.transmissionMap,ge=Y&&!!E.thicknessMap,ie=!!E.gradientMap,ce=!!E.alphaMap,Re=E.alphaTest>0,de=!!E.alphaHash,it=!!E.extensions,ct=pr;E.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(ct=e.toneMapping);let bt={shaderID:he,shaderType:E.type,shaderName:E.name,vertexShader:re,fragmentShader:_e,defines:E.defines,customVertexShaderID:Ne,customFragmentShaderID:Ue,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:We,batchingColor:We&&N._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&N.instanceColor!==null,instancingMorph:Ze&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:be===null?e.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:wa,alphaToCoverage:!!E.alphaToCoverage,map:se,matcap:Se,envMap:k,envMapMode:k&&ee.mapping,envMapCubeUVHeight:$,aoMap:Pe,lightMap:Me,bumpMap:we,normalMap:ve,displacementMap:d&&Ye,emissiveMap:Ee,normalMapObjectSpace:ve&&E.normalMapType===df,normalMapTangentSpace:ve&&E.normalMapType===kr,metalnessMap:Oe,roughnessMap:z,anisotropy:A,anisotropyMap:X,clearcoat:Z,clearcoatMap:J,clearcoatNormalMap:ne,clearcoatRoughnessMap:te,dispersion:ae,iridescence:pe,iridescenceMap:le,iridescenceThicknessMap:oe,sheen:v,sheenColorMap:Te,sheenRoughnessMap:xe,specularMap:Le,specularColorMap:Fe,specularIntensityMap:rt,transmission:Y,transmissionMap:V,thicknessMap:ge,gradientMap:ie,opaque:E.transparent===!1&&E.blending===ga&&E.alphaToCoverage===!1,alphaMap:ce,alphaTest:Re,alphaHash:de,combine:E.combine,mapUv:se&&x(E.map.channel),aoMapUv:Pe&&x(E.aoMap.channel),lightMapUv:Me&&x(E.lightMap.channel),bumpMapUv:we&&x(E.bumpMap.channel),normalMapUv:ve&&x(E.normalMap.channel),displacementMapUv:Ye&&x(E.displacementMap.channel),emissiveMapUv:Ee&&x(E.emissiveMap.channel),metalnessMapUv:Oe&&x(E.metalnessMap.channel),roughnessMapUv:z&&x(E.roughnessMap.channel),anisotropyMapUv:X&&x(E.anisotropyMap.channel),clearcoatMapUv:J&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:ne&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:le&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:xe&&x(E.sheenRoughnessMap.channel),specularMapUv:Le&&x(E.specularMap.channel),specularColorMapUv:Fe&&x(E.specularColorMap.channel),specularIntensityMapUv:rt&&x(E.specularIntensityMap.channel),transmissionMapUv:V&&x(E.transmissionMap.channel),thicknessMapUv:ge&&x(E.thicknessMap.channel),alphaMapUv:ce&&x(E.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(ve||A),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!W.attributes.uv&&(se||ce),fog:!!U,useFog:E.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:He,skinning:N.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:De,morphTextureStride:qe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:E.dithering,shadowMapEnabled:e.shadowMap.enabled&&B.length>0,shadowMapType:e.shadowMap.type,toneMapping:ct,decodeVideoTexture:se&&E.map.isVideoTexture===!0&&at.getTransfer(E.map.colorSpace)===dt,decodeVideoTextureEmissive:Ee&&E.emissiveMap.isVideoTexture===!0&&at.getTransfer(E.emissiveMap.colorSpace)===dt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===ji,flipSided:E.side===ii,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:it&&E.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&E.extensions.multiDraw===!0||We)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return bt.vertexUv1s=h.has(1),bt.vertexUv2s=h.has(2),bt.vertexUv3s=h.has(3),h.clear(),bt}function m(E){let S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(let B in E.defines)S.push(B),S.push(E.defines[B]);return E.isRawShaderMaterial===!1&&(M(S,E),y(S,E),S.push(e.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function M(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function y(E,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),E.push(o.mask)}function b(E){let S=_[E.type],B;if(S){let R=Ui[S];B=Uf.clone(R.uniforms)}else B=E.uniforms;return B}function F(E,S){let B;for(let R=0,N=c.length;R<N;R++){let U=c[R];if(U.cacheKey===S){B=U,++B.usedTimes;break}}return B===void 0&&(B=new Hx(e,S,E,n),c.push(B)),B}function C(E){if(--E.usedTimes===0){let S=c.indexOf(E);c[S]=c[c.length-1],c.pop(),E.destroy()}}function L(E){l.remove(E)}function G(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:b,acquireProgram:F,releaseProgram:C,releaseShaderCache:L,programs:c,dispose:G}}function qx(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function r(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:n}}function Yx(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Pu(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Iu(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function s(u,d,f,_,x,g){let m=e[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:_,renderOrder:u.renderOrder,z:x,group:g},e[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=_,m.renderOrder=u.renderOrder,m.z=x,m.group=g),t++,m}function o(u,d,f,_,x,g){let m=s(u,d,f,_,x,g);f.transmission>0?r.push(m):f.transparent===!0?a.push(m):i.push(m)}function l(u,d,f,_,x,g){let m=s(u,d,f,_,x,g);f.transmission>0?r.unshift(m):f.transparent===!0?a.unshift(m):i.unshift(m)}function h(u,d){i.length>1&&i.sort(u||Yx),r.length>1&&r.sort(d||Pu),a.length>1&&a.sort(d||Pu)}function c(){for(let u=t,d=e.length;u<d;u++){let f=e[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:o,unshift:l,finish:c,sort:h}}function Zx(){let e=new WeakMap;function t(r,a){let n=e.get(r),s;return n===void 0?(s=new Iu,e.set(r,[s])):a>=n.length?(s=new Iu,n.push(s)):s=n[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function Qx(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new O,color:new Ie};break;case"SpotLight":i={position:new O,direction:new O,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new O,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":i={direction:new O,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":i={color:new Ie,position:new O,halfWidth:new O,halfHeight:new O};break}return e[t.id]=i,i}}}function Jx(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var Kx=0;function $x(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function e_(e){let t=new Qx,i=Jx(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new O);let a=new O,n=new Je,s=new Je;function o(h){let c=0,u=0,d=0;for(let E=0;E<9;E++)r.probe[E].set(0,0,0);let f=0,_=0,x=0,g=0,m=0,M=0,y=0,b=0,F=0,C=0,L=0;h.sort($x);for(let E=0,S=h.length;E<S;E++){let B=h[E],R=B.color,N=B.intensity,U=B.distance,W=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)c+=R.r*N,u+=R.g*N,d+=R.b*N;else if(B.isLightProbe){for(let j=0;j<9;j++)r.probe[j].addScaledVector(B.sh.coefficients[j],N);L++}else if(B.isDirectionalLight){let j=t.get(B);if(j.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let ee=B.shadow,$=i.get(B);$.shadowIntensity=ee.intensity,$.shadowBias=ee.bias,$.shadowNormalBias=ee.normalBias,$.shadowRadius=ee.radius,$.shadowMapSize=ee.mapSize,r.directionalShadow[f]=$,r.directionalShadowMap[f]=W,r.directionalShadowMatrix[f]=B.shadow.matrix,M++}r.directional[f]=j,f++}else if(B.isSpotLight){let j=t.get(B);j.position.setFromMatrixPosition(B.matrixWorld),j.color.copy(R).multiplyScalar(N),j.distance=U,j.coneCos=Math.cos(B.angle),j.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),j.decay=B.decay,r.spot[x]=j;let ee=B.shadow;if(B.map&&(r.spotLightMap[F]=B.map,F++,ee.updateMatrices(B),B.castShadow&&C++),r.spotLightMatrix[x]=ee.matrix,B.castShadow){let $=i.get(B);$.shadowIntensity=ee.intensity,$.shadowBias=ee.bias,$.shadowNormalBias=ee.normalBias,$.shadowRadius=ee.radius,$.shadowMapSize=ee.mapSize,r.spotShadow[x]=$,r.spotShadowMap[x]=W,b++}x++}else if(B.isRectAreaLight){let j=t.get(B);j.color.copy(R).multiplyScalar(N),j.halfWidth.set(B.width*.5,0,0),j.halfHeight.set(0,B.height*.5,0),r.rectArea[g]=j,g++}else if(B.isPointLight){let j=t.get(B);if(j.color.copy(B.color).multiplyScalar(B.intensity),j.distance=B.distance,j.decay=B.decay,B.castShadow){let ee=B.shadow,$=i.get(B);$.shadowIntensity=ee.intensity,$.shadowBias=ee.bias,$.shadowNormalBias=ee.normalBias,$.shadowRadius=ee.radius,$.shadowMapSize=ee.mapSize,$.shadowCameraNear=ee.camera.near,$.shadowCameraFar=ee.camera.far,r.pointShadow[_]=$,r.pointShadowMap[_]=W,r.pointShadowMatrix[_]=B.shadow.matrix,y++}r.point[_]=j,_++}else if(B.isHemisphereLight){let j=t.get(B);j.skyColor.copy(B.color).multiplyScalar(N),j.groundColor.copy(B.groundColor).multiplyScalar(N),r.hemi[m]=j,m++}}g>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ce.LTC_FLOAT_1,r.rectAreaLTC2=Ce.LTC_FLOAT_2):(r.rectAreaLTC1=Ce.LTC_HALF_1,r.rectAreaLTC2=Ce.LTC_HALF_2)),r.ambient[0]=c,r.ambient[1]=u,r.ambient[2]=d;let G=r.hash;(G.directionalLength!==f||G.pointLength!==_||G.spotLength!==x||G.rectAreaLength!==g||G.hemiLength!==m||G.numDirectionalShadows!==M||G.numPointShadows!==y||G.numSpotShadows!==b||G.numSpotMaps!==F||G.numLightProbes!==L)&&(r.directional.length=f,r.spot.length=x,r.rectArea.length=g,r.point.length=_,r.hemi.length=m,r.directionalShadow.length=M,r.directionalShadowMap.length=M,r.pointShadow.length=y,r.pointShadowMap.length=y,r.spotShadow.length=b,r.spotShadowMap.length=b,r.directionalShadowMatrix.length=M,r.pointShadowMatrix.length=y,r.spotLightMatrix.length=b+F-C,r.spotLightMap.length=F,r.numSpotLightShadowsWithMaps=C,r.numLightProbes=L,G.directionalLength=f,G.pointLength=_,G.spotLength=x,G.rectAreaLength=g,G.hemiLength=m,G.numDirectionalShadows=M,G.numPointShadows=y,G.numSpotShadows=b,G.numSpotMaps=F,G.numLightProbes=L,r.version=Kx++)}function l(h,c){let u=0,d=0,f=0,_=0,x=0,g=c.matrixWorldInverse;for(let m=0,M=h.length;m<M;m++){let y=h[m];if(y.isDirectionalLight){let b=r.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(g),u++}else if(y.isSpotLight){let b=r.spot[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let b=r.rectArea[_];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),s.identity(),n.copy(y.matrixWorld),n.premultiply(g),s.extractRotation(n),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(s),b.halfHeight.applyMatrix4(s),_++}else if(y.isPointLight){let b=r.point[d];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let b=r.hemi[x];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:r}}function Uu(e){let t=new e_(e),i=[],r=[];function a(c){h.camera=c,i.length=0,r.length=0}function n(c){i.push(c)}function s(c){r.push(c)}function o(){t.setup(i)}function l(c){t.setupView(i,c)}let h={lightsArray:i,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:a,state:h,setupLights:o,setupLightsView:l,pushLight:n,pushShadow:s}}function t_(e){let t=new WeakMap;function i(a,n=0){let s=t.get(a),o;return s===void 0?(o=new Uu(e),t.set(a,[o])):n>=s.length?(o=new Uu(e),s.push(o)):o=s[n],o}function r(){t=new WeakMap}return{get:i,dispose:r}}var Uh=class extends Zt{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Dh=class extends Zt{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},i_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function a_(e,t,i){let r=new C0,a=new fe,n=new fe,s=new lt,o=new Uh({depthPacking:uf}),l=new Dh,h={},c=i.maxTextureSize,u={[gr]:ii,[ii]:gr,[ji]:ji},d=new Oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:i_,fragmentShader:r_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let _=new tt;_.setAttribute("position",new pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Lt(_,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fh;let m=this.type;this.render=function(C,L,G){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;let E=e.getRenderTarget(),S=e.getActiveCubeFace(),B=e.getActiveMipmapLevel(),R=e.state;R.setBlending(fr),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let N=m!==Xi&&this.type===Xi,U=m===Xi&&this.type!==Xi;for(let W=0,j=C.length;W<j;W++){let ee=C[W],$=ee.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;a.copy($.mapSize);let he=$.getFrameExtents();if(a.multiply(he),n.copy($.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(n.x=Math.floor(c/he.x),a.x=n.x*he.x,$.mapSize.x=n.x),a.y>c&&(n.y=Math.floor(c/he.y),a.y=n.y*he.y,$.mapSize.y=n.y)),$.map===null||N===!0||U===!0){let De=this.type!==Xi?{minFilter:Vt,magFilter:Vt}:{};$.map!==null&&$.map.dispose(),$.map=new Di(a.x,a.y,De),$.map.texture.name=ee.name+".shadowMap",$.camera.updateProjectionMatrix()}e.setRenderTarget($.map),e.clear();let ye=$.getViewportCount();for(let De=0;De<ye;De++){let qe=$.getViewport(De);s.set(n.x*qe.x,n.y*qe.y,n.x*qe.z,n.y*qe.w),R.viewport(s),$.updateMatrices(ee,De),r=$.getFrustum(),b(L,G,$.camera,ee,this.type)}$.isPointLightShadow!==!0&&this.type===Xi&&M($,G),$.needsUpdate=!1}m=this.type,g.needsUpdate=!1,e.setRenderTarget(E,S,B)};function M(C,L){let G=t.update(x);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Di(a.x,a.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,e.setRenderTarget(C.mapPass),e.clear(),e.renderBufferDirect(L,null,G,d,x,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,e.setRenderTarget(C.map),e.clear(),e.renderBufferDirect(L,null,G,f,x,null)}function y(C,L,G,E){let S=null,B=G.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(B!==void 0)S=B;else if(S=G.isPointLight===!0?l:o,e.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let R=S.uuid,N=L.uuid,U=h[R];U===void 0&&(U={},h[R]=U);let W=U[N];W===void 0&&(W=S.clone(),U[N]=W,L.addEventListener("dispose",F)),S=W}if(S.visible=L.visible,S.wireframe=L.wireframe,E===Xi?S.side=L.shadowSide!==null?L.shadowSide:L.side:S.side=L.shadowSide!==null?L.shadowSide:u[L.side],S.alphaMap=L.alphaMap,S.alphaTest=L.alphaTest,S.map=L.map,S.clipShadows=L.clipShadows,S.clippingPlanes=L.clippingPlanes,S.clipIntersection=L.clipIntersection,S.displacementMap=L.displacementMap,S.displacementScale=L.displacementScale,S.displacementBias=L.displacementBias,S.wireframeLinewidth=L.wireframeLinewidth,S.linewidth=L.linewidth,G.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let R=e.properties.get(S);R.light=G}return S}function b(C,L,G,E,S){if(C.visible===!1)return;if(C.layers.test(L.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&S===Xi)&&(!C.frustumCulled||r.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,C.matrixWorld);let R=t.update(C),N=C.material;if(Array.isArray(N)){let U=R.groups;for(let W=0,j=U.length;W<j;W++){let ee=U[W],$=N[ee.materialIndex];if($&&$.visible){let he=y(C,$,E,S);C.onBeforeShadow(e,C,L,G,R,he,ee),e.renderBufferDirect(G,null,R,he,C,ee),C.onAfterShadow(e,C,L,G,R,he,ee)}}}else if(N.visible){let U=y(C,N,E,S);C.onBeforeShadow(e,C,L,G,R,U,null),e.renderBufferDirect(G,null,R,U,C,null),C.onAfterShadow(e,C,L,G,R,U,null)}}let B=C.children;for(let R=0,N=B.length;R<N;R++)b(B[R],L,G,E,S)}function F(C){C.target.removeEventListener("dispose",F);for(let L in h){let G=h[L],E=C.target.uuid;E in G&&(G[E].dispose(),delete G[E])}}}var n_={[zs]:Gs,[Hs]:Xs,[Vs]:js,[ya]:Ws,[Gs]:zs,[Xs]:Hs,[js]:Vs,[Ws]:ya};function s_(e,t){function i(){let V=!1,ge=new lt,ie=null,ce=new lt(0,0,0,0);return{setMask:function(Re){ie!==Re&&!V&&(e.colorMask(Re,Re,Re,Re),ie=Re)},setLocked:function(Re){V=Re},setClear:function(Re,de,it,ct,bt){bt===!0&&(Re*=ct,de*=ct,it*=ct),ge.set(Re,de,it,ct),ce.equals(ge)===!1&&(e.clearColor(Re,de,it,ct),ce.copy(ge))},reset:function(){V=!1,ie=null,ce.set(-1,0,0,0)}}}function r(){let V=!1,ge=!1,ie=null,ce=null,Re=null;return{setReversed:function(de){if(ge!==de){let it=t.get("EXT_clip_control");ge?it.clipControlEXT(it.LOWER_LEFT_EXT,it.ZERO_TO_ONE_EXT):it.clipControlEXT(it.LOWER_LEFT_EXT,it.NEGATIVE_ONE_TO_ONE_EXT);let ct=Re;Re=null,this.setClear(ct)}ge=de},getReversed:function(){return ge},setTest:function(de){de?be(e.DEPTH_TEST):He(e.DEPTH_TEST)},setMask:function(de){ie!==de&&!V&&(e.depthMask(de),ie=de)},setFunc:function(de){if(ge&&(de=n_[de]),ce!==de){switch(de){case zs:e.depthFunc(e.NEVER);break;case Gs:e.depthFunc(e.ALWAYS);break;case Hs:e.depthFunc(e.LESS);break;case ya:e.depthFunc(e.LEQUAL);break;case Vs:e.depthFunc(e.EQUAL);break;case Ws:e.depthFunc(e.GEQUAL);break;case Xs:e.depthFunc(e.GREATER);break;case js:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ce=de}},setLocked:function(de){V=de},setClear:function(de){Re!==de&&(ge&&(de=1-de),e.clearDepth(de),Re=de)},reset:function(){V=!1,ie=null,ce=null,Re=null,ge=!1}}}function a(){let V=!1,ge=null,ie=null,ce=null,Re=null,de=null,it=null,ct=null,bt=null;return{setTest:function(nt){V||(nt?be(e.STENCIL_TEST):He(e.STENCIL_TEST))},setMask:function(nt){ge!==nt&&!V&&(e.stencilMask(nt),ge=nt)},setFunc:function(nt,Gt,si){(ie!==nt||ce!==Gt||Re!==si)&&(e.stencilFunc(nt,Gt,si),ie=nt,ce=Gt,Re=si)},setOp:function(nt,Gt,si){(de!==nt||it!==Gt||ct!==si)&&(e.stencilOp(nt,Gt,si),de=nt,it=Gt,ct=si)},setLocked:function(nt){V=nt},setClear:function(nt){bt!==nt&&(e.clearStencil(nt),bt=nt)},reset:function(){V=!1,ge=null,ie=null,ce=null,Re=null,de=null,it=null,ct=null,bt=null}}}let n=new i,s=new r,o=new a,l=new WeakMap,h=new WeakMap,c={},u={},d=new WeakMap,f=[],_=null,x=!1,g=null,m=null,M=null,y=null,b=null,F=null,C=null,L=new Ie(0,0,0),G=0,E=!1,S=null,B=null,R=null,N=null,U=null,W=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,ee=0,$=e.getParameter(e.VERSION);$.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec($)[1]),j=ee>=1):$.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),j=ee>=2);let he=null,ye={},De=e.getParameter(e.SCISSOR_BOX),qe=e.getParameter(e.VIEWPORT),re=new lt().fromArray(De),_e=new lt().fromArray(qe);function Ne(V,ge,ie,ce){let Re=new Uint8Array(4),de=e.createTexture();e.bindTexture(V,de),e.texParameteri(V,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(V,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let it=0;it<ie;it++)V===e.TEXTURE_3D||V===e.TEXTURE_2D_ARRAY?e.texImage3D(ge,0,e.RGBA,1,1,ce,0,e.RGBA,e.UNSIGNED_BYTE,Re):e.texImage2D(ge+it,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Re);return de}let Ue={};Ue[e.TEXTURE_2D]=Ne(e.TEXTURE_2D,e.TEXTURE_2D,1),Ue[e.TEXTURE_CUBE_MAP]=Ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[e.TEXTURE_2D_ARRAY]=Ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ue[e.TEXTURE_3D]=Ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),be(e.DEPTH_TEST),s.setFunc(ya),we(!1),ve(Ql),be(e.CULL_FACE),Pe(fr);function be(V){c[V]!==!0&&(e.enable(V),c[V]=!0)}function He(V){c[V]!==!1&&(e.disable(V),c[V]=!1)}function Ze(V,ge){return u[V]!==ge?(e.bindFramebuffer(V,ge),u[V]=ge,V===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=ge),V===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=ge),!0):!1}function We(V,ge){let ie=f,ce=!1;if(V){ie=d.get(ge),ie===void 0&&(ie=[],d.set(ge,ie));let Re=V.textures;if(ie.length!==Re.length||ie[0]!==e.COLOR_ATTACHMENT0){for(let de=0,it=Re.length;de<it;de++)ie[de]=e.COLOR_ATTACHMENT0+de;ie.length=Re.length,ce=!0}}else ie[0]!==e.BACK&&(ie[0]=e.BACK,ce=!0);ce&&e.drawBuffers(ie)}function se(V){return _!==V?(e.useProgram(V),_=V,!0):!1}let Se={[Ur]:e.FUNC_ADD,[Ud]:e.FUNC_SUBTRACT,[Dd]:e.FUNC_REVERSE_SUBTRACT};Se[Nd]=e.MIN,Se[Od]=e.MAX;let k={[Bd]:e.ZERO,[Fd]:e.ONE,[kd]:e.SRC_COLOR,[Fs]:e.SRC_ALPHA,[Xd]:e.SRC_ALPHA_SATURATE,[Vd]:e.DST_COLOR,[Gd]:e.DST_ALPHA,[zd]:e.ONE_MINUS_SRC_COLOR,[ks]:e.ONE_MINUS_SRC_ALPHA,[Wd]:e.ONE_MINUS_DST_COLOR,[Hd]:e.ONE_MINUS_DST_ALPHA,[jd]:e.CONSTANT_COLOR,[qd]:e.ONE_MINUS_CONSTANT_COLOR,[Yd]:e.CONSTANT_ALPHA,[Zd]:e.ONE_MINUS_CONSTANT_ALPHA};function Pe(V,ge,ie,ce,Re,de,it,ct,bt,nt){if(V===fr){x===!0&&(He(e.BLEND),x=!1);return}if(x===!1&&(be(e.BLEND),x=!0),V!==Id){if(V!==g||nt!==E){if((m!==Ur||b!==Ur)&&(e.blendEquation(e.FUNC_ADD),m=Ur,b=Ur),nt)switch(V){case ga:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Jl:e.blendFunc(e.ONE,e.ONE);break;case Kl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case $l:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case ga:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Jl:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case Kl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case $l:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}M=null,y=null,F=null,C=null,L.set(0,0,0),G=0,g=V,E=nt}return}Re=Re||ge,de=de||ie,it=it||ce,(ge!==m||Re!==b)&&(e.blendEquationSeparate(Se[ge],Se[Re]),m=ge,b=Re),(ie!==M||ce!==y||de!==F||it!==C)&&(e.blendFuncSeparate(k[ie],k[ce],k[de],k[it]),M=ie,y=ce,F=de,C=it),(ct.equals(L)===!1||bt!==G)&&(e.blendColor(ct.r,ct.g,ct.b,bt),L.copy(ct),G=bt),g=V,E=!1}function Me(V,ge){V.side===ji?He(e.CULL_FACE):be(e.CULL_FACE);let ie=V.side===ii;ge&&(ie=!ie),we(ie),V.blending===ga&&V.transparent===!1?Pe(fr):Pe(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),s.setFunc(V.depthFunc),s.setTest(V.depthTest),s.setMask(V.depthWrite),n.setMask(V.colorWrite);let ce=V.stencilWrite;o.setTest(ce),ce&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ee(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?be(e.SAMPLE_ALPHA_TO_COVERAGE):He(e.SAMPLE_ALPHA_TO_COVERAGE)}function we(V){S!==V&&(V?e.frontFace(e.CW):e.frontFace(e.CCW),S=V)}function ve(V){V!==Ld?(be(e.CULL_FACE),V!==B&&(V===Ql?e.cullFace(e.BACK):V===Pd?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):He(e.CULL_FACE),B=V}function Ye(V){V!==R&&(j&&e.lineWidth(V),R=V)}function Ee(V,ge,ie){V?(be(e.POLYGON_OFFSET_FILL),(N!==ge||U!==ie)&&(e.polygonOffset(ge,ie),N=ge,U=ie)):He(e.POLYGON_OFFSET_FILL)}function Oe(V){V?be(e.SCISSOR_TEST):He(e.SCISSOR_TEST)}function z(V){V===void 0&&(V=e.TEXTURE0+W-1),he!==V&&(e.activeTexture(V),he=V)}function A(V,ge,ie){ie===void 0&&(he===null?ie=e.TEXTURE0+W-1:ie=he);let ce=ye[ie];ce===void 0&&(ce={type:void 0,texture:void 0},ye[ie]=ce),(ce.type!==V||ce.texture!==ge)&&(he!==ie&&(e.activeTexture(ie),he=ie),e.bindTexture(V,ge||Ue[V]),ce.type=V,ce.texture=ge)}function Z(){let V=ye[he];V!==void 0&&V.type!==void 0&&(e.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function ae(){try{e.compressedTexImage2D.apply(e,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function pe(){try{e.compressedTexImage3D.apply(e,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function v(){try{e.texSubImage2D.apply(e,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Y(){try{e.texSubImage3D.apply(e,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function X(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function J(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ne(){try{e.texStorage2D.apply(e,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function te(){try{e.texStorage3D.apply(e,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function le(){try{e.texImage2D.apply(e,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function oe(){try{e.texImage3D.apply(e,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Te(V){re.equals(V)===!1&&(e.scissor(V.x,V.y,V.z,V.w),re.copy(V))}function xe(V){_e.equals(V)===!1&&(e.viewport(V.x,V.y,V.z,V.w),_e.copy(V))}function Le(V,ge){let ie=h.get(ge);ie===void 0&&(ie=new WeakMap,h.set(ge,ie));let ce=ie.get(V);ce===void 0&&(ce=e.getUniformBlockIndex(ge,V.name),ie.set(V,ce))}function Fe(V,ge){let ie=h.get(ge).get(V);l.get(ge)!==ie&&(e.uniformBlockBinding(ge,ie,V.__bindingPointIndex),l.set(ge,ie))}function rt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),c={},he=null,ye={},u={},d=new WeakMap,f=[],_=null,x=!1,g=null,m=null,M=null,y=null,b=null,F=null,C=null,L=new Ie(0,0,0),G=0,E=!1,S=null,B=null,R=null,N=null,U=null,re.set(0,0,e.canvas.width,e.canvas.height),_e.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:be,disable:He,bindFramebuffer:Ze,drawBuffers:We,useProgram:se,setBlending:Pe,setMaterial:Me,setFlipSided:we,setCullFace:ve,setLineWidth:Ye,setPolygonOffset:Ee,setScissorTest:Oe,activeTexture:z,bindTexture:A,unbindTexture:Z,compressedTexImage2D:ae,compressedTexImage3D:pe,texImage2D:le,texImage3D:oe,updateUBOMapping:Le,uniformBlockBinding:Fe,texStorage2D:ne,texStorage3D:te,texSubImage2D:v,texSubImage3D:Y,compressedTexSubImage2D:X,compressedTexSubImage3D:J,scissor:Te,viewport:xe,reset:rt}}function o_(e,t){let i=e.image&&e.image.width?e.image.width/e.image.height:1;return i>t?(e.repeat.x=1,e.repeat.y=i/t,e.offset.x=0,e.offset.y=(1-e.repeat.y)/2):(e.repeat.x=t/i,e.repeat.y=1,e.offset.x=(1-e.repeat.x)/2,e.offset.y=0),e}function l_(e,t){let i=e.image&&e.image.width?e.image.width/e.image.height:1;return i>t?(e.repeat.x=t/i,e.repeat.y=1,e.offset.x=(1-e.repeat.x)/2,e.offset.y=0):(e.repeat.x=1,e.repeat.y=i/t,e.offset.x=0,e.offset.y=(1-e.repeat.y)/2),e}function h_(e){return e.repeat.x=1,e.repeat.y=1,e.offset.x=0,e.offset.y=0,e}function sh(e,t,i,r){let a=c_(r);switch(i){case _h:return e*t;case Mh:return e*t;case bh:return e*t*2;case Po:return e*t/a.components*a.byteLength;case T0:return e*t/a.components*a.byteLength;case Sh:return e*t*2/a.components*a.byteLength;case Io:return e*t*2/a.components*a.byteLength;case yh:return e*t*3/a.components*a.byteLength;case ti:return e*t*4/a.components*a.byteLength;case Uo:return e*t*4/a.components*a.byteLength;case Qn:case Jn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Kn:case $n:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ys:case Qs:return Math.max(e,16)*Math.max(t,8)/4;case qs:case Zs:return Math.max(e,8)*Math.max(t,8)/2;case Js:case Ks:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case $s:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case eo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case to:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case io:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ro:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ao:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case no:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case so:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case oo:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case lo:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ho:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case co:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case uo:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case fo:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case po:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case e0:case mo:case go:return Math.ceil(e/4)*Math.ceil(t/4)*16;case wh:case vo:return Math.ceil(e/4)*Math.ceil(t/4)*8;case xo:case _o:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function c_(e){switch(e){case Qi:case gh:return{byteLength:1,components:1};case ln:case vh:case fn:return{byteLength:2,components:1};case Ro:case Lo:return{byteLength:2,components:4};case xr:case Co:case ui:return{byteLength:4,components:1};case xh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}var u_={contain:o_,cover:l_,fill:h_,getByteLength:sh};function d_(e,t,i,r,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new fe,c=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(z,A){return f?new OffscreenCanvas(z,A):f0("canvas")}function x(z,A,Z){let ae=1,pe=Oe(z);if((pe.width>Z||pe.height>Z)&&(ae=Z/Math.max(pe.width,pe.height)),ae<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let v=Math.floor(ae*pe.width),Y=Math.floor(ae*pe.height);u===void 0&&(u=_(v,Y));let X=A?_(v,Y):u;return X.width=v,X.height=Y,X.getContext("2d").drawImage(z,0,0,v,Y),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+v+"x"+Y+")."),X}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),z;return z}function g(z){return z.generateMipmaps}function m(z){e.generateMipmap(z)}function M(z){return z.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?e.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function y(z,A,Z,ae,pe=!1){if(z!==null){if(e[z]!==void 0)return e[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let v=A;if(A===e.RED&&(Z===e.FLOAT&&(v=e.R32F),Z===e.HALF_FLOAT&&(v=e.R16F),Z===e.UNSIGNED_BYTE&&(v=e.R8)),A===e.RED_INTEGER&&(Z===e.UNSIGNED_BYTE&&(v=e.R8UI),Z===e.UNSIGNED_SHORT&&(v=e.R16UI),Z===e.UNSIGNED_INT&&(v=e.R32UI),Z===e.BYTE&&(v=e.R8I),Z===e.SHORT&&(v=e.R16I),Z===e.INT&&(v=e.R32I)),A===e.RG&&(Z===e.FLOAT&&(v=e.RG32F),Z===e.HALF_FLOAT&&(v=e.RG16F),Z===e.UNSIGNED_BYTE&&(v=e.RG8)),A===e.RG_INTEGER&&(Z===e.UNSIGNED_BYTE&&(v=e.RG8UI),Z===e.UNSIGNED_SHORT&&(v=e.RG16UI),Z===e.UNSIGNED_INT&&(v=e.RG32UI),Z===e.BYTE&&(v=e.RG8I),Z===e.SHORT&&(v=e.RG16I),Z===e.INT&&(v=e.RG32I)),A===e.RGB_INTEGER&&(Z===e.UNSIGNED_BYTE&&(v=e.RGB8UI),Z===e.UNSIGNED_SHORT&&(v=e.RGB16UI),Z===e.UNSIGNED_INT&&(v=e.RGB32UI),Z===e.BYTE&&(v=e.RGB8I),Z===e.SHORT&&(v=e.RGB16I),Z===e.INT&&(v=e.RGB32I)),A===e.RGBA_INTEGER&&(Z===e.UNSIGNED_BYTE&&(v=e.RGBA8UI),Z===e.UNSIGNED_SHORT&&(v=e.RGBA16UI),Z===e.UNSIGNED_INT&&(v=e.RGBA32UI),Z===e.BYTE&&(v=e.RGBA8I),Z===e.SHORT&&(v=e.RGBA16I),Z===e.INT&&(v=e.RGBA32I)),A===e.RGB&&Z===e.UNSIGNED_INT_5_9_9_9_REV&&(v=e.RGB9_E5),A===e.RGBA){let Y=pe?E0:at.getTransfer(ae);Z===e.FLOAT&&(v=e.RGBA32F),Z===e.HALF_FLOAT&&(v=e.RGBA16F),Z===e.UNSIGNED_BYTE&&(v=Y===dt?e.SRGB8_ALPHA8:e.RGBA8),Z===e.UNSIGNED_SHORT_4_4_4_4&&(v=e.RGBA4),Z===e.UNSIGNED_SHORT_5_5_5_1&&(v=e.RGB5_A1)}return(v===e.R16F||v===e.R32F||v===e.RG16F||v===e.RG32F||v===e.RGBA16F||v===e.RGBA32F)&&t.get("EXT_color_buffer_float"),v}function b(z,A){let Z;return z?A===null||A===xr||A===Ma?Z=e.DEPTH24_STENCIL8:A===ui?Z=e.DEPTH32F_STENCIL8:A===ln&&(Z=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===xr||A===Ma?Z=e.DEPTH_COMPONENT24:A===ui?Z=e.DEPTH_COMPONENT32F:A===ln&&(Z=e.DEPTH_COMPONENT16),Z}function F(z,A){return g(z)===!0||z.isFramebufferTexture&&z.minFilter!==Vt&&z.minFilter!==Nt?Math.log2(Math.max(A.width,A.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?A.mipmaps.length:1}function C(z){let A=z.target;A.removeEventListener("dispose",C),G(A),A.isVideoTexture&&c.delete(A)}function L(z){let A=z.target;A.removeEventListener("dispose",L),S(A)}function G(z){let A=r.get(z);if(A.__webglInit===void 0)return;let Z=z.source,ae=d.get(Z);if(ae){let pe=ae[A.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&E(z),Object.keys(ae).length===0&&d.delete(Z)}r.remove(z)}function E(z){let A=r.get(z);e.deleteTexture(A.__webglTexture);let Z=z.source,ae=d.get(Z);delete ae[A.__cacheKey],s.memory.textures--}function S(z){let A=r.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),r.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(A.__webglFramebuffer[ae]))for(let pe=0;pe<A.__webglFramebuffer[ae].length;pe++)e.deleteFramebuffer(A.__webglFramebuffer[ae][pe]);else e.deleteFramebuffer(A.__webglFramebuffer[ae]);A.__webglDepthbuffer&&e.deleteRenderbuffer(A.__webglDepthbuffer[ae])}else{if(Array.isArray(A.__webglFramebuffer))for(let ae=0;ae<A.__webglFramebuffer.length;ae++)e.deleteFramebuffer(A.__webglFramebuffer[ae]);else e.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&e.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&e.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ae=0;ae<A.__webglColorRenderbuffer.length;ae++)A.__webglColorRenderbuffer[ae]&&e.deleteRenderbuffer(A.__webglColorRenderbuffer[ae]);A.__webglDepthRenderbuffer&&e.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Z=z.textures;for(let ae=0,pe=Z.length;ae<pe;ae++){let v=r.get(Z[ae]);v.__webglTexture&&(e.deleteTexture(v.__webglTexture),s.memory.textures--),r.remove(Z[ae])}r.remove(z)}let B=0;function R(){B=0}function N(){let z=B;return z>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+a.maxTextures),B+=1,z}function U(z){let A=[];return A.push(z.wrapS),A.push(z.wrapT),A.push(z.wrapR||0),A.push(z.magFilter),A.push(z.minFilter),A.push(z.anisotropy),A.push(z.internalFormat),A.push(z.format),A.push(z.type),A.push(z.generateMipmaps),A.push(z.premultiplyAlpha),A.push(z.flipY),A.push(z.unpackAlignment),A.push(z.colorSpace),A.join()}function W(z,A){let Z=r.get(z);if(z.isVideoTexture&&Ye(z),z.isRenderTargetTexture===!1&&z.version>0&&Z.__version!==z.version){let ae=z.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{_e(Z,z,A);return}}i.bindTexture(e.TEXTURE_2D,Z.__webglTexture,e.TEXTURE0+A)}function j(z,A){let Z=r.get(z);if(z.version>0&&Z.__version!==z.version){_e(Z,z,A);return}i.bindTexture(e.TEXTURE_2D_ARRAY,Z.__webglTexture,e.TEXTURE0+A)}function ee(z,A){let Z=r.get(z);if(z.version>0&&Z.__version!==z.version){_e(Z,z,A);return}i.bindTexture(e.TEXTURE_3D,Z.__webglTexture,e.TEXTURE0+A)}function $(z,A){let Z=r.get(z);if(z.version>0&&Z.__version!==z.version){Ne(Z,z,A);return}i.bindTexture(e.TEXTURE_CUBE_MAP,Z.__webglTexture,e.TEXTURE0+A)}let he={[o0]:e.REPEAT,[Ei]:e.CLAMP_TO_EDGE,[l0]:e.MIRRORED_REPEAT},ye={[Vt]:e.NEAREST,[mh]:e.NEAREST_MIPMAP_NEAREST,[rn]:e.NEAREST_MIPMAP_LINEAR,[Nt]:e.LINEAR,[Zn]:e.LINEAR_MIPMAP_NEAREST,[qi]:e.LINEAR_MIPMAP_LINEAR},De={[ff]:e.NEVER,[_f]:e.ALWAYS,[pf]:e.LESS,[Eh]:e.LEQUAL,[mf]:e.EQUAL,[xf]:e.GEQUAL,[gf]:e.GREATER,[vf]:e.NOTEQUAL};function qe(z,A){if(A.type===ui&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Nt||A.magFilter===Zn||A.magFilter===rn||A.magFilter===qi||A.minFilter===Nt||A.minFilter===Zn||A.minFilter===rn||A.minFilter===qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(z,e.TEXTURE_WRAP_S,he[A.wrapS]),e.texParameteri(z,e.TEXTURE_WRAP_T,he[A.wrapT]),(z===e.TEXTURE_3D||z===e.TEXTURE_2D_ARRAY)&&e.texParameteri(z,e.TEXTURE_WRAP_R,he[A.wrapR]),e.texParameteri(z,e.TEXTURE_MAG_FILTER,ye[A.magFilter]),e.texParameteri(z,e.TEXTURE_MIN_FILTER,ye[A.minFilter]),A.compareFunction&&(e.texParameteri(z,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(z,e.TEXTURE_COMPARE_FUNC,De[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Vt||A.minFilter!==rn&&A.minFilter!==qi||A.type===ui&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");e.texParameterf(z,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,a.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function re(z,A){let Z=!1;z.__webglInit===void 0&&(z.__webglInit=!0,A.addEventListener("dispose",C));let ae=A.source,pe=d.get(ae);pe===void 0&&(pe={},d.set(ae,pe));let v=U(A);if(v!==z.__cacheKey){pe[v]===void 0&&(pe[v]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,Z=!0),pe[v].usedTimes++;let Y=pe[z.__cacheKey];Y!==void 0&&(pe[z.__cacheKey].usedTimes--,Y.usedTimes===0&&E(A)),z.__cacheKey=v,z.__webglTexture=pe[v].texture}return Z}function _e(z,A,Z){let ae=e.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ae=e.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ae=e.TEXTURE_3D);let pe=re(z,A),v=A.source;i.bindTexture(ae,z.__webglTexture,e.TEXTURE0+Z);let Y=r.get(v);if(v.version!==Y.__version||pe===!0){i.activeTexture(e.TEXTURE0+Z);let X=at.getPrimaries(at.workingColorSpace),J=A.colorSpace===cr?null:at.getPrimaries(A.colorSpace),ne=A.colorSpace===cr||X===J?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let te=x(A.image,!1,a.maxTextureSize);te=Ee(A,te);let le=n.convert(A.format,A.colorSpace),oe=n.convert(A.type),Te=y(A.internalFormat,le,oe,A.colorSpace,A.isVideoTexture);qe(ae,A);let xe,Le=A.mipmaps,Fe=A.isVideoTexture!==!0,rt=Y.__version===void 0||pe===!0,V=v.dataReady,ge=F(A,te);if(A.isDepthTexture)Te=b(A.format===ba,A.type),rt&&(Fe?i.texStorage2D(e.TEXTURE_2D,1,Te,te.width,te.height):i.texImage2D(e.TEXTURE_2D,0,Te,te.width,te.height,0,le,oe,null));else if(A.isDataTexture)if(Le.length>0){Fe&&rt&&i.texStorage2D(e.TEXTURE_2D,ge,Te,Le[0].width,Le[0].height);for(let ie=0,ce=Le.length;ie<ce;ie++)xe=Le[ie],Fe?V&&i.texSubImage2D(e.TEXTURE_2D,ie,0,0,xe.width,xe.height,le,oe,xe.data):i.texImage2D(e.TEXTURE_2D,ie,Te,xe.width,xe.height,0,le,oe,xe.data);A.generateMipmaps=!1}else Fe?(rt&&i.texStorage2D(e.TEXTURE_2D,ge,Te,te.width,te.height),V&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,te.width,te.height,le,oe,te.data)):i.texImage2D(e.TEXTURE_2D,0,Te,te.width,te.height,0,le,oe,te.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Fe&&rt&&i.texStorage3D(e.TEXTURE_2D_ARRAY,ge,Te,Le[0].width,Le[0].height,te.depth);for(let ie=0,ce=Le.length;ie<ce;ie++)if(xe=Le[ie],A.format!==ti)if(le!==null)if(Fe){if(V)if(A.layerUpdates.size>0){let Re=sh(xe.width,xe.height,A.format,A.type);for(let de of A.layerUpdates){let it=xe.data.subarray(de*Re/xe.data.BYTES_PER_ELEMENT,(de+1)*Re/xe.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,de,xe.width,xe.height,1,le,it)}A.clearLayerUpdates()}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,0,xe.width,xe.height,te.depth,le,xe.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ie,Te,xe.width,xe.height,te.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?V&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,0,xe.width,xe.height,te.depth,le,oe,xe.data):i.texImage3D(e.TEXTURE_2D_ARRAY,ie,Te,xe.width,xe.height,te.depth,0,le,oe,xe.data)}else{Fe&&rt&&i.texStorage2D(e.TEXTURE_2D,ge,Te,Le[0].width,Le[0].height);for(let ie=0,ce=Le.length;ie<ce;ie++)xe=Le[ie],A.format!==ti?le!==null?Fe?V&&i.compressedTexSubImage2D(e.TEXTURE_2D,ie,0,0,xe.width,xe.height,le,xe.data):i.compressedTexImage2D(e.TEXTURE_2D,ie,Te,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?V&&i.texSubImage2D(e.TEXTURE_2D,ie,0,0,xe.width,xe.height,le,oe,xe.data):i.texImage2D(e.TEXTURE_2D,ie,Te,xe.width,xe.height,0,le,oe,xe.data)}else if(A.isDataArrayTexture)if(Fe){if(rt&&i.texStorage3D(e.TEXTURE_2D_ARRAY,ge,Te,te.width,te.height,te.depth),V)if(A.layerUpdates.size>0){let ie=sh(te.width,te.height,A.format,A.type);for(let ce of A.layerUpdates){let Re=te.data.subarray(ce*ie/te.data.BYTES_PER_ELEMENT,(ce+1)*ie/te.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ce,te.width,te.height,1,le,oe,Re)}A.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,le,oe,te.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,Te,te.width,te.height,te.depth,0,le,oe,te.data);else if(A.isData3DTexture)Fe?(rt&&i.texStorage3D(e.TEXTURE_3D,ge,Te,te.width,te.height,te.depth),V&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,le,oe,te.data)):i.texImage3D(e.TEXTURE_3D,0,Te,te.width,te.height,te.depth,0,le,oe,te.data);else if(A.isFramebufferTexture){if(rt)if(Fe)i.texStorage2D(e.TEXTURE_2D,ge,Te,te.width,te.height);else{let ie=te.width,ce=te.height;for(let Re=0;Re<ge;Re++)i.texImage2D(e.TEXTURE_2D,Re,Te,ie,ce,0,le,oe,null),ie>>=1,ce>>=1}}else if(Le.length>0){if(Fe&&rt){let ie=Oe(Le[0]);i.texStorage2D(e.TEXTURE_2D,ge,Te,ie.width,ie.height)}for(let ie=0,ce=Le.length;ie<ce;ie++)xe=Le[ie],Fe?V&&i.texSubImage2D(e.TEXTURE_2D,ie,0,0,le,oe,xe):i.texImage2D(e.TEXTURE_2D,ie,Te,le,oe,xe);A.generateMipmaps=!1}else if(Fe){if(rt){let ie=Oe(te);i.texStorage2D(e.TEXTURE_2D,ge,Te,ie.width,ie.height)}V&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,le,oe,te)}else i.texImage2D(e.TEXTURE_2D,0,Te,le,oe,te);g(A)&&m(ae),Y.__version=v.version,A.onUpdate&&A.onUpdate(A)}z.__version=A.version}function Ne(z,A,Z){if(A.image.length!==6)return;let ae=re(z,A),pe=A.source;i.bindTexture(e.TEXTURE_CUBE_MAP,z.__webglTexture,e.TEXTURE0+Z);let v=r.get(pe);if(pe.version!==v.__version||ae===!0){i.activeTexture(e.TEXTURE0+Z);let Y=at.getPrimaries(at.workingColorSpace),X=A.colorSpace===cr?null:at.getPrimaries(A.colorSpace),J=A.colorSpace===cr||Y===X?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ne=A.isCompressedTexture||A.image[0].isCompressedTexture,te=A.image[0]&&A.image[0].isDataTexture,le=[];for(let ce=0;ce<6;ce++)!ne&&!te?le[ce]=x(A.image[ce],!0,a.maxCubemapSize):le[ce]=te?A.image[ce].image:A.image[ce],le[ce]=Ee(A,le[ce]);let oe=le[0],Te=n.convert(A.format,A.colorSpace),xe=n.convert(A.type),Le=y(A.internalFormat,Te,xe,A.colorSpace),Fe=A.isVideoTexture!==!0,rt=v.__version===void 0||ae===!0,V=pe.dataReady,ge=F(A,oe);qe(e.TEXTURE_CUBE_MAP,A);let ie;if(ne){Fe&&rt&&i.texStorage2D(e.TEXTURE_CUBE_MAP,ge,Le,oe.width,oe.height);for(let ce=0;ce<6;ce++){ie=le[ce].mipmaps;for(let Re=0;Re<ie.length;Re++){let de=ie[Re];A.format!==ti?Te!==null?Fe?V&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re,0,0,de.width,de.height,Te,de.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re,Le,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?V&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re,0,0,de.width,de.height,Te,xe,de.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re,Le,de.width,de.height,0,Te,xe,de.data)}}}else{if(ie=A.mipmaps,Fe&&rt){ie.length>0&&ge++;let ce=Oe(le[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,ge,Le,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(te){Fe?V&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,le[ce].width,le[ce].height,Te,xe,le[ce].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Le,le[ce].width,le[ce].height,0,Te,xe,le[ce].data);for(let Re=0;Re<ie.length;Re++){let de=ie[Re].image[ce].image;Fe?V&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re+1,0,0,de.width,de.height,Te,xe,de.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re+1,Le,de.width,de.height,0,Te,xe,de.data)}}else{Fe?V&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Te,xe,le[ce]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Le,Te,xe,le[ce]);for(let Re=0;Re<ie.length;Re++){let de=ie[Re];Fe?V&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re+1,0,0,Te,xe,de.image[ce]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re+1,Le,Te,xe,de.image[ce])}}}g(A)&&m(e.TEXTURE_CUBE_MAP),v.__version=pe.version,A.onUpdate&&A.onUpdate(A)}z.__version=A.version}function Ue(z,A,Z,ae,pe,v){let Y=n.convert(Z.format,Z.colorSpace),X=n.convert(Z.type),J=y(Z.internalFormat,Y,X,Z.colorSpace),ne=r.get(A),te=r.get(Z);if(te.__renderTarget=A,!ne.__hasExternalTextures){let le=Math.max(1,A.width>>v),oe=Math.max(1,A.height>>v);pe===e.TEXTURE_3D||pe===e.TEXTURE_2D_ARRAY?i.texImage3D(pe,v,J,le,oe,A.depth,0,Y,X,null):i.texImage2D(pe,v,J,le,oe,0,Y,X,null)}i.bindFramebuffer(e.FRAMEBUFFER,z),ve(A)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ae,pe,te.__webglTexture,0,we(A)):(pe===e.TEXTURE_2D||pe>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ae,pe,te.__webglTexture,v),i.bindFramebuffer(e.FRAMEBUFFER,null)}function be(z,A,Z){if(e.bindRenderbuffer(e.RENDERBUFFER,z),A.depthBuffer){let ae=A.depthTexture,pe=ae&&ae.isDepthTexture?ae.type:null,v=b(A.stencilBuffer,pe),Y=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,X=we(A);ve(A)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,X,v,A.width,A.height):Z?e.renderbufferStorageMultisample(e.RENDERBUFFER,X,v,A.width,A.height):e.renderbufferStorage(e.RENDERBUFFER,v,A.width,A.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Y,e.RENDERBUFFER,z)}else{let ae=A.textures;for(let pe=0;pe<ae.length;pe++){let v=ae[pe],Y=n.convert(v.format,v.colorSpace),X=n.convert(v.type),J=y(v.internalFormat,Y,X,v.colorSpace),ne=we(A);Z&&ve(A)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,ne,J,A.width,A.height):ve(A)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ne,J,A.width,A.height):e.renderbufferStorage(e.RENDERBUFFER,J,A.width,A.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function He(z,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(e.FRAMEBUFFER,z),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=r.get(A.depthTexture);Z.__renderTarget=A,(!Z.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),W(A.depthTexture,0);let ae=Z.__webglTexture,pe=we(A);if(A.depthTexture.format===va)ve(A)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ae,0,pe):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ae,0);else if(A.depthTexture.format===ba)ve(A)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ae,0,pe):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function Ze(z){let A=r.get(z),Z=z.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==z.depthTexture){let ae=z.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ae){let pe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ae.removeEventListener("dispose",pe)};ae.addEventListener("dispose",pe),A.__depthDisposeCallback=pe}A.__boundDepthTexture=ae}if(z.depthTexture&&!A.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");He(A.__webglFramebuffer,z)}else if(Z){A.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(i.bindFramebuffer(e.FRAMEBUFFER,A.__webglFramebuffer[ae]),A.__webglDepthbuffer[ae]===void 0)A.__webglDepthbuffer[ae]=e.createRenderbuffer(),be(A.__webglDepthbuffer[ae],z,!1);else{let pe=z.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,v=A.__webglDepthbuffer[ae];e.bindRenderbuffer(e.RENDERBUFFER,v),e.framebufferRenderbuffer(e.FRAMEBUFFER,pe,e.RENDERBUFFER,v)}}else if(i.bindFramebuffer(e.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=e.createRenderbuffer(),be(A.__webglDepthbuffer,z,!1);else{let ae=z.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pe=A.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,pe),e.framebufferRenderbuffer(e.FRAMEBUFFER,ae,e.RENDERBUFFER,pe)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function We(z,A,Z){let ae=r.get(z);A!==void 0&&Ue(ae.__webglFramebuffer,z,z.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),Z!==void 0&&Ze(z)}function se(z){let A=z.texture,Z=r.get(z),ae=r.get(A);z.addEventListener("dispose",L);let pe=z.textures,v=z.isWebGLCubeRenderTarget===!0,Y=pe.length>1;if(Y||(ae.__webglTexture===void 0&&(ae.__webglTexture=e.createTexture()),ae.__version=A.version,s.memory.textures++),v){Z.__webglFramebuffer=[];for(let X=0;X<6;X++)if(A.mipmaps&&A.mipmaps.length>0){Z.__webglFramebuffer[X]=[];for(let J=0;J<A.mipmaps.length;J++)Z.__webglFramebuffer[X][J]=e.createFramebuffer()}else Z.__webglFramebuffer[X]=e.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){Z.__webglFramebuffer=[];for(let X=0;X<A.mipmaps.length;X++)Z.__webglFramebuffer[X]=e.createFramebuffer()}else Z.__webglFramebuffer=e.createFramebuffer();if(Y)for(let X=0,J=pe.length;X<J;X++){let ne=r.get(pe[X]);ne.__webglTexture===void 0&&(ne.__webglTexture=e.createTexture(),s.memory.textures++)}if(z.samples>0&&ve(z)===!1){Z.__webglMultisampledFramebuffer=e.createFramebuffer(),Z.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let X=0;X<pe.length;X++){let J=pe[X];Z.__webglColorRenderbuffer[X]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,Z.__webglColorRenderbuffer[X]);let ne=n.convert(J.format,J.colorSpace),te=n.convert(J.type),le=y(J.internalFormat,ne,te,J.colorSpace,z.isXRRenderTarget===!0),oe=we(z);e.renderbufferStorageMultisample(e.RENDERBUFFER,oe,le,z.width,z.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+X,e.RENDERBUFFER,Z.__webglColorRenderbuffer[X])}e.bindRenderbuffer(e.RENDERBUFFER,null),z.depthBuffer&&(Z.__webglDepthRenderbuffer=e.createRenderbuffer(),be(Z.__webglDepthRenderbuffer,z,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(v){i.bindTexture(e.TEXTURE_CUBE_MAP,ae.__webglTexture),qe(e.TEXTURE_CUBE_MAP,A);for(let X=0;X<6;X++)if(A.mipmaps&&A.mipmaps.length>0)for(let J=0;J<A.mipmaps.length;J++)Ue(Z.__webglFramebuffer[X][J],z,A,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+X,J);else Ue(Z.__webglFramebuffer[X],z,A,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);g(A)&&m(e.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Y){for(let X=0,J=pe.length;X<J;X++){let ne=pe[X],te=r.get(ne);i.bindTexture(e.TEXTURE_2D,te.__webglTexture),qe(e.TEXTURE_2D,ne),Ue(Z.__webglFramebuffer,z,ne,e.COLOR_ATTACHMENT0+X,e.TEXTURE_2D,0),g(ne)&&m(e.TEXTURE_2D)}i.unbindTexture()}else{let X=e.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(X=z.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(X,ae.__webglTexture),qe(X,A),A.mipmaps&&A.mipmaps.length>0)for(let J=0;J<A.mipmaps.length;J++)Ue(Z.__webglFramebuffer[J],z,A,e.COLOR_ATTACHMENT0,X,J);else Ue(Z.__webglFramebuffer,z,A,e.COLOR_ATTACHMENT0,X,0);g(A)&&m(X),i.unbindTexture()}z.depthBuffer&&Ze(z)}function Se(z){let A=z.textures;for(let Z=0,ae=A.length;Z<ae;Z++){let pe=A[Z];if(g(pe)){let v=M(z),Y=r.get(pe).__webglTexture;i.bindTexture(v,Y),m(v),i.unbindTexture()}}}let k=[],Pe=[];function Me(z){if(z.samples>0){if(ve(z)===!1){let A=z.textures,Z=z.width,ae=z.height,pe=e.COLOR_BUFFER_BIT,v=z.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Y=r.get(z),X=A.length>1;if(X)for(let J=0;J<A.length;J++)i.bindFramebuffer(e.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+J,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,Y.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+J,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,Y.__webglMultisampledFramebuffer),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Y.__webglFramebuffer);for(let J=0;J<A.length;J++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(pe|=e.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(pe|=e.STENCIL_BUFFER_BIT)),X){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Y.__webglColorRenderbuffer[J]);let ne=r.get(A[J]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ne,0)}e.blitFramebuffer(0,0,Z,ae,0,0,Z,ae,pe,e.NEAREST),l===!0&&(k.length=0,Pe.length=0,k.push(e.COLOR_ATTACHMENT0+J),z.depthBuffer&&z.resolveDepthBuffer===!1&&(k.push(v),Pe.push(v),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Pe)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,k))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),X)for(let J=0;J<A.length;J++){i.bindFramebuffer(e.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+J,e.RENDERBUFFER,Y.__webglColorRenderbuffer[J]);let ne=r.get(A[J]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,Y.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+J,e.TEXTURE_2D,ne,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Y.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&l){let A=z.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[A])}}}function we(z){return Math.min(a.maxSamples,z.samples)}function ve(z){let A=r.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ye(z){let A=s.render.frame;c.get(z)!==A&&(c.set(z,A),z.update())}function Ee(z,A){let Z=z.colorSpace,ae=z.format,pe=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||Z!==wa&&Z!==cr&&(at.getTransfer(Z)===dt?(ae!==ti||pe!==Qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),A}function Oe(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(h.width=z.naturalWidth||z.width,h.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(h.width=z.displayWidth,h.height=z.displayHeight):(h.width=z.width,h.height=z.height),h}this.allocateTextureUnit=N,this.resetTextureUnits=R,this.setTexture2D=W,this.setTexture2DArray=j,this.setTexture3D=ee,this.setTextureCube=$,this.rebindTextures=We,this.setupRenderTarget=se,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=ve}function Hf(e,t){function i(r,a=cr){let n,s=at.getTransfer(a);if(r===Qi)return e.UNSIGNED_BYTE;if(r===Ro)return e.UNSIGNED_SHORT_4_4_4_4;if(r===Lo)return e.UNSIGNED_SHORT_5_5_5_1;if(r===xh)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===gh)return e.BYTE;if(r===vh)return e.SHORT;if(r===ln)return e.UNSIGNED_SHORT;if(r===Co)return e.INT;if(r===xr)return e.UNSIGNED_INT;if(r===ui)return e.FLOAT;if(r===fn)return e.HALF_FLOAT;if(r===_h)return e.ALPHA;if(r===yh)return e.RGB;if(r===ti)return e.RGBA;if(r===Mh)return e.LUMINANCE;if(r===bh)return e.LUMINANCE_ALPHA;if(r===va)return e.DEPTH_COMPONENT;if(r===ba)return e.DEPTH_STENCIL;if(r===Po)return e.RED;if(r===T0)return e.RED_INTEGER;if(r===Sh)return e.RG;if(r===Io)return e.RG_INTEGER;if(r===Uo)return e.RGBA_INTEGER;if(r===Qn||r===Jn||r===Kn||r===$n)if(s===dt)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===Qn)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Jn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Kn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===$n)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===Qn)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Jn)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Kn)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===$n)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===qs||r===Ys||r===Zs||r===Qs)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===qs)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ys)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Zs)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Qs)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Js||r===Ks||r===$s)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===Js||r===Ks)return s===dt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===$s)return s===dt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===eo||r===to||r===io||r===ro||r===ao||r===no||r===so||r===oo||r===lo||r===ho||r===co||r===uo||r===fo||r===po)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===eo)return s===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===to)return s===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===io)return s===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ro)return s===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===ao)return s===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===no)return s===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===so)return s===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===oo)return s===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===lo)return s===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ho)return s===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===co)return s===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===uo)return s===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===fo)return s===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===po)return s===dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===e0||r===mo||r===go)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===e0)return s===dt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===mo)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===go)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===wh||r===vo||r===xo||r===_o)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===e0)return n.COMPRESSED_RED_RGTC1_EXT;if(r===vo)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===xo)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===_o)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ma?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var Vf=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},fa=class extends ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},f_={type:"move"},Dl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let _ of e.hand.values()){let x=t.getJointPose(_,i),g=this._getHandJoint(l,_);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],u=h.position.distanceTo(c.position),d=.02,f=.005;l.inputState.pinching&&u>d+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(f_)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new fa;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},p_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,g_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new zt,a=e.properties.get(r);a.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Oi({vertexShader:p_,fragmentShader:m_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new R0(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},v_=class extends Ji{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,h=null,c=null,u=null,d=null,f=null,_=new g_,x=t.getContextAttributes(),g=null,m=null,M=[],y=[],b=new fe,F=null,C=new Ht;C.viewport=new lt;let L=new Ht;L.viewport=new lt;let G=[C,L],E=new Vf,S=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let _e=M[re];return _e===void 0&&(_e=new Dl,M[re]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(re){let _e=M[re];return _e===void 0&&(_e=new Dl,M[re]=_e),_e.getGripSpace()},this.getHand=function(re){let _e=M[re];return _e===void 0&&(_e=new Dl,M[re]=_e),_e.getHandSpace()};function R(re){let _e=y.indexOf(re.inputSource);if(_e===-1)return;let Ne=M[_e];Ne!==void 0&&(Ne.update(re.inputSource,re.frame,l||n),Ne.dispatchEvent({type:re.type,data:re.inputSource}))}function N(){r.removeEventListener("select",R),r.removeEventListener("selectstart",R),r.removeEventListener("selectend",R),r.removeEventListener("squeeze",R),r.removeEventListener("squeezestart",R),r.removeEventListener("squeezeend",R),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",U);for(let re=0;re<M.length;re++){let _e=y[re];_e!==null&&(y[re]=null,M[re].disconnect(_e))}S=null,B=null,_.reset(),e.setRenderTarget(g),d=null,u=null,c=null,r=null,m=null,qe.stop(),i.isPresenting=!1,e.setPixelRatio(F),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){a=re,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){s=re,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(re){l=re},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return c},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(re){if(r=re,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",R),r.addEventListener("selectstart",R),r.addEventListener("selectend",R),r.addEventListener("squeeze",R),r.addEventListener("squeezestart",R),r.addEventListener("squeezeend",R),r.addEventListener("end",N),r.addEventListener("inputsourceschange",U),x.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(b),r.renderState.layers===void 0){let _e={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(r,t,_e),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new Di(d.framebufferWidth,d.framebufferHeight,{format:ti,type:Qi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let _e=null,Ne=null,Ue=null;x.depth&&(Ue=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=x.stencil?ba:va,Ne=x.stencil?Ma:xr);let be={colorFormat:t.RGBA8,depthFormat:Ue,scaleFactor:a};c=new XRWebGLBinding(r,t),u=c.createProjectionLayer(be),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),m=new Di(u.textureWidth,u.textureHeight,{format:ti,type:Qi,depthTexture:new Ih(u.textureWidth,u.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}m.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),qe.setContext(r),qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function U(re){for(let _e=0;_e<re.removed.length;_e++){let Ne=re.removed[_e],Ue=y.indexOf(Ne);Ue>=0&&(y[Ue]=null,M[Ue].disconnect(Ne))}for(let _e=0;_e<re.added.length;_e++){let Ne=re.added[_e],Ue=y.indexOf(Ne);if(Ue===-1){for(let He=0;He<M.length;He++)if(He>=y.length){y.push(Ne),Ue=He;break}else if(y[He]===null){y[He]=Ne,Ue=He;break}if(Ue===-1)break}let be=M[Ue];be&&be.connect(Ne)}}let W=new O,j=new O;function ee(re,_e,Ne){W.setFromMatrixPosition(_e.matrixWorld),j.setFromMatrixPosition(Ne.matrixWorld);let Ue=W.distanceTo(j),be=_e.projectionMatrix.elements,He=Ne.projectionMatrix.elements,Ze=be[14]/(be[10]-1),We=be[14]/(be[10]+1),se=(be[9]+1)/be[5],Se=(be[9]-1)/be[5],k=(be[8]-1)/be[0],Pe=(He[8]+1)/He[0],Me=Ze*k,we=Ze*Pe,ve=Ue/(-k+Pe),Ye=ve*-k;if(_e.matrixWorld.decompose(re.position,re.quaternion,re.scale),re.translateX(Ye),re.translateZ(ve),re.matrixWorld.compose(re.position,re.quaternion,re.scale),re.matrixWorldInverse.copy(re.matrixWorld).invert(),be[10]===-1)re.projectionMatrix.copy(_e.projectionMatrix),re.projectionMatrixInverse.copy(_e.projectionMatrixInverse);else{let Ee=Ze+ve,Oe=We+ve,z=Me-Ye,A=we+(Ue-Ye),Z=se*We/Oe*Ee,ae=Se*We/Oe*Ee;re.projectionMatrix.makePerspective(z,A,Z,ae,Ee,Oe),re.projectionMatrixInverse.copy(re.projectionMatrix).invert()}}function $(re,_e){_e===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(_e.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(r===null)return;let _e=re.near,Ne=re.far;_.texture!==null&&(_.depthNear>0&&(_e=_.depthNear),_.depthFar>0&&(Ne=_.depthFar)),E.near=L.near=C.near=_e,E.far=L.far=C.far=Ne,(S!==E.near||B!==E.far)&&(r.updateRenderState({depthNear:E.near,depthFar:E.far}),S=E.near,B=E.far),C.layers.mask=re.layers.mask|2,L.layers.mask=re.layers.mask|4,E.layers.mask=C.layers.mask|L.layers.mask;let Ue=re.parent,be=E.cameras;$(E,Ue);for(let He=0;He<be.length;He++)$(be[He],Ue);be.length===2?ee(E,C,L):E.projectionMatrix.copy(C.projectionMatrix),he(re,E,Ue)};function he(re,_e,Ne){Ne===null?re.matrix.copy(_e.matrixWorld):(re.matrix.copy(Ne.matrixWorld),re.matrix.invert(),re.matrix.multiply(_e.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(_e.projectionMatrix),re.projectionMatrixInverse.copy(_e.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=hn*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(u===null&&d===null))return o},this.setFoveation=function(re){o=re,u!==null&&(u.fixedFoveation=re),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=re)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(E)};let ye=null;function De(re,_e){if(h=_e.getViewerPose(l||n),f=_e,h!==null){let Ne=h.views;d!==null&&(e.setRenderTargetFramebuffer(m,d.framebuffer),e.setRenderTarget(m));let Ue=!1;Ne.length!==E.cameras.length&&(E.cameras.length=0,Ue=!0);for(let He=0;He<Ne.length;He++){let Ze=Ne[He],We=null;if(d!==null)We=d.getViewport(Ze);else{let Se=c.getViewSubImage(u,Ze);We=Se.viewport,He===0&&(e.setRenderTargetTextures(m,Se.colorTexture,u.ignoreDepthValues?void 0:Se.depthStencilTexture),e.setRenderTarget(m))}let se=G[He];se===void 0&&(se=new Ht,se.layers.enable(He),se.viewport=new lt,G[He]=se),se.matrix.fromArray(Ze.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(Ze.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(We.x,We.y,We.width,We.height),He===0&&(E.matrix.copy(se.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Ue===!0&&E.cameras.push(se)}let be=r.enabledFeatures;if(be&&be.includes("depth-sensing")){let He=c.getDepthInformation(Ne[0]);He&&He.isValid&&He.texture&&_.init(e,He,r.renderState)}}for(let Ne=0;Ne<M.length;Ne++){let Ue=y[Ne],be=M[Ne];Ue!==null&&be!==void 0&&be.update(Ue,_e,l||n)}ye&&ye(re,_e),_e.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_e}),f=null}let qe=new Of;qe.setAnimationLoop(De),this.setAnimationLoop=function(re){ye=re},this.dispose=function(){}}},Kr=new Ni,x_=new Je;function __(e,t){function i(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function r(g,m){m.color.getRGB(g.fogColor.value,If(e)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function a(g,m,M,y,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?n(g,m):m.isMeshToonMaterial?(n(g,m),u(g,m)):m.isMeshPhongMaterial?(n(g,m),c(g,m)):m.isMeshStandardMaterial?(n(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,b)):m.isMeshMatcapMaterial?(n(g,m),_(g,m)):m.isMeshDepthMaterial?n(g,m):m.isMeshDistanceMaterial?(n(g,m),x(g,m)):m.isMeshNormalMaterial?n(g,m):m.isLineBasicMaterial?(s(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,M,y):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function n(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,i(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,i(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,i(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ii&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,i(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ii&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,i(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,i(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,i(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=t.get(m),y=M.envMap,b=M.envMapRotation;y&&(g.envMap.value=y,Kr.copy(b),Kr.x*=-1,Kr.y*=-1,Kr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Kr.y*=-1,Kr.z*=-1),g.envMapRotation.value.setFromMatrix4(x_.makeRotationFromEuler(Kr)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,i(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,i(m.aoMap,g.aoMapTransform))}function s(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,i(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=y*.5,m.map&&(g.map.value=m.map,i(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,i(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,i(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,i(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,i(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,i(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,i(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,i(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,i(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,i(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,i(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ii&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,i(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,i(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,i(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,i(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,i(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,i(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,i(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function y_(e,t,i,r){let a={},n={},s=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){let b=y.program;r.uniformBlockBinding(M,b)}function h(M,y){let b=a[M.id];b===void 0&&(_(M),b=c(M),a[M.id]=b,M.addEventListener("dispose",g));let F=y.program;r.updateUBOMapping(M,F);let C=t.render.frame;n[M.id]!==C&&(d(M),n[M.id]=C)}function c(M){let y=u();M.__bindingPointIndex=y;let b=e.createBuffer(),F=M.__size,C=M.usage;return e.bindBuffer(e.UNIFORM_BUFFER,b),e.bufferData(e.UNIFORM_BUFFER,F,C),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,y,b),b}function u(){for(let M=0;M<o;M++)if(s.indexOf(M)===-1)return s.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let y=a[M.id],b=M.uniforms,F=M.__cache;e.bindBuffer(e.UNIFORM_BUFFER,y);for(let C=0,L=b.length;C<L;C++){let G=Array.isArray(b[C])?b[C]:[b[C]];for(let E=0,S=G.length;E<S;E++){let B=G[E];if(f(B,C,E,F)===!0){let R=B.__offset,N=Array.isArray(B.value)?B.value:[B.value],U=0;for(let W=0;W<N.length;W++){let j=N[W],ee=x(j);typeof j=="number"||typeof j=="boolean"?(B.__data[0]=j,e.bufferSubData(e.UNIFORM_BUFFER,R+U,B.__data)):j.isMatrix3?(B.__data[0]=j.elements[0],B.__data[1]=j.elements[1],B.__data[2]=j.elements[2],B.__data[3]=0,B.__data[4]=j.elements[3],B.__data[5]=j.elements[4],B.__data[6]=j.elements[5],B.__data[7]=0,B.__data[8]=j.elements[6],B.__data[9]=j.elements[7],B.__data[10]=j.elements[8],B.__data[11]=0):(j.toArray(B.__data,U),U+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,R,B.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function f(M,y,b,F){let C=M.value,L=y+"_"+b;if(F[L]===void 0)return typeof C=="number"||typeof C=="boolean"?F[L]=C:F[L]=C.clone(),!0;{let G=F[L];if(typeof C=="number"||typeof C=="boolean"){if(G!==C)return F[L]=C,!0}else if(G.equals(C)===!1)return G.copy(C),!0}return!1}function _(M){let y=M.uniforms,b=0,F=16;for(let L=0,G=y.length;L<G;L++){let E=Array.isArray(y[L])?y[L]:[y[L]];for(let S=0,B=E.length;S<B;S++){let R=E[S],N=Array.isArray(R.value)?R.value:[R.value];for(let U=0,W=N.length;U<W;U++){let j=N[U],ee=x(j),$=b%F,he=$%ee.boundary,ye=$+he;b+=he,ye!==0&&F-ye<ee.storage&&(b+=F-ye),R.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=b,b+=ee.storage}}}let C=b%F;return C>0&&(b+=F-C),M.__size=b,M.__cache={},this}function x(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function g(M){let y=M.target;y.removeEventListener("dispose",g);let b=s.indexOf(y.__bindingPointIndex);s.splice(b,1),e.deleteBuffer(a[y.id]),delete a[y.id],delete n[y.id]}function m(){for(let M in a)e.deleteBuffer(a[M]);s=[],a={},n={}}return{bind:l,update:h,dispose:m}}var Wf=class{constructor(e={}){let{canvas:t=Sf(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=n;let f=new Uint32Array(4),_=new Int32Array(4),x=null,g=null,m=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ci,this.toneMapping=pr,this.toneMappingExposure=1;let y=this,b=!1,F=0,C=0,L=null,G=-1,E=null,S=new lt,B=new lt,R=null,N=new Ie(0),U=0,W=t.width,j=t.height,ee=1,$=null,he=null,ye=new lt(0,0,W,j),De=new lt(0,0,W,j),qe=!1,re=new C0,_e=!1,Ne=!1,Ue=new Je,be=new Je,He=new O,Ze=new lt,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function Se(){return L===null?ee:1}let k=i;function Pe(p,w){return t.getContext(p,w)}try{let p={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Eo}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",Re,!1),k===null){let w="webgl2";if(k=Pe(w,p),k===null)throw Pe(w)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(p){throw console.error("THREE.WebGLRenderer: "+p.message),p}let Me,we,ve,Ye,Ee,Oe,z,A,Z,ae,pe,v,Y,X,J,ne,te,le,oe,Te,xe,Le,Fe,rt;function V(){Me=new E3(k),Me.init(),Le=new Hf(k,Me),we=new y3(k,Me,e,Le),ve=new s_(k,Me),we.reverseDepthBuffer&&u&&ve.buffers.depth.setReversed(!0),Ye=new R3(k),Ee=new qx,Oe=new d_(k,Me,ve,Ee,we,Le,Ye),z=new b3(y),A=new T3(y),Z=new O2(k),Fe=new x3(k,Z),ae=new A3(k,Z,Ye,Fe),pe=new P3(k,ae,Z,Ye),oe=new L3(k,we,Oe),ne=new M3(Ee),v=new jx(y,z,A,Me,we,Fe,ne),Y=new __(y,Ee),X=new Zx,J=new t_(Me),le=new v3(y,z,A,ve,pe,d,o),te=new a_(y,pe,we),rt=new y_(k,Ye,we,ve),Te=new _3(k,Me,Ye),xe=new C3(k,Me,Ye),Ye.programs=v.programs,y.capabilities=we,y.extensions=Me,y.properties=Ee,y.renderLists=X,y.shadowMap=te,y.state=ve,y.info=Ye}V();let ge=new v_(y,k);this.xr=ge,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let p=Me.get("WEBGL_lose_context");p&&p.loseContext()},this.forceContextRestore=function(){let p=Me.get("WEBGL_lose_context");p&&p.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(p){p!==void 0&&(ee=p,this.setSize(W,j,!1))},this.getSize=function(p){return p.set(W,j)},this.setSize=function(p,w,T=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=p,j=w,t.width=Math.floor(p*ee),t.height=Math.floor(w*ee),T===!0&&(t.style.width=p+"px",t.style.height=w+"px"),this.setViewport(0,0,p,w)},this.getDrawingBufferSize=function(p){return p.set(W*ee,j*ee).floor()},this.setDrawingBufferSize=function(p,w,T){W=p,j=w,ee=T,t.width=Math.floor(p*T),t.height=Math.floor(w*T),this.setViewport(0,0,p,w)},this.getCurrentViewport=function(p){return p.copy(S)},this.getViewport=function(p){return p.copy(ye)},this.setViewport=function(p,w,T,D){p.isVector4?ye.set(p.x,p.y,p.z,p.w):ye.set(p,w,T,D),ve.viewport(S.copy(ye).multiplyScalar(ee).round())},this.getScissor=function(p){return p.copy(De)},this.setScissor=function(p,w,T,D){p.isVector4?De.set(p.x,p.y,p.z,p.w):De.set(p,w,T,D),ve.scissor(B.copy(De).multiplyScalar(ee).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(p){ve.setScissorTest(qe=p)},this.setOpaqueSort=function(p){$=p},this.setTransparentSort=function(p){he=p},this.getClearColor=function(p){return p.copy(le.getClearColor())},this.setClearColor=function(){le.setClearColor.apply(le,arguments)},this.getClearAlpha=function(){return le.getClearAlpha()},this.setClearAlpha=function(){le.setClearAlpha.apply(le,arguments)},this.clear=function(p=!0,w=!0,T=!0){let D=0;if(p){let I=!1;if(L!==null){let H=L.texture.format;I=H===Uo||H===Io||H===T0}if(I){let H=L.texture.type,Q=H===Qi||H===xr||H===ln||H===Ma||H===Ro||H===Lo,K=le.getClearColor(),me=le.getClearAlpha(),Ae=K.r,Be=K.g,ue=K.b;Q?(f[0]=Ae,f[1]=Be,f[2]=ue,f[3]=me,k.clearBufferuiv(k.COLOR,0,f)):(_[0]=Ae,_[1]=Be,_[2]=ue,_[3]=me,k.clearBufferiv(k.COLOR,0,_))}else D|=k.COLOR_BUFFER_BIT}w&&(D|=k.DEPTH_BUFFER_BIT),T&&(D|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(D)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),X.dispose(),J.dispose(),Ee.dispose(),z.dispose(),A.dispose(),pe.dispose(),Fe.dispose(),rt.dispose(),v.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",si),ge.removeEventListener("sessionend",Mi),Ci.stop()};function ie(p){p.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let p=Ye.autoReset,w=te.enabled,T=te.autoUpdate,D=te.needsUpdate,I=te.type;V(),Ye.autoReset=p,te.enabled=w,te.autoUpdate=T,te.needsUpdate=D,te.type=I}function Re(p){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",p.statusMessage)}function de(p){let w=p.target;w.removeEventListener("dispose",de),it(w)}function it(p){ct(p),Ee.remove(p)}function ct(p){let w=Ee.get(p).programs;w!==void 0&&(w.forEach(function(T){v.releaseProgram(T)}),p.isShaderMaterial&&v.releaseShaderCache(p))}this.renderBufferDirect=function(p,w,T,D,I,H){w===null&&(w=We);let Q=I.isMesh&&I.matrixWorld.determinant()<0,K=En(p,w,T,D,I);ve.setMaterial(D,Q);let me=T.index,Ae=1;if(D.wireframe===!0){if(me=ae.getWireframeAttribute(T),me===void 0)return;Ae=2}let Be=T.drawRange,ue=T.attributes.position,Xe=Be.start*Ae,Qe=(Be.start+Be.count)*Ae;H!==null&&(Xe=Math.max(Xe,H.start*Ae),Qe=Math.min(Qe,(H.start+H.count)*Ae)),me!==null?(Xe=Math.max(Xe,0),Qe=Math.min(Qe,me.count)):ue!=null&&(Xe=Math.max(Xe,0),Qe=Math.min(Qe,ue.count));let ot=Qe-Xe;if(ot<0||ot===1/0)return;Fe.setup(I,D,K,T,me);let ut,st=Te;if(me!==null&&(ut=Z.get(me),st=xe,st.setIndex(ut)),I.isMesh)D.wireframe===!0?(ve.setLineWidth(D.wireframeLinewidth*Se()),st.setMode(k.LINES)):st.setMode(k.TRIANGLES);else if(I.isLine){let Ve=D.linewidth;Ve===void 0&&(Ve=1),ve.setLineWidth(Ve*Se()),I.isLineSegments?st.setMode(k.LINES):I.isLineLoop?st.setMode(k.LINE_LOOP):st.setMode(k.LINE_STRIP)}else I.isPoints?st.setMode(k.POINTS):I.isSprite&&st.setMode(k.TRIANGLES);if(I.isBatchedMesh)if(I._multiDrawInstances!==null)st.renderMultiDrawInstances(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount,I._multiDrawInstances);else if(Me.get("WEBGL_multi_draw"))st.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{let Ve=I._multiDrawStarts,bi=I._multiDrawCounts,Hr=I._multiDrawCount,Ri=me?Z.get(me).bytesPerElement:1,Ia=Ee.get(D).currentProgram.getUniforms();for(let vi=0;vi<Hr;vi++)Ia.setValue(k,"_gl_DrawID",vi),st.render(Ve[vi]/Ri,bi[vi])}else if(I.isInstancedMesh)st.renderInstances(Xe,ot,I.count);else if(T.isInstancedBufferGeometry){let Ve=T._maxInstanceCount!==void 0?T._maxInstanceCount:1/0,bi=Math.min(T.instanceCount,Ve);st.renderInstances(Xe,ot,bi)}else st.render(Xe,ot)};function bt(p,w,T){p.transparent===!0&&p.side===ji&&p.forceSinglePass===!1?(p.side=ii,p.needsUpdate=!0,ir(p,w,T),p.side=gr,p.needsUpdate=!0,ir(p,w,T),p.side=ji):ir(p,w,T)}this.compile=function(p,w,T=null){T===null&&(T=p),g=J.get(T),g.init(w),M.push(g),T.traverseVisible(function(I){I.isLight&&I.layers.test(w.layers)&&(g.pushLight(I),I.castShadow&&g.pushShadow(I))}),p!==T&&p.traverseVisible(function(I){I.isLight&&I.layers.test(w.layers)&&(g.pushLight(I),I.castShadow&&g.pushShadow(I))}),g.setupLights();let D=new Set;return p.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;let H=I.material;if(H)if(Array.isArray(H))for(let Q=0;Q<H.length;Q++){let K=H[Q];bt(K,T,I),D.add(K)}else bt(H,T,I),D.add(H)}),M.pop(),g=null,D},this.compileAsync=function(p,w,T=null){let D=this.compile(p,w,T);return new Promise(I=>{function H(){if(D.forEach(function(Q){Ee.get(Q).currentProgram.isReady()&&D.delete(Q)}),D.size===0){I(p);return}setTimeout(H,10)}Me.get("KHR_parallel_shader_compile")!==null?H():setTimeout(H,10)})};let nt=null;function Gt(p){nt&&nt(p)}function si(){Ci.stop()}function Mi(){Ci.start()}let Ci=new Of;Ci.setAnimationLoop(Gt),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(p){nt=p,ge.setAnimationLoop(p),p===null?Ci.stop():Ci.start()},ge.addEventListener("sessionstart",si),ge.addEventListener("sessionend",Mi),this.render=function(p,w){if(w!==void 0&&w.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(p.matrixWorldAutoUpdate===!0&&p.updateMatrixWorld(),w.parent===null&&w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(w),w=ge.getCamera()),p.isScene===!0&&p.onBeforeRender(y,p,w,L),g=J.get(p,M.length),g.init(w),M.push(g),be.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),re.setFromProjectionMatrix(be),Ne=this.localClippingEnabled,_e=ne.init(this.clippingPlanes,Ne),x=X.get(p,m.length),x.init(),m.push(x),ge.enabled===!0&&ge.isPresenting===!0){let H=y.xr.getDepthSensingMesh();H!==null&&La(H,w,-1/0,y.sortObjects)}La(p,w,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort($,he),se=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,se&&le.addToRenderList(x,p),this.info.render.frame++,_e===!0&&ne.beginShadows();let T=g.state.shadowsArray;te.render(T,p,w),_e===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let D=x.opaque,I=x.transmissive;if(g.setupLights(),w.isArrayCamera){let H=w.cameras;if(I.length>0)for(let Q=0,K=H.length;Q<K;Q++){let me=H[Q];Mr(D,I,p,me)}se&&le.render(p);for(let Q=0,K=H.length;Q<K;Q++){let me=H[Q];Tn(x,p,me,me.viewport)}}else I.length>0&&Mr(D,I,p,w),se&&le.render(p),Tn(x,p,w);L!==null&&(Oe.updateMultisampleRenderTarget(L),Oe.updateRenderTargetMipmap(L)),p.isScene===!0&&p.onAfterRender(y,p,w),Fe.resetDefaultState(),G=-1,E=null,M.pop(),M.length>0?(g=M[M.length-1],_e===!0&&ne.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function La(p,w,T,D){if(p.visible===!1)return;if(p.layers.test(w.layers)){if(p.isGroup)T=p.renderOrder;else if(p.isLOD)p.autoUpdate===!0&&p.update(w);else if(p.isLight)g.pushLight(p),p.castShadow&&g.pushShadow(p);else if(p.isSprite){if(!p.frustumCulled||re.intersectsSprite(p)){D&&Ze.setFromMatrixPosition(p.matrixWorld).applyMatrix4(be);let H=pe.update(p),Q=p.material;Q.visible&&x.push(p,H,Q,T,Ze.z,null)}}else if((p.isMesh||p.isLine||p.isPoints)&&(!p.frustumCulled||re.intersectsObject(p))){let H=pe.update(p),Q=p.material;if(D&&(p.boundingSphere!==void 0?(p.boundingSphere===null&&p.computeBoundingSphere(),Ze.copy(p.boundingSphere.center)):(H.boundingSphere===null&&H.computeBoundingSphere(),Ze.copy(H.boundingSphere.center)),Ze.applyMatrix4(p.matrixWorld).applyMatrix4(be)),Array.isArray(Q)){let K=H.groups;for(let me=0,Ae=K.length;me<Ae;me++){let Be=K[me],ue=Q[Be.materialIndex];ue&&ue.visible&&x.push(p,H,ue,T,Ze.z,Be)}}else Q.visible&&x.push(p,H,Q,T,Ze.z,null)}}let I=p.children;for(let H=0,Q=I.length;H<Q;H++)La(I[H],w,T,D)}function Tn(p,w,T,D){let I=p.opaque,H=p.transmissive,Q=p.transparent;g.setupLightsView(T),_e===!0&&ne.setGlobalState(y.clippingPlanes,T),D&&ve.viewport(S.copy(D)),I.length>0&&Qt(I,w,T),H.length>0&&Qt(H,w,T),Q.length>0&&Qt(Q,w,T),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Mr(p,w,T,D){if((T.isScene===!0?T.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[D.id]===void 0&&(g.state.transmissionRenderTarget[D.id]=new Di(1,1,{generateMipmaps:!0,type:Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float")?fn:Qi,minFilter:qi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let I=g.state.transmissionRenderTarget[D.id],H=D.viewport||S;I.setSize(H.z,H.w);let Q=y.getRenderTarget();y.setRenderTarget(I),y.getClearColor(N),U=y.getClearAlpha(),U<1&&y.setClearColor(16777215,.5),y.clear(),se&&le.render(T);let K=y.toneMapping;y.toneMapping=pr;let me=D.viewport;if(D.viewport!==void 0&&(D.viewport=void 0),g.setupLightsView(D),_e===!0&&ne.setGlobalState(y.clippingPlanes,D),Qt(p,T,D),Oe.updateMultisampleRenderTarget(I),Oe.updateRenderTargetMipmap(I),Me.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let Be=0,ue=w.length;Be<ue;Be++){let Xe=w[Be],Qe=Xe.object,ot=Xe.geometry,ut=Xe.material,st=Xe.group;if(ut.side===ji&&Qe.layers.test(D.layers)){let Ve=ut.side;ut.side=ii,ut.needsUpdate=!0,Pa(Qe,T,D,ot,ut,st),ut.side=Ve,ut.needsUpdate=!0,Ae=!0}}Ae===!0&&(Oe.updateMultisampleRenderTarget(I),Oe.updateRenderTargetMipmap(I))}y.setRenderTarget(Q),y.setClearColor(N,U),me!==void 0&&(D.viewport=me),y.toneMapping=K}function Qt(p,w,T){let D=w.isScene===!0?w.overrideMaterial:null;for(let I=0,H=p.length;I<H;I++){let Q=p[I],K=Q.object,me=Q.geometry,Ae=D===null?Q.material:D,Be=Q.group;K.layers.test(T.layers)&&Pa(K,w,T,me,Ae,Be)}}function Pa(p,w,T,D,I,H){p.onBeforeRender(y,w,T,D,I,H),p.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,p.matrixWorld),p.normalMatrix.getNormalMatrix(p.modelViewMatrix),I.onBeforeRender(y,w,T,D,p,H),I.transparent===!0&&I.side===ji&&I.forceSinglePass===!1?(I.side=ii,I.needsUpdate=!0,y.renderBufferDirect(T,w,D,I,p,H),I.side=gr,I.needsUpdate=!0,y.renderBufferDirect(T,w,D,I,p,H),I.side=ji):y.renderBufferDirect(T,w,D,I,p,H),p.onAfterRender(y,w,T,D,I,H)}function ir(p,w,T){w.isScene!==!0&&(w=We);let D=Ee.get(p),I=g.state.lights,H=g.state.shadowsArray,Q=I.state.version,K=v.getParameters(p,I.state,H,w,T),me=v.getProgramCacheKey(K),Ae=D.programs;D.environment=p.isMeshStandardMaterial?w.environment:null,D.fog=w.fog,D.envMap=(p.isMeshStandardMaterial?A:z).get(p.envMap||D.environment),D.envMapRotation=D.environment!==null&&p.envMap===null?w.environmentRotation:p.envMapRotation,Ae===void 0&&(p.addEventListener("dispose",de),Ae=new Map,D.programs=Ae);let Be=Ae.get(me);if(Be!==void 0){if(D.currentProgram===Be&&D.lightsStateVersion===Q)return Gi(p,K),Be}else K.uniforms=v.getUniforms(p),p.onBeforeCompile(K,y),Be=v.acquireProgram(K,me),Ae.set(me,Be),D.uniforms=K.uniforms;let ue=D.uniforms;return(!p.isShaderMaterial&&!p.isRawShaderMaterial||p.clipping===!0)&&(ue.clippingPlanes=ne.uniform),Gi(p,K),D.needsLights=Zo(p),D.lightsStateVersion=Q,D.needsLights&&(ue.ambientLightColor.value=I.state.ambient,ue.lightProbe.value=I.state.probe,ue.directionalLights.value=I.state.directional,ue.directionalLightShadows.value=I.state.directionalShadow,ue.spotLights.value=I.state.spot,ue.spotLightShadows.value=I.state.spotShadow,ue.rectAreaLights.value=I.state.rectArea,ue.ltc_1.value=I.state.rectAreaLTC1,ue.ltc_2.value=I.state.rectAreaLTC2,ue.pointLights.value=I.state.point,ue.pointLightShadows.value=I.state.pointShadow,ue.hemisphereLights.value=I.state.hemi,ue.directionalShadowMap.value=I.state.directionalShadowMap,ue.directionalShadowMatrix.value=I.state.directionalShadowMatrix,ue.spotShadowMap.value=I.state.spotShadowMap,ue.spotLightMatrix.value=I.state.spotLightMatrix,ue.spotLightMap.value=I.state.spotLightMap,ue.pointShadowMap.value=I.state.pointShadowMap,ue.pointShadowMatrix.value=I.state.pointShadowMatrix),D.currentProgram=Be,D.uniformsList=null,Be}function F0(p){if(p.uniformsList===null){let w=p.currentProgram.getUniforms();p.uniformsList=Bs.seqWithValue(w.seq,p.uniforms)}return p.uniformsList}function Gi(p,w){let T=Ee.get(p);T.outputColorSpace=w.outputColorSpace,T.batching=w.batching,T.batchingColor=w.batchingColor,T.instancing=w.instancing,T.instancingColor=w.instancingColor,T.instancingMorph=w.instancingMorph,T.skinning=w.skinning,T.morphTargets=w.morphTargets,T.morphNormals=w.morphNormals,T.morphColors=w.morphColors,T.morphTargetsCount=w.morphTargetsCount,T.numClippingPlanes=w.numClippingPlanes,T.numIntersection=w.numClipIntersection,T.vertexAlphas=w.vertexAlphas,T.vertexTangents=w.vertexTangents,T.toneMapping=w.toneMapping}function En(p,w,T,D,I){w.isScene!==!0&&(w=We),Oe.resetTextureUnits();let H=w.fog,Q=D.isMeshStandardMaterial?w.environment:null,K=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:wa,me=(D.isMeshStandardMaterial?A:z).get(D.envMap||Q),Ae=D.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,Be=!!T.attributes.tangent&&(!!D.normalMap||D.anisotropy>0),ue=!!T.morphAttributes.position,Xe=!!T.morphAttributes.normal,Qe=!!T.morphAttributes.color,ot=pr;D.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ot=y.toneMapping);let ut=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,st=ut!==void 0?ut.length:0,Ve=Ee.get(D),bi=g.state.lights;if(_e===!0&&(Ne===!0||p!==E)){let oi=p===E&&D.id===G;ne.setState(D,p,oi)}let Hr=!1;D.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==bi.state.version||Ve.outputColorSpace!==K||I.isBatchedMesh&&Ve.batching===!1||!I.isBatchedMesh&&Ve.batching===!0||I.isBatchedMesh&&Ve.batchingColor===!0&&I.colorTexture===null||I.isBatchedMesh&&Ve.batchingColor===!1&&I.colorTexture!==null||I.isInstancedMesh&&Ve.instancing===!1||!I.isInstancedMesh&&Ve.instancing===!0||I.isSkinnedMesh&&Ve.skinning===!1||!I.isSkinnedMesh&&Ve.skinning===!0||I.isInstancedMesh&&Ve.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&Ve.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&Ve.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&Ve.instancingMorph===!1&&I.morphTexture!==null||Ve.envMap!==me||D.fog===!0&&Ve.fog!==H||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ne.numPlanes||Ve.numIntersection!==ne.numIntersection)||Ve.vertexAlphas!==Ae||Ve.vertexTangents!==Be||Ve.morphTargets!==ue||Ve.morphNormals!==Xe||Ve.morphColors!==Qe||Ve.toneMapping!==ot||Ve.morphTargetsCount!==st)&&(Hr=!0):(Hr=!0,Ve.__version=D.version);let Ri=Ve.currentProgram;Hr===!0&&(Ri=ir(D,w,I));let Ia=!1,vi=!1,An=!1,xt=Ri.getUniforms(),Hi=Ve.uniforms;if(ve.useProgram(Ri.program)&&(Ia=!0,vi=!0,An=!0),D.id!==G&&(G=D.id,vi=!0),Ia||E!==p){ve.buffers.depth.getReversed()?(Ue.copy(p.projectionMatrix),o2(Ue),l2(Ue),xt.setValue(k,"projectionMatrix",Ue)):xt.setValue(k,"projectionMatrix",p.projectionMatrix),xt.setValue(k,"viewMatrix",p.matrixWorldInverse);let oi=xt.map.cameraPosition;oi!==void 0&&oi.setValue(k,He.setFromMatrixPosition(p.matrixWorld)),we.logarithmicDepthBuffer&&xt.setValue(k,"logDepthBufFC",2/(Math.log(p.far+1)/Math.LN2)),(D.isMeshPhongMaterial||D.isMeshToonMaterial||D.isMeshLambertMaterial||D.isMeshBasicMaterial||D.isMeshStandardMaterial||D.isShaderMaterial)&&xt.setValue(k,"isOrthographic",p.isOrthographicCamera===!0),E!==p&&(E=p,vi=!0,An=!0)}if(I.isSkinnedMesh){xt.setOptional(k,I,"bindMatrix"),xt.setOptional(k,I,"bindMatrixInverse");let oi=I.skeleton;oi&&(oi.boneTexture===null&&oi.computeBoneTexture(),xt.setValue(k,"boneTexture",oi.boneTexture,Oe))}I.isBatchedMesh&&(xt.setOptional(k,I,"batchingTexture"),xt.setValue(k,"batchingTexture",I._matricesTexture,Oe),xt.setOptional(k,I,"batchingIdTexture"),xt.setValue(k,"batchingIdTexture",I._indirectTexture,Oe),xt.setOptional(k,I,"batchingColorTexture"),I._colorsTexture!==null&&xt.setValue(k,"batchingColorTexture",I._colorsTexture,Oe));let Cn=T.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&oe.update(I,T,Ri),(vi||Ve.receiveShadow!==I.receiveShadow)&&(Ve.receiveShadow=I.receiveShadow,xt.setValue(k,"receiveShadow",I.receiveShadow)),D.isMeshGouraudMaterial&&D.envMap!==null&&(Hi.envMap.value=me,Hi.flipEnvMap.value=me.isCubeTexture&&me.isRenderTargetTexture===!1?-1:1),D.isMeshStandardMaterial&&D.envMap===null&&w.environment!==null&&(Hi.envMapIntensity.value=w.environmentIntensity),vi&&(xt.setValue(k,"toneMappingExposure",y.toneMappingExposure),Ve.needsLights&&Yo(Hi,An),H&&D.fog===!0&&Y.refreshFogUniforms(Hi,H),Y.refreshMaterialUniforms(Hi,D,ee,j,g.state.transmissionRenderTarget[p.id]),Bs.upload(k,F0(Ve),Hi,Oe)),D.isShaderMaterial&&D.uniformsNeedUpdate===!0&&(Bs.upload(k,F0(Ve),Hi,Oe),D.uniformsNeedUpdate=!1),D.isSpriteMaterial&&xt.setValue(k,"center",I.center),xt.setValue(k,"modelViewMatrix",I.modelViewMatrix),xt.setValue(k,"normalMatrix",I.normalMatrix),xt.setValue(k,"modelMatrix",I.matrixWorld),D.isShaderMaterial||D.isRawShaderMaterial){let oi=D.uniformsGroups;for(let Rn=0,br=oi.length;Rn<br;Rn++){let xc=oi[Rn];rt.update(xc,Ri),rt.bind(xc,Ri)}}return Ri}function Yo(p,w){p.ambientLightColor.needsUpdate=w,p.lightProbe.needsUpdate=w,p.directionalLights.needsUpdate=w,p.directionalLightShadows.needsUpdate=w,p.pointLights.needsUpdate=w,p.pointLightShadows.needsUpdate=w,p.spotLights.needsUpdate=w,p.spotLightShadows.needsUpdate=w,p.rectAreaLights.needsUpdate=w,p.hemisphereLights.needsUpdate=w}function Zo(p){return p.isMeshLambertMaterial||p.isMeshToonMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isShadowMaterial||p.isShaderMaterial&&p.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(p,w,T){Ee.get(p.texture).__webglTexture=w,Ee.get(p.depthTexture).__webglTexture=T;let D=Ee.get(p);D.__hasExternalTextures=!0,D.__autoAllocateDepthBuffer=T===void 0,D.__autoAllocateDepthBuffer||Me.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),D.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(p,w){let T=Ee.get(p);T.__webglFramebuffer=w,T.__useDefaultFramebuffer=w===void 0},this.setRenderTarget=function(p,w=0,T=0){L=p,F=w,C=T;let D=!0,I=null,H=!1,Q=!1;if(p){let K=Ee.get(p);if(K.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(k.FRAMEBUFFER,null),D=!1;else if(K.__webglFramebuffer===void 0)Oe.setupRenderTarget(p);else if(K.__hasExternalTextures)Oe.rebindTextures(p,Ee.get(p.texture).__webglTexture,Ee.get(p.depthTexture).__webglTexture);else if(p.depthBuffer){let Be=p.depthTexture;if(K.__boundDepthTexture!==Be){if(Be!==null&&Ee.has(Be)&&(p.width!==Be.image.width||p.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(p)}}let me=p.texture;(me.isData3DTexture||me.isDataArrayTexture||me.isCompressedArrayTexture)&&(Q=!0);let Ae=Ee.get(p).__webglFramebuffer;p.isWebGLCubeRenderTarget?(Array.isArray(Ae[w])?I=Ae[w][T]:I=Ae[w],H=!0):p.samples>0&&Oe.useMultisampledRTT(p)===!1?I=Ee.get(p).__webglMultisampledFramebuffer:Array.isArray(Ae)?I=Ae[T]:I=Ae,S.copy(p.viewport),B.copy(p.scissor),R=p.scissorTest}else S.copy(ye).multiplyScalar(ee).floor(),B.copy(De).multiplyScalar(ee).floor(),R=qe;if(ve.bindFramebuffer(k.FRAMEBUFFER,I)&&D&&ve.drawBuffers(p,I),ve.viewport(S),ve.scissor(B),ve.setScissorTest(R),H){let K=Ee.get(p.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+w,K.__webglTexture,T)}else if(Q){let K=Ee.get(p.texture),me=w||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,K.__webglTexture,T||0,me)}G=-1},this.readRenderTargetPixels=function(p,w,T,D,I,H,Q){if(!(p&&p.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let K=Ee.get(p).__webglFramebuffer;if(p.isWebGLCubeRenderTarget&&Q!==void 0&&(K=K[Q]),K){ve.bindFramebuffer(k.FRAMEBUFFER,K);try{let me=p.texture,Ae=me.format,Be=me.type;if(!we.textureFormatReadable(Ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!we.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}w>=0&&w<=p.width-D&&T>=0&&T<=p.height-I&&k.readPixels(w,T,D,I,Le.convert(Ae),Le.convert(Be),H)}finally{let me=L!==null?Ee.get(L).__webglFramebuffer:null;ve.bindFramebuffer(k.FRAMEBUFFER,me)}}},this.readRenderTargetPixelsAsync=async function(p,w,T,D,I,H,Q){if(!(p&&p.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let K=Ee.get(p).__webglFramebuffer;if(p.isWebGLCubeRenderTarget&&Q!==void 0&&(K=K[Q]),K){let me=p.texture,Ae=me.format,Be=me.type;if(!we.textureFormatReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!we.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(w>=0&&w<=p.width-D&&T>=0&&T<=p.height-I){ve.bindFramebuffer(k.FRAMEBUFFER,K);let ue=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ue),k.bufferData(k.PIXEL_PACK_BUFFER,H.byteLength,k.STREAM_READ),k.readPixels(w,T,D,I,Le.convert(Ae),Le.convert(Be),0);let Xe=L!==null?Ee.get(L).__webglFramebuffer:null;ve.bindFramebuffer(k.FRAMEBUFFER,Xe);let Qe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await s2(k,Qe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ue),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,H),k.deleteBuffer(ue),k.deleteSync(Qe),H}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(p,w=null,T=0){p.isTexture!==!0&&(jn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),w=arguments[0]||null,p=arguments[1]);let D=Math.pow(2,-T),I=Math.floor(p.image.width*D),H=Math.floor(p.image.height*D),Q=w!==null?w.x:0,K=w!==null?w.y:0;Oe.setTexture2D(p,0),k.copyTexSubImage2D(k.TEXTURE_2D,T,0,0,Q,K,I,H),ve.unbindTexture()},this.copyTextureToTexture=function(p,w,T=null,D=null,I=0){p.isTexture!==!0&&(jn("WebGLRenderer: copyTextureToTexture function signature has changed."),D=arguments[0]||null,p=arguments[1],w=arguments[2],I=arguments[3]||0,T=null);let H,Q,K,me,Ae,Be,ue,Xe,Qe,ot=p.isCompressedTexture?p.mipmaps[I]:p.image;T!==null?(H=T.max.x-T.min.x,Q=T.max.y-T.min.y,K=T.isBox3?T.max.z-T.min.z:1,me=T.min.x,Ae=T.min.y,Be=T.isBox3?T.min.z:0):(H=ot.width,Q=ot.height,K=ot.depth||1,me=0,Ae=0,Be=0),D!==null?(ue=D.x,Xe=D.y,Qe=D.z):(ue=0,Xe=0,Qe=0);let ut=Le.convert(w.format),st=Le.convert(w.type),Ve;w.isData3DTexture?(Oe.setTexture3D(w,0),Ve=k.TEXTURE_3D):w.isDataArrayTexture||w.isCompressedArrayTexture?(Oe.setTexture2DArray(w,0),Ve=k.TEXTURE_2D_ARRAY):(Oe.setTexture2D(w,0),Ve=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,w.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,w.unpackAlignment);let bi=k.getParameter(k.UNPACK_ROW_LENGTH),Hr=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Ri=k.getParameter(k.UNPACK_SKIP_PIXELS),Ia=k.getParameter(k.UNPACK_SKIP_ROWS),vi=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,ot.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ot.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,me),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ae),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Be);let An=p.isDataArrayTexture||p.isData3DTexture,xt=w.isDataArrayTexture||w.isData3DTexture;if(p.isRenderTargetTexture||p.isDepthTexture){let Hi=Ee.get(p),Cn=Ee.get(w),oi=Ee.get(Hi.__renderTarget),Rn=Ee.get(Cn.__renderTarget);ve.bindFramebuffer(k.READ_FRAMEBUFFER,oi.__webglFramebuffer),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,Rn.__webglFramebuffer);for(let br=0;br<K;br++)An&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ee.get(p).__webglTexture,I,Be+br),p.isDepthTexture?(xt&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ee.get(w).__webglTexture,I,Qe+br),k.blitFramebuffer(me,Ae,H,Q,ue,Xe,H,Q,k.DEPTH_BUFFER_BIT,k.NEAREST)):xt?k.copyTexSubImage3D(Ve,I,ue,Xe,Qe+br,me,Ae,H,Q):k.copyTexSubImage2D(Ve,I,ue,Xe,Qe+br,me,Ae,H,Q);ve.bindFramebuffer(k.READ_FRAMEBUFFER,null),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else xt?p.isDataTexture||p.isData3DTexture?k.texSubImage3D(Ve,I,ue,Xe,Qe,H,Q,K,ut,st,ot.data):w.isCompressedArrayTexture?k.compressedTexSubImage3D(Ve,I,ue,Xe,Qe,H,Q,K,ut,ot.data):k.texSubImage3D(Ve,I,ue,Xe,Qe,H,Q,K,ut,st,ot):p.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,I,ue,Xe,H,Q,ut,st,ot.data):p.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,I,ue,Xe,ot.width,ot.height,ut,ot.data):k.texSubImage2D(k.TEXTURE_2D,I,ue,Xe,H,Q,ut,st,ot);k.pixelStorei(k.UNPACK_ROW_LENGTH,bi),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Hr),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ri),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ia),k.pixelStorei(k.UNPACK_SKIP_IMAGES,vi),I===0&&w.generateMipmaps&&k.generateMipmap(Ve),ve.unbindTexture()},this.copyTextureToTexture3D=function(p,w,T=null,D=null,I=0){return p.isTexture!==!0&&(jn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),T=arguments[0]||null,D=arguments[1]||null,p=arguments[2],w=arguments[3],I=arguments[4]||0),jn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(p,w,T,D,I)},this.initRenderTarget=function(p){Ee.get(p).__webglFramebuffer===void 0&&Oe.setupRenderTarget(p)},this.initTexture=function(p){p.isCubeTexture?Oe.setTextureCube(p,0):p.isData3DTexture?Oe.setTexture3D(p,0):p.isDataArrayTexture||p.isCompressedArrayTexture?Oe.setTexture2DArray(p,0):Oe.setTexture2D(p,0),ve.unbindTexture()},this.resetState=function(){F=0,C=0,L=null,ve.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}},Xf=class jf{constructor(t,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ie(t),this.density=i}clone(){return new jf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},qf=class Yf{constructor(t,i=1,r=1e3){this.isFog=!0,this.name="",this.color=new Ie(t),this.near=i,this.far=r}clone(){return new Yf(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Nh=class extends ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ko=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=u0,this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Kt=new O,p0=class Zf{constructor(t,i,r,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=r,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,r=this.data.count;i<r;i++)Kt.fromBufferAttribute(this,i),Kt.applyMatrix4(t),this.setXYZ(i,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)Kt.fromBufferAttribute(this,i),Kt.applyNormalMatrix(t),this.setXYZ(i,Kt.x,Kt.y,Kt.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)Kt.fromBufferAttribute(this,i),Kt.transformDirection(t),this.setXYZ(i,Kt.x,Kt.y,Kt.z);return this}getComponent(t,i){let r=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(r=ei(r,this.array)),r}setComponent(t,i,r){return this.normalized&&(r=Ke(r,this.array)),this.data.array[t*this.data.stride+this.offset+i]=r,this}setX(t,i){return this.normalized&&(i=Ke(i,this.array)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=Ke(i,this.array)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=Ke(i,this.array)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=Ke(i,this.array)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=ei(i,this.array)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=ei(i,this.array)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=ei(i,this.array)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=ei(i,this.array)),i}setXY(t,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(i=Ke(i,this.array),r=Ke(r,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this}setXYZ(t,i,r,a){return t=t*this.data.stride+this.offset,this.normalized&&(i=Ke(i,this.array),r=Ke(r,this.array),a=Ke(a,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this}setXYZW(t,i,r,a,n){return t=t*this.data.stride+this.offset,this.normalized&&(i=Ke(i,this.array),r=Ke(r,this.array),a=Ke(a,this.array),n=Ke(n,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this.data.array[t+3]=n,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return new pt(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Zf(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Oh=class extends Zt{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Za,Bn=new O,Qa=new O,Ja=new O,Ka=new fe,Fn=new fe,Qf=new Je,hs=new O,kn=new O,cs=new O,Du=new fe,Nl=new fe,Nu=new fe,Jf=class extends ft{constructor(e=new Oh){if(super(),this.isSprite=!0,this.type="Sprite",Za===void 0){Za=new tt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ko(t,5);Za.setIndex([0,1,2,0,2,3]),Za.setAttribute("position",new p0(i,3,0,!1)),Za.setAttribute("uv",new p0(i,2,3,!1))}this.geometry=Za,this.material=e,this.center=new fe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qa.setFromMatrixScale(this.matrixWorld),Qf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ja.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qa.multiplyScalar(-Ja.z);let i=this.material.rotation,r,a;i!==0&&(a=Math.cos(i),r=Math.sin(i));let n=this.center;us(hs.set(-.5,-.5,0),Ja,n,Qa,r,a),us(kn.set(.5,-.5,0),Ja,n,Qa,r,a),us(cs.set(.5,.5,0),Ja,n,Qa,r,a),Du.set(0,0),Nl.set(1,0),Nu.set(1,1);let s=e.ray.intersectTriangle(hs,kn,cs,!1,Bn);if(s===null&&(us(kn.set(-.5,.5,0),Ja,n,Qa,r,a),Nl.set(0,1),s=e.ray.intersectTriangle(hs,cs,kn,!1,Bn),s===null))return;let o=e.ray.origin.distanceTo(Bn);o<e.near||o>e.far||t.push({distance:o,point:Bn.clone(),uv:Dr.getInterpolation(Bn,hs,kn,cs,Du,Nl,Nu,new fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function us(e,t,i,r,a,n){Ka.subVectors(e,i).addScalar(.5).multiply(r),a!==void 0?(Fn.x=n*Ka.x-a*Ka.y,Fn.y=a*Ka.x+n*Ka.y):Fn.copy(Ka),e.copy(t),e.x+=Fn.x,e.y+=Fn.y,e.applyMatrix4(Qf)}var ds=new O,Ou=new O,Kf=class extends ft{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let i=0,r=t.length;i<r;i++){let a=t[i];this.addLevel(a.object.clone(),a.distance,a.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,i=0){t=Math.abs(t);let r=this.levels,a;for(a=0;a<r.length&&!(t<r[a].distance);a++);return r.splice(a,0,{distance:t,hysteresis:i,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let i=0;i<t.length;i++)if(t[i].distance===e){let r=t.splice(i,1);return this.remove(r[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let i,r;for(i=1,r=t.length;i<r;i++){let a=t[i].distance;if(t[i].object.visible&&(a-=a*t[i].hysteresis),e<a)break}return t[i-1].object}return null}raycast(e,t){if(this.levels.length>0){ds.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo(ds);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){ds.setFromMatrixPosition(e.matrixWorld),Ou.setFromMatrixPosition(this.matrixWorld);let i=ds.distanceTo(Ou)/e.zoom;t[0].object.visible=!0;let r,a;for(r=1,a=t.length;r<a;r++){let n=t[r].distance;if(t[r].object.visible&&(n-=n*t[r].hysteresis),i>=n)t[r-1].object.visible=!1,t[r].object.visible=!0;else break}for(this._currentLevel=r-1;r<a;r++)t[r].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let i=this.levels;for(let r=0,a=i.length;r<a;r++){let n=i[r];t.object.levels.push({object:n.object.uuid,distance:n.distance,hysteresis:n.hysteresis})}return t}},Bu=new O,Fu=new lt,ku=new lt,M_=new O,zu=new Je,fs=new O,Ol=new Yt,Gu=new Je,Bl=new pn,$f=class extends Lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=eh,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ri),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,fs),this.boundingBox.expandByPoint(fs)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Yt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,fs),this.boundingSphere.expandByPoint(fs)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ol.copy(this.boundingSphere),Ol.applyMatrix4(r),e.ray.intersectsSphere(Ol)!==!1&&(Gu.copy(r).invert(),Bl.copy(e.ray).applyMatrix4(Gu),!(this.boundingBox!==null&&Bl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Bl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===eh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===sf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;Fu.fromBufferAttribute(r.attributes.skinIndex,e),ku.fromBufferAttribute(r.attributes.skinWeight,e),Bu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){let n=ku.getComponent(a);if(n!==0){let s=Fu.getComponent(a);zu.multiplyMatrices(i.bones[s].matrixWorld,i.boneInverses[s]),t.addScaledVector(M_.copy(Bu).applyMatrix4(zu),n)}}return t.applyMatrix4(this.bindMatrixInverse)}},Bh=class extends ft{constructor(){super(),this.isBone=!0,this.type="Bone"}},Zi=class extends zt{constructor(e=null,t=1,i=1,r,a,n,s,o,l=Vt,h=Vt,c,u){super(null,n,s,o,l,h,r,a,c,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hu=new Je,b_=new Je,ep=class tp{constructor(t=[],i=[]){this.uuid=yi(),this.bones=t.slice(0),this.boneInverses=i,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,i=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),i.length===0)this.calculateInverses();else if(t.length!==i.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let r=0,a=this.bones.length;r<a;r++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,i=this.bones.length;t<i;t++){let r=new Je;this.bones[t]&&r.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(r)}}pose(){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];r&&r.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];r&&(r.parent&&r.parent.isBone?(r.matrix.copy(r.parent.matrixWorld).invert(),r.matrix.multiply(r.matrixWorld)):r.matrix.copy(r.matrixWorld),r.matrix.decompose(r.position,r.quaternion,r.scale))}}update(){let t=this.bones,i=this.boneInverses,r=this.boneMatrices,a=this.boneTexture;for(let n=0,s=t.length;n<s;n++){let o=t[n]?t[n].matrixWorld:b_;Hu.multiplyMatrices(o,i[n]),Hu.toArray(r,n*16)}a!==null&&(a.needsUpdate=!0)}clone(){return new tp(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let i=new Float32Array(t*t*4);i.set(this.boneMatrices);let r=new Zi(i,t,t,ti,ui);return r.needsUpdate=!0,this.boneMatrices=i,this.boneTexture=r,this}getBoneByName(t){for(let i=0,r=this.bones.length;i<r;i++){let a=this.bones[i];if(a.name===t)return a}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,i){this.uuid=t.uuid;for(let r=0,a=t.bones.length;r<a;r++){let n=t.bones[r],s=i[n];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",n),s=new Bh),this.bones.push(s),this.boneInverses.push(new Je().fromArray(t.boneInverses[r]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let i=this.bones,r=this.boneInverses;for(let a=0,n=i.length;a<n;a++){let s=i[a];t.bones.push(s.uuid);let o=r[a];t.boneInverses.push(o.toArray())}return t}},un=class extends pt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},$a=new Je,Vu=new Je,ps=[],Wu=new ri,S_=new Je,zn=new Lt,Gn=new Yt,Fh=class extends Lt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new un(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,S_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,$a),Wu.copy(e.boundingBox).applyMatrix4($a),this.boundingBox.union(Wu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,$a),Gn.copy(e.boundingSphere).applyMatrix4($a),this.boundingSphere.union(Gn)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,n=e*a+1;for(let s=0;s<i.length;s++)i[s]=r[n+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(zn.geometry=this.geometry,zn.material=this.material,zn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gn.copy(this.boundingSphere),Gn.applyMatrix4(i),e.ray.intersectsSphere(Gn)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,$a),Vu.multiplyMatrices(i,$a),zn.matrixWorld=Vu,zn.raycast(e,ps);for(let n=0,s=ps.length;n<s;n++){let o=ps[n];o.instanceId=a,o.object=this,t.push(o)}ps.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new un(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Zi(new Float32Array(r*this.count),r,this.count,Po,ui));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<i.length;l++)n+=i[l];let s=this.geometry.morphTargetsRelative?1:1-n,o=r*e;a[o]=s,a.set(i,o+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};function Fl(e,t){return e-t}function w_(e,t){return e.z-t.z}function T_(e,t){return t.z-e.z}var E_=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,n=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let s=a[this.index];n.push(s),this.index++,s.start=e,s.count=t,s.z=i,s.index=r}reset(){this.list.length=0,this.index=0}},li=new Je,A_=new Ie(1,1,1),kl=new C0,ms=new ri,$r=new Yt,Hn=new O,Xu=new O,C_=new O,zl=new E_,qt=new Lt,gs=[];function R_(e,t,i=0){let r=t.itemSize;if(e.isInterleavedBufferAttribute||e.array.constructor!==t.array.constructor){let a=e.count;for(let n=0;n<a;n++)for(let s=0;s<r;s++)t.setComponent(n+i,s,e.getComponent(n,s))}else t.array.set(e.array,i*r);t.needsUpdate=!0}function ea(e,t){if(e.constructor!==t.constructor){let i=Math.min(e.length,t.length);for(let r=0;r<i;r++)t[r]=e[r]}else{let i=Math.min(e.length,t.length);t.set(new e.constructor(e.buffer,0,i))}}var ip=class extends Lt{get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}constructor(e,t,i=t*2,r){super(new tt,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),i=new Zi(t,e,e,ti,ui);this._matricesTexture=i}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),i=new Zi(t,e,e,T0,xr);this._indirectTexture=i}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),i=new Zi(t,e,e,ti,ui);i.colorSpace=at.workingColorSpace,this._colorsTexture=i}_initializeGeometry(e){let t=this.geometry,i=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let a in e.attributes){let n=e.getAttribute(a),{array:s,itemSize:o,normalized:l}=n,h=new s.constructor(i*o),c=new pt(h,o,l);t.setAttribute(a,c)}if(e.getIndex()!==null){let a=i>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new pt(a,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('BatchedMesh: All geometries must consistently have "index".');for(let i in t.attributes){if(!e.hasAttribute(i))throw new Error(`BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let r=e.getAttribute(i),a=t.getAttribute(i);if(r.itemSize!==a.itemSize||r.normalized!==a.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let a=t[i].geometryIndex;this.getMatrixAt(i,li),this.getBoundingBoxAt(a,ms).applyMatrix4(li),e.union(ms)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yt);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let a=t[i].geometryIndex;this.getMatrixAt(i,li),this.getBoundingSphereAt(a,$r).applyMatrix4(li),e.union($r)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("BatchedMesh: Maximum item count reached.");let t={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Fl),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=t):(i=this._instanceInfo.length,this._instanceInfo.push(t));let r=this._matricesTexture;li.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(A_.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,i=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},a=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let n=e.getIndex();if(n!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=i===-1?n.count:i),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");let s;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Fl),s=this._availableGeometryIds.shift(),a[s]=r):(s=this._geometryCount,this._geometryCount++,a.push(r)),this.setGeometryAt(s,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,s}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let i=this.geometry,r=i.getIndex()!==null,a=i.getIndex(),n=t.getIndex(),s=this._geometryInfo[e];if(r&&n.count>s.reservedIndexCount||t.attributes.position.count>s.reservedVertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");let o=s.vertexStart,l=s.reservedVertexCount;s.vertexCount=t.getAttribute("position").count;for(let h in i.attributes){let c=t.getAttribute(h),u=i.getAttribute(h);R_(c,u,o);let d=c.itemSize;for(let f=c.count,_=l;f<_;f++){let x=o+f;for(let g=0;g<d;g++)u.setComponent(x,g,0)}u.needsUpdate=!0,u.addUpdateRange(o*d,l*d)}if(r){let h=s.indexStart,c=s.reservedIndexCount;s.indexCount=t.getIndex().count;for(let u=0;u<n.count;u++)a.setX(h+u,o+n.getX(u));for(let u=n.count,d=c;u<d;u++)a.setX(h+u,o);a.needsUpdate=!0,a.addUpdateRange(h,s.reservedIndexCount)}return s.start=r?s.indexStart:s.vertexStart,s.count=r?s.indexCount:s.vertexCount,s.boundingBox=null,t.boundingBox!==null&&(s.boundingBox=t.boundingBox.clone()),s.boundingSphere=null,t.boundingSphere!==null&&(s.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let i=this._instanceInfo;for(let r=0,a=i.length;r<a;r++)i[r].geometryIndex===e&&this.deleteInstance(r);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){let t=this._instanceInfo;return e>=t.length||t[e].active===!1?this:(t[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this)}optimize(){let e=0,t=0,i=this._geometryInfo,r=i.map((n,s)=>s).sort((n,s)=>i[n].vertexStart-i[s].vertexStart),a=this.geometry;for(let n=0,s=i.length;n<s;n++){let o=r[n],l=i[o];if(l.active!==!1){if(a.index!==null){if(l.indexStart!==t){let{indexStart:h,vertexStart:c,reservedIndexCount:u}=l,d=a.index,f=d.array,_=e-c;for(let x=h;x<h+u;x++)f[x]=f[x]+_;d.array.copyWithin(t,h,h+u),d.addUpdateRange(t,u),l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){let{vertexStart:h,reservedVertexCount:c}=l,u=a.attributes;for(let d in u){let f=u[d],{array:_,itemSize:x}=f;_.copyWithin(e*x,h*x,(h+c)*x),f.addUpdateRange(e*x,c*x)}l.vertexStart=e}e+=l.reservedVertexCount,l.start=a.index?l.indexStart:l.vertexStart,this._nextIndexStart=a.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let a=new ri,n=i.index,s=i.attributes.position;for(let o=r.start,l=r.start+r.count;o<l;o++){let h=o;n&&(h=n.getX(h)),a.expandByPoint(Hn.fromBufferAttribute(s,h))}r.boundingBox=a}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let a=new Yt;this.getBoundingBoxAt(e,ms),ms.getCenter(a.center);let n=i.index,s=i.attributes.position,o=0;for(let l=r.start,h=r.start+r.count;l<h;l++){let c=l;n&&(c=n.getX(c)),Hn.fromBufferAttribute(s,c),o=Math.max(o,a.center.distanceToSquared(Hn))}a.radius=Math.sqrt(o),r.boundingSphere=a}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){let i=this._instanceInfo,r=this._matricesTexture,a=this._matricesTexture.image.data;return e>=i.length||i[e].active===!1?this:(t.toArray(a,e*16),r.needsUpdate=!0,this)}getMatrixAt(e,t){let i=this._instanceInfo,r=this._matricesTexture.image.data;return e>=i.length||i[e].active===!1?null:t.fromArray(r,e*16)}setColorAt(e,t){this._colorsTexture===null&&this._initColorsTexture();let i=this._colorsTexture,r=this._colorsTexture.image.data,a=this._instanceInfo;return e>=a.length||a[e].active===!1?this:(t.toArray(r,e*4),i.needsUpdate=!0,this)}getColorAt(e,t){let i=this._colorsTexture.image.data,r=this._instanceInfo;return e>=r.length||r[e].active===!1?null:t.fromArray(i,e*4)}setVisibleAt(e,t){let i=this._instanceInfo;return e>=i.length||i[e].active===!1||i[e].visible===t?this:(i[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){let t=this._instanceInfo;return e>=t.length||t[e].active===!1?!1:t[e].visible}setGeometryIdAt(e,t){let i=this._instanceInfo,r=this._geometryInfo;return e>=i.length||i[e].active===!1||t>=r.length||r[t].active===!1?null:(i[e].geometryIndex=t,this)}getGeometryIdAt(e){let t=this._instanceInfo;return e>=t.length||t[e].active===!1?-1:t[e].geometryIndex}getGeometryRangeAt(e,t={}){if(e<0||e>=this._geometryCount)return null;let i=this._geometryInfo[e];return t.vertexStart=i.vertexStart,t.vertexCount=i.vertexCount,t.reservedVertexCount=i.reservedVertexCount,t.indexStart=i.indexStart,t.indexCount=i.indexCount,t.reservedIndexCount=i.reservedIndexCount,t.start=i.start,t.count=i.count,t}setInstanceCount(e){let t=this._availableInstanceIds,i=this._instanceInfo;for(t.sort(Fl);t[t.length-1]===i.length;)i.pop(),t.pop();if(e<i.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),a=new Int32Array(e);ea(this._multiDrawCounts,r),ea(this._multiDrawStarts,a),this._multiDrawCounts=r,this._multiDrawStarts=a,this._maxInstanceCount=e;let n=this._indirectTexture,s=this._matricesTexture,o=this._colorsTexture;n.dispose(),this._initIndirectTexture(),ea(n.image.data,this._indirectTexture.image.data),s.dispose(),this._initMatricesTexture(),ea(s.image.data,this._matricesTexture.image.data),o&&(o.dispose(),this._initColorsTexture(),ea(o.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let i=[...this._geometryInfo].filter(n=>n.active);if(Math.max(...i.map(n=>n.vertexStart+n.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(n=>n.indexStart+n.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new tt,this._initializeGeometry(r));let a=this.geometry;r.index&&ea(r.index.array,a.index.array);for(let n in r.attributes)ea(r.attributes[n].array,a.attributes[n].array)}raycast(e,t){let i=this._instanceInfo,r=this._geometryInfo,a=this.matrixWorld,n=this.geometry;qt.material=this.material,qt.geometry.index=n.index,qt.geometry.attributes=n.attributes,qt.geometry.boundingBox===null&&(qt.geometry.boundingBox=new ri),qt.geometry.boundingSphere===null&&(qt.geometry.boundingSphere=new Yt);for(let s=0,o=i.length;s<o;s++){if(!i[s].visible||!i[s].active)continue;let l=i[s].geometryIndex,h=r[l];qt.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(s,qt.matrixWorld).premultiply(a),this.getBoundingBoxAt(l,qt.geometry.boundingBox),this.getBoundingSphereAt(l,qt.geometry.boundingSphere),qt.raycast(e,gs);for(let c=0,u=gs.length;c<u;c++){let d=gs[c];d.object=this,d.batchId=s,t.push(d)}gs.length=0}qt.material=null,qt.geometry.index=null,qt.geometry.attributes={},qt.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._geometryCount=e._geometryCount,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this}onBeforeRender(e,t,i,r,a){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let n=r.getIndex(),s=n===null?1:n.array.BYTES_PER_ELEMENT,o=this._instanceInfo,l=this._multiDrawStarts,h=this._multiDrawCounts,c=this._geometryInfo,u=this.perObjectFrustumCulled,d=this._indirectTexture,f=d.image.data;u&&(li.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(this.matrixWorld),kl.setFromProjectionMatrix(li,e.coordinateSystem));let _=0;if(this.sortObjects){li.copy(this.matrixWorld).invert(),Hn.setFromMatrixPosition(i.matrixWorld).applyMatrix4(li),Xu.set(0,0,-1).transformDirection(i.matrixWorld).transformDirection(li);for(let m=0,M=o.length;m<M;m++)if(o[m].visible&&o[m].active){let y=o[m].geometryIndex;this.getMatrixAt(m,li),this.getBoundingSphereAt(y,$r).applyMatrix4(li);let b=!1;if(u&&(b=!kl.intersectsSphere($r)),!b){let F=c[y],C=C_.subVectors($r.center,Hn).dot(Xu);zl.push(F.start,F.count,C,m)}}let x=zl.list,g=this.customSort;g===null?x.sort(a.transparent?T_:w_):g.call(this,x,i);for(let m=0,M=x.length;m<M;m++){let y=x[m];l[_]=y.start*s,h[_]=y.count,f[_]=y.index,_++}zl.reset()}else for(let x=0,g=o.length;x<g;x++)if(o[x].visible&&o[x].active){let m=o[x].geometryIndex,M=!1;if(u&&(this.getMatrixAt(x,li),this.getBoundingSphereAt(m,$r).applyMatrix4(li),M=!kl.intersectsSphere($r)),!M){let y=c[m];l[_]=y.start*s,h[_]=y.count,f[_]=x,_++}}d.needsUpdate=!0,this._multiDrawCount=_,this._visibilityChanged=!1}onBeforeShadow(e,t,i,r,a,n){this.onBeforeRender(e,null,r,a,n)}},ai=class extends Zt{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Mo=new O,bo=new O,ju=new Je,Vn=new pn,vs=new Yt,Gl=new O,qu=new O,Fr=class extends ft{constructor(e=new tt,t=new ai){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)Mo.fromBufferAttribute(t,r-1),bo.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Mo.distanceTo(bo);e.setAttribute("lineDistance",new Ge(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),vs.copy(i.boundingSphere),vs.applyMatrix4(r),vs.radius+=a,e.ray.intersectsSphere(vs)===!1)return;ju.copy(r).invert(),Vn.copy(e.ray).applyMatrix4(ju);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=this.isLineSegments?2:1,h=i.index,c=i.attributes.position;if(h!==null){let u=Math.max(0,n.start),d=Math.min(h.count,n.start+n.count);for(let f=u,_=d-1;f<_;f+=l){let x=h.getX(f),g=h.getX(f+1),m=xs(this,e,Vn,o,x,g);m&&t.push(m)}if(this.isLineLoop){let f=h.getX(d-1),_=h.getX(u),x=xs(this,e,Vn,o,f,_);x&&t.push(x)}}else{let u=Math.max(0,n.start),d=Math.min(c.count,n.start+n.count);for(let f=u,_=d-1;f<_;f+=l){let x=xs(this,e,Vn,o,f,f+1);x&&t.push(x)}if(this.isLineLoop){let f=xs(this,e,Vn,o,d-1,u);f&&t.push(f)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function xs(e,t,i,r,a,n){let s=e.geometry.attributes.position;if(Mo.fromBufferAttribute(s,a),bo.fromBufferAttribute(s,n),i.distanceSqToSegment(Mo,bo,Gl,qu)>r)return;Gl.applyMatrix4(e.matrixWorld);let o=t.ray.origin.distanceTo(Gl);if(!(o<t.near||o>t.far))return{distance:o,point:qu.clone().applyMatrix4(e.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:e}}var Yu=new O,Zu=new O,Ki=class extends Fr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)Yu.fromBufferAttribute(t,r),Zu.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Yu.distanceTo(Zu);e.setAttribute("lineDistance",new Ge(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},rp=class extends Fr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},kh=class extends Zt{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qu=new Je,oh=new pn,_s=new Yt,ys=new O,ap=class extends ft{constructor(e=new tt,t=new kh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_s.copy(i.boundingSphere),_s.applyMatrix4(r),_s.radius+=a,e.ray.intersectsSphere(_s)===!1)return;Qu.copy(r).invert(),oh.copy(e.ray).applyMatrix4(Qu);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=i.index,h=i.attributes.position;if(l!==null){let c=Math.max(0,n.start),u=Math.min(l.count,n.start+n.count);for(let d=c,f=u;d<f;d++){let _=l.getX(d);ys.fromBufferAttribute(h,_),Ju(ys,_,o,r,e,t,this)}}else{let c=Math.max(0,n.start),u=Math.min(h.count,n.start+n.count);for(let d=c,f=u;d<f;d++)ys.fromBufferAttribute(h,d),Ju(ys,d,o,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function Ju(e,t,i,r,a,n,s){let o=oh.distanceSqToPoint(e);if(o<i){let l=new O;oh.closestPointToPoint(e,l),l.applyMatrix4(r);let h=a.ray.origin.distanceTo(l);if(h<a.near||h>a.far)return;n.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var L_=class extends zt{constructor(e,t,i,r,a,n,s,o,l){super(e,t,i,r,a,n,s,o,l),this.isVideoTexture=!0,this.minFilter=n!==void 0?n:Nt,this.magFilter=a!==void 0?a:Nt,this.generateMipmaps=!1;let h=this;function c(){h.needsUpdate=!0,e.requestVideoFrameCallback(c)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(c)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;!("requestVideoFrameCallback"in e)&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}},P_=class extends zt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Vt,this.minFilter=Vt,this.generateMipmaps=!1,this.needsUpdate=!0}},zo=class extends zt{constructor(e,t,i,r,a,n,s,o,l,h,c,u){super(null,n,s,o,l,h,r,a,c,u),this.isCompressedTexture=!0,this.image={width:t,height:i},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},I_=class extends zo{constructor(e,t,i,r,a,n){super(e,t,i,a,n),this.isCompressedArrayTexture=!0,this.image.depth=r,this.wrapR=Ei,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},U_=class extends zo{constructor(e,t,i){super(void 0,e[0].width,e[0].height,t,i,vr),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},np=class extends zt{constructor(e,t,i,r,a,n,s,o,l){super(e,t,i,r,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)i=this.getPoint(n/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,a=i.length,n;t?n=t:n=e*i[a-1];let s=0,o=a-1,l;for(;s<=o;)if(r=Math.floor(s+(o-s)/2),l=i[r]-n,l<0)s=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===n)return r/(a-1);let h=i[r],c=i[r+1]-h,u=(n-h)/c;return(r+u)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),n=this.getPoint(r),s=t||(a.isVector2?new fe:new O);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new O,r=[],a=[],n=[],s=new O,o=new Je;for(let d=0;d<=e;d++){let f=d/e;r[d]=this.getTangentAt(f,new O)}a[0]=new O,n[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),c=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),c<=l&&(l=c,i.set(0,1,0)),u<=l&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],s),n[0].crossVectors(r[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),n[d]=n[d-1].clone(),s.crossVectors(r[d-1],r[d]),s.length()>Number.EPSILON){s.normalize();let f=Math.acos(wt(r[d-1].dot(r[d]),-1,1));a[d].applyMatrix4(o.makeRotationAxis(s,f))}n[d].crossVectors(r[d],a[d])}if(t===!0){let d=Math.acos(wt(a[0].dot(a[e]),-1,1));d/=e,r[0].dot(s.crossVectors(a[0],a[e]))>0&&(d=-d);for(let f=1;f<=e;f++)a[f].applyMatrix4(o.makeRotationAxis(r[f],d*f)),n[f].crossVectors(r[f],a[f])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Go=class extends Bi{constructor(e=0,t=0,i=1,r=1,a=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new fe){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(n?a=0:a=r),this.aClockwise===!0&&!n&&(a===r?a=-r:a=a-r);let s=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let h=Math.cos(this.aRotation),c=Math.sin(this.aRotation),u=o-this.aX,d=l-this.aY;o=u*h-d*c+this.aX,l=u*c+d*h+this.aY}return i.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},sp=class extends Go{constructor(e,t,i,r,a,n){super(e,t,i,i,r,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function zh(){let e=0,t=0,i=0,r=0;function a(n,s,o,l){e=n,t=o,i=-3*n+3*s-2*o-l,r=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,h){a(s,o,h*(o-n),h*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,h,c,u){let d=(s-n)/h-(o-n)/(h+c)+(o-s)/c,f=(o-s)/c-(l-s)/(c+u)+(l-o)/u;d*=c,f*=c,a(s,o,d,f)},calc:function(n){let s=n*n,o=s*n;return e+t*n+i*s+r*o}}}var Ms=new O,Hl=new zh,Vl=new zh,Wl=new zh,op=class extends Bi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new O){let i=t,r=this.points,a=r.length,n=(a-(this.closed?0:1))*e,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let l,h;this.closed||s>0?l=r[(s-1)%a]:(Ms.subVectors(r[0],r[1]).add(r[0]),l=Ms);let c=r[s%a],u=r[(s+1)%a];if(this.closed||s+2<a?h=r[(s+2)%a]:(Ms.subVectors(r[a-1],r[a-2]).add(r[a-1]),h=Ms),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,f=Math.pow(l.distanceToSquared(c),d),_=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),f<1e-4&&(f=_),x<1e-4&&(x=_),Hl.initNonuniformCatmullRom(l.x,c.x,u.x,h.x,f,_,x),Vl.initNonuniformCatmullRom(l.y,c.y,u.y,h.y,f,_,x),Wl.initNonuniformCatmullRom(l.z,c.z,u.z,h.z,f,_,x)}else this.curveType==="catmullrom"&&(Hl.initCatmullRom(l.x,c.x,u.x,h.x,this.tension),Vl.initCatmullRom(l.y,c.y,u.y,h.y,this.tension),Wl.initCatmullRom(l.z,c.z,u.z,h.z,this.tension));return i.set(Hl.calc(o),Vl.calc(o),Wl.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new O().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ku(e,t,i,r,a){let n=(r-t)*.5,s=(a-i)*.5,o=e*e,l=e*o;return(2*i-2*r+n+s)*l+(-3*i+3*r-2*n-s)*o+n*e+i}function D_(e,t){let i=1-e;return i*i*t}function N_(e,t){return 2*(1-e)*e*t}function O_(e,t){return e*e*t}function i0(e,t,i,r){return D_(e,t)+N_(e,i)+O_(e,r)}function B_(e,t){let i=1-e;return i*i*i*t}function F_(e,t){let i=1-e;return 3*i*i*e*t}function k_(e,t){return 3*(1-e)*e*e*t}function z_(e,t){return e*e*e*t}function r0(e,t,i,r,a){return B_(e,t)+F_(e,i)+k_(e,r)+z_(e,a)}var Gh=class extends Bi{constructor(e=new fe,t=new fe,i=new fe,r=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new fe){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(r0(e,r.x,a.x,n.x,s.x),r0(e,r.y,a.y,n.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lp=class extends Bi{constructor(e=new O,t=new O,i=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new O){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(r0(e,r.x,a.x,n.x,s.x),r0(e,r.y,a.y,n.y,s.y),r0(e,r.z,a.z,n.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hh=class extends Bi{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hp=class extends Bi{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vh=class extends Bi{constructor(e=new fe,t=new fe,i=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new fe){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(i0(e,r.x,a.x,n.x),i0(e,r.y,a.y,n.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wh=class extends Bi{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(i0(e,r.x,a.x,n.x),i0(e,r.y,a.y,n.y),i0(e,r.z,a.z,n.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xh=class extends Bi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let i=t,r=this.points,a=(r.length-1)*e,n=Math.floor(a),s=a-n,o=r[n===0?n:n-1],l=r[n],h=r[n>r.length-2?r.length-1:n+1],c=r[n>r.length-3?r.length-1:n+2];return i.set(Ku(s,o.x,l.x,h.x,c.x),Ku(s,o.y,l.y,h.y,c.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new fe().fromArray(r))}return this}},So=Object.freeze({__proto__:null,ArcCurve:sp,CatmullRomCurve3:op,CubicBezierCurve:Gh,CubicBezierCurve3:lp,EllipseCurve:Go,LineCurve:Hh,LineCurve3:hp,QuadraticBezierCurve:Vh,QuadraticBezierCurve3:Wh,SplineCurve:Xh}),cp=class extends Bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new So[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let n=r[a]-i,s=this.curves[a],o=s.getLength(),l=o===0?0:1-n/o;return s.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let n=a[r],s=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,o=n.getPoints(s);for(let l=0;l<o.length;l++){let h=o[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new So[r.type]().fromJSON(r))}return this}},m0=class extends cp{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Hh(this.currentPoint.clone(),new fe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Vh(this.currentPoint.clone(),new fe(e,t),new fe(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,n){let s=new Gh(this.currentPoint.clone(),new fe(e,t),new fe(i,r),new fe(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Xh(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,n){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,i,r,a,n),this}absarc(e,t,i,r,a,n){return this.absellipse(e,t,i,i,r,a,n),this}ellipse(e,t,i,r,a,n,s,o){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,a,n,s,o),this}absellipse(e,t,i,r,a,n,s,o){let l=new Go(e,t,i,r,a,n,s,o);if(this.curves.length>0){let c=l.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},jh=class up extends tt{constructor(t=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],i=12,r=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:r,phiLength:a},i=Math.floor(i),a=wt(a,0,Math.PI*2);let n=[],s=[],o=[],l=[],h=[],c=1/i,u=new O,d=new fe,f=new O,_=new O,x=new O,g=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,f.x=m*1,f.y=-g,f.z=m*0,_.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(_)}for(let M=0;M<=i;M++){let y=r+M*c*a,b=Math.sin(y),F=Math.cos(y);for(let C=0;C<=t.length-1;C++){u.x=t[C].x*b,u.y=t[C].y,u.z=t[C].x*F,s.push(u.x,u.y,u.z),d.x=M/i,d.y=C/(t.length-1),o.push(d.x,d.y);let L=l[3*C+0]*b,G=l[3*C+1],E=l[3*C+0]*F;h.push(L,G,E)}}for(let M=0;M<i;M++)for(let y=0;y<t.length-1;y++){let b=y+M*t.length,F=b,C=b+t.length,L=b+t.length+1,G=b+1;n.push(F,C,G),n.push(L,G,C)}this.setIndex(n),this.setAttribute("position",new Ge(s,3)),this.setAttribute("uv",new Ge(o,2)),this.setAttribute("normal",new Ge(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new up(t.points,t.segments,t.phiStart,t.phiLength)}},dp=class fp extends jh{constructor(t=1,i=1,r=4,a=8){let n=new m0;n.absarc(0,-i/2,t,Math.PI*1.5,0),n.absarc(0,i/2,t,0,Math.PI*.5),super(n.getPoints(r),a),this.type="CapsuleGeometry",this.parameters={radius:t,length:i,capSegments:r,radialSegments:a}}static fromJSON(t){return new fp(t.radius,t.length,t.capSegments,t.radialSegments)}},pp=class mp extends tt{constructor(t=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let n=[],s=[],o=[],l=[],h=new O,c=new fe;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=i;u++,d+=3){let f=r+u/i*a;h.x=t*Math.cos(f),h.y=t*Math.sin(f),s.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(s[d]/t+1)/2,c.y=(s[d+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=i;u++)n.push(u,u+1,0);this.setIndex(n),this.setAttribute("position",new Ge(s,3)),this.setAttribute("normal",new Ge(o,3)),this.setAttribute("uv",new Ge(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mp(t.radius,t.segments,t.thetaStart,t.thetaLength)}},P0=class gp extends tt{constructor(t=1,i=1,r=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let h=this;a=Math.floor(a),n=Math.floor(n);let c=[],u=[],d=[],f=[],_=0,x=[],g=r/2,m=0;M(),s===!1&&(t>0&&y(!0),i>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new Ge(u,3)),this.setAttribute("normal",new Ge(d,3)),this.setAttribute("uv",new Ge(f,2));function M(){let b=new O,F=new O,C=0,L=(i-t)/r;for(let G=0;G<=n;G++){let E=[],S=G/n,B=S*(i-t)+t;for(let R=0;R<=a;R++){let N=R/a,U=N*l+o,W=Math.sin(U),j=Math.cos(U);F.x=B*W,F.y=-S*r+g,F.z=B*j,u.push(F.x,F.y,F.z),b.set(W,L,j).normalize(),d.push(b.x,b.y,b.z),f.push(N,1-S),E.push(_++)}x.push(E)}for(let G=0;G<a;G++)for(let E=0;E<n;E++){let S=x[E][G],B=x[E+1][G],R=x[E+1][G+1],N=x[E][G+1];(t>0||E!==0)&&(c.push(S,B,N),C+=3),(i>0||E!==n-1)&&(c.push(B,R,N),C+=3)}h.addGroup(m,C,0),m+=C}function y(b){let F=_,C=new fe,L=new O,G=0,E=b===!0?t:i,S=b===!0?1:-1;for(let R=1;R<=a;R++)u.push(0,g*S,0),d.push(0,S,0),f.push(.5,.5),_++;let B=_;for(let R=0;R<=a;R++){let N=R/a*l+o,U=Math.cos(N),W=Math.sin(N);L.x=E*W,L.y=g*S,L.z=E*U,u.push(L.x,L.y,L.z),d.push(0,S,0),C.x=U*.5+.5,C.y=W*.5*S+.5,f.push(C.x,C.y),_++}for(let R=0;R<a;R++){let N=F+R,U=B+R;b===!0?c.push(U,U+1,N):c.push(U+1,U,N),G+=3}h.addGroup(m,G,b===!0?1:2),m+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gp(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qh=class vp extends P0{constructor(t=1,i=1,r=32,a=1,n=!1,s=0,o=Math.PI*2){super(0,t,i,r,a,n,s,o),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:r,heightSegments:a,openEnded:n,thetaStart:s,thetaLength:o}}static fromJSON(t){return new vp(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gn=class xp extends tt{constructor(t=[],i=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:a};let n=[],s=[];o(a),h(r),c(),this.setAttribute("position",new Ge(n,3)),this.setAttribute("normal",new Ge(n.slice(),3)),this.setAttribute("uv",new Ge(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let y=new O,b=new O,F=new O;for(let C=0;C<i.length;C+=3)f(i[C+0],y),f(i[C+1],b),f(i[C+2],F),l(y,b,F,M)}function l(M,y,b,F){let C=F+1,L=[];for(let G=0;G<=C;G++){L[G]=[];let E=M.clone().lerp(b,G/C),S=y.clone().lerp(b,G/C),B=C-G;for(let R=0;R<=B;R++)R===0&&G===C?L[G][R]=E:L[G][R]=E.clone().lerp(S,R/B)}for(let G=0;G<C;G++)for(let E=0;E<2*(C-G)-1;E++){let S=Math.floor(E/2);E%2===0?(d(L[G][S+1]),d(L[G+1][S]),d(L[G][S])):(d(L[G][S+1]),d(L[G+1][S+1]),d(L[G+1][S]))}}function h(M){let y=new O;for(let b=0;b<n.length;b+=3)y.x=n[b+0],y.y=n[b+1],y.z=n[b+2],y.normalize().multiplyScalar(M),n[b+0]=y.x,n[b+1]=y.y,n[b+2]=y.z}function c(){let M=new O;for(let y=0;y<n.length;y+=3){M.x=n[y+0],M.y=n[y+1],M.z=n[y+2];let b=g(M)/2/Math.PI+.5,F=m(M)/Math.PI+.5;s.push(b,1-F)}_(),u()}function u(){for(let M=0;M<s.length;M+=6){let y=s[M+0],b=s[M+2],F=s[M+4],C=Math.max(y,b,F),L=Math.min(y,b,F);C>.9&&L<.1&&(y<.2&&(s[M+0]+=1),b<.2&&(s[M+2]+=1),F<.2&&(s[M+4]+=1))}}function d(M){n.push(M.x,M.y,M.z)}function f(M,y){let b=M*3;y.x=t[b+0],y.y=t[b+1],y.z=t[b+2]}function _(){let M=new O,y=new O,b=new O,F=new O,C=new fe,L=new fe,G=new fe;for(let E=0,S=0;E<n.length;E+=9,S+=6){M.set(n[E+0],n[E+1],n[E+2]),y.set(n[E+3],n[E+4],n[E+5]),b.set(n[E+6],n[E+7],n[E+8]),C.set(s[S+0],s[S+1]),L.set(s[S+2],s[S+3]),G.set(s[S+4],s[S+5]),F.copy(M).add(y).add(b).divideScalar(3);let B=g(F);x(C,S+0,M,B),x(L,S+2,y,B),x(G,S+4,b,B)}}function x(M,y,b,F){F<0&&M.x===1&&(s[y]=M.x-1),b.x===0&&b.z===0&&(s[y]=F/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xp(t.vertices,t.indices,t.radius,t.details)}},_p=class yp extends gn{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=1/r,n=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-r,0,-a,r,0,a,-r,0,a,r,-a,-r,0,-a,r,0,a,-r,0,a,r,0,-r,0,-a,r,0,-a,-r,0,a,r,0,a],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(n,s,t,i),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new yp(t.radius,t.detail)}},bs=new O,Ss=new O,Xl=new O,ws=new Dr,Mp=class extends tt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(xa*t),a=e.getIndex(),n=e.getAttribute("position"),s=a?a.count:n.count,o=[0,0,0],l=["a","b","c"],h=new Array(3),c={},u=[];for(let d=0;d<s;d+=3){a?(o[0]=a.getX(d),o[1]=a.getX(d+1),o[2]=a.getX(d+2)):(o[0]=d,o[1]=d+1,o[2]=d+2);let{a:f,b:_,c:x}=ws;if(f.fromBufferAttribute(n,o[0]),_.fromBufferAttribute(n,o[1]),x.fromBufferAttribute(n,o[2]),ws.getNormal(Xl),h[0]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,h[1]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,h[2]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let g=0;g<3;g++){let m=(g+1)%3,M=h[g],y=h[m],b=ws[l[g]],F=ws[l[m]],C=`${M}_${y}`,L=`${y}_${M}`;L in c&&c[L]?(Xl.dot(c[L].normal)<=r&&(u.push(b.x,b.y,b.z),u.push(F.x,F.y,F.z)),c[L]=null):C in c||(c[C]={index0:o[g],index1:o[m],normal:Xl.clone()})}}for(let d in c)if(c[d]){let{index0:f,index1:_}=c[d];bs.fromBufferAttribute(n,f),Ss.fromBufferAttribute(n,_),u.push(bs.x,bs.y,bs.z),u.push(Ss.x,Ss.y,Ss.z)}this.setAttribute("position",new Ge(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},_a=class extends m0{constructor(e){super(e),this.uuid=yi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new m0().fromJSON(r))}return this}},G_={triangulate:function(e,t,i=2){let r=t&&t.length,a=r?t[0]*i:e.length,n=bp(e,0,a,i,!0),s=[];if(!n||n.next===n.prev)return s;let o,l,h,c,u,d,f;if(r&&(n=j_(e,t,n,i)),e.length>80*i){o=h=e[0],l=c=e[1];for(let _=i;_<a;_+=i)u=e[_],d=e[_+1],u<o&&(o=u),d<l&&(l=d),u>h&&(h=u),d>c&&(c=d);f=Math.max(h-o,c-l),f=f!==0?32767/f:0}return g0(n,s,i,o,l,f,0),s}};function bp(e,t,i,r,a){let n,s;if(a===ry(e,t,i,r)>0)for(n=t;n<i;n+=r)s=$u(n,e[n],e[n+1],s);else for(n=i-r;n>=t;n-=r)s=$u(n,e[n],e[n+1],s);return s&&Ho(s,s.next)&&(x0(s),s=s.next),s}function Sa(e,t){if(!e)return e;t||(t=e);let i=e,r;do if(r=!1,!i.steiner&&(Ho(i,i.next)||_t(i.prev,i,i.next)===0)){if(x0(i),i=t=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function g0(e,t,i,r,a,n,s){if(!e)return;!s&&n&&J_(e,r,a,n);let o=e,l,h;for(;e.prev!==e.next;){if(l=e.prev,h=e.next,n?V_(e,r,a,n):H_(e)){t.push(l.i/i|0),t.push(e.i/i|0),t.push(h.i/i|0),x0(e),e=h.next,o=h.next;continue}if(e=h,e===o){s?s===1?(e=W_(Sa(e),t,i),g0(e,t,i,r,a,n,2)):s===2&&X_(e,t,i,r,a,n):g0(Sa(e),t,i,r,a,n,1);break}}}function H_(e){let t=e.prev,i=e,r=e.next;if(_t(t,i,r)>=0)return!1;let a=t.x,n=i.x,s=r.x,o=t.y,l=i.y,h=r.y,c=a<n?a<s?a:s:n<s?n:s,u=o<l?o<h?o:h:l<h?l:h,d=a>n?a>s?a:s:n>s?n:s,f=o>l?o>h?o:h:l>h?l:h,_=r.next;for(;_!==t;){if(_.x>=c&&_.x<=d&&_.y>=u&&_.y<=f&&sn(a,o,n,l,s,h,_.x,_.y)&&_t(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function V_(e,t,i,r){let a=e.prev,n=e,s=e.next;if(_t(a,n,s)>=0)return!1;let o=a.x,l=n.x,h=s.x,c=a.y,u=n.y,d=s.y,f=o<l?o<h?o:h:l<h?l:h,_=c<u?c<d?c:d:u<d?u:d,x=o>l?o>h?o:h:l>h?l:h,g=c>u?c>d?c:d:u>d?u:d,m=lh(f,_,t,i,r),M=lh(x,g,t,i,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=m&&b&&b.z<=M;){if(y.x>=f&&y.x<=x&&y.y>=_&&y.y<=g&&y!==a&&y!==s&&sn(o,c,l,u,h,d,y.x,y.y)&&_t(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=f&&b.x<=x&&b.y>=_&&b.y<=g&&b!==a&&b!==s&&sn(o,c,l,u,h,d,b.x,b.y)&&_t(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=x&&y.y>=_&&y.y<=g&&y!==a&&y!==s&&sn(o,c,l,u,h,d,y.x,y.y)&&_t(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=M;){if(b.x>=f&&b.x<=x&&b.y>=_&&b.y<=g&&b!==a&&b!==s&&sn(o,c,l,u,h,d,b.x,b.y)&&_t(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function W_(e,t,i){let r=e;do{let a=r.prev,n=r.next.next;!Ho(a,n)&&Sp(a,r,r.next,n)&&v0(a,n)&&v0(n,a)&&(t.push(a.i/i|0),t.push(r.i/i|0),t.push(n.i/i|0),x0(r),x0(r.next),r=e=n),r=r.next}while(r!==e);return Sa(r)}function X_(e,t,i,r,a,n){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&ey(s,o)){let l=wp(s,o);s=Sa(s,s.next),l=Sa(l,l.next),g0(s,t,i,r,a,n,0),g0(l,t,i,r,a,n,0);return}o=o.next}s=s.next}while(s!==e)}function j_(e,t,i,r){let a=[],n,s,o,l,h;for(n=0,s=t.length;n<s;n++)o=t[n]*r,l=n<s-1?t[n+1]*r:e.length,h=bp(e,o,l,r,!1),h===h.next&&(h.steiner=!0),a.push($_(h));for(a.sort(q_),n=0;n<a.length;n++)i=Y_(a[n],i);return i}function q_(e,t){return e.x-t.x}function Y_(e,t){let i=Z_(e,t);if(!i)return t;let r=wp(i,e);return Sa(r,r.next),Sa(i,i.next)}function Z_(e,t){let i=t,r=-1/0,a,n=e.x,s=e.y;do{if(s<=i.y&&s>=i.next.y&&i.next.y!==i.y){let d=i.x+(s-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(d<=n&&d>r&&(r=d,a=i.x<i.next.x?i:i.next,d===n))return a}i=i.next}while(i!==t);if(!a)return null;let o=a,l=a.x,h=a.y,c=1/0,u;i=a;do n>=i.x&&i.x>=l&&n!==i.x&&sn(s<h?n:r,s,l,h,s<h?r:n,s,i.x,i.y)&&(u=Math.abs(s-i.y)/(n-i.x),v0(i,e)&&(u<c||u===c&&(i.x>a.x||i.x===a.x&&Q_(a,i)))&&(a=i,c=u)),i=i.next;while(i!==o);return a}function Q_(e,t){return _t(e.prev,e,t.prev)<0&&_t(t.next,e,e.next)<0}function J_(e,t,i,r){let a=e;do a.z===0&&(a.z=lh(a.x,a.y,t,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,K_(a)}function K_(e){let t,i,r,a,n,s,o,l,h=1;do{for(i=e,e=null,n=null,s=0;i;){for(s++,r=i,o=0,t=0;t<h&&(o++,r=r.nextZ,!!r);t++);for(l=h;o>0||l>0&&r;)o!==0&&(l===0||!r||i.z<=r.z)?(a=i,i=i.nextZ,o--):(a=r,r=r.nextZ,l--),n?n.nextZ=a:e=a,a.prevZ=n,n=a;i=r}n.nextZ=null,h*=2}while(s>1);return e}function lh(e,t,i,r,a){return e=(e-i)*a|0,t=(t-r)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function $_(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function sn(e,t,i,r,a,n,s,o){return(a-s)*(t-o)>=(e-s)*(n-o)&&(e-s)*(r-o)>=(i-s)*(t-o)&&(i-s)*(n-o)>=(a-s)*(r-o)}function ey(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!ty(e,t)&&(v0(e,t)&&v0(t,e)&&iy(e,t)&&(_t(e.prev,e,t.prev)||_t(e,t.prev,t))||Ho(e,t)&&_t(e.prev,e,e.next)>0&&_t(t.prev,t,t.next)>0)}function _t(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function Ho(e,t){return e.x===t.x&&e.y===t.y}function Sp(e,t,i,r){let a=Es(_t(e,t,i)),n=Es(_t(e,t,r)),s=Es(_t(i,r,e)),o=Es(_t(i,r,t));return!!(a!==n&&s!==o||a===0&&Ts(e,i,t)||n===0&&Ts(e,r,t)||s===0&&Ts(i,e,r)||o===0&&Ts(i,t,r))}function Ts(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function Es(e){return e>0?1:e<0?-1:0}function ty(e,t){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&Sp(i,i.next,e,t))return!0;i=i.next}while(i!==e);return!1}function v0(e,t){return _t(e.prev,e,e.next)<0?_t(e,t,e.next)>=0&&_t(e,e.prev,t)>=0:_t(e,t,e.prev)<0||_t(e,e.next,t)<0}function iy(e,t){let i=e,r=!1,a=(e.x+t.x)/2,n=(e.y+t.y)/2;do i.y>n!=i.next.y>n&&i.next.y!==i.y&&a<(i.next.x-i.x)*(n-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==e);return r}function wp(e,t){let i=new hh(e.i,e.x,e.y),r=new hh(t.i,t.x,t.y),a=e.next,n=t.prev;return e.next=t,t.prev=e,i.next=a,a.prev=i,r.next=i,i.prev=r,n.next=r,r.prev=n,r}function $u(e,t,i,r){let a=new hh(e,t,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function x0(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function hh(e,t,i){this.i=e,this.x=t,this.y=i,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ry(e,t,i,r){let a=0;for(let n=t,s=i-r;n<i;n+=r)a+=(e[s]-e[n])*(e[n+1]+e[s+1]),s=n;return a}var Or=class Tp{static area(t){let i=t.length,r=0;for(let a=i-1,n=0;n<i;a=n++)r+=t[a].x*t[n].y-t[n].x*t[a].y;return r*.5}static isClockWise(t){return Tp.area(t)<0}static triangulateShape(t,i){let r=[],a=[],n=[];ed(t),td(r,t);let s=t.length;i.forEach(ed);for(let l=0;l<i.length;l++)a.push(s),s+=i[l].length,td(r,i[l]);let o=G_.triangulate(r,a);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}};function ed(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function td(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}var Ep=class Ap extends tt{constructor(t=new _a([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let r=this,a=[],n=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];s(h)}this.setAttribute("position",new Ge(a,3)),this.setAttribute("uv",new Ge(n,2)),this.computeVertexNormals();function s(o){let l=[],h=i.curveSegments!==void 0?i.curveSegments:12,c=i.steps!==void 0?i.steps:1,u=i.depth!==void 0?i.depth:1,d=i.bevelEnabled!==void 0?i.bevelEnabled:!0,f=i.bevelThickness!==void 0?i.bevelThickness:.2,_=i.bevelSize!==void 0?i.bevelSize:f-.1,x=i.bevelOffset!==void 0?i.bevelOffset:0,g=i.bevelSegments!==void 0?i.bevelSegments:3,m=i.extrudePath,M=i.UVGenerator!==void 0?i.UVGenerator:ay,y,b=!1,F,C,L,G;m&&(y=m.getSpacedPoints(c),b=!0,d=!1,F=m.computeFrenetFrames(c,!1),C=new O,L=new O,G=new O),d||(g=0,f=0,_=0,x=0);let E=o.extractPoints(h),S=E.shape,B=E.holes;if(!Or.isClockWise(S)){S=S.reverse();for(let se=0,Se=B.length;se<Se;se++){let k=B[se];Or.isClockWise(k)&&(B[se]=k.reverse())}}let R=Or.triangulateShape(S,B),N=S;for(let se=0,Se=B.length;se<Se;se++){let k=B[se];S=S.concat(k)}function U(se,Se,k){return Se||console.error("THREE.ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(Se,k)}let W=S.length,j=R.length;function ee(se,Se,k){let Pe,Me,we,ve=se.x-Se.x,Ye=se.y-Se.y,Ee=k.x-se.x,Oe=k.y-se.y,z=ve*ve+Ye*Ye,A=ve*Oe-Ye*Ee;if(Math.abs(A)>Number.EPSILON){let Z=Math.sqrt(z),ae=Math.sqrt(Ee*Ee+Oe*Oe),pe=Se.x-Ye/Z,v=Se.y+ve/Z,Y=k.x-Oe/ae,X=k.y+Ee/ae,J=((Y-pe)*Oe-(X-v)*Ee)/(ve*Oe-Ye*Ee);Pe=pe+ve*J-se.x,Me=v+Ye*J-se.y;let ne=Pe*Pe+Me*Me;if(ne<=2)return new fe(Pe,Me);we=Math.sqrt(ne/2)}else{let Z=!1;ve>Number.EPSILON?Ee>Number.EPSILON&&(Z=!0):ve<-Number.EPSILON?Ee<-Number.EPSILON&&(Z=!0):Math.sign(Ye)===Math.sign(Oe)&&(Z=!0),Z?(Pe=-Ye,Me=ve,we=Math.sqrt(z)):(Pe=ve,Me=Ye,we=Math.sqrt(z/2))}return new fe(Pe/we,Me/we)}let $=[];for(let se=0,Se=N.length,k=Se-1,Pe=se+1;se<Se;se++,k++,Pe++)k===Se&&(k=0),Pe===Se&&(Pe=0),$[se]=ee(N[se],N[k],N[Pe]);let he=[],ye,De=$.concat();for(let se=0,Se=B.length;se<Se;se++){let k=B[se];ye=[];for(let Pe=0,Me=k.length,we=Me-1,ve=Pe+1;Pe<Me;Pe++,we++,ve++)we===Me&&(we=0),ve===Me&&(ve=0),ye[Pe]=ee(k[Pe],k[we],k[ve]);he.push(ye),De=De.concat(ye)}for(let se=0;se<g;se++){let Se=se/g,k=f*Math.cos(Se*Math.PI/2),Pe=_*Math.sin(Se*Math.PI/2)+x;for(let Me=0,we=N.length;Me<we;Me++){let ve=U(N[Me],$[Me],Pe);Ue(ve.x,ve.y,-k)}for(let Me=0,we=B.length;Me<we;Me++){let ve=B[Me];ye=he[Me];for(let Ye=0,Ee=ve.length;Ye<Ee;Ye++){let Oe=U(ve[Ye],ye[Ye],Pe);Ue(Oe.x,Oe.y,-k)}}}let qe=_+x;for(let se=0;se<W;se++){let Se=d?U(S[se],De[se],qe):S[se];b?(L.copy(F.normals[0]).multiplyScalar(Se.x),C.copy(F.binormals[0]).multiplyScalar(Se.y),G.copy(y[0]).add(L).add(C),Ue(G.x,G.y,G.z)):Ue(Se.x,Se.y,0)}for(let se=1;se<=c;se++)for(let Se=0;Se<W;Se++){let k=d?U(S[Se],De[Se],qe):S[Se];b?(L.copy(F.normals[se]).multiplyScalar(k.x),C.copy(F.binormals[se]).multiplyScalar(k.y),G.copy(y[se]).add(L).add(C),Ue(G.x,G.y,G.z)):Ue(k.x,k.y,u/c*se)}for(let se=g-1;se>=0;se--){let Se=se/g,k=f*Math.cos(Se*Math.PI/2),Pe=_*Math.sin(Se*Math.PI/2)+x;for(let Me=0,we=N.length;Me<we;Me++){let ve=U(N[Me],$[Me],Pe);Ue(ve.x,ve.y,u+k)}for(let Me=0,we=B.length;Me<we;Me++){let ve=B[Me];ye=he[Me];for(let Ye=0,Ee=ve.length;Ye<Ee;Ye++){let Oe=U(ve[Ye],ye[Ye],Pe);b?Ue(Oe.x,Oe.y+y[c-1].y,y[c-1].x+k):Ue(Oe.x,Oe.y,u+k)}}}re(),_e();function re(){let se=a.length/3;if(d){let Se=0,k=W*Se;for(let Pe=0;Pe<j;Pe++){let Me=R[Pe];be(Me[2]+k,Me[1]+k,Me[0]+k)}Se=c+g*2,k=W*Se;for(let Pe=0;Pe<j;Pe++){let Me=R[Pe];be(Me[0]+k,Me[1]+k,Me[2]+k)}}else{for(let Se=0;Se<j;Se++){let k=R[Se];be(k[2],k[1],k[0])}for(let Se=0;Se<j;Se++){let k=R[Se];be(k[0]+W*c,k[1]+W*c,k[2]+W*c)}}r.addGroup(se,a.length/3-se,0)}function _e(){let se=a.length/3,Se=0;Ne(N,Se),Se+=N.length;for(let k=0,Pe=B.length;k<Pe;k++){let Me=B[k];Ne(Me,Se),Se+=Me.length}r.addGroup(se,a.length/3-se,1)}function Ne(se,Se){let k=se.length;for(;--k>=0;){let Pe=k,Me=k-1;Me<0&&(Me=se.length-1);for(let we=0,ve=c+g*2;we<ve;we++){let Ye=W*we,Ee=W*(we+1),Oe=Se+Pe+Ye,z=Se+Me+Ye,A=Se+Me+Ee,Z=Se+Pe+Ee;He(Oe,z,A,Z)}}}function Ue(se,Se,k){l.push(se),l.push(Se),l.push(k)}function be(se,Se,k){Ze(se),Ze(Se),Ze(k);let Pe=a.length/3,Me=M.generateTopUV(r,a,Pe-3,Pe-2,Pe-1);We(Me[0]),We(Me[1]),We(Me[2])}function He(se,Se,k,Pe){Ze(se),Ze(Se),Ze(Pe),Ze(Se),Ze(k),Ze(Pe);let Me=a.length/3,we=M.generateSideWallUV(r,a,Me-6,Me-3,Me-2,Me-1);We(we[0]),We(we[1]),We(we[3]),We(we[1]),We(we[2]),We(we[3])}function Ze(se){a.push(l[se*3+0]),a.push(l[se*3+1]),a.push(l[se*3+2])}function We(se){n.push(se.x),n.push(se.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return ny(i,r,t)}static fromJSON(t,i){let r=[];for(let n=0,s=t.shapes.length;n<s;n++){let o=i[t.shapes[n]];r.push(o)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new So[a.type]().fromJSON(a)),new Ap(r,t.options)}},ay={generateTopUV:function(e,t,i,r,a){let n=t[i*3],s=t[i*3+1],o=t[r*3],l=t[r*3+1],h=t[a*3],c=t[a*3+1];return[new fe(n,s),new fe(o,l),new fe(h,c)]},generateSideWallUV:function(e,t,i,r,a,n){let s=t[i*3],o=t[i*3+1],l=t[i*3+2],h=t[r*3],c=t[r*3+1],u=t[r*3+2],d=t[a*3],f=t[a*3+1],_=t[a*3+2],x=t[n*3],g=t[n*3+1],m=t[n*3+2];return Math.abs(o-c)<Math.abs(s-h)?[new fe(s,1-l),new fe(h,1-u),new fe(d,1-_),new fe(x,1-m)]:[new fe(o,1-l),new fe(c,1-u),new fe(f,1-_),new fe(g,1-m)]}};function ny(e,t,i){if(i.shapes=[],Array.isArray(e))for(let r=0,a=e.length;r<a;r++){let n=e[r];i.shapes.push(n.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},t),t.extrudePath!==void 0&&(i.options.extrudePath=t.extrudePath.toJSON()),i}var wo=class Cp extends gn{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,n,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Cp(t.radius,t.detail)}},Yh=class Rp extends gn{constructor(t=1,i=0){let r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,a,t,i),this.type="OctahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Rp(t.radius,t.detail)}},Zh=class Lp extends tt{constructor(t=.5,i=1,r=32,a=1,n=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:r,phiSegments:a,thetaStart:n,thetaLength:s},r=Math.max(3,r),a=Math.max(1,a);let o=[],l=[],h=[],c=[],u=t,d=(i-t)/a,f=new O,_=new fe;for(let x=0;x<=a;x++){for(let g=0;g<=r;g++){let m=n+g/r*s;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),h.push(0,0,1),_.x=(f.x/i+1)/2,_.y=(f.y/i+1)/2,c.push(_.x,_.y)}u+=d}for(let x=0;x<a;x++){let g=x*(r+1);for(let m=0;m<r;m++){let M=m+g,y=M,b=M+r+1,F=M+r+2,C=M+1;o.push(y,b,C),o.push(b,F,C)}}this.setIndex(o),this.setAttribute("position",new Ge(l,3)),this.setAttribute("normal",new Ge(h,3)),this.setAttribute("uv",new Ge(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lp(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Pp=class Ip extends tt{constructor(t=new _a([new fe(0,.5),new fe(-.5,-.5),new fe(.5,-.5)]),i=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:i};let r=[],a=[],n=[],s=[],o=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(r),this.setAttribute("position",new Ge(a,3)),this.setAttribute("normal",new Ge(n,3)),this.setAttribute("uv",new Ge(s,2));function h(c){let u=a.length/3,d=c.extractPoints(i),f=d.shape,_=d.holes;Or.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=_.length;g<m;g++){let M=_[g];Or.isClockWise(M)===!0&&(_[g]=M.reverse())}let x=Or.triangulateShape(f,_);for(let g=0,m=_.length;g<m;g++){let M=_[g];f=f.concat(M)}for(let g=0,m=f.length;g<m;g++){let M=f[g];a.push(M.x,M.y,0),n.push(0,0,1),s.push(M.x,M.y)}for(let g=0,m=x.length;g<m;g++){let M=x[g],y=M[0]+u,b=M[1]+u,F=M[2]+u;r.push(y,b,F),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes;return sy(i,t)}static fromJSON(t,i){let r=[];for(let a=0,n=t.shapes.length;a<n;a++){let s=i[t.shapes[a]];r.push(s)}return new Ip(r,t.curveSegments)}};function sy(e,t){if(t.shapes=[],Array.isArray(e))for(let i=0,r=e.length;i<r;i++){let a=e[i];t.shapes.push(a.uuid)}else t.shapes.push(e.uuid);return t}var _0=class Up extends tt{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),h=0,c=[],u=new O,d=new O,f=[],_=[],x=[],g=[];for(let m=0;m<=r;m++){let M=[],y=m/r,b=0;m===0&&s===0?b=.5/i:m===r&&l===Math.PI&&(b=-.5/i);for(let F=0;F<=i;F++){let C=F/i;u.x=-t*Math.cos(a+C*n)*Math.sin(s+y*o),u.y=t*Math.cos(s+y*o),u.z=t*Math.sin(a+C*n)*Math.sin(s+y*o),_.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(C+b,1-y),M.push(h++)}c.push(M)}for(let m=0;m<r;m++)for(let M=0;M<i;M++){let y=c[m][M+1],b=c[m][M],F=c[m+1][M],C=c[m+1][M+1];(m!==0||s>0)&&f.push(y,b,C),(m!==r-1||l<Math.PI)&&f.push(b,F,C)}this.setIndex(f),this.setAttribute("position",new Ge(_,3)),this.setAttribute("normal",new Ge(x,3)),this.setAttribute("uv",new Ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Up(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Dp=class Np extends gn{constructor(t=1,i=0){let r=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],a=[2,1,0,0,3,2,1,3,0,2,3,1];super(r,a,t,i),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Np(t.radius,t.detail)}},a0=class Op extends tt{constructor(t=1,i=.4,r=12,a=48,n=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:n},r=Math.floor(r),a=Math.floor(a);let s=[],o=[],l=[],h=[],c=new O,u=new O,d=new O;for(let f=0;f<=r;f++)for(let _=0;_<=a;_++){let x=_/a*n,g=f/r*Math.PI*2;u.x=(t+i*Math.cos(g))*Math.cos(x),u.y=(t+i*Math.cos(g))*Math.sin(x),u.z=i*Math.sin(g),o.push(u.x,u.y,u.z),c.x=t*Math.cos(x),c.y=t*Math.sin(x),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),h.push(_/a),h.push(f/r)}for(let f=1;f<=r;f++)for(let _=1;_<=a;_++){let x=(a+1)*f+_-1,g=(a+1)*(f-1)+_-1,m=(a+1)*(f-1)+_,M=(a+1)*f+_;s.push(x,g,M),s.push(g,m,M)}this.setIndex(s),this.setAttribute("position",new Ge(o,3)),this.setAttribute("normal",new Ge(l,3)),this.setAttribute("uv",new Ge(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Op(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Bp=class Fp extends tt{constructor(t=1,i=.4,r=64,a=8,n=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:i,tubularSegments:r,radialSegments:a,p:n,q:s},r=Math.floor(r),a=Math.floor(a);let o=[],l=[],h=[],c=[],u=new O,d=new O,f=new O,_=new O,x=new O,g=new O,m=new O;for(let y=0;y<=r;++y){let b=y/r*n*Math.PI*2;M(b,n,s,t,f),M(b+.01,n,s,t,_),g.subVectors(_,f),m.addVectors(_,f),x.crossVectors(g,m),m.crossVectors(x,g),x.normalize(),m.normalize();for(let F=0;F<=a;++F){let C=F/a*Math.PI*2,L=-i*Math.cos(C),G=i*Math.sin(C);u.x=f.x+(L*m.x+G*x.x),u.y=f.y+(L*m.y+G*x.y),u.z=f.z+(L*m.z+G*x.z),l.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),h.push(d.x,d.y,d.z),c.push(y/r),c.push(F/a)}}for(let y=1;y<=r;y++)for(let b=1;b<=a;b++){let F=(a+1)*(y-1)+(b-1),C=(a+1)*y+(b-1),L=(a+1)*y+b,G=(a+1)*(y-1)+b;o.push(F,C,G),o.push(C,L,G)}this.setIndex(o),this.setAttribute("position",new Ge(l,3)),this.setAttribute("normal",new Ge(h,3)),this.setAttribute("uv",new Ge(c,2));function M(y,b,F,C,L){let G=Math.cos(y),E=Math.sin(y),S=F/b*y,B=Math.cos(S);L.x=C*(2+B)*.5*G,L.y=C*(2+B)*E*.5,L.z=C*Math.sin(S)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fp(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},kp=class zp extends tt{constructor(t=new Wh(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),i=64,r=1,a=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:r,radialSegments:a,closed:n};let s=t.computeFrenetFrames(i,n);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new O,l=new O,h=new fe,c=new O,u=[],d=[],f=[],_=[];x(),this.setIndex(_),this.setAttribute("position",new Ge(u,3)),this.setAttribute("normal",new Ge(d,3)),this.setAttribute("uv",new Ge(f,2));function x(){for(let y=0;y<i;y++)g(y);g(n===!1?i:0),M(),m()}function g(y){c=t.getPointAt(y/i,c);let b=s.normals[y],F=s.binormals[y];for(let C=0;C<=a;C++){let L=C/a*Math.PI*2,G=Math.sin(L),E=-Math.cos(L);l.x=E*b.x+G*F.x,l.y=E*b.y+G*F.y,l.z=E*b.z+G*F.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=c.x+r*l.x,o.y=c.y+r*l.y,o.z=c.z+r*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let y=1;y<=i;y++)for(let b=1;b<=a;b++){let F=(a+1)*(y-1)+(b-1),C=(a+1)*y+(b-1),L=(a+1)*y+b,G=(a+1)*(y-1)+b;_.push(F,C,G),_.push(C,L,G)}}function M(){for(let y=0;y<=i;y++)for(let b=0;b<=a;b++)h.x=y/i,h.y=b/a,f.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new zp(new So[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Gp=class extends tt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new O,a=new O;if(e.index!==null){let n=e.attributes.position,s=e.index,o=e.groups;o.length===0&&(o=[{start:0,count:s.count,materialIndex:0}]);for(let l=0,h=o.length;l<h;++l){let c=o[l],u=c.start,d=c.count;for(let f=u,_=u+d;f<_;f+=3)for(let x=0;x<3;x++){let g=s.getX(f+x),m=s.getX(f+(x+1)%3);r.fromBufferAttribute(n,g),a.fromBufferAttribute(n,m),id(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let n=e.attributes.position;for(let s=0,o=n.count/3;s<o;s++)for(let l=0;l<3;l++){let h=3*s+l,c=3*s+(l+1)%3;r.fromBufferAttribute(n,h),a.fromBufferAttribute(n,c),id(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Ge(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function id(e,t,i){let r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`,a=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`;return i.has(r)===!0||i.has(a)===!0?!1:(i.add(r),i.add(a),!0)}var rd=Object.freeze({__proto__:null,BoxGeometry:Ta,CapsuleGeometry:dp,CircleGeometry:pp,ConeGeometry:qh,CylinderGeometry:P0,DodecahedronGeometry:_p,EdgesGeometry:Mp,ExtrudeGeometry:Ep,IcosahedronGeometry:wo,LatheGeometry:jh,OctahedronGeometry:Yh,PlaneGeometry:R0,PolyhedronGeometry:gn,RingGeometry:Zh,ShapeGeometry:Pp,SphereGeometry:_0,TetrahedronGeometry:Dp,TorusGeometry:a0,TorusKnotGeometry:Bp,TubeGeometry:kp,WireframeGeometry:Gp}),Hp=class extends Zt{static get type(){return"ShadowMaterial"}constructor(e){super(),this.isShadowMaterial=!0,this.color=new Ie(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},Vp=class extends Oi{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},pa=class extends Zt{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kr,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wp=class extends pa{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return wt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Xp=class extends Zt{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new Ie(16777215),this.specular=new Ie(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kr,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=w0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jp=class extends Zt{static get type(){return"MeshToonMaterial"}constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new Ie(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kr,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},qp=class extends Zt{static get type(){return"MeshNormalMaterial"}constructor(e){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kr,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Yp=class extends Zt{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kr,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=w0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zp=class extends Zt{static get type(){return"MeshMatcapMaterial"}constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.color=new Ie(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kr,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}},Qp=class extends ai{static get type(){return"LineDashedMaterial"}constructor(e){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function ma(e,t,i){return!e||!i&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Jp(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Kp(e){function t(a,n){return e[a]-e[n]}let i=e.length,r=new Array(i);for(let a=0;a!==i;++a)r[a]=a;return r.sort(t),r}function ch(e,t,i){let r=e.length,a=new e.constructor(r);for(let n=0,s=0;s!==r;++n){let o=i[n]*t;for(let l=0;l!==t;++l)a[s++]=e[o+l]}return a}function Qh(e,t,i,r){let a=1,n=e[0];for(;n!==void 0&&n[r]===void 0;)n=e[a++];if(n===void 0)return;let s=n[r];if(s!==void 0)if(Array.isArray(s))do s=n[r],s!==void 0&&(t.push(n.time),i.push.apply(i,s)),n=e[a++];while(n!==void 0);else if(s.toArray!==void 0)do s=n[r],s!==void 0&&(t.push(n.time),s.toArray(i,i.length)),n=e[a++];while(n!==void 0);else do s=n[r],s!==void 0&&(t.push(n.time),i.push(s)),n=e[a++];while(n!==void 0)}function oy(e,t,i,r,a=30){let n=e.clone();n.name=t;let s=[];for(let l=0;l<n.tracks.length;++l){let h=n.tracks[l],c=h.getValueSize(),u=[],d=[];for(let f=0;f<h.times.length;++f){let _=h.times[f]*a;if(!(_<i||_>=r)){u.push(h.times[f]);for(let x=0;x<c;++x)d.push(h.values[f*c+x])}}u.length!==0&&(h.times=ma(u,h.times.constructor),h.values=ma(d,h.values.constructor),s.push(h))}n.tracks=s;let o=1/0;for(let l=0;l<n.tracks.length;++l)o>n.tracks[l].times[0]&&(o=n.tracks[l].times[0]);for(let l=0;l<n.tracks.length;++l)n.tracks[l].shift(-1*o);return n.resetDuration(),n}function ly(e,t=0,i=e,r=30){r<=0&&(r=30);let a=i.tracks.length,n=t/r;for(let s=0;s<a;++s){let o=i.tracks[s],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let h=e.tracks.find(function(m){return m.name===o.name&&m.ValueTypeName===l});if(h===void 0)continue;let c=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(c=u/3);let d=0,f=h.getValueSize();h.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=f/3);let _=o.times.length-1,x;if(n<=o.times[0]){let m=c,M=u-c;x=o.values.slice(m,M)}else if(n>=o.times[_]){let m=_*u+c,M=m+u-c;x=o.values.slice(m,M)}else{let m=o.createInterpolant(),M=c,y=u-c;m.evaluate(n),x=m.resultBuffer.slice(M,y)}l==="quaternion"&&new di().fromArray(x).normalize().conjugate().toArray(x);let g=h.times.length;for(let m=0;m<g;++m){let M=m*f+d;if(l==="quaternion")di.multiplyQuaternionsFlat(h.values,M,x,0,h.values,M);else{let y=f-d*2;for(let b=0;b<y;++b)h.values[M+b]-=x[b]}}}return e.blendMode=Th,e}var hy={convertArray:ma,isTypedArray:Jp,getKeyframeOrder:Kp,sortedArray:ch,flattenJSON:Qh,subclip:oy,makeClipAdditive:ly},I0=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];e:{t:{let n;i:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break t}n=t.length;break i}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break t}n=i,i=0;break i}break e}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$p=class extends I0{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ca,endingEnd:ca}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case ua:a=e,s=2*t-i;break;case c0:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case ua:n=e,o=2*i-t;break;case c0:n=1,o=i+r[1]-r[0];break;default:n=e-1,o=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=a*h,this._offsetNext=n*h}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this._offsetPrev,c=this._offsetNext,u=this._weightPrev,d=this._weightNext,f=(i-t)/(r-t),_=f*f,x=_*f,g=-u*x+2*u*_-u*f,m=(1+u)*x+(-1.5-2*u)*_+(-.5+u)*f+1,M=(-1-d)*x+(1.5+d)*_+.5*f,y=d*x-d*_;for(let b=0;b!==s;++b)a[b]=g*n[h+b]+m*n[l+b]+M*n[o+b]+y*n[c+b];return a}},Jh=class extends I0{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=(i-t)/(r-t),c=1-h;for(let u=0;u!==s;++u)a[u]=n[l+u]*c+n[o+u]*h;return a}},e1=class extends I0{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Fi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ma(t,this.TimeBufferType),this.values=ma(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ma(e.times,Array),values:ma(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new e1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $p(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case h0:t=this.InterpolantFactoryMethodDiscrete;break;case yo:t=this.InterpolantFactoryMethodLinear;break;case Ds:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return h0;case this.InterpolantFactoryMethodLinear:return yo;case this.InterpolantFactoryMethodSmooth:return Ds}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(r!==void 0&&Jp(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ds,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],h=e[s+1];if(l!==h&&(s!==1||l!==e[0]))if(r)o=!0;else{let c=s*i,u=c-i,d=c+i;for(let f=0;f!==i;++f){let _=t[c+f];if(_!==t[u+f]||_!==t[d+f]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let c=s*i,u=n*i;for(let d=0;d!==i;++d)t[u+d]=t[c+d]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Fi.prototype.TimeBufferType=Float32Array;Fi.prototype.ValueBufferType=Float32Array;Fi.prototype.DefaultInterpolation=yo;var Ea=class extends Fi{constructor(e,t,i){super(e,t,i)}};Ea.prototype.ValueTypeName="bool";Ea.prototype.ValueBufferType=Array;Ea.prototype.DefaultInterpolation=h0;Ea.prototype.InterpolantFactoryMethodLinear=void 0;Ea.prototype.InterpolantFactoryMethodSmooth=void 0;var Kh=class extends Fi{};Kh.prototype.ValueTypeName="color";var y0=class extends Fi{};y0.prototype.ValueTypeName="number";var t1=class extends I0{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let h=l+s;l!==h;l+=4)di.slerpFlat(a,0,n,l-s,n,l,o);return a}},U0=class extends Fi{InterpolantFactoryMethodLinear(e){return new t1(this.times,this.values,this.getValueSize(),e)}};U0.prototype.ValueTypeName="quaternion";U0.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends Fi{constructor(e,t,i){super(e,t,i)}};Aa.prototype.ValueTypeName="string";Aa.prototype.ValueBufferType=Array;Aa.prototype.DefaultInterpolation=h0;Aa.prototype.InterpolantFactoryMethodLinear=void 0;Aa.prototype.InterpolantFactoryMethodSmooth=void 0;var M0=class extends Fi{};M0.prototype.ValueTypeName="vector";var b0=class{constructor(e="",t=-1,i=[],r=Do){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=yi(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,r=1/(e.fps||1);for(let n=0,s=i.length;n!==s;++n)t.push(uy(i[n]).scale(r));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a}static toJSON(e){let t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let a=0,n=i.length;a!==n;++a)t.push(Fi.toJSON(i[a]));return r}static CreateFromMorphTargetSequence(e,t,i,r){let a=t.length,n=[];for(let s=0;s<a;s++){let o=[],l=[];o.push((s+a-1)%a,s,(s+1)%a),l.push(0,1,0);let h=Kp(o);o=ch(o,1,h),l=ch(l,1,h),!r&&o[0]===0&&(o.push(a),l.push(l[0])),n.push(new y0(".morphTargetInfluences["+t[s].name+"]",o,l).scale(1/i))}return new this(e,-1,n)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let r={},a=/^([\w-]*?)([\d]+)$/;for(let s=0,o=e.length;s<o;s++){let l=e[s],h=l.name.match(a);if(h&&h.length>1){let c=h[1],u=r[c];u||(r[c]=u=[]),u.push(l)}}let n=[];for(let s in r)n.push(this.CreateFromMorphTargetSequence(s,r[s],t,i));return n}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(h,c,u,d,f){if(u.length!==0){let _=[],x=[];Qh(u,_,x,d),_.length!==0&&f.push(new h(c,_,x))}},r=[],a=e.name||"default",n=e.fps||30,s=e.blendMode,o=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let c=l[h].keys;if(!(!c||c.length===0))if(c[0].morphTargets){let u={},d;for(d=0;d<c.length;d++)if(c[d].morphTargets)for(let f=0;f<c[d].morphTargets.length;f++)u[c[d].morphTargets[f]]=-1;for(let f in u){let _=[],x=[];for(let g=0;g!==c[d].morphTargets.length;++g){let m=c[d];_.push(m.time),x.push(m.morphTarget===f?1:0)}r.push(new y0(".morphTargetInfluence["+f+"]",_,x))}o=u.length*n}else{let u=".bones["+t[h].name+"]";i(M0,u+".position",c,"pos",r),i(U0,u+".quaternion",c,"rot",r),i(M0,u+".scale",c,"scl",r)}}return r.length===0?null:new this(a,o,r,s)}resetDuration(){let e=this.tracks,t=0;for(let i=0,r=e.length;i!==r;++i){let a=this.tracks[i];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function cy(e){switch(e.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return y0;case"vector":case"vector2":case"vector3":case"vector4":return M0;case"color":return Kh;case"quaternion":return U0;case"bool":case"boolean":return Ea;case"string":return Aa}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+e)}function uy(e){if(e.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=cy(e.type);if(e.times===void 0){let i=[],r=[];Qh(e.keys,i,r,"value"),e.times=i,e.values=r}return t.parse!==void 0?t.parse(e):new t(e.name,e.times,e.values,e.interpolation)}var dr={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},$h=class{constructor(e,t,i){let r=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){s++,a===!1&&r.onStart!==void 0&&r.onStart(h,n,s),a=!0},this.itemEnd=function(h){n++,r.onProgress!==void 0&&r.onProgress(h,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);return c!==-1&&l.splice(c,2),this},this.getHandler=function(h){for(let c=0,u=l.length;c<u;c+=2){let d=l[c],f=l[c+1];if(d.global&&(d.lastIndex=0),d.test(h))return f}return null}}},i1=new $h,fi=class{constructor(e){this.manager=e!==void 0?e:i1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};fi.DEFAULT_MATERIAL_NAME="__DEFAULT";var hr={},dy=class extends Error{constructor(e,t){super(e),this.response=t}},_r=class extends fi{constructor(e){super(e)}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=dr.get(e);if(a!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0),a;if(hr[e]!==void 0){hr[e].push({onLoad:t,onProgress:i,onError:r});return}hr[e]=[],hr[e].push({onLoad:t,onProgress:i,onError:r});let n=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),s=this.mimeType,o=this.responseType;fetch(n).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=hr[e],c=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=u?parseInt(u):0,f=d!==0,_=0,x=new ReadableStream({start(g){m();function m(){c.read().then(({done:M,value:y})=>{if(M)g.close();else{_+=y.byteLength;let b=new ProgressEvent("progress",{lengthComputable:f,loaded:_,total:d});for(let F=0,C=h.length;F<C;F++){let L=h[F];L.onProgress&&L.onProgress(b)}g.enqueue(y),m()}},M=>{g.error(M)})}}});return new Response(x)}else throw new dy(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(o){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,s));case"json":return l.json();default:if(s===void 0)return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(s),c=h&&h[1]?h[1].toLowerCase():void 0,u=new TextDecoder(c);return l.arrayBuffer().then(d=>u.decode(d))}}}).then(l=>{dr.add(e,l);let h=hr[e];delete hr[e];for(let c=0,u=h.length;c<u;c++){let d=h[c];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=hr[e];if(h===void 0)throw this.manager.itemError(e),l;delete hr[e];for(let c=0,u=h.length;c<u;c++){let d=h[c];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}},fy=class extends fi{constructor(e){super(e)}load(e,t,i,r){let a=this,n=new _r(this.manager);n.setPath(this.path),n.setRequestHeader(this.requestHeader),n.setWithCredentials(this.withCredentials),n.load(e,function(s){try{t(a.parse(JSON.parse(s)))}catch(o){r?r(o):console.error(o),a.manager.itemError(e)}},i,r)}parse(e){let t=[];for(let i=0;i<e.length;i++){let r=b0.parse(e[i]);t.push(r)}return t}},py=class extends fi{constructor(e){super(e)}load(e,t,i,r){let a=this,n=[],s=new zo,o=new _r(this.manager);o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(a.withCredentials);let l=0;function h(c){o.load(e[c],function(u){let d=a.parse(u,!0);n[c]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},l+=1,l===6&&(d.mipmapCount===1&&(s.minFilter=Nt),s.image=n,s.format=d.format,s.needsUpdate=!0,t&&t(s))},i,r)}if(Array.isArray(e))for(let c=0,u=e.length;c<u;++c)h(c);else o.load(e,function(c){let u=a.parse(c,!0);if(u.isCubemap){let d=u.mipmaps.length/u.mipmapCount;for(let f=0;f<d;f++){n[f]={mipmaps:[]};for(let _=0;_<u.mipmapCount;_++)n[f].mipmaps.push(u.mipmaps[f*u.mipmapCount+_]),n[f].format=u.format,n[f].width=u.width,n[f].height=u.height}s.image=n}else s.image.width=u.width,s.image.height=u.height,s.mipmaps=u.mipmaps;u.mipmapCount===1&&(s.minFilter=Nt),s.format=u.format,s.needsUpdate=!0,t&&t(s)},i,r);return s}},S0=class extends fi{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,n=dr.get(e);if(n!==void 0)return a.manager.itemStart(e),setTimeout(function(){t&&t(n),a.manager.itemEnd(e)},0),n;let s=f0("img");function o(){h(),dr.add(e,this),t&&t(this),a.manager.itemEnd(e)}function l(c){h(),r&&r(c),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){s.removeEventListener("load",o,!1),s.removeEventListener("error",l,!1)}return s.addEventListener("load",o,!1),s.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),a.manager.itemStart(e),s.src=e,s}},my=class extends fi{constructor(e){super(e)}load(e,t,i,r){let a=new A0;a.colorSpace=ci;let n=new S0(this.manager);n.setCrossOrigin(this.crossOrigin),n.setPath(this.path);let s=0;function o(l){n.load(e[l],function(h){a.images[l]=h,s++,s===6&&(a.needsUpdate=!0,t&&t(a))},void 0,r)}for(let l=0;l<e.length;++l)o(l);return a}},gy=class extends fi{constructor(e){super(e)}load(e,t,i,r){let a=this,n=new Zi,s=new _r(this.manager);return s.setResponseType("arraybuffer"),s.setRequestHeader(this.requestHeader),s.setPath(this.path),s.setWithCredentials(a.withCredentials),s.load(e,function(o){let l;try{l=a.parse(o)}catch(h){if(r!==void 0)r(h);else{console.error(h);return}}l.image!==void 0?n.image=l.image:l.data!==void 0&&(n.image.width=l.width,n.image.height=l.height,n.image.data=l.data),n.wrapS=l.wrapS!==void 0?l.wrapS:Ei,n.wrapT=l.wrapT!==void 0?l.wrapT:Ei,n.magFilter=l.magFilter!==void 0?l.magFilter:Nt,n.minFilter=l.minFilter!==void 0?l.minFilter:Nt,n.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(n.colorSpace=l.colorSpace),l.flipY!==void 0&&(n.flipY=l.flipY),l.format!==void 0&&(n.format=l.format),l.type!==void 0&&(n.type=l.type),l.mipmaps!==void 0&&(n.mipmaps=l.mipmaps,n.minFilter=qi),l.mipmapCount===1&&(n.minFilter=Nt),l.generateMipmaps!==void 0&&(n.generateMipmaps=l.generateMipmaps),n.needsUpdate=!0,t&&t(n,l)},i,r),n}},vy=class extends fi{constructor(e){super(e)}load(e,t,i,r){let a=new zt,n=new S0(this.manager);return n.setCrossOrigin(this.crossOrigin),n.setPath(this.path),n.load(e,function(s){a.image=s,a.needsUpdate=!0,t!==void 0&&t(a)},i,r),a}},zr=class extends ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ec=class extends zr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},jl=new Je,ad=new O,nd=new O,tc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new C0,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;ad.setFromMatrixPosition(e.matrixWorld),t.position.copy(ad),nd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nd),t.updateMatrixWorld(),jl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(jl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},xy=class extends tc{constructor(){super(new Ht(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=hn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,a=e.distance||t.far;(i!==t.fov||r!==t.aspect||a!==t.far)&&(t.fov=i,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},r1=class extends zr{constructor(e,t,i=0,r=Math.PI/3,a=0,n=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.distance=i,this.angle=r,this.penumbra=a,this.decay=n,this.map=null,this.shadow=new xy}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},sd=new Je,Wn=new O,ql=new O,_y=class extends tc{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new fe(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),Wn.setFromMatrixPosition(e.matrixWorld),i.position.copy(Wn),ql.copy(i.position),ql.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(ql),i.updateMatrixWorld(),r.makeTranslation(-Wn.x,-Wn.y,-Wn.z),sd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sd)}},a1=class extends zr{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new _y}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},yy=class extends tc{constructor(){super(new L0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ic=class extends zr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.shadow=new yy}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},n1=class extends zr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},s1=class extends zr{constructor(e,t,i=10,r=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=i,this.height=r}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},o1=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new O)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let i=e.x,r=e.y,a=e.z,n=this.coefficients;return t.copy(n[0]).multiplyScalar(.282095),t.addScaledVector(n[1],.488603*r),t.addScaledVector(n[2],.488603*a),t.addScaledVector(n[3],.488603*i),t.addScaledVector(n[4],1.092548*(i*r)),t.addScaledVector(n[5],1.092548*(r*a)),t.addScaledVector(n[6],.315392*(3*a*a-1)),t.addScaledVector(n[7],1.092548*(i*a)),t.addScaledVector(n[8],.546274*(i*i-r*r)),t}getIrradianceAt(e,t){let i=e.x,r=e.y,a=e.z,n=this.coefficients;return t.copy(n[0]).multiplyScalar(.886227),t.addScaledVector(n[1],2*.511664*r),t.addScaledVector(n[2],2*.511664*a),t.addScaledVector(n[3],2*.511664*i),t.addScaledVector(n[4],2*.429043*i*r),t.addScaledVector(n[5],2*.429043*r*a),t.addScaledVector(n[6],.743125*a*a-.247708),t.addScaledVector(n[7],2*.429043*i*a),t.addScaledVector(n[8],.429043*(i*i-r*r)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let i=0;i<9;i++)this.coefficients[i].addScaledVector(e.coefficients[i],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let i=0;i<9;i++)this.coefficients[i].lerp(e.coefficients[i],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let i=this.coefficients;for(let r=0;r<9;r++)i[r].fromArray(e,t+r*3);return this}toArray(e=[],t=0){let i=this.coefficients;for(let r=0;r<9;r++)i[r].toArray(e,t+r*3);return e}static getBasisAt(e,t){let i=e.x,r=e.y,a=e.z;t[0]=.282095,t[1]=.488603*r,t[2]=.488603*a,t[3]=.488603*i,t[4]=1.092548*i*r,t[5]=1.092548*r*a,t[6]=.315392*(3*a*a-1),t[7]=1.092548*i*a,t[8]=.546274*(i*i-r*r)}},l1=class extends zr{constructor(e=new o1,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},h1=class c1 extends fi{constructor(t){super(t),this.textures={}}load(t,i,r,a){let n=this,s=new _r(n.manager);s.setPath(n.path),s.setRequestHeader(n.requestHeader),s.setWithCredentials(n.withCredentials),s.load(t,function(o){try{i(n.parse(JSON.parse(o)))}catch(l){a?a(l):console.error(l),n.manager.itemError(t)}},r,a)}parse(t){let i=this.textures;function r(n){return i[n]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",n),i[n]}let a=this.createMaterialFromType(t.type);if(t.uuid!==void 0&&(a.uuid=t.uuid),t.name!==void 0&&(a.name=t.name),t.color!==void 0&&a.color!==void 0&&a.color.setHex(t.color),t.roughness!==void 0&&(a.roughness=t.roughness),t.metalness!==void 0&&(a.metalness=t.metalness),t.sheen!==void 0&&(a.sheen=t.sheen),t.sheenColor!==void 0&&(a.sheenColor=new Ie().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(a.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&a.emissive!==void 0&&a.emissive.setHex(t.emissive),t.specular!==void 0&&a.specular!==void 0&&a.specular.setHex(t.specular),t.specularIntensity!==void 0&&(a.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&a.specularColor!==void 0&&a.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(a.shininess=t.shininess),t.clearcoat!==void 0&&(a.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(a.dispersion=t.dispersion),t.iridescence!==void 0&&(a.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(a.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(a.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(a.transmission=t.transmission),t.thickness!==void 0&&(a.thickness=t.thickness),t.attenuationDistance!==void 0&&(a.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&a.attenuationColor!==void 0&&a.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(a.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(a.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(a.fog=t.fog),t.flatShading!==void 0&&(a.flatShading=t.flatShading),t.blending!==void 0&&(a.blending=t.blending),t.combine!==void 0&&(a.combine=t.combine),t.side!==void 0&&(a.side=t.side),t.shadowSide!==void 0&&(a.shadowSide=t.shadowSide),t.opacity!==void 0&&(a.opacity=t.opacity),t.transparent!==void 0&&(a.transparent=t.transparent),t.alphaTest!==void 0&&(a.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(a.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(a.depthFunc=t.depthFunc),t.depthTest!==void 0&&(a.depthTest=t.depthTest),t.depthWrite!==void 0&&(a.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(a.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(a.blendSrc=t.blendSrc),t.blendDst!==void 0&&(a.blendDst=t.blendDst),t.blendEquation!==void 0&&(a.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(a.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(a.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(a.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&a.blendColor!==void 0&&a.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(a.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(a.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(a.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(a.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(a.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(a.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(a.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(a.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(a.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(a.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(a.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(a.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(a.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(a.rotation=t.rotation),t.linewidth!==void 0&&(a.linewidth=t.linewidth),t.dashSize!==void 0&&(a.dashSize=t.dashSize),t.gapSize!==void 0&&(a.gapSize=t.gapSize),t.scale!==void 0&&(a.scale=t.scale),t.polygonOffset!==void 0&&(a.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(a.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(a.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(a.dithering=t.dithering),t.alphaToCoverage!==void 0&&(a.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(a.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(a.forceSinglePass=t.forceSinglePass),t.visible!==void 0&&(a.visible=t.visible),t.toneMapped!==void 0&&(a.toneMapped=t.toneMapped),t.userData!==void 0&&(a.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?a.vertexColors=t.vertexColors>0:a.vertexColors=t.vertexColors),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(a.uniforms[n]={},s.type){case"t":a.uniforms[n].value=r(s.value);break;case"c":a.uniforms[n].value=new Ie().setHex(s.value);break;case"v2":a.uniforms[n].value=new fe().fromArray(s.value);break;case"v3":a.uniforms[n].value=new O().fromArray(s.value);break;case"v4":a.uniforms[n].value=new lt().fromArray(s.value);break;case"m3":a.uniforms[n].value=new et().fromArray(s.value);break;case"m4":a.uniforms[n].value=new Je().fromArray(s.value);break;default:a.uniforms[n].value=s.value}}if(t.defines!==void 0&&(a.defines=t.defines),t.vertexShader!==void 0&&(a.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(a.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(a.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)a.extensions[n]=t.extensions[n];if(t.lights!==void 0&&(a.lights=t.lights),t.clipping!==void 0&&(a.clipping=t.clipping),t.size!==void 0&&(a.size=t.size),t.sizeAttenuation!==void 0&&(a.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(a.map=r(t.map)),t.matcap!==void 0&&(a.matcap=r(t.matcap)),t.alphaMap!==void 0&&(a.alphaMap=r(t.alphaMap)),t.bumpMap!==void 0&&(a.bumpMap=r(t.bumpMap)),t.bumpScale!==void 0&&(a.bumpScale=t.bumpScale),t.normalMap!==void 0&&(a.normalMap=r(t.normalMap)),t.normalMapType!==void 0&&(a.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),a.normalScale=new fe().fromArray(n)}return t.displacementMap!==void 0&&(a.displacementMap=r(t.displacementMap)),t.displacementScale!==void 0&&(a.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(a.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(a.roughnessMap=r(t.roughnessMap)),t.metalnessMap!==void 0&&(a.metalnessMap=r(t.metalnessMap)),t.emissiveMap!==void 0&&(a.emissiveMap=r(t.emissiveMap)),t.emissiveIntensity!==void 0&&(a.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(a.specularMap=r(t.specularMap)),t.specularIntensityMap!==void 0&&(a.specularIntensityMap=r(t.specularIntensityMap)),t.specularColorMap!==void 0&&(a.specularColorMap=r(t.specularColorMap)),t.envMap!==void 0&&(a.envMap=r(t.envMap)),t.envMapRotation!==void 0&&a.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(a.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(a.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(a.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(a.lightMap=r(t.lightMap)),t.lightMapIntensity!==void 0&&(a.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(a.aoMap=r(t.aoMap)),t.aoMapIntensity!==void 0&&(a.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(a.gradientMap=r(t.gradientMap)),t.clearcoatMap!==void 0&&(a.clearcoatMap=r(t.clearcoatMap)),t.clearcoatRoughnessMap!==void 0&&(a.clearcoatRoughnessMap=r(t.clearcoatRoughnessMap)),t.clearcoatNormalMap!==void 0&&(a.clearcoatNormalMap=r(t.clearcoatNormalMap)),t.clearcoatNormalScale!==void 0&&(a.clearcoatNormalScale=new fe().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(a.iridescenceMap=r(t.iridescenceMap)),t.iridescenceThicknessMap!==void 0&&(a.iridescenceThicknessMap=r(t.iridescenceThicknessMap)),t.transmissionMap!==void 0&&(a.transmissionMap=r(t.transmissionMap)),t.thicknessMap!==void 0&&(a.thicknessMap=r(t.thicknessMap)),t.anisotropyMap!==void 0&&(a.anisotropyMap=r(t.anisotropyMap)),t.sheenColorMap!==void 0&&(a.sheenColorMap=r(t.sheenColorMap)),t.sheenRoughnessMap!==void 0&&(a.sheenRoughnessMap=r(t.sheenRoughnessMap)),a}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return c1.createMaterialFromType(t)}static createMaterialFromType(t){let i={ShadowMaterial:Hp,SpriteMaterial:Oh,RawShaderMaterial:Vp,ShaderMaterial:Oi,PointsMaterial:kh,MeshPhysicalMaterial:Wp,MeshStandardMaterial:pa,MeshPhongMaterial:Xp,MeshToonMaterial:jp,MeshNormalMaterial:qp,MeshLambertMaterial:Yp,MeshDepthMaterial:Uh,MeshDistanceMaterial:Dh,MeshBasicMaterial:Ai,MeshMatcapMaterial:Zp,LineDashedMaterial:Qp,LineBasicMaterial:ai,Material:Zt};return new i[t]}},uh=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,r=e.length;i<r;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},u1=class extends tt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},d1=class extends fi{constructor(e){super(e)}load(e,t,i,r){let a=this,n=new _r(a.manager);n.setPath(a.path),n.setRequestHeader(a.requestHeader),n.setWithCredentials(a.withCredentials),n.load(e,function(s){try{t(a.parse(JSON.parse(s)))}catch(o){r?r(o):console.error(o),a.manager.itemError(e)}},i,r)}parse(e){let t={},i={};function r(u,d){if(t[d]!==void 0)return t[d];let f=u.interleavedBuffers[d],_=a(u,f.buffer),x=an(f.type,_),g=new ko(x,f.stride);return g.uuid=f.uuid,t[d]=g,g}function a(u,d){if(i[d]!==void 0)return i[d];let f=u.arrayBuffers[d],_=new Uint32Array(f).buffer;return i[d]=_,_}let n=e.isInstancedBufferGeometry?new u1:new tt,s=e.data.index;if(s!==void 0){let u=an(s.type,s.array);n.setIndex(new pt(u,1))}let o=e.data.attributes;for(let u in o){let d=o[u],f;if(d.isInterleavedBufferAttribute){let _=r(e.data,d.data);f=new p0(_,d.itemSize,d.offset,d.normalized)}else{let _=an(d.type,d.array),x=d.isInstancedBufferAttribute?un:pt;f=new x(_,d.itemSize,d.normalized)}d.name!==void 0&&(f.name=d.name),d.usage!==void 0&&f.setUsage(d.usage),n.setAttribute(u,f)}let l=e.data.morphAttributes;if(l)for(let u in l){let d=l[u],f=[];for(let _=0,x=d.length;_<x;_++){let g=d[_],m;if(g.isInterleavedBufferAttribute){let M=r(e.data,g.data);m=new p0(M,g.itemSize,g.offset,g.normalized)}else{let M=an(g.type,g.array);m=new pt(M,g.itemSize,g.normalized)}g.name!==void 0&&(m.name=g.name),f.push(m)}n.morphAttributes[u]=f}e.data.morphTargetsRelative&&(n.morphTargetsRelative=!0);let h=e.data.groups||e.data.drawcalls||e.data.offsets;if(h!==void 0)for(let u=0,d=h.length;u!==d;++u){let f=h[u];n.addGroup(f.start,f.count,f.materialIndex)}let c=e.data.boundingSphere;if(c!==void 0){let u=new O;c.center!==void 0&&u.fromArray(c.center),n.boundingSphere=new Yt(u,c.radius)}return e.name&&(n.name=e.name),e.userData&&(n.userData=e.userData),n}},My=class extends fi{constructor(e){super(e)}load(e,t,i,r){let a=this,n=this.path===""?uh.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||n;let s=new _r(this.manager);s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(o){let l=null;try{l=JSON.parse(o)}catch(c){r!==void 0&&r(c),console.error("THREE:ObjectLoader: Can't parse "+e+".",c.message);return}let h=l.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){r!==void 0&&r(new Error("THREE.ObjectLoader: Can't load "+e)),console.error("THREE.ObjectLoader: Can't load "+e);return}a.parse(l,t)},i,r)}async loadAsync(e,t){let i=this,r=this.path===""?uh.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||r;let a=new _r(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials);let n=await a.loadAsync(e,t),s=JSON.parse(n),o=s.metadata;if(o===void 0||o.type===void 0||o.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await i.parseAsync(s)}parse(e,t){let i=this.parseAnimations(e.animations),r=this.parseShapes(e.shapes),a=this.parseGeometries(e.geometries,r),n=this.parseImages(e.images,function(){t!==void 0&&t(l)}),s=this.parseTextures(e.textures,n),o=this.parseMaterials(e.materials,s),l=this.parseObject(e.object,a,o,s,i),h=this.parseSkeletons(e.skeletons,l);if(this.bindSkeletons(l,h),this.bindLightTargets(l),t!==void 0){let c=!1;for(let u in n)if(n[u].data instanceof HTMLImageElement){c=!0;break}c===!1&&t(l)}return l}async parseAsync(e){let t=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,i),a=await this.parseImagesAsync(e.images),n=this.parseTextures(e.textures,a),s=this.parseMaterials(e.materials,n),o=this.parseObject(e.object,r,s,n,t),l=this.parseSkeletons(e.skeletons,o);return this.bindSkeletons(o,l),this.bindLightTargets(o),o}parseShapes(e){let t={};if(e!==void 0)for(let i=0,r=e.length;i<r;i++){let a=new _a().fromJSON(e[i]);t[a.uuid]=a}return t}parseSkeletons(e,t){let i={},r={};if(t.traverse(function(a){a.isBone&&(r[a.uuid]=a)}),e!==void 0)for(let a=0,n=e.length;a<n;a++){let s=new ep().fromJSON(e[a],r);i[s.uuid]=s}return i}parseGeometries(e,t){let i={};if(e!==void 0){let r=new d1;for(let a=0,n=e.length;a<n;a++){let s,o=e[a];switch(o.type){case"BufferGeometry":case"InstancedBufferGeometry":s=r.parse(o);break;default:o.type in rd?s=rd[o.type].fromJSON(o,t):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${o.type}"`)}s.uuid=o.uuid,o.name!==void 0&&(s.name=o.name),o.userData!==void 0&&(s.userData=o.userData),i[o.uuid]=s}}return i}parseMaterials(e,t){let i={},r={};if(e!==void 0){let a=new h1;a.setTextures(t);for(let n=0,s=e.length;n<s;n++){let o=e[n];i[o.uuid]===void 0&&(i[o.uuid]=a.parse(o)),r[o.uuid]=i[o.uuid]}}return r}parseAnimations(e){let t={};if(e!==void 0)for(let i=0;i<e.length;i++){let r=e[i],a=b0.parse(r);t[a.uuid]=a}return t}parseImages(e,t){let i=this,r={},a;function n(o){return i.manager.itemStart(o),a.load(o,function(){i.manager.itemEnd(o)},void 0,function(){i.manager.itemError(o),i.manager.itemEnd(o)})}function s(o){if(typeof o=="string"){let l=o,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(l)?l:i.resourcePath+l;return n(h)}else return o.data?{data:an(o.type,o.data),width:o.width,height:o.height}:null}if(e!==void 0&&e.length>0){let o=new $h(t);a=new S0(o),a.setCrossOrigin(this.crossOrigin);for(let l=0,h=e.length;l<h;l++){let c=e[l],u=c.url;if(Array.isArray(u)){let d=[];for(let f=0,_=u.length;f<_;f++){let x=u[f],g=s(x);g!==null&&(g instanceof HTMLImageElement?d.push(g):d.push(new Zi(g.data,g.width,g.height)))}r[c.uuid]=new da(d)}else{let d=s(c.url);r[c.uuid]=new da(d)}}}return r}async parseImagesAsync(e){let t=this,i={},r;async function a(n){if(typeof n=="string"){let s=n,o=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(s)?s:t.resourcePath+s;return await r.loadAsync(o)}else return n.data?{data:an(n.type,n.data),width:n.width,height:n.height}:null}if(e!==void 0&&e.length>0){r=new S0(this.manager),r.setCrossOrigin(this.crossOrigin);for(let n=0,s=e.length;n<s;n++){let o=e[n],l=o.url;if(Array.isArray(l)){let h=[];for(let c=0,u=l.length;c<u;c++){let d=l[c],f=await a(d);f!==null&&(f instanceof HTMLImageElement?h.push(f):h.push(new Zi(f.data,f.width,f.height)))}i[o.uuid]=new da(h)}else{let h=await a(o.url);i[o.uuid]=new da(h)}}}return i}parseTextures(e,t){function i(a,n){return typeof a=="number"?a:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",a),n[a])}let r={};if(e!==void 0)for(let a=0,n=e.length;a<n;a++){let s=e[a];s.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',s.uuid),t[s.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",s.image);let o=t[s.image],l=o.data,h;Array.isArray(l)?(h=new A0,l.length===6&&(h.needsUpdate=!0)):(l&&l.data?h=new Zi:h=new zt,l&&(h.needsUpdate=!0)),h.source=o,h.uuid=s.uuid,s.name!==void 0&&(h.name=s.name),s.mapping!==void 0&&(h.mapping=i(s.mapping,by)),s.channel!==void 0&&(h.channel=s.channel),s.offset!==void 0&&h.offset.fromArray(s.offset),s.repeat!==void 0&&h.repeat.fromArray(s.repeat),s.center!==void 0&&h.center.fromArray(s.center),s.rotation!==void 0&&(h.rotation=s.rotation),s.wrap!==void 0&&(h.wrapS=i(s.wrap[0],od),h.wrapT=i(s.wrap[1],od)),s.format!==void 0&&(h.format=s.format),s.internalFormat!==void 0&&(h.internalFormat=s.internalFormat),s.type!==void 0&&(h.type=s.type),s.colorSpace!==void 0&&(h.colorSpace=s.colorSpace),s.minFilter!==void 0&&(h.minFilter=i(s.minFilter,ld)),s.magFilter!==void 0&&(h.magFilter=i(s.magFilter,ld)),s.anisotropy!==void 0&&(h.anisotropy=s.anisotropy),s.flipY!==void 0&&(h.flipY=s.flipY),s.generateMipmaps!==void 0&&(h.generateMipmaps=s.generateMipmaps),s.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=s.premultiplyAlpha),s.unpackAlignment!==void 0&&(h.unpackAlignment=s.unpackAlignment),s.compareFunction!==void 0&&(h.compareFunction=s.compareFunction),s.userData!==void 0&&(h.userData=s.userData),r[s.uuid]=h}return r}parseObject(e,t,i,r,a){let n;function s(u){return t[u]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",u),t[u]}function o(u){if(u!==void 0){if(Array.isArray(u)){let d=[];for(let f=0,_=u.length;f<_;f++){let x=u[f];i[x]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",x),d.push(i[x])}return d}return i[u]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",u),i[u]}}function l(u){return r[u]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",u),r[u]}let h,c;switch(e.type){case"Scene":n=new Nh,e.background!==void 0&&(Number.isInteger(e.background)?n.background=new Ie(e.background):n.background=l(e.background)),e.environment!==void 0&&(n.environment=l(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?n.fog=new qf(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(n.fog=new Xf(e.fog.color,e.fog.density)),e.fog.name!==""&&(n.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(n.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(n.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&n.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(n.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&n.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":n=new Ht(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(n.focus=e.focus),e.zoom!==void 0&&(n.zoom=e.zoom),e.filmGauge!==void 0&&(n.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(n.filmOffset=e.filmOffset),e.view!==void 0&&(n.view=Object.assign({},e.view));break;case"OrthographicCamera":n=new L0(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(n.zoom=e.zoom),e.view!==void 0&&(n.view=Object.assign({},e.view));break;case"AmbientLight":n=new n1(e.color,e.intensity);break;case"DirectionalLight":n=new ic(e.color,e.intensity),n.target=e.target||"";break;case"PointLight":n=new a1(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":n=new s1(e.color,e.intensity,e.width,e.height);break;case"SpotLight":n=new r1(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),n.target=e.target||"";break;case"HemisphereLight":n=new ec(e.color,e.groundColor,e.intensity);break;case"LightProbe":n=new l1().fromJSON(e);break;case"SkinnedMesh":h=s(e.geometry),c=o(e.material),n=new $f(h,c),e.bindMode!==void 0&&(n.bindMode=e.bindMode),e.bindMatrix!==void 0&&n.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(n.skeleton=e.skeleton);break;case"Mesh":h=s(e.geometry),c=o(e.material),n=new Lt(h,c);break;case"InstancedMesh":h=s(e.geometry),c=o(e.material);let u=e.count,d=e.instanceMatrix,f=e.instanceColor;n=new Fh(h,c,u),n.instanceMatrix=new un(new Float32Array(d.array),16),f!==void 0&&(n.instanceColor=new un(new Float32Array(f.array),f.itemSize));break;case"BatchedMesh":h=s(e.geometry),c=o(e.material),n=new ip(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,c),n.geometry=h,n.perObjectFrustumCulled=e.perObjectFrustumCulled,n.sortObjects=e.sortObjects,n._drawRanges=e.drawRanges,n._reservedRanges=e.reservedRanges,n._visibility=e.visibility,n._active=e.active,n._bounds=e.bounds.map(_=>{let x=new ri;x.min.fromArray(_.boxMin),x.max.fromArray(_.boxMax);let g=new Yt;return g.radius=_.sphereRadius,g.center.fromArray(_.sphereCenter),{boxInitialized:_.boxInitialized,box:x,sphereInitialized:_.sphereInitialized,sphere:g}}),n._maxInstanceCount=e.maxInstanceCount,n._maxVertexCount=e.maxVertexCount,n._maxIndexCount=e.maxIndexCount,n._geometryInitialized=e.geometryInitialized,n._geometryCount=e.geometryCount,n._matricesTexture=l(e.matricesTexture.uuid),e.colorsTexture!==void 0&&(n._colorsTexture=l(e.colorsTexture.uuid));break;case"LOD":n=new Kf;break;case"Line":n=new Fr(s(e.geometry),o(e.material));break;case"LineLoop":n=new rp(s(e.geometry),o(e.material));break;case"LineSegments":n=new Ki(s(e.geometry),o(e.material));break;case"PointCloud":case"Points":n=new ap(s(e.geometry),o(e.material));break;case"Sprite":n=new Jf(o(e.material));break;case"Group":n=new fa;break;case"Bone":n=new Bh;break;default:n=new ft}if(n.uuid=e.uuid,e.name!==void 0&&(n.name=e.name),e.matrix!==void 0?(n.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(n.matrixAutoUpdate=e.matrixAutoUpdate),n.matrixAutoUpdate&&n.matrix.decompose(n.position,n.quaternion,n.scale)):(e.position!==void 0&&n.position.fromArray(e.position),e.rotation!==void 0&&n.rotation.fromArray(e.rotation),e.quaternion!==void 0&&n.quaternion.fromArray(e.quaternion),e.scale!==void 0&&n.scale.fromArray(e.scale)),e.up!==void 0&&n.up.fromArray(e.up),e.castShadow!==void 0&&(n.castShadow=e.castShadow),e.receiveShadow!==void 0&&(n.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(n.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(n.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(n.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(n.shadow.radius=e.shadow.radius),e.shadow.mapSize!==void 0&&n.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.camera!==void 0&&(n.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(n.visible=e.visible),e.frustumCulled!==void 0&&(n.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(n.renderOrder=e.renderOrder),e.userData!==void 0&&(n.userData=e.userData),e.layers!==void 0&&(n.layers.mask=e.layers),e.children!==void 0){let u=e.children;for(let d=0;d<u.length;d++)n.add(this.parseObject(u[d],t,i,r,a))}if(e.animations!==void 0){let u=e.animations;for(let d=0;d<u.length;d++){let f=u[d];n.animations.push(a[f])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(n.autoUpdate=e.autoUpdate);let u=e.levels;for(let d=0;d<u.length;d++){let f=u[d],_=n.getObjectByProperty("uuid",f.object);_!==void 0&&n.addLevel(_,f.distance,f.hysteresis)}}return n}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(i){if(i.isSkinnedMesh===!0&&i.skeleton!==void 0){let r=t[i.skeleton];r===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",i.skeleton):i.bind(r,i.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let i=t.target,r=e.getObjectByProperty("uuid",i);r!==void 0?t.target=r:t.target=new ft}})}},by={UVMapping:Ao,CubeReflectionMapping:vr,CubeRefractionMapping:Br,EquirectangularReflectionMapping:n0,EquirectangularRefractionMapping:s0,CubeUVReflectionMapping:dn},od={RepeatWrapping:o0,ClampToEdgeWrapping:Ei,MirroredRepeatWrapping:l0},ld={NearestFilter:Vt,NearestMipmapNearestFilter:mh,NearestMipmapLinearFilter:rn,LinearFilter:Nt,LinearMipmapNearestFilter:Zn,LinearMipmapLinearFilter:qi},Sy=class extends fi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,n=dr.get(e);if(n!==void 0){if(a.manager.itemStart(e),n.then){n.then(l=>{t&&t(l),a.manager.itemEnd(e)}).catch(l=>{r&&r(l)});return}return setTimeout(function(){t&&t(n),a.manager.itemEnd(e)},0),n}let s={};s.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",s.headers=this.requestHeader;let o=fetch(e,s).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(l){return dr.add(e,l),t&&t(l),a.manager.itemEnd(e),l}).catch(function(l){r&&r(l),dr.remove(e),a.manager.itemError(e),a.manager.itemEnd(e)});dr.add(e,o),a.manager.itemStart(e)}},As,rc=class{static getContext(){return As===void 0&&(As=new(window.AudioContext||window.webkitAudioContext)),As}static setContext(e){As=e}},wy=class extends fi{constructor(e){super(e)}load(e,t,i,r){let a=this,n=new _r(this.manager);n.setResponseType("arraybuffer"),n.setPath(this.path),n.setRequestHeader(this.requestHeader),n.setWithCredentials(this.withCredentials),n.load(e,function(o){try{let l=o.slice(0);rc.getContext().decodeAudioData(l,function(h){t(h)}).catch(s)}catch(l){s(l)}},i,r);function s(o){r?r(o):console.error(o),a.manager.itemError(e)}}},hd=new Je,cd=new Je,ta=new Je,Ty=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Ht,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Ht,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,ta.copy(e.projectionMatrix);let i=t.eyeSep/2,r=i*t.near/t.focus,a=t.near*Math.tan(xa*t.fov*.5)/t.zoom,n,s;cd.elements[12]=-i,hd.elements[12]=i,n=-a*t.aspect+r,s=a*t.aspect+r,ta.elements[0]=2*t.near/(s-n),ta.elements[8]=(s+n)/(s-n),this.cameraL.projectionMatrix.copy(ta),n=-a*t.aspect-r,s=a*t.aspect-r,ta.elements[0]=2*t.near/(s-n),ta.elements[8]=(s+n)/(s-n),this.cameraR.projectionMatrix.copy(ta)}this.cameraL.matrixWorld.copy(e.matrixWorld).multiply(cd),this.cameraR.matrixWorld.copy(e.matrixWorld).multiply(hd)}},f1=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ud(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=ud();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function ud(){return performance.now()}var ia=new O,dd=new di,Ey=new O,ra=new O,Ay=class extends ft{constructor(){super(),this.type="AudioListener",this.context=rc.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new f1}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e);let t=this.context.listener,i=this.up;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(ia,dd,Ey),ra.set(0,0,-1).applyQuaternion(dd),t.positionX){let r=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(ia.x,r),t.positionY.linearRampToValueAtTime(ia.y,r),t.positionZ.linearRampToValueAtTime(ia.z,r),t.forwardX.linearRampToValueAtTime(ra.x,r),t.forwardY.linearRampToValueAtTime(ra.y,r),t.forwardZ.linearRampToValueAtTime(ra.z,r),t.upX.linearRampToValueAtTime(i.x,r),t.upY.linearRampToValueAtTime(i.y,r),t.upZ.linearRampToValueAtTime(i.z,r)}else t.setPosition(ia.x,ia.y,ia.z),t.setOrientation(ra.x,ra.y,ra.z,i.x,i.y,i.z)}},p1=class extends ft{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}},aa=new O,fd=new di,Cy=new O,na=new O,Ry=class extends p1{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){super.connect(),this.panner.connect(this.gain)}disconnect(){super.disconnect(),this.panner.disconnect(this.gain)}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,i){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=i,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(aa,fd,Cy),na.set(0,0,1).applyQuaternion(fd);let t=this.panner;if(t.positionX){let i=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(aa.x,i),t.positionY.linearRampToValueAtTime(aa.y,i),t.positionZ.linearRampToValueAtTime(aa.z,i),t.orientationX.linearRampToValueAtTime(na.x,i),t.orientationY.linearRampToValueAtTime(na.y,i),t.orientationZ.linearRampToValueAtTime(na.z,i)}else t.setPosition(aa.x,aa.y,aa.z),t.setOrientation(na.x,na.y,na.z)}},Ly=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let i=0;i<t.length;i++)e+=t[i];return e/t.length}},m1=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let r,a,n;switch(t){case"quaternion":r=this._slerp,a=this._slerpAdditive,n=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":r=this._select,a=this._select,n=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:r=this._lerp,a=this._lerpAdditive,n=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=a,this._setIdentity=n,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,r=this.valueSize,a=e*r+r,n=this.cumulativeWeight;if(n===0){for(let s=0;s!==r;++s)i[a+s]=i[s];n=t}else{n+=t;let s=t/n;this._mixBufferRegion(i,a,0,s,r)}this.cumulativeWeight=n}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,r=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,r=e*t+t,a=this.cumulativeWeight,n=this.cumulativeWeightAdditive,s=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,a<1){let o=t*this._origIndex;this._mixBufferRegion(i,r,o,1-a,t)}n>0&&this._mixBufferRegionAdditive(i,r,this._addIndex*t,1,t);for(let o=t,l=t+t;o!==l;++o)if(i[o]!==i[o+t]){s.setValue(i,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,r=i*this._origIndex;e.getValue(t,r);for(let a=i,n=r;a!==n;++a)t[a]=t[r+a%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,r,a){if(r>=.5)for(let n=0;n!==a;++n)e[t+n]=e[i+n]}_slerp(e,t,i,r){di.slerpFlat(e,t,e,t,e,i,r)}_slerpAdditive(e,t,i,r,a){let n=this._workIndex*a;di.multiplyQuaternionsFlat(e,n,e,t,e,i),di.slerpFlat(e,t,e,t,e,n,r)}_lerp(e,t,i,r,a){let n=1-r;for(let s=0;s!==a;++s){let o=t+s;e[o]=e[o]*n+e[i+s]*r}}_lerpAdditive(e,t,i,r,a){for(let n=0;n!==a;++n){let s=t+n;e[s]=e[s]+e[i+n]*r}}},ac="\\[\\]\\.:\\/",Py=new RegExp("["+ac+"]","g"),nc="[^"+ac+"]",Iy="[^"+ac.replace("\\.","")+"]",Uy=/((?:WC+[\/:])*)/.source.replace("WC",nc),Dy=/(WCOD+)?/.source.replace("WCOD",Iy),Ny=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nc),Oy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nc),By=new RegExp("^"+Uy+Dy+Ny+Oy+"$"),Fy=["material","materials","bones","map"],ky=class{constructor(e,t,i){let r=i||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},mt=class tn{constructor(t,i,r){this.path=i,this.parsedPath=r||tn.parseTrackName(i),this.node=tn.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new tn.Composite(t,i,r):new tn(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Py,"")}static parseTrackName(t){let i=By.exec(t);if(i===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);Fy.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=tn.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let h=i.objectIndex;switch(r){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let s=t[a];if(s===void 0){let h=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=ky;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zy=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=yi(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let i=0,r=arguments.length;i!==r;++i)e[arguments[i].uuid]=i;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,i=this._paths,r=this._parsedPaths,a=this._bindings,n=a.length,s,o=e.length,l=this.nCachedObjects_;for(let h=0,c=arguments.length;h!==c;++h){let u=arguments[h],d=u.uuid,f=t[d];if(f===void 0){f=o++,t[d]=f,e.push(u);for(let _=0,x=n;_!==x;++_)a[_].push(new mt(u,i[_],r[_]))}else if(f<l){s=e[f];let _=--l,x=e[_];t[x.uuid]=f,e[f]=x,t[d]=_,e[_]=u;for(let g=0,m=n;g!==m;++g){let M=a[g],y=M[_],b=M[f];M[f]=y,b===void 0&&(b=new mt(u,i[g],r[g])),M[_]=b}}else e[f]!==s&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=l}remove(){let e=this._objects,t=this._indicesByUUID,i=this._bindings,r=i.length,a=this.nCachedObjects_;for(let n=0,s=arguments.length;n!==s;++n){let o=arguments[n],l=o.uuid,h=t[l];if(h!==void 0&&h>=a){let c=a++,u=e[c];t[u.uuid]=h,e[h]=u,t[l]=c,e[c]=o;for(let d=0,f=r;d!==f;++d){let _=i[d],x=_[c],g=_[h];_[h]=x,_[c]=g}}}this.nCachedObjects_=a}uncache(){let e=this._objects,t=this._indicesByUUID,i=this._bindings,r=i.length,a=this.nCachedObjects_,n=e.length;for(let s=0,o=arguments.length;s!==o;++s){let l=arguments[s],h=l.uuid,c=t[h];if(c!==void 0)if(delete t[h],c<a){let u=--a,d=e[u],f=--n,_=e[f];t[d.uuid]=c,e[c]=d,t[_.uuid]=u,e[u]=_,e.pop();for(let x=0,g=r;x!==g;++x){let m=i[x],M=m[u],y=m[f];m[c]=M,m[u]=y,m.pop()}}else{let u=--n,d=e[u];u>0&&(t[d.uuid]=c),e[c]=d,e.pop();for(let f=0,_=r;f!==_;++f){let x=i[f];x[c]=x[u],x.pop()}}}this.nCachedObjects_=a}subscribe_(e,t){let i=this._bindingsIndicesByPath,r=i[e],a=this._bindings;if(r!==void 0)return a[r];let n=this._paths,s=this._parsedPaths,o=this._objects,l=o.length,h=this.nCachedObjects_,c=new Array(l);r=a.length,i[e]=r,n.push(e),s.push(t),a.push(c);for(let u=h,d=o.length;u!==d;++u){let f=o[u];c[u]=new mt(f,e,t)}return c}unsubscribe_(e){let t=this._bindingsIndicesByPath,i=t[e];if(i!==void 0){let r=this._paths,a=this._parsedPaths,n=this._bindings,s=n.length-1,o=n[s],l=e[s];t[l]=i,n[i]=o,n.pop(),a[i]=a[s],a.pop(),r[i]=r[s],r.pop()}}},g1=class{constructor(e,t,i=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=r;let a=t.tracks,n=a.length,s=new Array(n),o={endingStart:ca,endingEnd:ca};for(let l=0;l!==n;++l){let h=a[l].createInterpolant(null);s[l]=h,h.settings=o}this._interpolantSettings=o,this._interpolants=s,this._propertyBindings=new Array(n),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=lf,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i){if(e.fadeOut(t),this.fadeIn(t),i){let r=this._clip.duration,a=e._clip.duration,n=a/r,s=r/a;e.warp(1,n,t),this.warp(s,1,t)}return this}crossFadeTo(e,t,i){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let r=this._mixer,a=r.time,n=this.timeScale,s=this._timeScaleInterpolant;s===null&&(s=r._lendControlInterpolant(),this._timeScaleInterpolant=s);let o=s.parameterPositions,l=s.sampleValues;return o[0]=a,o[1]=a+i,l[0]=e/n,l[1]=t/n,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,r){if(!this.enabled){this._updateWeight(e);return}let a=this._startTime;if(a!==null){let o=(e-a)*i;o<0||i===0?t=0:(this._startTime=null,t=i*o)}t*=this._updateTimeScale(e);let n=this._updateTime(t),s=this._updateWeight(e);if(s>0){let o=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Th:for(let h=0,c=o.length;h!==c;++h)o[h].evaluate(n),l[h].accumulateAdditive(s);break;case Do:default:for(let h=0,c=o.length;h!==c;++h)o[h].evaluate(n),l[h].accumulate(r,s)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let r=i.evaluate(e)[0];t*=r,e>i.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let r=i.evaluate(e)[0];t*=r,e>i.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,r=this.time+e,a=this._loopCount,n=i===hf;if(e===0)return a===-1?r:n&&(a&1)===1?t-r:r;if(i===of){a===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(a===-1&&(e>=0?(a=0,this._setEndings(!0,this.repetitions===0,n)):this._setEndings(this.repetitions===0,!0,n)),r>=t||r<0){let s=Math.floor(r/t);r-=t*s,a+=Math.abs(s);let o=this.repetitions-a;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(o===1){let l=e<0;this._setEndings(l,!l,n)}else this._setEndings(!1,!1,n);this._loopCount=a,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:s})}}else this.time=r;if(n&&(a&1)===1)return t-r}return r}_setEndings(e,t,i){let r=this._interpolantSettings;i?(r.endingStart=ua,r.endingEnd=ua):(e?r.endingStart=this.zeroSlopeAtStart?ua:ca:r.endingStart=c0,t?r.endingEnd=this.zeroSlopeAtEnd?ua:ca:r.endingEnd=c0)}_scheduleFading(e,t,i){let r=this._mixer,a=r.time,n=this._weightInterpolant;n===null&&(n=r._lendControlInterpolant(),this._weightInterpolant=n);let s=n.parameterPositions,o=n.sampleValues;return s[0]=a,o[0]=t,s[1]=a+e,o[1]=i,this}},Gy=new Float32Array(1),Hy=class extends Ji{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let i=e._localRoot||this._root,r=e._clip.tracks,a=r.length,n=e._propertyBindings,s=e._interpolants,o=i.uuid,l=this._bindingsByRootAndName,h=l[o];h===void 0&&(h={},l[o]=h);for(let c=0;c!==a;++c){let u=r[c],d=u.name,f=h[d];if(f!==void 0)++f.referenceCount,n[c]=f;else{if(f=n[c],f!==void 0){f._cacheIndex===null&&(++f.referenceCount,this._addInactiveBinding(f,o,d));continue}let _=t&&t._propertyBindings[c].binding.parsedPath;f=new m1(mt.create(i,d,_),u.ValueTypeName,u.getValueSize()),++f.referenceCount,this._addInactiveBinding(f,o,d),n[c]=f}s[c].resultBuffer=f.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,r=e._clip.uuid,a=this._actionsByClip[r];this._bindAction(e,a&&a.knownActions[0]),this._addInactiveAction(e,r,i)}let t=e._propertyBindings;for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.useCount++===0&&(this._lendBinding(a),a.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,r=t.length;i!==r;++i){let a=t[i];--a.useCount===0&&(a.restoreOriginalState(),this._takeBackBinding(a))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let r=this._actions,a=this._actionsByClip,n=a[t];if(n===void 0)n={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,a[t]=n;else{let s=n.knownActions;e._byClipCacheIndex=s.length,s.push(e)}e._cacheIndex=r.length,r.push(e),n.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],r=e._cacheIndex;i._cacheIndex=r,t[r]=i,t.pop(),e._cacheIndex=null;let a=e._clip.uuid,n=this._actionsByClip,s=n[a],o=s.knownActions,l=o[o.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,o[h]=l,o.pop(),e._byClipCacheIndex=null;let c=s.actionByRoot,u=(e._localRoot||this._root).uuid;delete c[u],o.length===0&&delete n[a],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,r=t.length;i!==r;++i){let a=t[i];--a.referenceCount===0&&this._removeInactiveBinding(a)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,r=this._nActiveActions++,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=i,t[i]=a}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,r=--this._nActiveActions,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=i,t[i]=a}_addInactiveBinding(e,t,i){let r=this._bindingsByRootAndName,a=this._bindings,n=r[t];n===void 0&&(n={},r[t]=n),n[i]=e,e._cacheIndex=a.length,a.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,r=i.rootNode.uuid,a=i.path,n=this._bindingsByRootAndName,s=n[r],o=t[t.length-1],l=e._cacheIndex;o._cacheIndex=l,t[l]=o,t.pop(),delete s[a],Object.keys(s).length===0&&delete n[r]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,r=this._nActiveBindings++,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=i,t[i]=a}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,r=--this._nActiveBindings,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=i,t[i]=a}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new Jh(new Float32Array(2),new Float32Array(2),1,Gy),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,r=--this._nActiveControlInterpolants,a=t[r];e.__cacheIndex=r,t[r]=e,a.__cacheIndex=i,t[i]=a}clipAction(e,t,i){let r=t||this._root,a=r.uuid,n=typeof e=="string"?b0.findByName(r,e):e,s=n!==null?n.uuid:e,o=this._actionsByClip[s],l=null;if(i===void 0&&(n!==null?i=n.blendMode:i=Do),o!==void 0){let c=o.actionByRoot[a];if(c!==void 0&&c.blendMode===i)return c;l=o.knownActions[0],n===null&&(n=l._clip)}if(n===null)return null;let h=new g1(this,n,t,i);return this._bindAction(h,l),this._addInactiveAction(h,s,a),h}existingAction(e,t){let i=t||this._root,r=i.uuid,a=typeof e=="string"?b0.findByName(i,e):e,n=a?a.uuid:e,s=this._actionsByClip[n];return s!==void 0&&s.actionByRoot[r]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,r=this.time+=e,a=Math.sign(e),n=this._accuIndex^=1;for(let l=0;l!==i;++l)t[l]._update(r,e,a,n);let s=this._bindings,o=this._nActiveBindings;for(let l=0;l!==o;++l)s[l].apply(n);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,r=this._actionsByClip,a=r[i];if(a!==void 0){let n=a.knownActions;for(let s=0,o=n.length;s!==o;++s){let l=n[s];this._deactivateAction(l);let h=l._cacheIndex,c=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,c._cacheIndex=h,t[h]=c,t.pop(),this._removeInactiveBindingsForAction(l)}delete r[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let n in i){let s=i[n].actionByRoot,o=s[t];o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let r=this._bindingsByRootAndName,a=r[t];if(a!==void 0)for(let n in a){let s=a[n];s.restoreOriginalState(),this._removeInactiveBinding(s)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}},Vy=class v1{constructor(t){this.value=t}clone(){return new v1(this.value.clone===void 0?this.value:this.value.clone())}},Wy=0,Xy=class extends Ji{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:Wy++}),this.name="",this.usage=u0,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){return this.dispatchEvent({type:"dispose"}),this}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let i=0,r=t.length;i<r;i++){let a=Array.isArray(t[i])?t[i]:[t[i]];for(let n=0;n<a.length;n++)this.uniforms.push(a[n].clone())}return this}clone(){return new this.constructor().copy(this)}},jy=class extends ko{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},qy=class{constructor(e,t,i,r,a){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=i,this.elementSize=r,this.count=a,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},pd=new Je,x1=class{constructor(e,t,i=0,r=1/0){this.ray=new pn(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Oo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return pd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pd),this}intersectObject(e,t=!0,i=[]){return dh(e,this,i,t),i.sort(md),i}intersectObjects(e,t=!0,i=[]){for(let r=0,a=e.length;r<a;r++)dh(e[r],this,i,t);return i.sort(md),i}};function md(e,t){return e.distance-t.distance}function dh(e,t,i,r){let a=!0;if(e.layers.test(t.layers)&&e.raycast(t,i)===!1&&(a=!1),a===!0&&r===!0){let n=e.children;for(let s=0,o=n.length;s<o;s++)dh(n[s],t,i,!0)}}var Yy=class{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(wt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Zy=class{constructor(e=1,t=0,i=0){return this.radius=e,this.theta=t,this.y=i,this}set(e,t,i){return this.radius=e,this.theta=t,this.y=i,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+i*i),this.theta=Math.atan2(e,i),this.y=t,this}clone(){return new this.constructor().copy(this)}},Qy=class _1{constructor(t,i,r,a){_1.prototype.isMatrix2=!0,this.elements=[1,0,0,1],t!==void 0&&this.set(t,i,r,a)}identity(){return this.set(1,0,0,1),this}fromArray(t,i=0){for(let r=0;r<4;r++)this.elements[r]=t[r+i];return this}set(t,i,r,a){let n=this.elements;return n[0]=t,n[2]=i,n[1]=r,n[3]=a,this}},gd=new fe,Jy=class{constructor(e=new fe(1/0,1/0),t=new fe(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=gd.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gd).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},vd=new O,Cs=new O,Ky=class{constructor(e=new O,t=new O){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){vd.subVectors(e,this.start),Cs.subVectors(this.end,this.start);let i=Cs.dot(Cs),r=Cs.dot(vd)/i;return t&&(r=wt(r,0,1)),r}closestPointToPoint(e,t,i){let r=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(r).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},xd=new O,$y=class extends ft{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let i=new tt,r=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let n=0,s=1,o=32;n<o;n++,s++){let l=n/o*Math.PI*2,h=s/o*Math.PI*2;r.push(Math.cos(l),Math.sin(l),1,Math.cos(h),Math.sin(h),1)}i.setAttribute("position",new Ge(r,3));let a=new ai({fog:!1,toneMapped:!1});this.cone=new Ki(i,a),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),xd.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(xd),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Pr=new O,Rs=new Je,Yl=new Je,e5=class extends Ki{constructor(e){let t=y1(e),i=new tt,r=[],a=[],n=new Ie(0,0,1),s=new Ie(0,1,0);for(let l=0;l<t.length;l++){let h=t[l];h.parent&&h.parent.isBone&&(r.push(0,0,0),r.push(0,0,0),a.push(n.r,n.g,n.b),a.push(s.r,s.g,s.b))}i.setAttribute("position",new Ge(r,3)),i.setAttribute("color",new Ge(a,3));let o=new ai({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(i,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(e){let t=this.bones,i=this.geometry,r=i.getAttribute("position");Yl.copy(this.root.matrixWorld).invert();for(let a=0,n=0;a<t.length;a++){let s=t[a];s.parent&&s.parent.isBone&&(Rs.multiplyMatrices(Yl,s.matrixWorld),Pr.setFromMatrixPosition(Rs),r.setXYZ(n,Pr.x,Pr.y,Pr.z),Rs.multiplyMatrices(Yl,s.parent.matrixWorld),Pr.setFromMatrixPosition(Rs),r.setXYZ(n+1,Pr.x,Pr.y,Pr.z),n+=2)}i.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose()}};function y1(e){let t=[];e.isBone===!0&&t.push(e);for(let i=0;i<e.children.length;i++)t.push.apply(t,y1(e.children[i]));return t}var t5=class extends Lt{constructor(e,t,i){let r=new _0(t,4,2),a=new Ai({wireframe:!0,fog:!1,toneMapped:!1});super(r,a),this.light=e,this.color=i,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},i5=new O,_d=new Ie,yd=new Ie,r5=class extends ft{constructor(e,t,i){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=i,this.type="HemisphereLightHelper";let r=new Yh(t);r.rotateY(Math.PI*.5),this.material=new Ai({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let a=r.getAttribute("position"),n=new Float32Array(a.count*3);r.setAttribute("color",new pt(n,3)),this.add(new Lt(r,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");_d.copy(this.light.color),yd.copy(this.light.groundColor);for(let i=0,r=t.count;i<r;i++){let a=i<r/2?_d:yd;t.setXYZ(i,a.r,a.g,a.b)}t.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),e.lookAt(i5.setFromMatrixPosition(this.light.matrixWorld).negate())}},a5=class extends Ki{constructor(e=10,t=10,i=4473924,r=8947848){i=new Ie(i),r=new Ie(r);let a=t/2,n=e/t,s=e/2,o=[],l=[];for(let u=0,d=0,f=-s;u<=t;u++,f+=n){o.push(-s,0,f,s,0,f),o.push(f,0,-s,f,0,s);let _=u===a?i:r;_.toArray(l,d),d+=3,_.toArray(l,d),d+=3,_.toArray(l,d),d+=3,_.toArray(l,d),d+=3}let h=new tt;h.setAttribute("position",new Ge(o,3)),h.setAttribute("color",new Ge(l,3));let c=new ai({vertexColors:!0,toneMapped:!1});super(h,c),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},n5=class extends Ki{constructor(e=10,t=16,i=8,r=64,a=4473924,n=8947848){a=new Ie(a),n=new Ie(n);let s=[],o=[];if(t>1)for(let c=0;c<t;c++){let u=c/t*(Math.PI*2),d=Math.sin(u)*e,f=Math.cos(u)*e;s.push(0,0,0),s.push(d,0,f);let _=c&1?a:n;o.push(_.r,_.g,_.b),o.push(_.r,_.g,_.b)}for(let c=0;c<i;c++){let u=c&1?a:n,d=e-e/i*c;for(let f=0;f<r;f++){let _=f/r*(Math.PI*2),x=Math.sin(_)*d,g=Math.cos(_)*d;s.push(x,0,g),o.push(u.r,u.g,u.b),_=(f+1)/r*(Math.PI*2),x=Math.sin(_)*d,g=Math.cos(_)*d,s.push(x,0,g),o.push(u.r,u.g,u.b)}}let l=new tt;l.setAttribute("position",new Ge(s,3)),l.setAttribute("color",new Ge(o,3));let h=new ai({vertexColors:!0,toneMapped:!1});super(l,h),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},Md=new O,Ls=new O,bd=new O,s5=class extends ft{constructor(e,t,i){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=i,this.type="DirectionalLightHelper",t===void 0&&(t=1);let r=new tt;r.setAttribute("position",new Ge([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let a=new ai({fog:!1,toneMapped:!1});this.lightPlane=new Fr(r,a),this.add(this.lightPlane),r=new tt,r.setAttribute("position",new Ge([0,0,0,0,0,1],3)),this.targetLine=new Fr(r,a),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Md.setFromMatrixPosition(this.light.matrixWorld),Ls.setFromMatrixPosition(this.light.target.matrixWorld),bd.subVectors(Ls,Md),this.lightPlane.lookAt(Ls),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Ls),this.targetLine.scale.z=bd.length()}},Ps=new O,St=new Bo,o5=class extends Ki{constructor(e){let t=new tt,i=new ai({color:16777215,vertexColors:!0,toneMapped:!1}),r=[],a=[],n={};s("n1","n2"),s("n2","n4"),s("n4","n3"),s("n3","n1"),s("f1","f2"),s("f2","f4"),s("f4","f3"),s("f3","f1"),s("n1","f1"),s("n2","f2"),s("n3","f3"),s("n4","f4"),s("p","n1"),s("p","n2"),s("p","n3"),s("p","n4"),s("u1","u2"),s("u2","u3"),s("u3","u1"),s("c","t"),s("p","c"),s("cn1","cn2"),s("cn3","cn4"),s("cf1","cf2"),s("cf3","cf4");function s(f,_){o(f),o(_)}function o(f){r.push(0,0,0),a.push(0,0,0),n[f]===void 0&&(n[f]=[]),n[f].push(r.length/3-1)}t.setAttribute("position",new Ge(r,3)),t.setAttribute("color",new Ge(a,3)),super(t,i),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=n,this.update();let l=new Ie(16755200),h=new Ie(16711680),c=new Ie(43775),u=new Ie(16777215),d=new Ie(3355443);this.setColors(l,h,c,u,d)}setColors(e,t,i,r,a){let n=this.geometry.getAttribute("color");n.setXYZ(0,e.r,e.g,e.b),n.setXYZ(1,e.r,e.g,e.b),n.setXYZ(2,e.r,e.g,e.b),n.setXYZ(3,e.r,e.g,e.b),n.setXYZ(4,e.r,e.g,e.b),n.setXYZ(5,e.r,e.g,e.b),n.setXYZ(6,e.r,e.g,e.b),n.setXYZ(7,e.r,e.g,e.b),n.setXYZ(8,e.r,e.g,e.b),n.setXYZ(9,e.r,e.g,e.b),n.setXYZ(10,e.r,e.g,e.b),n.setXYZ(11,e.r,e.g,e.b),n.setXYZ(12,e.r,e.g,e.b),n.setXYZ(13,e.r,e.g,e.b),n.setXYZ(14,e.r,e.g,e.b),n.setXYZ(15,e.r,e.g,e.b),n.setXYZ(16,e.r,e.g,e.b),n.setXYZ(17,e.r,e.g,e.b),n.setXYZ(18,e.r,e.g,e.b),n.setXYZ(19,e.r,e.g,e.b),n.setXYZ(20,e.r,e.g,e.b),n.setXYZ(21,e.r,e.g,e.b),n.setXYZ(22,e.r,e.g,e.b),n.setXYZ(23,e.r,e.g,e.b),n.setXYZ(24,t.r,t.g,t.b),n.setXYZ(25,t.r,t.g,t.b),n.setXYZ(26,t.r,t.g,t.b),n.setXYZ(27,t.r,t.g,t.b),n.setXYZ(28,t.r,t.g,t.b),n.setXYZ(29,t.r,t.g,t.b),n.setXYZ(30,t.r,t.g,t.b),n.setXYZ(31,t.r,t.g,t.b),n.setXYZ(32,i.r,i.g,i.b),n.setXYZ(33,i.r,i.g,i.b),n.setXYZ(34,i.r,i.g,i.b),n.setXYZ(35,i.r,i.g,i.b),n.setXYZ(36,i.r,i.g,i.b),n.setXYZ(37,i.r,i.g,i.b),n.setXYZ(38,r.r,r.g,r.b),n.setXYZ(39,r.r,r.g,r.b),n.setXYZ(40,a.r,a.g,a.b),n.setXYZ(41,a.r,a.g,a.b),n.setXYZ(42,a.r,a.g,a.b),n.setXYZ(43,a.r,a.g,a.b),n.setXYZ(44,a.r,a.g,a.b),n.setXYZ(45,a.r,a.g,a.b),n.setXYZ(46,a.r,a.g,a.b),n.setXYZ(47,a.r,a.g,a.b),n.setXYZ(48,a.r,a.g,a.b),n.setXYZ(49,a.r,a.g,a.b),n.needsUpdate=!0}update(){let e=this.geometry,t=this.pointMap,i=1,r=1;St.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),Rt("c",t,e,St,0,0,-1),Rt("t",t,e,St,0,0,1),Rt("n1",t,e,St,-i,-r,-1),Rt("n2",t,e,St,i,-r,-1),Rt("n3",t,e,St,-i,r,-1),Rt("n4",t,e,St,i,r,-1),Rt("f1",t,e,St,-i,-r,1),Rt("f2",t,e,St,i,-r,1),Rt("f3",t,e,St,-i,r,1),Rt("f4",t,e,St,i,r,1),Rt("u1",t,e,St,i*.7,r*1.1,-1),Rt("u2",t,e,St,-i*.7,r*1.1,-1),Rt("u3",t,e,St,0,r*2,-1),Rt("cf1",t,e,St,-i,0,1),Rt("cf2",t,e,St,i,0,1),Rt("cf3",t,e,St,0,-r,1),Rt("cf4",t,e,St,0,r,1),Rt("cn1",t,e,St,-i,0,-1),Rt("cn2",t,e,St,i,0,-1),Rt("cn3",t,e,St,0,-r,-1),Rt("cn4",t,e,St,0,r,-1),e.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function Rt(e,t,i,r,a,n,s){Ps.set(a,n,s).unproject(r);let o=t[e];if(o!==void 0){let l=i.getAttribute("position");for(let h=0,c=o.length;h<c;h++)l.setXYZ(o[h],Ps.x,Ps.y,Ps.z)}}var Is=new ri,l5=class extends Ki{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(8*3),a=new tt;a.setIndex(new pt(i,1)),a.setAttribute("position",new pt(r,3)),super(a,new ai({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(e){if(e!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&Is.setFromObject(this.object),Is.isEmpty())return;let t=Is.min,i=Is.max,r=this.geometry.attributes.position,a=r.array;a[0]=i.x,a[1]=i.y,a[2]=i.z,a[3]=t.x,a[4]=i.y,a[5]=i.z,a[6]=t.x,a[7]=t.y,a[8]=i.z,a[9]=i.x,a[10]=t.y,a[11]=i.z,a[12]=i.x,a[13]=i.y,a[14]=t.z,a[15]=t.x,a[16]=i.y,a[17]=t.z,a[18]=t.x,a[19]=t.y,a[20]=t.z,a[21]=i.x,a[22]=t.y,a[23]=t.z,r.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},h5=class extends Ki{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],a=new tt;a.setIndex(new pt(i,1)),a.setAttribute("position",new Ge(r,3)),super(a,new ai({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}},c5=class extends Fr{constructor(e,t=1,i=16776960){let r=i,a=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],n=new tt;n.setAttribute("position",new Ge(a,3)),n.computeBoundingSphere(),super(n,new ai({color:r,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let s=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],o=new tt;o.setAttribute("position",new Ge(s,3)),o.computeBoundingSphere(),this.add(new Lt(o,new Ai({color:r,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},Sd=new O,Us,Zl,u5=class extends ft{constructor(e=new O(0,0,1),t=new O(0,0,0),i=1,r=16776960,a=i*.2,n=a*.2){super(),this.type="ArrowHelper",Us===void 0&&(Us=new tt,Us.setAttribute("position",new Ge([0,0,0,0,1,0],3)),Zl=new P0(0,.5,1,5,1),Zl.translate(0,-.5,0)),this.position.copy(t),this.line=new Fr(Us,new ai({color:r,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Lt(Zl,new Ai({color:r,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(i,a,n)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{Sd.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(Sd,t)}}setLength(e,t=e*.2,i=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(i,t,i),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},d5=class extends Ki{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],r=new tt;r.setAttribute("position",new Ge(t,3)),r.setAttribute("color",new Ge(i,3));let a=new ai({vertexColors:!0,toneMapped:!1});super(r,a),this.type="AxesHelper"}setColors(e,t,i){let r=new Ie,a=this.geometry.attributes.color.array;return r.set(e),r.toArray(a,0),r.toArray(a,3),r.set(t),r.toArray(a,6),r.toArray(a,9),r.set(i),r.toArray(a,12),r.toArray(a,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},f5=class{constructor(){this.type="ShapePath",this.color=new Ie,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new m0,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,i,r){return this.currentPath.quadraticCurveTo(e,t,i,r),this}bezierCurveTo(e,t,i,r,a,n){return this.currentPath.bezierCurveTo(e,t,i,r,a,n),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(g){let m=[];for(let M=0,y=g.length;M<y;M++){let b=g[M],F=new _a;F.curves=b.curves,m.push(F)}return m}function i(g,m){let M=m.length,y=!1;for(let b=M-1,F=0;F<M;b=F++){let C=m[b],L=m[F],G=L.x-C.x,E=L.y-C.y;if(Math.abs(E)>Number.EPSILON){if(E<0&&(C=m[F],G=-G,L=m[b],E=-E),g.y<C.y||g.y>L.y)continue;if(g.y===C.y){if(g.x===C.x)return!0}else{let S=E*(g.x-C.x)-G*(g.y-C.y);if(S===0)return!0;if(S<0)continue;y=!y}}else{if(g.y!==C.y)continue;if(L.x<=g.x&&g.x<=C.x||C.x<=g.x&&g.x<=L.x)return!0}}return y}let r=Or.isClockWise,a=this.subPaths;if(a.length===0)return[];let n,s,o,l=[];if(a.length===1)return s=a[0],o=new _a,o.curves=s.curves,l.push(o),l;let h=!r(a[0].getPoints());h=e?!h:h;let c=[],u=[],d=[],f=0,_;u[f]=void 0,d[f]=[];for(let g=0,m=a.length;g<m;g++)s=a[g],_=s.getPoints(),n=r(_),n=e?!n:n,n?(!h&&u[f]&&f++,u[f]={s:new _a,p:_},u[f].s.curves=s.curves,h&&f++,d[f]=[]):d[f].push({h:s,p:_[0]});if(!u[0])return t(a);if(u.length>1){let g=!1,m=0;for(let M=0,y=u.length;M<y;M++)c[M]=[];for(let M=0,y=u.length;M<y;M++){let b=d[M];for(let F=0;F<b.length;F++){let C=b[F],L=!0;for(let G=0;G<u.length;G++)i(C.p,u[G].p)&&(M!==G&&m++,L?(L=!1,c[G].push(C)):g=!0);L&&c[M].push(C)}}m>0&&g===!1&&(d=c)}let x;for(let g=0,m=u.length;g<m;g++){o=u[g].s,l.push(o),x=d[g];for(let M=0,y=x.length;M<y;M++)o.holes.push(x[M].h)}return l}},p5=class extends Ji{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}},m5=class extends Di{constructor(e=1,t=1,i=1,r={}){console.warn('THREE.WebGLMultipleRenderTargets has been deprecated and will be removed in r172. Use THREE.WebGLRenderTarget and set the "count" parameter to enable MRT.'),super(e,t,{...r,count:i}),this.isWebGLMultipleRenderTargets=!0}get texture(){return this.textures}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Eo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Eo);var Xn=new O;function Ti(e,t,i,r,a,n){let s=2*Math.PI*a/4,o=Math.max(n-2*a,0),l=Math.PI/4;Xn.copy(t),Xn[r]=0,Xn.normalize();let h=.5*s/(s+o),c=1-Xn.angleTo(e)/l;return Math.sign(Xn[i])===1?c*h:o/(s+o)+h+h*(1-c)}var g5=class extends Ta{constructor(e=1,t=1,i=1,r=2,a=.1){if(r=r*2+1,a=Math.min(e/2,t/2,i/2,a),super(1,1,1,r,r,r),r===1)return;let n=this.toNonIndexed();this.index=null,this.attributes.position=n.attributes.position,this.attributes.normal=n.attributes.normal,this.attributes.uv=n.attributes.uv;let s=new O,o=new O,l=new O(e,t,i).divideScalar(2).subScalar(a),h=this.attributes.position.array,c=this.attributes.normal.array,u=this.attributes.uv.array,d=h.length/6,f=new O,_=.5/r;for(let x=0,g=0;x<h.length;x+=3,g+=2)switch(s.fromArray(h,x),o.copy(s),o.x-=Math.sign(o.x)*_,o.y-=Math.sign(o.y)*_,o.z-=Math.sign(o.z)*_,o.normalize(),h[x+0]=l.x*Math.sign(s.x)+o.x*a,h[x+1]=l.y*Math.sign(s.y)+o.y*a,h[x+2]=l.z*Math.sign(s.z)+o.z*a,c[x+0]=o.x,c[x+1]=o.y,c[x+2]=o.z,Math.floor(x/d)){case 0:f.set(1,0,0),u[g+0]=Ti(f,o,"z","y",a,i),u[g+1]=1-Ti(f,o,"y","z",a,t);break;case 1:f.set(-1,0,0),u[g+0]=1-Ti(f,o,"z","y",a,i),u[g+1]=1-Ti(f,o,"y","z",a,t);break;case 2:f.set(0,1,0),u[g+0]=1-Ti(f,o,"x","z",a,e),u[g+1]=Ti(f,o,"z","x",a,i);break;case 3:f.set(0,-1,0),u[g+0]=1-Ti(f,o,"x","z",a,e),u[g+1]=1-Ti(f,o,"z","x",a,i);break;case 4:f.set(0,0,1),u[g+0]=1-Ti(f,o,"x","y",a,e),u[g+1]=1-Ti(f,o,"y","x",a,t);break;case 5:f.set(0,0,-1),u[g+0]=Ti(f,o,"x","y",a,e),u[g+1]=1-Ti(f,o,"y","x",a,t);break}}},v5=`# Exported by sculta-core 0.4
v 0.000000 0.000000 0.000000
v 0.001000 0.000000 0.000000
v 0.000924 0.000383 0.000000
v 0.000707 0.000707 0.000000
v 0.000383 0.000924 0.000000
v 0.000000 0.001000 0.000000
v -0.000383 0.000924 0.000000
v -0.000707 0.000707 0.000000
v -0.000924 0.000383 0.000000
v -0.001000 0.000000 0.000000
v -0.000924 -0.000383 0.000000
v -0.000707 -0.000707 0.000000
v -0.000383 -0.000924 0.000000
v -0.000000 -0.001000 0.000000
v 0.000383 -0.000924 0.000000
v 0.000707 -0.000707 0.000000
v 0.000924 -0.000383 0.000000
v 0.170000 0.000000 0.000000
v 0.157060 0.065056 0.000000
v 0.120208 0.120208 0.000000
v 0.065056 0.157060 0.000000
v 0.000000 0.170000 0.000000
v -0.065056 0.157060 0.000000
v -0.120208 0.120208 0.000000
v -0.157060 0.065056 0.000000
v -0.170000 0.000000 0.000000
v -0.157060 -0.065056 0.000000
v -0.120208 -0.120208 0.000000
v -0.065056 -0.157060 0.000000
v -0.000000 -0.170000 0.000000
v 0.065056 -0.157060 0.000000
v 0.120208 -0.120208 0.000000
v 0.157060 -0.065056 0.000000
v 0.220000 0.000000 0.070000
v 0.203253 0.084190 0.070000
v 0.155563 0.155563 0.070000
v 0.084190 0.203253 0.070000
v 0.000000 0.220000 0.070000
v -0.084190 0.203253 0.070000
v -0.155563 0.155563 0.070000
v -0.203253 0.084190 0.070000
v -0.220000 0.000000 0.070000
v -0.203253 -0.084190 0.070000
v -0.155563 -0.155563 0.070000
v -0.084190 -0.203253 0.070000
v -0.000000 -0.220000 0.070000
v 0.084190 -0.203253 0.070000
v 0.155563 -0.155563 0.070000
v 0.203253 -0.084190 0.070000
v 0.260000 0.000000 0.220000
v 0.240209 0.099498 0.220000
v 0.183848 0.183848 0.220000
v 0.099498 0.240209 0.220000
v 0.000000 0.260000 0.220000
v -0.099498 0.240209 0.220000
v -0.183848 0.183848 0.220000
v -0.240209 0.099498 0.220000
v -0.260000 0.000000 0.220000
v -0.240209 -0.099498 0.220000
v -0.183848 -0.183848 0.220000
v -0.099498 -0.240209 0.220000
v -0.000000 -0.260000 0.220000
v 0.099498 -0.240209 0.220000
v 0.183848 -0.183848 0.220000
v 0.240209 -0.099498 0.220000
v 0.250000 0.000000 0.380000
v 0.230970 0.095671 0.380000
v 0.176777 0.176777 0.380000
v 0.095671 0.230970 0.380000
v 0.000000 0.250000 0.380000
v -0.095671 0.230970 0.380000
v -0.176777 0.176777 0.380000
v -0.230970 0.095671 0.380000
v -0.250000 0.000000 0.380000
v -0.230970 -0.095671 0.380000
v -0.176777 -0.176777 0.380000
v -0.095671 -0.230970 0.380000
v -0.000000 -0.250000 0.380000
v 0.095671 -0.230970 0.380000
v 0.176777 -0.176777 0.380000
v 0.230970 -0.095671 0.380000
v 0.210000 0.000000 0.510000
v 0.194015 0.080364 0.510000
v 0.148492 0.148492 0.510000
v 0.080364 0.194015 0.510000
v 0.000000 0.210000 0.510000
v -0.080364 0.194015 0.510000
v -0.148492 0.148492 0.510000
v -0.194015 0.080364 0.510000
v -0.210000 0.000000 0.510000
v -0.194015 -0.080364 0.510000
v -0.148492 -0.148492 0.510000
v -0.080364 -0.194015 0.510000
v -0.000000 -0.210000 0.510000
v 0.080364 -0.194015 0.510000
v 0.148492 -0.148492 0.510000
v 0.194015 -0.080364 0.510000
v 0.160000 0.000000 0.560000
v 0.147821 0.061229 0.560000
v 0.113137 0.113137 0.560000
v 0.061229 0.147821 0.560000
v 0.000000 0.160000 0.560000
v -0.061229 0.147821 0.560000
v -0.113137 0.113137 0.560000
v -0.147821 0.061229 0.560000
v -0.160000 0.000000 0.560000
v -0.147821 -0.061229 0.560000
v -0.113137 -0.113137 0.560000
v -0.061229 -0.147821 0.560000
v -0.000000 -0.160000 0.560000
v 0.061229 -0.147821 0.560000
v 0.113137 -0.113137 0.560000
v 0.147821 -0.061229 0.560000
v 0.001000 0.000000 0.560000
v 0.000924 0.000383 0.560000
v 0.000707 0.000707 0.560000
v 0.000383 0.000924 0.560000
v 0.000000 0.001000 0.560000
v -0.000383 0.000924 0.560000
v -0.000707 0.000707 0.560000
v -0.000924 0.000383 0.560000
v -0.001000 0.000000 0.560000
v -0.000924 -0.000383 0.560000
v -0.000707 -0.000707 0.560000
v -0.000383 -0.000924 0.560000
v -0.000000 -0.001000 0.560000
v 0.000383 -0.000924 0.560000
v 0.000707 -0.000707 0.560000
v 0.000924 -0.000383 0.560000
v 0.000000 0.000000 0.560000
f 1 3 2
f 1 4 3
f 1 5 4
f 1 6 5
f 1 7 6
f 1 8 7
f 1 9 8
f 1 10 9
f 1 11 10
f 1 12 11
f 1 13 12
f 1 14 13
f 1 15 14
f 1 16 15
f 1 17 16
f 1 2 17
f 2 3 19 18
f 3 4 20 19
f 4 5 21 20
f 5 6 22 21
f 6 7 23 22
f 7 8 24 23
f 8 9 25 24
f 9 10 26 25
f 10 11 27 26
f 11 12 28 27
f 12 13 29 28
f 13 14 30 29
f 14 15 31 30
f 15 16 32 31
f 16 17 33 32
f 17 2 18 33
f 18 19 35 34
f 19 20 36 35
f 20 21 37 36
f 21 22 38 37
f 22 23 39 38
f 23 24 40 39
f 24 25 41 40
f 25 26 42 41
f 26 27 43 42
f 27 28 44 43
f 28 29 45 44
f 29 30 46 45
f 30 31 47 46
f 31 32 48 47
f 32 33 49 48
f 33 18 34 49
f 34 35 51 50
f 35 36 52 51
f 36 37 53 52
f 37 38 54 53
f 38 39 55 54
f 39 40 56 55
f 40 41 57 56
f 41 42 58 57
f 42 43 59 58
f 43 44 60 59
f 44 45 61 60
f 45 46 62 61
f 46 47 63 62
f 47 48 64 63
f 48 49 65 64
f 49 34 50 65
f 50 51 67 66
f 51 52 68 67
f 52 53 69 68
f 53 54 70 69
f 54 55 71 70
f 55 56 72 71
f 56 57 73 72
f 57 58 74 73
f 58 59 75 74
f 59 60 76 75
f 60 61 77 76
f 61 62 78 77
f 62 63 79 78
f 63 64 80 79
f 64 65 81 80
f 65 50 66 81
f 66 67 83 82
f 67 68 84 83
f 68 69 85 84
f 69 70 86 85
f 70 71 87 86
f 71 72 88 87
f 72 73 89 88
f 73 74 90 89
f 74 75 91 90
f 75 76 92 91
f 76 77 93 92
f 77 78 94 93
f 78 79 95 94
f 79 80 96 95
f 80 81 97 96
f 81 66 82 97
f 82 83 99 98
f 83 84 100 99
f 84 85 101 100
f 85 86 102 101
f 86 87 103 102
f 87 88 104 103
f 88 89 105 104
f 89 90 106 105
f 90 91 107 106
f 91 92 108 107
f 92 93 109 108
f 93 94 110 109
f 94 95 111 110
f 95 96 112 111
f 96 97 113 112
f 97 82 98 113
f 98 99 115 114
f 99 100 116 115
f 100 101 117 116
f 101 102 118 117
f 102 103 119 118
f 103 104 120 119
f 104 105 121 120
f 105 106 122 121
f 106 107 123 122
f 107 108 124 123
f 108 109 125 124
f 109 110 126 125
f 110 111 127 126
f 111 112 128 127
f 112 113 129 128
f 113 98 114 129
f 114 115 130
f 115 116 130
f 116 117 130
f 117 118 130
f 118 119 130
f 119 120 130
f 120 121 130
f 121 122 130
f 122 123 130
f 123 124 130
f 124 125 130
f 125 126 130
f 126 127 130
f 127 128 130
f 128 129 130
f 129 114 130
`;function M1(e){let t=new Wf({antialias:!0,alpha:!1,powerPreference:"low-power"});t.setPixelRatio(Math.min(devicePixelRatio,2)),t.shadowMap.enabled=!0,t.shadowMap.type=ph;let i=t.domElement;e.prepend(i);let r=new Nh,a=new L0(-6,6,10,-10,.1,100);r.background=new Ie(9684668);let n=new ic(16776440,2.39);n.position.set(6,12,5),n.castShadow=!0,n.shadow.mapSize.set(1536,1536),Object.assign(n.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:.2,far:36}),n.shadow.normalBias=.025,n.shadow.bias=-3e-4,r.add(new ec(15136255,12238550,1.51),n);let s=(p,w=0,T=0,D=0)=>{let I=new fa;return p.add(I),I.position.set(w,T,D),I},o=s(r),l={},h=new Ta,c=new _0(1,20,14),u=new wo(1,1),d=new P0(1,1,1,20),f=new g5(1,1,1,2,.14),_=new qh(1,1,10),x=10377272,g=14256457,m=5780789,M=5608058,y=16772540,b=3752798,F=12926770,C=3744555,L=16756911,G=51;function E(){return G=G*16807%2147483647,G/2147483647}function S(p,w,T,D,I,H,Q,K,me){let Ae=typeof T=="object"?T:l[T]??=new pa({color:T,roughness:.82}),Be=new Lt(w,Ae);return Be.position.set(D,I,H),Be.scale.set(Q,K,me),Be.castShadow=Be.receiveShadow=!0,p.add(Be),Be}let B=(p,w,T,D,I,H,Q,K)=>S(p,h,w,T,D,I,H,Q,K),R=(p,w,T,D,I,H,Q=H,K=H)=>S(p,c,w,T,D,I,H,Q,K),N=(p,w,T,D,I,H,Q)=>S(p,d,w,T,D,I,H,Q,H),U=(p,w,T,D,I,H,Q,K)=>S(p,f,w,T,D,I,H,Q,K),W=[];function j(p){p.updateMatrixWorld(!0);let w=new Map;p.traverse(T=>{T.isMesh&&(w.has(T.geometry)||w.set(T.geometry,[]),w.get(T.geometry).push(T))}),p.clear();for(let[T,D]of w){let I=new Fh(T,new pa({roughness:.9}),D.length);D.forEach((H,Q)=>{I.setMatrixAt(Q,H.matrixWorld),I.setColorAt(Q,H.material.color)}),p===o&&(I.userData.zones=D.map(H=>{let{x:Q,y:K,z:me}=H.position;return K<.04?-1:me<-2.25&&Math.abs(Q)<4.65?1:Q>1&&Q<4.65&&me>=-2.3&&me<2.1?2:Q>-4.5&&Q<.05&&me>=1.94&&me<5.35?0:-1}),I.userData.zones.some(H=>H>=0)&&W.push(I)),I.castShadow=I.receiveShadow=!0,p.add(I)}}function ee(p){let w=[],T=[];for(let I of p.split(/\r?\n/)){let[H,...Q]=I.split(" "),K=Q.map(Number);if(H==="v"&&w.push([K[0],K[2],-K[1]]),H==="f")for(let me=2;me<K.length;me++)T.push(...w[K[0]-1],...w[K[me-1]-1],...w[K[me]-1])}let D=new tt;return D.setAttribute("position",new Ge(T,3)),D.computeVertexNormals(),D}let $=ee(v5);function he(p,w,T=1.65){N(o,m,p,T/2,w,.064,T),S(o,$,16742722,p,T-.6,w,1,1,1);for(let D of[0,-.59])N(o,m,p,T+D,w,.17,.08);for(let D of[-.18,-.29,-.41])N(o,16761688,p,T+D,w,.257,.025)}let ye=new _0(1,8,5);function De(p,w,T,D){let I=D?[12077414,15168906,16752293,16760257,16766149]:[2117452,3304017,5343063,7973209,10995806];N(o,m,p,T*.3,w,.16,T*.68);let H=Math.abs(p)<6.1&&w>-10;for(let Q=0;Q<12;Q++){let K=Q*2.4,me=Q<7?.91:.44,Ae=p+me*Math.sin(K),Be=T*.63+Q*.109,ue=w+me*Math.cos(K),Xe=Math.floor(Q/4);Q<7&&N(o,x,p+me*.51*Math.sin(K),Be-.51,w+me*.51*Math.cos(K),.077,1.43).rotation.set(.74*Math.cos(K),0,-.74*Math.sin(K)),S(o,ye,I[Xe],Ae,Be,ue,.84,.67,.82);for(let Qe=0;Qe<(H?23:5);Qe++){let ot=Qe*2.399,ut=Qe/(H?23:5),st=.21+.095*Math.sin(Q*8+Qe),Ve=.8*Math.sqrt(1-ut*ut);if(H&&D&&Qe%3===0)for(let bi=0;bi<5;bi++)S(o,ye,16768736,Ae+Ve*Math.sin(ot)+.09*Math.sin(bi*1.256),Be+.69*ut+st*.8,ue+Ve*Math.cos(ot)+.09*Math.cos(bi*1.256),.063,.062,.081);S(o,ye,I[Xe+1+(Qe%3===0?1:0)],Ae+Ve*Math.sin(ot),Be+.69*ut,ue+Ve*Math.cos(ot),st*1.24,st,st*1.16)}}}B(o,10008934,0,-.65,0,60,.6,60),B(o,6339516,0,-.23,11,50,.14,8);for(let p=0;p<90;p++){let w=E()*24-12,T=E()*25-14;Math.abs(w)<6&&T>-10.5||T>6||(p%3===0?De(w,T,2+E()*3,p%2):S(o,u,7513687,w,0,T,1,.75,1))}De(-5.8,-6,3.2,!0),De(5.5,-4.9,3.7,!0),De(-5.8,5.5,3,!0),De(5.4,5,2.5,!1);for(let p=0;p<8;p++)De(-10.5+p*3,-11.52,2.5+.6*Math.cos(p),p%3===0);B(o,x,0,-.32,-1,9.6,.46,16.5);for(let p=0;p<38;p++)B(o,[15115877,15643763,15248233][p%3],0,-.06,-9+p*.431,9.58,.13,.419);for(let p of[-2.2,2.25,6.6])B(o,x,0,.012,p,9.6,.022,.1);for(let p=0;p<12;p++)B(o,g,0,-.09,7.35+p*.35,2.65,.18,.33);for(let p of[-1,1]){let w=p*4.76;for(let T=0;T<11;T++)N(o,x,w,.4,T*1.56-8.7,.108,.94);for(let T of[.24,.72])B(o,x,w,T,-1,.11,.11,16.2);for(let T of[7.1,8.7,10.3])N(o,F,p*1.3,.4,T,.11,1);B(o,F,p*1.3,.76,8.7,.12,.13,3.6)}function qe(p,w,T){B(o,y,p,1.17,w,T,2.34,.11);for(let D=0;D<=T*2;D++)B(o,D%4?g:x,p-T/2+D*.5,1.2,w+.08,D%4?.04:.15,2.4,.1);for(let D=0;D<6;D++)B(o,x,p,.06+D*.455,w+.1,T,.06,.1);B(o,m,p,2.37,w,T+.48,.15,.82);for(let D of[-1,1]){B(o,b,p,2.62,w+D*.29,T+.58,.09,.71).rotation.x=D*.36;for(let I=0;I<=(T+.4)*5;I++){let H=p-T/2-.2+I*.2,Q=2.65+Math.pow(Math.abs((H-p)/(T/2+.2)),9)*.118;N(o,[4608363,5330797,3622753][I%3],H,Q,w+D*.3,.085,.73).rotation.x=D*1.96,D>0&&(N(o,9211286,H,Q-.137,w+.645,.053,.029).rotation.x=1.57)}}N(o,b,p,2.874,w,.129,T+.78).rotation.z=1.57;for(let D of[-1,1])R(o,13342289,p+D*(T/2+.29),2.89,w,.145,.168,.14)}qe(0,-8.65,10),qe(3.15,-2.3,3),qe(-2.9,1.95,3);for(let p of[-4,0,4])he(p,-8.18,2.2);for(let p of[-4.25,4.25])for(let w of[-2.55,2.1,6.65])he(p,w);let re=new pa({color:4703938,roughness:.34}),_e=N(r,re,-.65,.16,-5.44,1,.48);_e.scale.set(3.3,.48,2.37);let Ne=new wo(1,3),Ue=Ne.attributes.position;for(let p=0;p<Ue.count;p++){let w=Ue.getX(p),T=Ue.getY(p),D=Ue.getZ(p),I=1+Math.sin(w*5+D*4)*.061+Math.cos(T*7+w*3)*.043;Ue.setXYZ(p,w*I,Math.tanh(1.6*T)*I,D*I)}Ne.computeVertexNormals();let be=s(r);for(let p=0;p<31;p++){let w=p*6.283/31,T=.43+E()*.16;if(p%3===0)for(let D=0;D<5;D++){let I=-.65+3.38*Math.sin(w)+.154*Math.cos(D),H=-5.44+2.49*Math.cos(w)+.14*Math.sin(D);S(be,ye,[6721623,9086800,11189858][D%3],I,.675+.06*Math.sin(p+D),H,.16,.074,.136)}S(be,Ne,[8486008,10525581,11841438][p%3],-.65+3.28*Math.sin(w),.29,-5.44+2.35*Math.cos(w),T,.38+E()*.23,T).rotation.y=w}j(be);let He=s(r,1.8,0,-5.42);S(He,ee(Y1),16104308,0,0,0,1,1,1);let Ze=new pa({color:4507076,roughness:.27});N(He,Ze,0,.28,0,1.415,.55);for(let[p,w]of[[.18,1.49],[.47,1.565]]){let T=S(He,new a0(w,.032,6,40),m,0,p,0,1,1,1);T.rotation.x=Math.PI/2}let We=s(r);for(let p=0;p<28;p++){let w=p*Math.PI/14,T=B(We,p%2?13074754:14260311,1.52*Math.sin(w),.305,1.52*Math.cos(w),.318,.5,.05);T.rotation.order="YXZ",T.rotation.y=w,T.rotation.x=.22}j(We),He.add(We);for(let p=0;p<6;p++)N(o,8427083,3.6+.15*(p%3),1,-7.25+p*.29,.12,2.2+E()*2);for(let p=0;p<4;p++)B(o,12373381,2.9,.05,-1.53+p*1.02,3.45,.1,.97);N(o,x,2.88,.34,-.1,.46,.58),N(o,11426354,2.88,.68,-.1,1.07,.18);for(let p of[0,1.57,3.14,4.71])U(o,5347461,2.88+1.44*Math.cos(p),.2,-.1+1.44*Math.sin(p),.8,.2,.8);let se=[[2.54,.59],[3.31,-.74]].map(([p,w])=>{let T=s(r,p,.93,w);return N(T,y,0,0,0,.14,.236),N(T,8758362,0,.119,0,.116,.02),N(T,M,0,-.065,0,.142,.023),N(o,15183720,p,.79,w,.204,.035),{cup:T,x:p,z:w}});U(o,x,-1.99,.55,4.27,3.82,1.18,1.03);for(let p=0;p<18;p++)B(o,g,-3.71+p*.2,.55,4.79,.156,.96,.04);U(o,16761212,-1.99,1.19,4.27,4.05,.2,1.22),B(o,b,-2,1.3,4.42,1.06,.025,.99),B(o,b,-2,.83,4.92,1.06,.96,.038);for(let p=0;p<3;p++)R(o,y,-2.19+p*.19,.96+p%2*.07,4.96,.066,.085,.03);R(o,y,-2,.75,4.96,.2,.14,.04);for(let p=0;p<3;p++)U(o,y,-3.36,1.39+p*.16,4.25,.72,.15,.52);for(let p of[-3.85,-.1])he(p,2.55,2.55);for(let p=0;p<80;p++){let w=(p%2?1:-1)*(4.99+E()*3.7),T=E()*16-9;if(S(o,u,[4688232,7316566,10009693][p%3],w,.06,T,.54,.38+E()*.41,.65),p%3===0)for(let D=0;D<4;D++)R(o,D%2?16773053:16293268,w+E()*.39,.62,T+E()*.3,.115)}for(let p=0;p<24;p++){let w=(p%2?1:-1)*(2.15+E()*5),T=7.74+E()*4.6;if(N(o,p%2?5742195:7911010,w,-.124,T,.18+E()*.27,.047),p%3===0)for(let D=0;D<6;D++)R(o,D%2?16760508:16751275,w+.11*Math.cos(D),-.044,T+.11*Math.sin(D),.075,.11,.078)}for(let p=0;p<3;p++){let w=-2.3+p*1.6;for(let T=0;T<3;T++)R(o,16755288,w+T*.15,.43,-6.45+.16*T,.095)}let Se=am({T:Rd,env:o,world:r,shape:S,box:B,oval:R,cyl:N,soft:U,mesh:ee,water:re,group:s,wood:x,oak:g,ivory:y,navy:b,dark:m,mint:M,red:F});B(o,10078066,0,-.24,21.4,30,.46,20);for(let p of[-1,1]){for(let w=0;w<8;w++)De(p*(5.6+E()),12+w*1.8,2.3+E()*1.4,w%3!==1);for(let w=0;w<11;w++){let T=p*(1.55+w*.63);S(o,u,w%2?7706984:10065795,T,.04,11.56,.46,.32,.48)}he(p*1.5,12)}for(let p=0;p<7;p++)De(p*1.75-5,23+E(),2.35,p%2);for(let p of[-1,1])for(let w=0;w<7;w++)De(p*(5.55+.38*Math.sin(w)),26+w*1.85,2.6+.36*Math.cos(w),w%3===0);for(let p=0;p<8;p++)De(-6+p*1.68,39.7,2.2,p%2);j(o);let k=document.createElement("canvas");k.width=k.height=128;let Pe=k.getContext("2d"),Me=Pe.createRadialGradient(64,64,4,64,64,64);Me.addColorStop(0,"rgba(55,25,39,.50)"),Me.addColorStop(.56,"rgba(65,30,28,.27)"),Me.addColorStop(1,"rgba(55,16,14,0)"),Pe.fillStyle=Me,Pe.fillRect(0,0,128,128);let we=new Ai({map:new np(k),transparent:!0,depthWrite:!1}),ve=new R0;for(let[p,w,T,D,I]of[[-2,.02,4.25,5.9,2.55],[2.9,.11,-.1,3.6,3.6],[-.65,.019,-5.44,9.8,7.45],[-3,.019,-.45,3.5,1.8],[-3,.018,1.9,4.3,1.3],[0,.017,-8.45,14,2.5]]){let H=S(r,ve,we,p,w,T,D,I,1);H.rotation.x=-Math.PI/2,H.castShadow=!1}let Ye=Array.from({length:5},(p,w)=>{let T=s(r);R(T,y,0,0,0,.1,.035,.31),R(T,F,0,.023,.1,.096,.02,.105);for(let D of[-1,1])R(T,16680254,D*.068,0,-.33,.058,.024,.126).rotation.y=-D*.62;return T}),Ee=s(r);for(let p of[-2.6,1.2])N(Ee,x,p,.56,-2.68,.095,1.15);B(Ee,x,-.7,.83,-2.68,3.85,.125,.16);for(let p of[-2,-1.36,-.72,-.08,.56])B(Ee,b,p,.52,-2.68,.6,.72,.13);let Oe=new Ai({color:6306085,transparent:!0,opacity:.21,depthWrite:!1}),z=ee(Z1);function A(p){let w=[11122117,16775930,16236672,16775405,16774364,4540774,16421938],T=w[p],D=s(r),I=s(D),H=s(I,0,1.22,.055),Q=[15182640,15173269,9218891,7568056,11634880,9662627,b][p],K=S(D,ve,we,0,.035,0,1.74,1.44,1);K.rotation.x=-Math.PI/2,K.castShadow=!1,R(I,Q,0,.58,0,.52,.56,.45);let me=[],Ae=[],Be=[];R(H,T,0,0,0,.72,.61,.62),R(H,16774885,0,-.092,.456,.43,.29,.19);for(let ue of[-1,1]){let Xe=p===4?6637380:p===3?ue<0?16027714:4407385:T;S(H,z,Xe,ue*.425,.44,0,ue,1,1),S(H,z,L,ue*.435,.455,.095,.62*ue,.68,.68),Be.push(R(H,C,ue*.277,.102,.568,.054,.072,.04)),R(H,L,ue*.4,-.018,.526,.104,.055,.032),me.push(R(D,T,ue*.21,.153,.085,.176,.153,.227)),Ae.push(R(I,T,ue*.463,.63,.185,.154,.248,.158)),B(I,y,ue*.1,.785,.427,.091,.415,.055).rotation.z=-ue*.6}for(let ue of[-1,1]){p===4&&R(H,9069143,ue*.28,.132,.493,.216,.179,.09),p===3&&R(H,ue<0?15238978:4736339,ue*.36,.28,.36,.22,.208,.126);{for(let Qe=0;Qe<2;Qe++)R(H,8341817,ue*.51,-.09+Qe*.097,.463,.13,.013,.018).rotation.y=ue*.66;if([0,2,5,6].includes(p))for(let Qe=0;Qe<2;Qe++)R(H,p===6?13133350:7692661,ue*.62,.19+Qe*.097,.183,.094,.034,.143).rotation.y=-ue*.52}let Xe=Be[ue===1?1:0];R(Xe,16777198,-.23,.33,.87,.28,.23,.22),R(I,y,ue*.18,.435,.407,.046)}if(R(I,p===6?12931121:15114346,0,.505,0,.54,.068,.479),p===0&&(R(H,b,0,.56,0,.431,.143,.425),R(H,4610681,0,.493,.37,.363,.049,.23),R(H,16761929,0,.592,.417,.066),B(I,11880754,0,.505,.478,.31,.218,.056)),p===1)for(let ue of[-1,1])R(H,15688589,.36+.1*ue,.48,.35,.14,.1,.089).rotation.z=ue*.5;if(p===3&&(R(H,4553879,0,.595,0,.37,.15,.35),R(H,b,0,.76,0,.05)),p===4)for(let ue=0;ue<5;ue++)R(H,15894701,.34+.11*Math.cos(ue*1.257),.46+.11*Math.sin(ue*1.257),.35,.082);if(p===5){for(let ue of[-1,1])S(H,new a0(.15,.019,6,20),16766852,ue*.263,.097,.625,1,1,1);B(H,16766852,0,.104,.638,.22,.026,.025)}{let ue=s(I,-.19,.37,-.27);for(let Xe=0;Xe<10;Xe++)R(ue,p===6&&Xe%4<2?11819049:Xe===9?y:T,-Math.sin(Xe*.31)*.43,Xe*.072,-.17-Xe*.06,.152);I.userData.tail=ue}R(H,C,0,.018,.646,.069,.045,.038);for(let ue of[-1,1])S(H,new a0(.058,.014,6,10,Math.PI),C,ue*.057,-.046,.649,1,1,1).rotation.z=Math.PI;if(p===6){for(let ue=-1;ue<=1;ue++)R(H,12409381,ue*.2,.395,.417,.057,.18,.077).rotation.x=-.58;R(H,b,0,.374,0,.61,.11,.535);for(let ue of[-1,1])R(H,b,-.56,.475,ue*.09,.17,.083,.145).rotation.z=ue*.55}return p===2&&(R(H,16757795,0,.69,0,.224),R(H,M,.126,.9,0,.135,.048,.07)),{root:D,head:H,feet:me,arms:Ae,torso:I,eyes:Be,shadow:K}}let Z=A(6);Z.root.position.set(-2,.47,3.25),Z.root.scale.setScalar(1.22);let ae=[0,1,2,3,4,5].map(A),pe=new Zh(.96,1,42),v=[],Y=[],X=[];for(let p=0;p<7;p++){let w=S(r,pe,new Ai({color:14942202,transparent:!0}),-2.6+p%4*1.16,.42,-6.2+Math.floor(p/4)*1.5,1,1,1);w.rotation.x=-Math.PI/2,w.castShadow=!1,v.push(w)}for(let p=0;p<16;p++){let w=R(r,new Ai({color:16777215,transparent:!0,depthWrite:!1}),0,0,0,.3);w.castShadow=!1,Y.push(w)}for(let p=0;p<46;p++){let w=R(r,16756162,0,0,0,.077,.026,.045);w.castShadow=!1,X.push(w)}let J=[];for(let p=0;p<12;p++){let w=s(r);switch(p){case 0:N(w,x,0,.034,0,.23,.075),R(w,16168242,0,.145,0,.19,.146,.19),N(w,m,0,.278,0,.053,.07);break;case 1:for(let T of[-1,1])for(let D of[-1,1])B(w,m,T*.47,.39,D*.24,.075,.8,.075);for(let T of[.12,.68])B(w,g,0,T,0,1.14,.096,.62);for(let T=0;T<2;T++){U(w,T?11094582:5732469,0,.38+T*.59,0,.87,.37,.46);for(let D of[-1,1])B(w,15117920,D*.277,.38+T*.59,0,.08,.383,.476);U(w,m,0,.62+T*.59,0,.32,.13,.09)}break;case 2:for(let T of[.09,1.29])U(w,m,0,T,0,.6,.15,.6);U(w,16760933,0,.68,0,.47,1.09,.47);for(let T of[-1,1])for(let D of[-1,1])B(w,x,.226*T,.66,.226*D,.048,1.24,.048);for(let T of[.36,1])B(w,x,0,T,0,.505,.044,.505);break;case 3:B(w,g,0,.57,0,2.78,.077,.07);for(let T=-2;T<=2;T++){U(w,b,T*.516,0,0,.484,1.06,.077);for(let D of[-.43,.44])B(w,y,T*.516,D,.042,.476,.027,.02);for(let D=0;D<5;D++)R(w,T%2?L:y,T*.516+.08*Math.sin(D*1.256),.08*Math.cos(D*1.256),.05,.055,.062,.021)}break;case 4:for(let T of[-1,1])N(w,7504705,T*.21,.65,0,.089,1.4);N(w,10005325,0,1.26,.29,.148,1.06).rotation.x=1.78,N(w,4561818,0,.67,.89,.076,1.03);break;case 5:S(w,ee(Cd),14917978,0,0,0,1.24,1.24,1.24);for(let T of[.14,.5])N(w,m,0,T,0,.358+T*.15,.04);U(w,y,0,.63,0,.46,.145,.79);break;case 6:S(w,ee(Ed),9800312,0,0,0,1,1,1),B(w,16763748,0,1.115,0,.44,.45,.44),S(w,ee(Ad),6446426,0,1.34,0,1,1,1);break;case 7:for(let T=0;T<15;T++)N(w,10396503,T*.183-1.26,.53,0,.092,1.15+.16*Math.cos(T));for(let T of[.25,.82])B(w,x,0,T,.12,2.82,.089,.08);break;case 8:for(let T of[-1,0,1])U(w,T===0?15835244:M,0,.18+T*.097,0,.74,.124,.76).rotation.y=T*.14;break;case 9:for(let T of[.07,.61,1.14])B(w,x,0,T,0,1.31,.088,.55);for(let T of[-.582,.582])B(w,g,T,.58,0,.095,1.18,.52);for(let T of[-.35,0,.35])N(w,T===0?M:y,T,.846,0,.143,.358),N(w,m,T,1.04,0,.15,.053),U(w,13076046,T,.35,0,.33,.405,.5),R(w,16764259,T,.35,.267,.038);break;case 10:S(w,ee(Td),b,0,0,0,1.22,1.8,1.22);for(let T=-2;T<=2;T++){N(w,M,T*.09,.94,0,.025,.85).rotation.z=-T*.24;for(let D=0;D<5;D++)R(w,T%2?y:L,T*.28+Math.sin(1.26*D)*.111,1.26-.046*T*T+.099*Math.cos(1.26*D),T%2*.12,.098)}break;case 11:for(let T=-1;T<=1;T++){let D=s(w,T*.6,0,0);D.rotation.y=T*.38,B(D,x,0,.77,0,.63,1.54,.085),B(D,y,0,.77,.047,.545,1.44,.02);for(let I=0;I<5;I++)R(D,15305083,.11*Math.sin(I*1.257),.87+.115*Math.cos(I*1.257),.064,.071,.083,.023)}}j(w),w.position.set([-.64,-3.32,-4.34,-2.89,.34,3.35,-3.38,2.21,1.58,4.25,4.26,1.16][p],[1.311,.03,.03,1.69,.03,.03,.03,.03,.12,.12,.12,.12][p],[4.29,5.65,4.68,2.19,-7.88,-3.23,-6.88,-7.9,1.48,1.12,-1.55,-1.23][p]),[9,11].includes(p)&&(w.rotation.y=p===9?-1.57:1.57),J.push(w)}let ne=s(r),te=s(r),le=s(r),oe=ee(rm),[Te,xe,Le,Fe]=Array.from({length:4},()=>s(r));J.push(Te,xe,Le,Fe);for(let p=0;p<16;p++){let w=-4.8+p*.58;S(ne,u,p%2?15652270:14925463,.42*Math.sin(p*.5),.034,w,.61,.083,.38).rotation.y=E()*.6}for(let p of[-1,1]){for(let T=0;T<=8;T++){let D=T-4;N(ne,x,4.15*p,.38,D,.084,.8),N(ne,y,4.15*p,.8,D,.087,.05);for(let I of[.24,.63])B(ne,g,4.15*p,I,D,.1,.1,1);for(let I=0;I<4;I++)R(ne,6460743,p*(3.99-E()*.42),.16,D+E()*.39,.26,.22,.22)}let w=1.54*p;for(let[T,D,I]of[[.12,.34,.24],[.49,.15,.56],[.81,.34,.13],[1.1,.23,.47]])N(Te,T===1.1?16764773:7500653,w,T,-3,D,I);for(let T of[-1,1])for(let D of[-1,1])B(Te,b,w+.18*T,1.1,-3+.18*D,.055,.46,.055);S(Te,oe,b,w,1.32,-3,.32,.32,.32),R(Te,14330957,w,1.68,-3,.09);for(let T=0;T<4;T++){let D=-1.86+T*.95;U(te,x,2.35*p,.17,D,2,.32,.98),U(te,8432969,2.35*p,.33,D,1.9,.17,.9);for(let I=0;I<7;I++){let H=2.35*p+(I%4-1.5)*.43,Q=D+(I<4?-.21:.2),K=.48+E()*.2;R(te,M,H,K-.14,Q,.23,.18,.2);for(let me=0;me<5;me++)R(te,[16743313,16761810,16773099,15964241][(T+(p>0?1:0))%4],H+.11*Math.cos(me*1.257),K,Q+.11*Math.sin(me*1.257),.097,.078,.097);R(te,16764490,H,K+.055,Q,.07)}}for(let T of[-2.4,1.6])for(let D of[1.25,3.36])N(le,x,p*D,.43,T,.09,.86);for(let T of[-2.4,1.6])U(le,g,2.3*p,.57,T,2.43,.24,.09);for(let T of[1.25,3.36])B(le,g,p*T,.6,-.4,.1,.08,4);U(le,13345908,p*2.33,.03,-.4,2,.08,3.92);for(let T=0;T<6;T++)U(le,T%2?x:g,p*2.31,.15+.19*Math.floor(T/3),-.5+T%3*.34,1.54,.18,.31);N(Le,F,1.08*p,1.3,-1.52,.114,2.6),N(Le,b,1.08*p,.21,-1.52,.155,.42),S(Le,$,16737097,.79*p,1.52,-1.52,.73,.8,.73),N(Le,m,.79*p,2.02,-1.52,.04,.25);for(let T of[2.6,3.2])B(xe,x,-2.27+p*.93,.32,T,.15,.6,.17);for(let T of[-.76,.76])N(Fe,F,2.23+p*.76,1.45,3+T,.094,2.38)}for(let p=0;p<5;p++)U(xe,g,-2.27,.63,2.48+p*.2,2.44,.15,.19);U(xe,F,-2.7,.75,2.92,.92,.16,.74),N(xe,y,-1.6,.82,3,.14,.23),N(xe,M,-1.6,.94,3,.113,.02);for(let p of[2.14,2.58])U(Le,F,0,p,-1.52,3.1,.19,.25);U(Le,b,0,2.75,-1.52,3.34,.18,.42);for(let p=0;p<24;p++)R(Le,p%3?L:15296650,-1.45+p*.123,2.74+E()*.22,-1.34,.16);N(Fe,x,2.23,.2,3,1.31,.38),N(Fe,g,2.23,.42,3,1.35,.1),S(Fe,oe,F,2.23,2.42,3,1.17,1,1.17),S(Fe,oe,b,2.23,2.53,3,1.19,1,1.19);let rt=[[.1,3.49],[.25,3.37],[.62,3.06],[1.06,2.83],[1.47,2.72],[1.76,2.69]];for(let p=0;p<8;p++){let w=p*Math.PI/4,T=Math.cos(w),D=Math.sin(w);for(let I=1;I<rt.length;I++){let[H,Q]=rt[I-1],[K,me]=rt[I];N(Fe,5529211,2.23+T*(H+K)/2,(Q+me)/2+.015,3+D*(H+K)/2,.044,Math.hypot(K-H,me-Q)+.025).quaternion.setFromUnitVectors(new O(0,1,0),new O(T*(K-H),me-Q,D*(K-H)).normalize())}R(Fe,13212243,2.23+T*1.75,2.7,3+D*1.75,.063),p%2&&(S(Fe,$,16744529,2.23+T*1.44,1.91,3+D*1.44,.67,.77,.67),N(Fe,m,2.23+T*1.44,2.42,3+D*1.44,.035,.24))}N(Fe,14064443,2.23,3.48,3,.2,.11),R(Fe,16762198,2.23,3.61,3,.144,.2,.144);for(let p of[ne,te,le,Te,xe,Le,Fe])j(p),p.position.z=16.5;let V=J1({world:r,group:s,batch:j,mesh:ee,shape:S,soft:U,box:B,cyl:N,oval:R,tree:De,lantern:$,pet:A,pose:Gi,props:J}),ge=ae[4];ge.root.position.set(-.38,.04,16.98);let ie=0,ce=0,Re=-5;r.add(n.target);let de,it=.28,ct=.28,bt=1,nt=1,Gt=0,si=0,Mi=null,Ci=0;function La(){let p=e.clientWidth,w=e.clientHeight;if(!p||!w)return;t.setSize(p,w,!1);let T=Math.max(5.83,9.2*p/w);Object.assign(a,{left:-T,right:T,top:T*w/p,bottom:-T*w/p}),a.updateProjectionMatrix()}new ResizeObserver(La).observe(e);let Tn=new x1,Mr=new Map;function Qt(p,w){p.traverse(T=>{T.isMesh&&(T.userData.zone=w,W.push(T))})}Qt(V.closed,4),Qt(V.kitchen,4),Qt(le,3),Qt(te,3),Qt(_e,1),Qt(be,1),Qt(He,5),Qt(Z.root,0),Qt(Ee,1),J.forEach((p,w)=>Qt(p,Math.floor(w/4)));let Pa=[[-.95,1.45,-6.3],[3.12,2.85,-2.25],[-2.1,3.68,3.6],[2.86,.1,5.2]],ir=p=>new O(...p).project(a);i.onpointerdown=p=>{Mi=[p.clientX,p.clientY,ct],i.setPointerCapture(p.pointerId)},i.onpointermove=p=>{Mi&&(ct=Math.max(-.42,Math.min(.42,Mi[2]+(Mi[0]-p.clientX)*.005)))},i.onpointercancel=()=>Mi=null,i.onpointerup=p=>{if(Mi&&Math.hypot(p.clientX-Mi[0],p.clientY-Mi[1])<9){Ci=Gt;let w=i.getBoundingClientRect();Tn.setFromCamera(new fe(2*(p.clientX-w.left)/w.width-1,1-2*(p.clientY-w.top)/w.height),a);for(let T of Tn.intersectObjects(W,!1)){let D=T.object;if(!D.parent.visible||!D.visible||D.parent===We&&!He.visible)continue;let I=D.userData.zone??D.userData.zones?.[T.instanceId];if((I===1||I===5)&&de.area){e.querySelector('[data-key="pool:'+(I===5?1:0)+'"]')?.click();break}if(I>=0){e.querySelector('[data-key="upgrade:'+I+'"]')?.click();break}}}Mi=null};let F0=im();function Gi(p,w,T=0,D=w*6.5,I=0){let H=1-T;p.torso.userData.tail&&(p.torso.userData.tail.visible=I<.5,p.torso.userData.tail.rotation.y=.49*Math.sin(w*1.46)),p.head.rotation.x=-.48+Math.sin(w*1.53)*.045,p.head.rotation.z=.049*Math.sin(w*1.15),p.head.rotation.y=H*.15*Math.sin(w*.75),p.torso.position.y=T*Math.abs(Math.sin(D))*.074+H*Math.sin(w*2)*.021-.135*I,p.eyes.forEach(Q=>Q.scale.y=w%4.27<.14?.009:.072),p.feet.forEach((Q,K)=>{let me=D+K*Math.PI;Q.position.y=.16+T*Math.max(0,Math.sin(me))*.135,Q.position.z=.085+T*Math.cos(me)*.17+.18*I,p.arms[K].rotation.x=T*Math.sin(me)*.55-.36*I})}function En(p,w,{cup:T,x:D,z:I}){let H=w%12.8,Q=Nr(H/.84)*Nr((3.6-H)/.83),K=Nr(H/.52)*Nr((3.6-H)/.52),me=p.root.rotation.y;T.position.set(D+(p.root.position.x+.71*Math.sin(me)-D)*K,.93+.25*Q+.075*Math.sin(Math.PI*K),I+(p.root.position.z+.71*Math.cos(me)-I)*K),T.rotation.x=.21*Q*Math.cos(me),T.rotation.z=-.21*Q*Math.sin(me),p.arms.forEach((Ae,Be)=>{let ue=Be?1:-1;Ae.position.set(ue*(.463-.22*K),.63+.26*Q,.185+.39*K),Ae.rotation.x-=Q*.68}),p.head.rotation.x+=.16*Q,Q>.94&&p.eyes.forEach(Ae=>Ae.scale.y=.012)}function Yo(p){let[w,T,D,I,H,Q]=ae,K=F0(p,de.area);if(w.root.position.set(K.x,K.height,K.z),w.root.rotation.y=K.yaw,Gi(w,p,K.move,K.footfall,K.sit),En(w,K.stop==="tea"&&K.rest>2&&K.rest<30?K.rest-2:0,se[0]),K.stop==="desk"){let Ae=Math.sin(Math.PI*Math.min(1,K.rest/3.5));w.head.rotation.x+=Ae*.32,w.arms[1].rotation.x=-Ae*(1.13+.23*Math.sin(p*5))}K.stop==="bridge"&&(w.head.rotation.x-=.25+.14*Math.sin(p*1.36));let me=de.tub&&(de.soup===1&&de.tub.soup!==1||de.tub.soup===2&&de.soup!==2);for(let[Ae,Be,ue,Xe,Qe]of[[T,.54,-4.94,-.12,p+1.8],[D,-1.91,-5.42,.66,p+4.1]]){if(Ae.root.visible=de.area>=1,!Ae.root.visible)continue;Ae.shadow.visible=!1;let ot=!!de.tub&&(me?Ae===D:Ae===T);Ae.root.position.set(de.tub?ot?1.69:-2.12:Be,(ot?-.42:-.57)+.038*Math.sin(Qe*1.37),de.tub?-5.45:ue);let ut=e.querySelector('[data-wish="'+(Ae===T?1:2)+'"]');if(ut){let st=ir([Ae.root.position.x+(de.tub?ot?-.95:-.98:Ae===T?.88:-.94),1.87,Ae.root.position.z]);ut.style.left=(1+st.x)*50+"%",ut.style.top=(1-st.y)*50+"%"}Ae.root.rotation.y=Xe+.16*Math.sin(Qe*.49),Gi(Ae,Qe),Qe%13<3.2&&Ae.eyes.forEach(st=>st.scale.y=.011)}I.root.visible=de.area>=2,I.root.visible||En(I,0,se[1]),I.root.visible&&(I.root.position.set(2.88,.31,-1.51),I.root.rotation.y=.07+.1*Math.sin(p*.44),Gi(I,p+1.18,0,0,1),En(I,p+1.24,se[1])),H.root.visible=de.area>=3,H.root.visible&&(Gi(H,p+2.8),H.root.rotation.y=-.89+.48*Math.sin(p*.41),H.head.rotation.x-=.27*Math.max(0,Math.sin(p*.74))),Q.root.visible=de.area>=3&&de.decor[3]>=2,Q.root.visible&&(Q.root.position.set(-2.7,.84,19.48),Q.root.rotation.y=.42+.12*Math.sin(p*.5),Gi(Q,p+3,0,0,1),p%16>6&&(Q.eyes.forEach(Ae=>Ae.scale.y=.01),Q.head.rotation.z+=.17))}function Zo(p){if(e.hidden||!de||document.hidden||p-si<32)return;Gt+=Math.min(.08,(p-si)/1e3),si=p;let w=Gt;Se(w);for(let[H,Q]of Mr){let K=Math.min(1,(w-Q)/.55);H.scale.setScalar(1+2.7*Math.pow(K-1,3)+1.7*Math.pow(K-1,2)),K===1&&Mr.delete(H)}it+=(ct-it)*.13,nt+=(bt-nt)*.15,a.zoom=nt,a.updateProjectionMatrix(),ie+=(ce-ie)*.15,n.position.z=5+ie,n.target.position.z=ie,a.position.set(Math.sin(it)*16,22,Math.cos(it)*16+.4+ie),a.lookAt(0,0,.4+ie),a.updateMatrixWorld(),Gi(Z,w),Z.root.rotation.y=.48+Math.sin(w)*.25,Z.arms[1].rotation.x=-.34-Math.max(0,Math.sin(w*.53))**6*(.93+.43*Math.sin(6*w)),Z.root.position.y=.55+Math.max(0,1-(w-Ci)*2)*.38*Math.abs(Math.sin((w-Ci)*8));let T=Math.max(0,1-(w-Re)/1.15),D=T*Math.abs(Math.sin((w-Re)*7));Z.root.position.y+=D*.64,Z.head.rotation.z+=.12*Math.sin(w*1.6)+D*.3,Z.arms[0].rotation.x=-.3-T*1.8,T>.22&&Z.eyes.forEach(H=>H.scale.y=.012),ge.root.position.y=.04+D*.52,Yo(w),V.frame(w,de);for(let H of[0,3,4,5]){let Q=e.querySelector('[data-wish="'+H+'"]');if(!Q)continue;let{x:K,y:me,z:Ae}=ae[H].root.position,Be=ir([K+(H===0?1.01:-.95),me+2.19,Ae]),ue=(1+Be.x)*50,Xe=(1-Be.y)*50;Q.hidden=!ae[H].root.visible||Xe<13||Xe>81||ue<7||ue>94,Q.style.left=ue+"%",Q.style.top=Xe+"%"}Ye.forEach((H,Q)=>{let K=w*.34+Q*1.27;H.position.set(4.5*Math.sin(K),-.117,8.89+Math.cos(K)*1.22),H.rotation.y=Math.atan2(4.5*Math.cos(K),-1.22*Math.sin(K))+Math.sin(9*w+Q)*.12}),v.forEach((H,Q)=>{let K=(w*.46+Q*.38)%1,me=de.tub&&Q%4>=2;H.position.x=de.tub?(me?1.28:-2.87)+Q%2*1.07:-2.6+Q%4*1.16,H.position.y=me?.57:.42,H.scale.setScalar(.14+(de.tub?.42:.79)*K),H.material.opacity=(1-K)*.78}),Y.forEach((H,Q)=>{let K=(w*.33+Q*.38)%1;H.position.set(-3+Q%5+.44*Math.sin(Q+K*4),.51+K*2,-6.37+Q%3),H.scale.set(.23+K*.55,.11+.35*K,.32),H.material.opacity=.073*Math.sin(K*Math.PI)}),X.forEach((H,Q)=>{H.position.set(-7+14*((Q*.618+w*.017)%1),9-(w*.66+Q*2.1)%9,ie-10+Q%21+Math.sin(Q+w)),H.rotation.set(w+Q,w*2+Q,Q)});let I=e.querySelector(".woodMarker");if(I){let H=ir([1.96,1.93,-6.8]);I.style.left=(1+H.x)*50+"%",I.style.top=(1-H.y)*50+"%"}e.querySelectorAll(".pin").forEach((H,Q)=>{let K=ir(Pa[Q]);H.style.left=Math.round(e.clientWidth*Math.max(.16,Math.min(.84,(1+K.x)*.5)))+"px",H.style.top=Math.round(e.clientHeight*Math.max(.15,(1-K.y)*.5))+"px"}),t.render(r,a)}return t.setAnimationLoop(Zo),{cheer(){Re=Gt},update(p,w){let T=w===4?30.6:w?16.1:0;ce!==T&&(bt=1,ct=w===4?.12:.28),ce=T,V.closed.visible=p.area<4,V.kitchen.visible=!V.closed.visible,de?.area===3&&p.area===4&&Mr.set(V.kitchen,Gt),le.visible=p.area<3,te.visible=!le.visible,de?.area===2&&p.area===3&&Mr.set(te,Gt),de&&de.done===p.done&&p.coins<de.coins&&p.decor.forEach((Q,K)=>{Q===de.decor[K]+1&&Mr.set(J[K*4+Q-1],Gt)});let D=[4442563,16752300,16240226,9685365],I=p.tub?.61:1,H=.92+p.decor[1]*.02;be.scale.set(I,1,H),be.position.set(p.tub?-2.1+.65*I:0,0,-5.44*(1-H)),_e.position.x=p.tub?-2.1:-.65,_e.scale.set(3.3*I,.48,2.37*H),Pa[1]=p.tub?[3.56,.75,1.85]:[3.12,2.85,-2.25],Pa[0]=p.area?[p.tub?-2.18:-.95,1.9,-7.18]:[-.95,1.45,-6.3],He.visible=!!p.tub,p.tub&&(He.scale.set(.89+.035*p.tub.level,1,1+.055*p.tub.level),Ze.color.set(D[p.tub.soup])),de=p,Ee.visible=!p.area,re.color.set(D[p.soup]),J.forEach((Q,K)=>Q.visible=p.decor[Math.floor(K/4)]>K%4),La()},rotate(){ct=ct>.1?-.36:ct<-.1?0:.36},zoom(){bt=bt===1?1.36:1}}}function b1(e){let t=[...Object.values(e.lines),e.garden,...e.kitchen],i=Object.keys(e.guests),r=[0,8,16,24,72,88,96],a=[32,33,34,35,80,84,85],n=[];t.forEach((v,Y)=>{n[a[Y]]=v.name,v.items.forEach((X,J)=>n[r[Y]+J]=X)});let s=v=>r.indexOf(v-v%8),o=v=>a[s(v)],l=v=>a.includes(v),h=(v,Y)=>v.ranks?.[Y]??1,c=(v,Y)=>l(v.cells[Y])?v.machineLevels?.[Y]??h(v,a.indexOf(v.cells[Y])):0,u=(v,Y,X=h(v,Y))=>Math.round(t[Y].bonus*100)+5*(X-1),d=[[0,2,0,"\u96E8\u5929\u7684\u90AE\u8DEF","\u521A\u9001\u5B8C\u5C71\u91CC\u7684\u4FE1\uFF0C\u60F3\u501F\u4E00\u53E0\u5E72\u6BDB\u5DFE\u3002",[2]],[1,4,1,"\u8336\u9999\u8BD5\u5473","\u65B0\u505A\u7684\u70B9\u5FC3\u5C11\u4E00\u5473\u8336\u9999\uFF0C\u80FD\u66FF\u6211\u5907\u597D\u8336\u5417\uFF1F",[18,9]],[2,6,2,"\u679C\u56ED\u5348\u4F11","\u6811\u4E0B\u7684\u5348\u9910\u60F3\u52A0\u4E00\u4EFD\u56E2\u5B50\u548C\u70ED\u8336\u3002",[27,19]],[4,8,3,"\u7A97\u8FB9\u6625\u8272","\u6211\u60F3\u7ED9\u6BCF\u4E2A\u623F\u95F4\u6DFB\u4E00\u675F\u65B0\u5F00\u7684\u6A31\u82B1\u3002",[76,3]],[3,10,4,"\u5199\u751F\u4FBF\u5F53","\u4ECA\u5929\u53BB\u6EAA\u8FB9\u753B\u753B\uFF0C\u60F3\u5E26\u4FBF\u5F53\u548C\u9C9C\u9C7C\u3002",[93,100]],[5,14,4,"\u6708\u4E0B\u8BFB\u4E66\u4F1A","\u5927\u5BB6\u7EA6\u5728\u9732\u53F0\u8BFB\u8BD7\uFF0C\u751C\u54C1\u548C\u8336\u5C31\u62DC\u6258\u4F60\u4E86\u3002",[30,21]]],f=v=>d.map(([Y,X,J,ne,te,le],oe)=>{let Te=De(v)>=X&&v.area>=J;return{who:Y,lv:X,area:J,title:ne,note:te,list:le,open:Te,claimed:!!(v.letters&1<<oe),done:Te&&Pe(v,{list:le})}}),_=v=>Sr({chapters:v.letters}),x=(v,Y)=>new Set(v.seen.filter(X=>s(X)===Y)).size,g=v=>_(v)+r.reduce((Y,X,J)=>{let ne=x(v,J);return Y+ +(ne>=6)+ +(ne===8)},0),m=v=>g(v)-(v.ticketsUsed??0),M=v=>Math.floor((v.done+5)/15),y=v=>v.done?10+15*M(v):1,b=v=>({first:+(v.done>0),chapters:Sr(v),orders:M(v),carry:v.packCarry??0}),F=v=>Object.values(b(v)).reduce((Y,X)=>Y+X,0),C=v=>Math.max(0,F(v)-(v.spentGifts??0));function L(v){if(v.packCarry!==void 0)return;let Y=+(v.done>0)+De(v)-1+v.area+v.decor.reduce((X,J)=>X+Math.floor(J/2),0)+2*(Sr(v)+_(v))+Math.max(0,Math.floor((v.xp-e.xp.at(-1))/300));v.packCarry=Math.max(0,Math.max(Y,v.spentGifts||0)-F(v)),v.ticketsUsed=g(v)}let G=540,E=(v,Y)=>v.cells.reduce((X,J,ne)=>X+(Y===J?2**(c(v,ne)-1):0),0),S=(v,Y=1)=>a.filter(X=>v.cells.includes(X)&&E(v,X)<=16-Y);function B(v,Y,X,J=!1){let ne=S(v,Y||1),te=v.cells.slice(0,63).indexOf(-1);if(Y===0){if(!J&&De(v)<6||!ne.includes(a[X]))return"\u6682\u4E0D\u53EF\u8865\u8D27";if(J&&!m(v))return"\u6CA1\u6709\u81EA\u9009\u5238";if(!J&&v.coins<G)return"\u94F6\u5E01\u4E0D\u8DB3"}else if(![1,2].includes(Y)||C(v)<Y)return"\u793C\u5305\u4E0D\u8DB3";if(te<0)return Y?"\u68CB\u76D8\u5DF2\u6EE1\uFF0C\u793C\u5305\u5DF2\u4FDD\u7559":"\u8BF7\u5148\u817E\u51FA\u4E00\u683C\uFF0C\u672A\u6263\u9664\u8D39\u7528";if(!ne.length)return"\u8BF7\u5148\u5408\u6210\u5DF2\u6709\u53D1\u5C04\u5668\u6216\u6269\u5EFA\u65B0\u533A\u57DF";if(!v.spentGifts&&Y===2)return"\u8BF7\u5148\u6253\u5F00\u89C1\u9762\u793C";let le=Y===0?a[X]:ne[we(v,ne.length)],oe=a.indexOf(le),Te=16-E(v,le),xe;if(!Y)xe=1,J?v.ticketsUsed=(v.ticketsUsed||0)+1:v.coins-=G;else if(!v.spentGifts)xe=1;else{let Le=we(v,100);xe=Y===2?Le<40?2:3:Le<70?1:Le<95?2:3,xe=Math.min(xe,1+Math.floor(Math.log2(Te)))}v.machineLevels??=v.cells.slice(0,63).map((Le,Fe)=>c(v,Fe)),v.cells[te]=le,v.machineLevels[te]=xe,v.spentGifts=(v.spentGifts??0)+Y,v.ranks??=a.map(()=>1),v.ranks[oe]=Math.max(h(v,oe),xe)}let R=v=>v.area>=4?24:20,N=v=>"ABCD".indexOf(v[0])*8+Number(v[1])-1,U=[[1],[9],[3,8],[2,8],[10,0],[1,9]],W=[...U,[2,9],[1,1],[9,9],[2],[10],[0,2],[8,10],[1,8],[0,9]];function j(v,Y,X){let J=new Set(v.orders.map(Ee)),ne=W.filter(te=>Ee({list:te})!==X&&!J.has(Ee({list:te}))&&Ze({list:te})>=4);return{who:Y,list:[...ne[we(v,ne.length)]],cd:0}}let ee=[57,59,61,62],$=e.energyCap;function he(){let v=Array(71).fill(-1);ee.forEach((X,J)=>v[X]=J<2?32+J:-2);for(let[X,J]of[[16,4],[17,3],[19,11],[23,3],[25,12],[26,11],[36,0],[38,8],[44,0],[46,8],[50,0],[52,8]])v[X]=J;return{version:1,packCarry:0,ticketsUsed:0,ranks:a.map(()=>1),gold:5,chapters:0,letters:0,rev:0,stamp:Date.now(),energy:$,partial:0,coins:0,xp:0,done:0,area:0,cells:v,orders:U.map((X,J)=>({who:J,list:[...X],cd:0})),decor:[0,0,0],love:Array(6).fill(0),seen:[0,3,4,8,11,12],free:!1,mute:!1,soup:0,left:0,hours:0,bank:0,elapsed:0,undo:null,seed:Math.floor(Math.random()*2**32)}}let ye=v=>Number.isInteger(v)&&v>=0&&s(v)>=0,De=v=>e.xp.filter(Y=>Y<=v.xp).length;function qe(v,Y){let X=De(v);v.xp+=Y,v.gold+=De(v)-X}let re=[...e.baths,{name:"\u8349\u836F\u6C64",item:"B5"}],_e=[3,1,2,1,2,3],Ne=(v,Y)=>Y?v.tub?.level||0:v.area?1+v.decor[1]:0,Ue=(v,Y)=>30+10*(Ne(v,Y)-1),be=(v,Y)=>!!v.area&&[v.soup,v.tub?.soup].includes(_e[Y]),He=v=>(v.tub?v.tub.level+3:0)+([0,6,14,24,38][v.area]+2*Sr(v)+v.decor.reduce((Y,X)=>Y+X,0)),Ze=v=>v.list.reduce((Y,X)=>Y+2**(X%8),0),We=v=>v.list.some(Y=>Y%8>=6)?v.list.some(Y=>Y%8===7)?2:1:0,se=v=>Ze(v)<=6,Se=v=>e.coinBase+Math.min(Ze(v),32)*e.coinPerUnit+Math.max(0,Ze(v)-32)*2,k=(v,Y)=>v.cells.filter(X=>X===Y).length,Pe=(v,Y)=>Y.list.every((X,J)=>k(v,X)>Y.list.slice(0,J).filter(ne=>X===ne).length);function Me(v,Y=Date.now()){let X=Math.max(0,Math.floor((Y-v.stamp)/1e3));if(X){v.stamp+=X*1e3,v.partial+=X,v.energy=Math.min($,v.energy+Math.floor(v.partial/e.secondsPerEnergy)),v.partial=v.energy===$?0:v.partial%e.secondsPerEnergy,v.left=Math.max(0,v.left-X),v.left||(v.soup=0),v.tub&&(v.tub.left=Math.max(0,v.tub.left-X),v.tub.left||(v.tub.soup=0));for(let J of v.orders)J.cd=Math.max(0,J.cd-X);if(He(v)&&v.hours<8){v.elapsed+=X;let J=Math.min(8-v.hours,Math.floor(v.elapsed/3600));v.bank+=He(v)*J,v.hours+=J,v.elapsed=v.hours===8?0:v.elapsed%3600}}}function we(v,Y){return v.seed=Math.imul(1664525,v.seed)+1013904223>>>0,Math.floor(v.seed/4294967296*Y)}let ve=15;function Ye(v,Y,X){let J=i.map((V,ge)=>ge),ne=J.map(V=>v.orders.filter(ge=>ge.who===V).length),te=Math.min(...ne),le=J.filter(V=>ne[V]===te),oe=X>=0?v.orders[X].who:le[we(v,le.length)],Te=e.maxTier[De(v)-1],xe=N(e.guests[i[oe]].line+"1"),Le=xe<8*(v.area+2)?xe:8*we(v,2+v.area);if(Y==="quick")return{who:oe,list:[Le+we(v,3),8*we(v,Math.min(4,2+v.area))+we(v,2)],cd:0};if(Y==="special"){let V=a.filter(ie=>v.cells.includes(ie)),ge=r[a.indexOf(V[we(v,V.length)])];return{who:oe,list:[ge+6+(De(v)>=14?we(v,2):0),8*we(v,Math.min(4,2+v.area))+we(v,3)],cd:0}}let Fe=Le+Te-1-we(v,Math.min(3,Te)),rt=v.area>=4&&we(v,2)===0?r[5+we(v,2)]+we(v,Math.min(Te,6)):v.area>=3&&we(v,3)===0?72+we(v,Math.min(5,Te)):8*we(v,2+Math.min(2,v.area))+we(v,Math.min(3,Te));return{who:oe,list:[Fe,rt],cd:0}}let Ee=v=>v.list.slice().sort((Y,X)=>Y-X).join(",");function Oe(v,Y=-1,X){if(!v.area||v.done<5){let oe=Y>=0?v.orders[Y].who:i.findIndex((Te,xe)=>!v.orders.some(Le=>Le.who===xe));return j(v,oe<0?we(v,i.length):oe,X)}let J=v.orders.filter((oe,Te)=>Te!==Y),ne=J.some(se)?Y<0&&De(v)>=10&&!J.some(We)&&we(v,3)===0?"special":"standard":"quick",te=new Set(v.orders.map(Ee));X&&te.add(X);let le;for(let oe=0;oe<24;oe++)if(le=Ye(v,ne,Y),!te.has(Ee(le)))return le;for(let oe of[0,1,8,9,2,10,3,11])if(le.list[1]=oe,!te.has(Ee(le)))return le}function z(v){for(;v.orders.length<6;){let Y=U.findIndex((X,J)=>!v.done&&!v.orders.some(ne=>ne.who===J||Ee(ne)===Ee({list:X})));v.orders.push(Y>=0?{who:Y,list:[...U[Y]],cd:0}:Oe(v))}}function A(v,Y){v.seen.includes(Y)||v.seen.push(Y)}let Z=(v,Y)=>Math.abs(v%7-Y%7)+Math.abs(Math.floor(v/7)-Math.floor(Y/7));function ae(v,Y,X,J){let ne=v.cells[X],te=v.cells[J],le=v.orders[X];switch(Y){case"takeKey":return Rc(v,X,J);case"chapter":return Nc(v,X);case"letter":{let oe=f(v)[X];if(!oe?.done||oe.claimed)return"\u6765\u4FE1\u6682\u4E0D\u53EF\u4EA4\u4ED8";for(let Te of oe.list)v.cells[v.cells.indexOf(Te)]=-1;v.letters=(v.letters||0)|1<<X,v.love[oe.who]+=3,v.gold+=2;break}case"redeem":{if(v.area!==4||S(v).length||!C(v))return"\u4ECD\u53EF\u5408\u6210\u53D1\u5C04\u5668\u6216\u6CA1\u6709\u591A\u4F59\u793C\u5305";v.spentGifts=(v.spentGifts||0)+1,v.gold++;break}case"ticket":case"stock":{let oe=B(v,0,X,Y==="ticket");if(oe)return oe;break}case"spawn":{if(!l(ne))return"\u8BF7\u9009\u62E9\u751F\u4EA7\u5668";let oe=v.cells.slice(0,63).map((rt,V)=>V).filter(rt=>v.cells[rt]===-1).sort((rt,V)=>Z(X,rt)-Z(X,V));if(!oe.length)return"\u68CB\u76D8\u5DF2\u6EE1\uFF0C\u5408\u6210\u4E00\u5BF9\u6216\u5B58\u5165\u4ED3\u5E93";if(!v.free&&!v.energy)return"\u4F53\u529B\u4E0D\u8DB3\uFF0C\u53EF\u5728\u8BBE\u7F6E\u5F00\u542F\u60A0\u95F2\u6A21\u5F0F";v.free||v.energy--;let Te=a.indexOf(ne),xe=r[Te],Le=c(v,X),Fe=we(v,100)<u(v,Te,Le)?2:1;for(let rt of oe.slice(0,Fe)){let V=Le>1?we(v,100):100,ge=xe+(V<Math.max(0,Le-3)*4?2:V<(Le-1)*10?1:0);v.cells[rt]=ge,A(v,ge)}break}case"parcel":{let oe=B(v,X);if(oe)return oe;break}case"move":if(te===-2)return"\u8FD9\u4E2A\u4F4D\u7F6E\u5C1A\u672A\u89E3\u9501";if((l(ne)||l(te))&&(X>=63||J>=63))return"\u53D1\u5C04\u5668\u8BF7\u7559\u5728\u68CB\u76D8\u4E0A";if(!(ye(ne)||l(ne))||X===J||!(te===-1||ye(te)||l(te)))return"\u8BF7\u62D6\u5230\u5DF2\u5F00\u653E\u7684\u683C\u5B50";if(l(ne)||l(te))if(ne===te){let oe=c(v,X);if(oe!==c(v,J))return"\u540C\u6B3E\u540C\u7EA7\u624D\u80FD\u5408\u6210";if(oe>=5)return"\u53D1\u5C04\u5668\u5DF2\u6EE1\u7EA7";v.cells[X]=-1,v.machineLevels[X]=0,v.machineLevels[J]=oe+1;let Te=a.indexOf(ne);v.ranks[Te]=Math.max(h(v,Te),oe+1)}else v.machineLevels&&([v.machineLevels[X],v.machineLevels[J]]=[v.machineLevels[J],v.machineLevels[X]]),[v.cells[X],v.cells[J]]=[te,ne];else if(ne===te){if(ne%8===7)return"\u5DF2\u662F\u6700\u9AD8\u9636";v.cells[X]=-1,v.cells[J]++,A(v,ne+1)}else[v.cells[X],v.cells[J]]=[te,ne];break;case"store":{if(l(ne))return"\u53D1\u5C04\u5668\u8BF7\u7559\u5728\u68CB\u76D8\u4E0A";let oe=v.cells.findIndex((Te,xe)=>Te===-1&&(X<63?xe>=63:xe<63));return oe<0?"\u6CA1\u6709\u7A7A\u4F4D\u4E86":ae(v,"move",X,oe)}case"sell":if(!ye(ne))return"\u8BF7\u9009\u62E9\u7269\u54C1";if(v.done<5&&v.cells.slice(0,63).includes(-1))return"\u6559\u5B66\u7ED3\u675F\u540E\u5F00\u653E\u51FA\u552E";v.undo={i:X,a:ne,value:v.done<5?0:1},v.coins+=v.undo.value,v.cells[X]=-1;return;case"undo":{let oe=v.undo;if(!oe||v.coins<oe.value||v.cells[oe.i]!==-1)return"\u65E0\u6CD5\u64A4\u9500";v.cells[oe.i]=oe.a,v.coins-=oe.value;break}case"deliver":if(!le||!Pe(v,le))return"\u6750\u6599\u5C1A\u672A\u96C6\u9F50";for(let oe of le.list)v.cells[v.cells.indexOf(oe)]=-1;v.love[le.who]+=be(v,le.who)?2:1,qe(v,e.xpBase+Ze(le)),v.coins+=Se(le),v.done++,v.gold+=We(le),v.orders.splice(X,1),v.orders.splice(X,0,Oe(v,-1,Ee(le))),z(v);break;case"swap":case"paidSwap":{if(!le||Y==="swap"&&le.cd)return"\u6682\u65F6\u4E0D\u80FD\u6362\u5355";let oe=Y==="paidSwap"&&le.cd?ve:0;if(v.coins<oe)return"\u8FD8\u5DEE "+(oe-v.coins)+" \u94F6\u5E01";v.orders[X]={...Oe(v,X),cd:oe?le.cd:300},v.coins-=oe;return}case"energy":if(v.energy>=$||v.free)return"\u5F53\u524D\u4E0D\u9700\u8981\u8865\u5145\u4F53\u529B";if(v.gold<3)return"\u91D1\u5E01\u4E0D\u8DB3";v.gold-=3,v.energy=Math.min($,v.energy+30),v.energy===$&&(v.partial=0);return;case"space":if(v.cells.length>=63+R(v))return"\u4ED3\u5E93\u5DF2\u6EE1\u7EA7";if(v.gold<6)return"\u91D1\u5E01\u4E0D\u8DB3";v.gold-=6,v.cells.push(-1,-1,-1,-1);return;case"build":{let oe=e.areas[X];if(!oe||v.area+1!==X||v.done<oe.orders)return"\u8BF7\u5148\u5B8C\u6210\u524D\u7F6E\u59D4\u6258";if(!Wr(v,X))return"\u5148\u548C\u5BA2\u4EBA\u4EA4\u8C08\uFF0C\u53D6\u5F97"+Vi[X].item;if(v.coins<oe.price)return"\u94F6\u5E01\u4E0D\u8DB3";if(X>=3){let Te=v.cells.slice(0,63).map((Le,Fe)=>Le===-1?Fe:-1).filter(Le=>Le>=0).reverse(),xe=X===3?[80]:[84,85];if(Te.length<xe.length)return X===3?"\u8BF7\u5148\u5728\u68CB\u76D8\u817E\u51FA\u4E00\u683C\u653E\u82B1\u6D12":"\u8BF7\u5148\u817E\u51FA\u4E24\u683C\u653E\u6599\u7406\u53F0\u548C\u6D77\u9C9C\u7BB1";xe.forEach((Le,Fe)=>{v.cells[Te[Fe]]=Le,v.machineLevels&&(v.machineLevels[Te[Fe]]=1)}),X===4&&v.cells.push(-1,-1,-1,-1),v.decor.push(0)}else v.cells[ee[X+1]]=33+X,v.machineLevels&&(v.machineLevels[ee[X+1]]=1);v.area=X,v.coins-=oe.price,qe(v,15*X),z(v);break}case"buy":{if(X>v.area||v.decor[X]>=4||v.done<5)return"\u8BF7\u5148\u5B8C\u6210\u6559\u5B66\u5E76\u89E3\u9501\u533A\u57DF";let oe=40<<v.decor[X];if(v.coins<oe)return"\u94F6\u5E01\u4E0D\u8DB3";v.coins-=oe,v.decor[X]++,qe(v,5*v.decor[X]);break}case"expandTub":{if(v.area<2||v.tub)return"\u5F00\u653E\u4F11\u606F\u5927\u5385\u540E\u53EF\u589E\u5EFA\u4E00\u5EA7\u6867\u6728\u6C60";if(v.coins<180)return"\u6269\u5EFA\u9700\u8981 180 \u94F6\u5E01";v.coins-=180,v.tub={level:1,soup:0,left:0};break}case"raiseTub":{if(!v.tub||v.tub.level>=5)return"\u6682\u4E0D\u80FD\u5347\u7EA7";let oe=40<<v.tub.level-1;if(v.coins<oe)return"\u94F6\u5E01\u4E0D\u8DB3";v.coins-=oe,v.tub.level++;break}case"bath":{let oe=J??0,Te=oe===1?v.tub:v;if(!v.area||!Te||![0,1].includes(oe)||!Number.isInteger(X)||!re[X])return"\u8BF7\u5148\u5F00\u653E\u6C64\u6C60";if(Te.soup===X)return"\u5DF2\u662F\u5F53\u524D\u6C64\u79CD";if(X){let xe=v.cells.indexOf(N(re[X].item));if(xe<0)return"\u7F3A\u5C11\u5165\u6D74\u6750\u6599";v.cells[xe]=-1}Te.soup=X,Te.left=X?60*Ue(v,oe):0;break}case"claim":if(!v.bank)return"\u6BCF\u6EE1\u4E00\u5C0F\u65F6\u7ED3\u7B97\u4E00\u6B21";v.coins+=v.bank,v.bank=v.hours=0;return;case"free":case"mute":v[Y]=!v[Y];return;default:return"\u64CD\u4F5C\u65E0\u6548"}v.undo=null}function pe(v){let Y=(J,ne=Number.MAX_SAFE_INTEGER,te=0)=>Number.isSafeInteger(J)&&J>=te&&J<=ne,X=(J,ne,te)=>Array.isArray(J)&&J.length===ne&&J.every(le=>Y(le,te));return!!v&&Oc(v)&&Lc(v)&&v.version===1&&v.stamp<=Date.now()+864e5&&Y(v.rev,1e12)&&Y(v.seed,4294967295)&&Y(v.done,1e8)&&Y(v.coins,1e12)&&Y(v.xp,1e12)&&Y(v.bank,624)&&Y(v.gold??v.gems??5,1e9)&&["stamp","rev","coins","xp","done","bank","seed"].every(J=>Y(v[J]))&&Y(v.energy,$)&&Y(v.area,4)&&v.done>=e.areas[v.area].orders&&Y(v.partial,119)&&Y(v.elapsed,3599)&&Y(v.soup,3)&&Y(v.left,4200)&&(v.tub===void 0||v.area>=2&&v.tub&&Y(v.tub.level,5,1)&&Y(v.tub.soup,3)&&Y(v.tub.left,4200)&&!!v.tub.left==!!v.tub.soup)&&Y(v.hours,8)&&X(v.love,6)&&X(v.decor,Math.max(3,v.area+1),4)&&Array.isArray(v.seen)&&v.seen.every(ye)&&Y(v.packCarry??0,1e10)&&Y(v.ticketsUsed??0,g(v))&&(v.ranks===void 0||X(v.ranks,7,5)&&v.ranks.every(J=>J>=1))&&Array.isArray(v.cells)&&[71,75,79,83].includes(v.cells.length-(v.area>=4?4:0))&&(v.machineLevels===void 0?v.spentGifts===void 0&&a.every((J,ne)=>k(v,J)===+(v.area>=[0,0,1,2,3,4,4][ne])):X(v.machineLevels,63,5)&&v.ranks!==void 0&&Y(v.spentGifts,v.packCarry===void 0?1e10:F(v))&&v.machineLevels.every((J,ne)=>l(v.cells[ne])?J>=1:J===0)&&a.every((J,ne)=>v.area<[0,0,1,2,3,4,4][ne]?!k(v,J):E(v,J)<=16&&h(v,ne)===Math.max(...v.machineLevels.map((te,le)=>v.cells[le]===J?te:0))))&&v.cells.every((J,ne)=>ne===61&&v.area<1||ne===62&&v.area<2?J===-2:J===-1||Y(J,31)||v.area>=3&&Y(J,79,72)||v.area>=4&&Y(J,103,88)||ne<63&&l(J))&&Array.isArray(v.orders)&&([1,3,6].includes(v.orders.length)||v.done===3&&!v.area&&!v.orders.length)&&v.orders.every(J=>J&&Y(J.who,5)&&Y(J.cd,300)&&Array.isArray(J.list)&&[1,2].includes(J.list.length)&&J.list.every(ne=>Y(ne,Math.min(31,15+8*v.area))||v.area>=3&&Y(ne,79,72)||v.area>=4&&Y(ne,103,88)))&&(v.undo===null||Y(v.undo.i,v.cells.length-1)&&ye(v.undo.a)&&Y(v.undo.value,1)&&v.cells[v.undo.i]===-1)&&typeof v.free=="boolean"&&typeof v.mute=="boolean"}return{baths:re,preference:_e,happy:be,duration:Ue,tubLevel:Ne,letters:f,sources:b,migrateSupply:L,tickets:m,seriesCount:x,nextGift:y,stockPrice:G,premium:We,quick:se,swapPrice:ve,fill:z,starts:r,machines:a,rank:h,chance:u,levelAt:c,gifts:C,pool:S,family:s,capacity:R,lines:t,items:n,id:N,people:i,fresh:he,level:De,rate:He,reward:Se,count:k,ready:Pe,tick:Me,action:ae,valid:pe,isItem:ye,base:ee,producer:l,source:o}}var sc,oc,S1=e=>new Promise((t,i)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>i(e.error)});async function w1(e){oc=a=>{try{return e(a)}catch{return!1}};let t=indexedDB.open("chubby-inn-pwa",1);t.onupgradeneeded=()=>t.result.createObjectStore("slot"),sc=await S1(t);let i=await S1(sc.transaction("slot").objectStore("slot").getAll()),r=i.filter(oc).sort((a,n)=>n.rev-a.rev);if(i.length&&!r.length)throw Error("\u5B58\u6863\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u539F\u59CB\u6570\u636E\u5DF2\u4FDD\u7559");return r[0]}function lc(e){return new Promise((t,i)=>{let r=sc.transaction("slot","readwrite"),a=r.objectStore("slot"),n=a.getAll();n.onsuccess=()=>{if(n.result.some(s=>oc(s)&&s.rev>=e.rev))return r.abort();a.put(e,e.rev%2)},r.oncomplete=t,r.onabort=()=>i(Error("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u5173\u95ED\u5176\u4ED6\u6E38\u620F\u7A97\u53E3\u540E\u5237\u65B0"))})}var Wt=e=>document.querySelector(e),ht=e=>document.getElementById(e),wn=ht("game"),Et=ht("board"),yr=[],P,q,Ct,Mt=!1,je="",At=-1,gt=0,vt=0,mi=null,Ca=!1,cc=!1,Xo,gi="",T1,fc=e=>'<svg viewBox="0 0 24 24"><path d="'+e+'"/></svg>',U1=fc("M7 10V7a5 5 0 0 1 10 0v3 M5 10h14v11H5z M12 14v3"),x5=fc("M10 2h4l1 3 3 1 3 0 2 4-3 2v2l2 3-3 3-3-1-2 1-1 2H9l-1-3-2-1-3 0-2-4 2-2V9L2 7l3-3 3 1z M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0"),xn=e=>Math.floor(e/60)+":"+String(e%60).padStart(2,"0"),ke=(e,t="")=>'<img draggable="false" class="'+t+'" alt="" src="'+yr[e]+'">',ze=(e,t,i="",r=!1)=>'<button data-key="'+e+'" class="'+i+'" '+(r?"disabled":"")+">"+t+"</button>",Pt=(e,t,i="")=>ze(e,t,"btn wide "+i),ki=(...e)=>'<div class="line">'+e.join("")+"</div>",D1="",Vo="",_n=[],ni=e=>(D1=e,""),vn=0,D0=-1,yn=(e,t=q.rank(P,e))=>ke(Ln(e,t),"machineIcon");async function E1(e,t,i){let r=await(await fetch("./"+e+".pack")).blob(),a=new DataView(await r.slice(0,t*4).arrayBuffer()),n=t*4;for(let s=0;s<t;s++){let o=n+a.getUint32(s*4,!0);if(o>r.size||o===n)throw Error("Incomplete icon pack");yr[i+s]=URL.createObjectURL(r.slice(n,o,"image/webp")),n=o}}var Sn=1,Ra=0,N0=!1,It=0,$i="story",pi=0,N1=()=>[...wr(P),...q.letters(P)].some(e=>e.done&&!e.claimed);function O1(){if(wn.classList.toggle("in-room",Mt),!Mt){ht("head").innerHTML=ze("toggle",fc("M12 5 5 12l7 7 M5 12h15"),"goHome")+ze("wallet",ke(37)+(P.free?"\u60A0\u95F2":P.energy+"/100"),"counter")+ze("bag",ke(33)+"\u4ED3\u5E93","stash"),Wt(".goHome").setAttribute("aria-label","\u8FD4\u56DE\u65C5\u9986");return}ht("head").innerHTML=ze("stats",Jo+'<i style="--progress:'+(q.level(P)===Ct.xp.length?100:(P.xp-Ct.xp[q.level(P)-1])/((Ct.xp[q.level(P)]??P.xp+1)-Ct.xp[q.level(P)-1])*100)+'%"></i><span>'+q.level(P)+"</span>","avatar")+ze("wallet",ke(36)+P.coins,"counter")+ze("wallet",ke(81)+P.gold,"counter gold")+ze("wallet",ke(37)+(P.free?"\u60A0\u95F2":P.energy+"/100"),"counter")+ze("settings",x5,"pill gear"),Wt(".avatar").classList.toggle("gift",N1()),Wt("#head .counter").setAttribute("aria-label","\u732B\u722A\u94F6\u5E01 "+P.coins),Wt("#head .gold").setAttribute("aria-label","\u732B\u722A\u91D1\u5E01 "+P.gold),Wt(".avatar").setAttribute("aria-label","\u5E97\u957F\u624B\u8D26"),Wt(".gear").setAttribute("aria-label","\u8BBE\u7F6E")}var yt=ht("orders"),zi=document.createElement("div");zi.id="orderArrows";zi.innerHTML=ze("backOrders","\u2039")+ze("moreOrders","\u203A");zi.children[0].setAttribute("aria-label","\u4E0A\u4E00\u7EC4\u59D4\u6258");zi.children[1].setAttribute("aria-label","\u4E0B\u4E00\u7EC4\u59D4\u6258");yt.after(zi);function pc(){if(!yt.clientWidth)return;let e=yt.scrollWidth-yt.clientWidth;zi.hidden=e<4||!yt.classList.contains("queue"),zi.children[0].hidden=yt.scrollLeft<3,zi.children[1].hidden=yt.scrollLeft>e-3,zi.style.height=yt.clientHeight+"px";let t=yt.getBoundingClientRect(),i=Array.from(yt.querySelectorAll(".deliver.ok"),r=>r.getBoundingClientRect());zi.children[0].classList.toggle("hasReady",i.some(r=>r.left<t.left-2)),zi.children[1].classList.toggle("hasReady",i.some(r=>r.right>t.right+2))}yt.onscroll=pc;new ResizeObserver(pc).observe(yt);function _5(){let e=yt.scrollLeft;yt.classList.add("queue"),yt.setAttribute("aria-label","\u732B\u54AA\u8BA2\u5355\uFF0C\u5DE6\u53F3\u6ED1\u52A8\u67E5\u770B\u66F4\u591A"),yt.innerHTML=P.orders.map((t,i)=>{let r=q.ready(P,t),a=t.list.map((s,o)=>'<div class="need">'+ke(s)+(q.count(P,s)>t.list.slice(0,o).filter(l=>l===s).length?"<b>\u2713</b>":"")+"</div>").join(""),n=q.premium(t)?'<i class="quality deluxe">'+ke(81)+"+"+q.premium(t)+"</i>":"";return'<div class="card'+(r?" readyOrder":"")+'" role="group" aria-label="'+q.people[t.who]+'\u7684\u59D4\u6258">'+ze("details:"+i,ke(40+t.who)+"<span>"+q.people[t.who].slice(2)+"</span>","guest")+n+ze("details:"+i,"\u21BB","refreshOrder")+ze("details:"+i,a,"needs")+ze((r?"deliver:":"details:")+i,(r?"\u4EA4\u4ED8 ":"")+ke(36)+"+"+q.reward(t),"deliver "+(r?"ok":""))+"</div>"}).join(""),yt.scrollLeft=e,yt.querySelectorAll(".needs").forEach((t,i)=>t.setAttribute("aria-label",P.orders[i].list.map(r=>q.items[r]).join("\u3001"))),yt.querySelectorAll(".refreshOrder").forEach((t,i)=>t.setAttribute("aria-label","\u67E5\u770B\u5E76\u66F4\u6362\u7B2C"+(i+1)+"\u5355")),pc()}function mc(e=[]){for(let t=0;t<63;t++){let i=P.cells[t],r=Et.children[t];if(r||(r=document.createElement("button"),r.dataset.cell=t,r.style.setProperty("--phase",-(t*37%97)/13+"s"),Et.append(r)),r.className="cell"+(i===-1?" blank":"")+(q.producer(i)?" gen":i===-2?" lock":"")+(At===t?" sel":At>=0&&P.cells[At]===i&&i%8!==7?" match":""),P.done<5&&P.orders.length&&!P.orders.some(a=>q.ready(P,a))){let a=P.orders[0].list.find((n,s,o)=>q.count(P,n)<=o.slice(0,s).filter(l=>l===n).length);i===32+Math.floor(a/8)&&!P.cells.slice(0,63).some(n=>n>=0&&n<a&&Math.floor(n/8)===i-32&&q.count(P,n)>=2)&&r.classList.add("guide")}if(e[t]!==i||q.producer(i)){if(q.producer(i)){let a=q.machines.indexOf(i),n=q.levelAt(P,t);r.setAttribute("aria-description",Da(a,n)+" \xB7 "+n+" \u7EA7\uFF0C\u62D6\u52A8\u6362\u4F4D\uFF0C\u540C\u6B3E\u540C\u7EA7\u5408\u6210\uFF0C\u957F\u6309\u67E5\u770B\u8BE6\u60C5")}else r.removeAttribute("aria-description");r.setAttribute("aria-label",i===-2?"\u5F85\u89E3\u9501":i===-1?"\u7A7A\u683C":(q.producer(i)?"\u53D1\u5C04\u5668 \xB7 ":"")+q.items[i]),r.innerHTML=i===-2?U1+(t===61?"\u6E29\u6CC9":"\u5927\u5385"):i<0?"":(q.producer(i)?yn(q.machines.indexOf(i),q.levelAt(P,t)):ke(i))+(q.producer(i)?ke(37,"bolt")+(q.levelAt(P,t)>=1?'<b class="rank">'+q.levelAt(P,t)+"</b>":""):i%8?"<small>"+(i%8+1)+"</small>":""),i>=0&&e.length&&e[t]!==i&&r.classList.add("pop")}}}function B0(){let e="";if(At>=0){let t=P.cells[At];e=ke(t)+'<div class="desc"><strong>'+q.items[t]+"\u3000"+(t%8+1)+"\u7EA7</strong><span>"+(t%8===7?"\u5DF2\u7ECF\u662F\u6700\u9AD8\u7B49\u7EA7":"\u5408\u6210\u540E\u83B7\u5F97"+q.items[t+1])+"</span></div>"+ze("store:"+At,"\u5165\u5E93")+(P.done>=5||!P.cells.slice(0,63).includes(-1)?ze("sell:"+At,P.done<5?"\u6E05\u7406":"\u5356 1 \u94F6"):"")}else if(P.undo)e="\u5DF2\u79FB\u51FA\u68CB\u76D8 "+ze("undo","\u64A4\u9500");else if(P.area<4&&P.done>=Ct.areas[P.area+1].orders&&Wr(P,P.area+1)&&P.coins>=Ct.areas[P.area+1].price){let t=P.area+1;e=ze("construct:"+t,ke(Vi[t].icon)+"\u6269\u5EFA"+Ct.areas[t].name+" \xB7 "+Ct.areas[t].price+" \u94F6\u5E01")}else if(P.orders.some(t=>q.ready(P,t)))e="\u5DE6\u53F3\u6ED1\u52A8\u9009\u8BA2\u5355 \xB7 \u70B9\u7EFF\u8272\u6309\u94AE\u4EA4\u4ED8";else if(!P.cells.slice(0,63).includes(-1))e="\u68CB\u76D8\u5DF2\u6EE1 "+ze("pairs","\u627E\u4E00\u5BF9")+ze("bag","\u6253\u5F00\u4ED3\u5E93");else if(P.done<5){let t=P.orders[0].list.find((r,a,n)=>q.count(P,r)<=n.slice(0,a).filter(s=>s===r).length),i=Math.floor(t/8);e=yn(i)+"\u70B9"+q.items[32+i]+"\uFF0C\u5236\u4F5C"+q.items[t];for(let r=t-1;r>=i*8;r--)if(q.count(P,r)>=2){e=ke(r)+(P.cells.slice(0,63).filter(a=>a===r).length<2?"\u4ECE\u4ED3\u5E93\u53D6\u56DE"+q.items[r]:"\u62D6\u52A8\u4E24\u4EF6"+q.items[r]+"\u5408\u6210"+q.items[r+1]);break}}else e="\u70B9\u6309\u751F\u4EA7 \xB7 \u540C\u6B3E\u540C\u7EA7\u53D1\u5C04\u5668\u62D6\u52A8\u5408\u6210";ht("info").innerHTML=gi||e}for(let e of["pointerdown","touchend","keydown"])document.addEventListener(e,()=>{P&&sl(P.mute)},{passive:!0});function y5(){ht("nav").hidden=!Mt;let e=q.gifts(P),t=q.tickets(P),i=e?"<b>"+e+"</b>":t?'<b class="hasTicket">\u5238</b>':"";ht("nav").innerHTML=Mt?ze("gifts",ke(87)+"<span>\u793C\u5305</span>"+i,"supply")+ze("book",ke(38)+"<span>\u56FE\u9274</span>","side")+ze("toggle",Mc,"startPlay"):"",Mt&&Wt(".supply").setAttribute("aria-label","\u793C\u5305 "+e+" \u5305\uFF0C\u81EA\u9009\u5238 "+t+" \u5F20")}var Wo,hc=!1,Tt=!1,Mn=0,O0=e=>e?q.id(q.baths[e].item):65,jo=e=>e?"\u6867\u6728\u6C60":"\u5CA9\u77F3\u6C60",gc=e=>e?P.tub:P;function A1(e){let t=gc(e);return ze("pool:"+e,ke(O0(t.soup))+"<span>"+jo(e)+" \xB7 "+q.tubLevel(P,e)+"</span>",(e?"woodMarker":"pin")+" springTag")}function C1(){return(Tt?[4,5]:[0,1,2,3]).map(e=>{let t=q.preference[e],i=P.tub&&(P.tub.soup===t||P.soup!==t&&(e===1||e===3))?1:0;return'<button data-wish="'+e+'" data-key="pool:'+i+'" class="wish '+(q.happy(P,e)?"met":"")+'" aria-label="'+q.people[e]+"\u559C\u6B22"+q.baths[t].name+'">'+ke(O0(t))+(q.happy(P,e)?"<b>\u2713</b>":"")+"</button>"}).join("")}function M5(e){let t=gc(e),i=q.tubLevel(P,e),r=q.duration(P,e),a=l=>ze("pool:"+l,ke(l?66:65)+jo(l),l===e?"selected":""),n=q.baths.map((l,h)=>{let c=h===t.soup,u=O0(h),d=h?q.count(P,u):1,f=q.preference.map((_,x)=>_===h?ke(40+x):"").join("");return'<div class="recipe">'+ke(u)+"<span>"+l.name+"<small>"+(h?q.items[u]+" "+d+"/1":"\u514D\u8D39\u6362\u56DE")+"</small></span><i>"+f+"</i>"+ze(c?"noop":d?"bath:"+h:"goto:work",c?"\u4F7F\u7528\u4E2D":d?"\u6362\u6C64":"\u53BB\u5408\u6210","btn "+(c||!d?"":"ok"),c)+"</div>"}).join(""),s=40<<i-1,o=e?"\u6269\u5927\u6C60\u9762":Ct.areas[1].decor[i];return ni("\u6C64\u6C60\u5C0F\u5C4B")+'<div class="bathTabs">'+a(0)+(P.tub?a(1):"")+'</div><div class="bathView">'+ke(O0(t.soup))+"<div><b>"+jo(e)+" Lv."+i+" \xB7 "+q.baths[t.soup].name+"</b><small>"+(t.left?'\u5269\u4F59 <span id="bathClock">'+xn(t.left)+"</span>":"\u7279\u6B8A\u6C64\u6301\u7EED "+r+" \u5206\u949F")+"\u3000"+ke(36)+P.coins+"</small></div></div>"+n+"<p>\u504F\u597D\u6C64\u79CD\u5728\u4EFB\u4E00\u6C60\u751F\u6548\u65F6\uFF0C\u4EA4\u5355\u597D\u611F +2\u3002\u6362\u6C64\u4F1A\u66FF\u6362\u672C\u6C60\u7684\u65E7\u6C64\u3002</p>"+(i===5?"<p>\u6C64\u6C60\u5DF2\u6EE1\u7EA7 \xB7 \u7279\u6B8A\u6C64\u6301\u7EED 70 \u5206\u949F</p>":Pt("raisePool",!e&&P.done<5?"\u4EA4\u4ED8 5 \u5355\u540E\u53EF\u5347\u7EA7":"\u5347\u7EA7 \xB7 "+o+"\u3000"+ke(36)+s,"ok",!e&&P.done<5)+"<small>\u5347\u7EA7\u540E\u65B0\u6362\u7684\u6C64\u6301\u7EED "+(r+10)+" \u5206\u949F\uFF0C\u6BCF\u5C0F\u65F6\u591A\u8D5A 1 \u94F6\u5E01\u3002</small>")+(P.tub?"":Pt("expandTub",P.area<2?"\u5F00\u653E\u5927\u5385\u540E\u53EF\u6269\u5EFA\u6867\u6728\u6C60":"\u589E\u5EFA\u6867\u6728\u6C60\u3000"+ke(36)+"180","",P.area<2)+"<small>\u4E24\u6C60\u72EC\u7ACB\u6362\u6C64\uFF0C\u65B0\u589E\u6BCF\u5C0F\u65F6 4 \u94F6\u5E01\u3002</small>")}function qo(){Wt(".startPlay").setAttribute("aria-label","\u5F00\u59CB\u5408\u6210");let e=ht("outside");if(!Wo&&!hc)try{Wo=M1(e)}catch(d){console.error(d),hc=!0}let t=ht("mapUI");t||(t=document.createElement("div"),t.id="mapUI",e.append(t));let i=Tt||3,r=Ct.areas[i],a=P.area>=i,n=i===4?"\u5B8C\u6210 25 \u5355 \xB7 500 \u94F6\u5E01 \xB7 \u8D60 4 \u683C\u4ED3\u5E93":"\u4FEE\u597D\u5927\u5385 \xB7 \u5B8C\u6210 15 \u5355 \xB7 320 \u94F6\u5E01\u89E3\u9501\u82B1\u6D12",s=d=>{let f=Ct.areas[d],_=P.area>=d,x=P.decor[d]||0,g=_?40<<x:f.price,m=_?P.done>=5:P.done>=f.orders&&P.area+1===d,M=_?"\u5B8C\u6210 5 \u5355":P.done>=f.orders?"\u5148\u4FEE\u590D"+(P.area?"\u5927\u5385":"\u6E29\u6CC9"):P.done+" / "+f.orders+" \u5355",y=[[60,61,62,63],[64,65,66,67],[68,69,70,71],[66,68,70,82],[62,92,68,86]][d][Math.min(x,3)],b=m?x===4?"\u2713":"":U1,F=x===4?"\u6EE1\u7EA7":m?ke(36)+g+(_?'<i class="levels">'+[1,2,3,4].map(L=>L<=x?"<u></u>":"<s></s>").join("")+"</i>":""):M,C=x===4?"complete":m?P.coins>=g?"ready":"saving":"locked";return ze("upgrade:"+d,'<span class="innCloud"><i class="sample">'+(!_&&d===3?yn(4):ke(_?y:[60,65,68,80,86][d]))+(b?"<em>"+b+"</em>":"")+'</i><span class="tag"><b>'+(!_||!m||x===4?f.name:f.decor[x+1])+"</b><span>"+F+"</span></span></span>",(d>=3?"plot":"pin")+" sticker "+C)},o=P.area>=3?"\u82B1\u827A\u5DF2\u5F00\u653E \xB7 "+P.decor[3]+"/4":P.area<2?"\u5148\u4FEE\u590D"+Ct.areas[P.area+1].name:P.done<r.orders?"\u59D4\u6258 "+P.done+" / "+r.orders:"\u6269\u5EFA\u9700 "+r.price+" \u94F6\u5E01",l=Tt?'<div class="route">'+r.decor.map((d,f)=>'<span class="'+(a&&P.decor[i]>=f?"finished":f===(a?P.decor[i]+1:0)?"current":"")+'"><i>'+(a&&P.decor[i]>=f?"\u2713":f+1)+"</i>"+d+"</span>").join("")+"</div>":"",h=ze("travel",Ko+ke(Tt?63:82)+"<span>"+(Tt?"\u8FD4\u56DE\u65C5\u9986":"\u6A31\u82B1\u5EAD\u9662")+"<small>"+(Tt?"\u56DE\u5230\u524D\u53F0":o)+"</small></span><b>\u203A</b>","trip"),c=!Tt&&P.area>=3?ze("kitchen",ke(86)+"<span>\u6599\u7406\u5E97<small>"+(P.area===4?"\u8425\u4E1A\u4E2D":P.done<25?P.done+"/25 \u5355":"500 \u94F6\u5E01")+"</small></span>","dinerLink"):"",u=[...t.querySelectorAll(".pin")].map(d=>[d.style.left,d.style.top]);if(t.innerHTML=(Tt?s(i)+(P.area&&Tt===3?C1():""):(P.area?A1(0)+(P.tub?A1(1):"")+C1():s(1))+s(2)+s(0)+ze("claim",'<span class="innCloud">'+yc+"<b>"+P.bank+"</b><small>+"+q.rate(P)+"/\u65F6</small></span>","pin bank"+(P.bank?" loaded":"")))+h+l+c+(gi||Tt&&!a?'<div id="goal">'+(gi||n)+"</div>":""),t.querySelectorAll(".pin").forEach((d,f)=>{u[f]&&([d.style.left,d.style.top]=u[f])}),t.querySelectorAll(".sticker").forEach(d=>{let f=+d.dataset.key.split(":")[1],_=Ct.areas[f];d.setAttribute("aria-label",_.name+" "+(P.area>=f?"\u5DF2\u5347\u7EA7 "+P.decor[f]+" \u6B21 ":"")+d.textContent)}),hc){e.classList.add("flat");return}Wo.update(P,Tt)}function bn(e){O1(),y5(),ht("outside").hidden=!Mt,ht("work").hidden=Mt,Mt?qo():(_5(),mc(e),B0()),tr()}function R1(){let e=q.letters(P),t=e.findIndex(i=>i.done&&!i.claimed);return t>=0?t:Math.max(0,e.findIndex(i=>!i.claimed))}function b5(){let e=wr(P),t=e[It],i=q.letters(P),r=q.level(P),a=Ct.xp,n=r===a.length?100:100*(P.xp-a[r-1])/(a[r]-a[r-1]),s=y=>[y.silver&&ke(36)+y.silver,y.gold&&ke(81)+y.gold].filter(Boolean).join(""),o='<details class="manager"><summary>'+Jo+"<span><b>\u5E97\u957F Lv."+r+"</b><small>"+(r===a.length?"\u6EE1\u7EA7":"\u5347\u7EA7\u8FD8\u9700 "+(a[r]-P.xp)+" \u7ECF\u9A8C")+'</small><i><u style="width:'+n+'%"></u></i></span><em>\u8BE6\u60C5</em></summary><p>\u5DF2\u4EA4\u4ED8 '+P.done+" \u5355 \xB7 \u5DF2\u76D6\u7AE0 "+Sr(P)+"/6 \xB7 \u5370\u7AE0\u6536\u76CA +"+2*Sr(P)+' \u94F6\u5E01/\u65F6</p><p>\u4EA4\u4ED8\u3001\u6269\u5EFA\u548C\u88C5\u4FEE\u83B7\u5F97\u7ECF\u9A8C\uFF0C\u6BCF\u5347\u4E00\u7EA7\u9001 1 \u91D1\u5E01\u300210 \u7EA7\u5F00\u653E\u4E03\u9636\u59D4\u6258\uFF0C14 \u7EA7\u5F00\u653E\u516B\u9636\u59D4\u6258\u3002</p><div class="earn">'+ke(34)+"\u6BCF\u5C0F\u65F6 "+q.rate(P)+" \u94F6\u5E01"+ze("claim","\u9886\u53D6 "+P.bank+" \u94F6\u5E01","candy",!P.bank)+"</div></details>",l=(y,b,F,C)=>ze(y,b+F,($i===y?"active ":"")+(C.some(L=>L.done&&!L.claimed)?"ready":"")),c='<div class="journalTabs">'+l("story",ke(38),"\u65C5\u9986\u7BC7\u7AE0",e)+l("today",'<svg viewBox="0 0 42 34" aria-hidden="true"><path fill="#fff5d9" d="M3 6L37 3L40 28L5 31Z"/><path d="M4 7L22 20L37 5M6 29L16 17M38 27L28 16"/><path fill="#f68575" d="M21 16Q14 9 14 17Q14 21 22 25Q33 17 28 14Q25 12 21 16Z"/></svg>',"\u732B\u54AA\u6765\u4FE1",i)+"</div>",u=$i==="story",d=[[42,64,18],[68,21,32],[79,76,66],[86,93,97],[41,35,71],[61,38,78]][It],f=(y,b,F)=>ze(y,'<span aria-label="'+b+'"></span>',"turn",F),_=f("previousPage","\u4E0A\u4E00\u7AE0",It===0)+ze("contents",ke(t.icon)+"<span><small>\u7B2C "+(It+1)+" \u7AE0 \uFF0F "+e.length+" \u7AE0</small>"+t.name+" \uFE40</span>","indexLink")+f("nextPage","\u4E0B\u4E00\u7AE0",It===e.length-1),x=t.tasks.map((y,b)=>'<div class="mission">'+ke(d[b])+y.name+"<small>"+y.value+"/"+y.target+"</small>"+(y.done?"<strong>\u2713 \u5B8C\u6210</strong>":ze("goto:"+y.go,"\u524D\u5F80","candy"))+"</div>").join(""),g=ze("chapter:"+It,t.claimed?"\u5DF2\u76D6\u7AE0 \xB7 \u6BCF\u5C0F\u65F6\u6536\u76CA +2 \u94F6\u5E01":(t.done?"\u76D6\u7AE0\u9886\u53D6":"\u672C\u7AE0\u5956\u52B1")+ke(87)+"\xD71 "+s(t),"prize",!t.done||t.claimed),m=i[pi],M=`<div class="pages">${f("letterPrev","\u4E0A\u4E00\u5C01",!pi)}${ze("contents",ke(40+m.who)+"<span><small>"+q.people[m.who]+" \xB7 "+(pi+1)+"/6</small>"+m.title+" \uFE40</span>","indexLink")}${f("letterNext","\u4E0B\u4E00\u5C01",pi===i.length-1)}</div>
 <div class="noteBody">${m.open?m.note:"\u5E97\u957F\u8FBE\u5230 "+m.lv+" \u7EA7\u5E76\u5F00\u653E"+Ct.areas[m.area].name+"\u540E\u6536\u5230\u8FD9\u5C01\u4FE1\u3002"}</div>
 <div class="requests">${m.list.map(y=>"<div>"+ke(y)+q.items[y]+(q.count(P,y)?" \u2713":"")+"</div>").join("")}</div>
 <div class="letterPay"><span class="slip">\u81EA\u9009\u5238 \xD71</span> ${ke(81)} \xD72\u3000\u597D\u611F +3</div>
 ${ze(m.claimed?"close":m.done?"letter:"+pi:"goto:work",m.claimed?"\u5DF2\u56DE\u4FE1":m.open?m.done?"\u4EA4\u4ED8\u5E76\u56DE\u4FE1":"\u53BB\u5408\u6210":"\u5C1A\u672A\u89E3\u9501","prize",m.claimed||!m.open)}
 <small class="letterTip">\u6C38\u4E45\u4FDD\u7559\uFF0C\u4EA4\u4ED8\u4F1A\u6D88\u8017\u4E0A\u65B9\u7269\u54C1\u3002</small>`;return ni("\u5E97\u957F\u624B\u8D26")+'<div class="journal">'+o+c+'<div class="paper '+(u?"chapterLeaf":"letterLeaf")+'">'+(u?'<div class="pages">'+_+"</div>"+x+g:M)+'</div><div class="bookLinks">'+ze("contents",u?"\u5168\u90E8\u7BC7\u7AE0":"\u5168\u90E8\u6765\u4FE1")+ze("archive",ke(75)+"\u6625\u591C\u5BB4\u6545\u4E8B\u518C")+"</div></div>"}function S5(){let e=$i==="story",t=e?wr(P):q.letters(P);return ni(e?"\u7BC7\u7AE0\u76EE\u5F55":"\u732B\u54AA\u4FE1\u7BB1")+'<div class="memories">'+t.map((i,r)=>{let a=i.claimed?e?"\u5DF2\u76D6\u7AE0":"\u5DF2\u56DE\u4FE1":i.done?e?"\u53EF\u76D6\u7AE0":"\u53EF\u56DE\u4FE1":e?i.tasks.filter(n=>n.done).length+"/3 \u9879":i.open?"\u5F85\u5907\u8D27":"\u672A\u6536\u5230";return ze("readEntry:"+r,ke(e?i.icon:40+i.who)+"<span>"+(e?i.name:i.title)+"<small>"+(e?"\u7B2C "+(r+1)+" \u7AE0":q.people[i.who])+"</small></span><b>"+a+"</b>","memory")}).join("")+"</div>"}function tr(){!je&&G0(P,P.area+1)&&(Sn=P.area+1,Ra=0,N0=!1,je="tale"),ht("layer").classList.toggle("cutscene",je==="tale");for(let l of["head","outside","work","nav"])ht(l).inert=!!je;if(ht("layer").hidden=!je,!je){_n.length=0,Vo="",Wt("article").replaceChildren();return}let e="",t=P.orders[vt];switch(je){case"archive":e=ni("\u6625\u591C\u5BB4 \xB7 \u6545\u4E8B\u518C")+'<div class="memories"><p>\u5916\u5A46\u7684\u65C5\u9986\u5DF2\u7ECF\u5B89\u9759\u4E86\u5341\u5E74\u3002\u548C\u8001\u670B\u53CB\u4EEC\u4E00\u8D77\uFF0C\u91CD\u65B0\u6446\u8D77\u90A3\u684C\u6625\u591C\u5BB4\u5427\u3002</p>'+Pc(P,Ct,ke,ze)+(P.area===4?"<p>\u706F\u4EAE\u4E86\uFF0C\u5927\u5BB6\u6324\u5728\u957F\u684C\u65C1\u3002\u80D6\u6A58\u521A\u7AEF\u4E0A\u300C"+(P.replies?.[3]===2?"\u591A\u4E00\u53CC\u7B77\u5B50":"\u56DE\u5BB6\u7684\u8DEF")+"\u300D\uFF0C\u516D\u53CC\u722A\u5B50\u5C31\u628A\u4ED6\u62C9\u5230\u7A7A\u5EA7\u4E0A\u3002\u539F\u6765\uFF0C\u8FD9\u662F\u7559\u7ED9\u4ED6\u7684\u4F4D\u5B50\u3002</p>":"")+"</div>"+Pt(_n.length?"menuBack":"stats","\u56DE\u5230\u624B\u8D26");break;case"tale":e=Ic(P,Ct,Sn,Ra,ke,ze,q.people);break;case"wallet":{let l=P.cells.length-63,h=Math.min(30,100-P.energy);e=ni("\u732B\u722A\u94B1\u5305")+'<div class="balances"><b>'+ke(36)+P.coins+" \u94F6\u5E01</b><b>"+ke(81)+P.gold+" \u91D1\u5E01</b></div>"+ki(ke(37)+"<div>\u8865\u5145\u4F53\u529B<small>"+(P.free?"\u60A0\u95F2\u6A21\u5F0F":P.energy+" / 100")+"</small></div>",ze("energy",h&&!P.free?"+"+h+" \u4F53\u529B \xB7 3 \u91D1\u5E01":"\u65E0\u9700\u8865\u5145","btn ok",!h||P.free))+ki(ke(33)+"<div>\u4ED3\u5E93\u6269\u5BB9<small>\u5DF2\u5F00 "+l+"/"+q.capacity(P)+" \u683C</small></div>",ze("space",l<q.capacity(P)?"+4 \u683C \xB7 6 \u91D1\u5E01":"\u5DF2\u6EE1\u7EA7","btn ok",l>=q.capacity(P)))+Pt("restock",q.tickets(P)?"\u81EA\u9009\u53D1\u5C04\u5668 \xB7 \u4F59 "+q.tickets(P)+" \u5238":ke(36)+"\u5B9A\u5411\u8865\u8D27 \xB7 "+q.stockPrice+" \u94F6\u5E01")+"<p>\u4EA4\u4ED8\u8BA2\u5355\u548C\u65C5\u9986\u8425\u4E1A\u8D5A\u94F6\u5E01\uFF0C\u53EF\u88C5\u4FEE\u3001\u6269\u5EFA\u3001\u6362\u5355\u548C\u8865\u8D27\u3002\u5347\u7EA7\u3001\u76D6\u7AE0\u3001\u56DE\u4FE1\u53CA\u9AD8\u9636\u8BA2\u5355\u8D5A\u91D1\u5E01\uFF0C\u7528\u4E8E\u6269\u4ED3\u548C\u8865\u5145\u4F53\u529B\u3002</p>";break}case"settings":e=ni("\u65C5\u9986\u8BBE\u7F6E")+ki("\u60A0\u95F2\u6A21\u5F0F",ze("free",P.free?"\u65E0\u9650\u4F53\u529B":"\u6B63\u5E38\u6D88\u8017","btn"))+ki("<div>\u80CC\u666F\u97F3\u4E50<small>\u6C64\u6CC9\u5C0F\u8DF3\u6B65</small></div>",ze("music",Si?"\u5DF2\u5F00\u542F":"\u5DF2\u5173\u95ED","btn"))+ki('<input aria-label="\u97F3\u4E50\u97F3\u91CF" id="musicVol" type="range" min="0" max="100" value="'+Wi+'" '+(Si?"":"disabled")+">",'<output id="musicValue">'+Wi+"%</output>")+ki("\u64CD\u4F5C\u97F3\u6548",ze("mute",P.mute?"\u5DF2\u5173\u95ED":"\u5DF2\u5F00\u542F","btn"))+ki('<input aria-label="\u97F3\u6548\u97F3\u91CF" id="vol" type="range" min="0" max="100" value="'+jr+'" '+(P.mute?"disabled":"")+">",ze("listen","\u5408\u6210\u8BD5\u542C","btn",P.mute),ze("ding","\u4EA4\u5355\u8BD5\u542C","btn",P.mute))+"<p>\u6BCF 2 \u5206\u949F\u6062\u590D 1 \u4F53\u529B\u3002"+(P.energy<100?'\u4E0B\u6B21\u6062\u590D <span id="timer">'+xn(120-P.partial)+"</span>":"\u4F53\u529B\u5DF2\u6EE1")+"</p>"+Pt("export","\u5BFC\u51FA\u5B58\u6863")+Pt("import","\u4ECE\u6587\u4EF6\u6062\u590D\u8FDB\u5EA6")+'<p>\u8FDB\u5EA6\u53EA\u4FDD\u5B58\u5728\u8FD9\u4E2A\u6D4F\u89C8\u5668\u6216\u4E3B\u5C4F\u5E55\u5E94\u7528\u4E2D\uFF0C\u6E05\u7406\u6570\u636E\u524D\u8BF7\u5148\u5BFC\u51FA\u3002<br><span id="cache">'+(cc?"\u79BB\u7EBF\u8D44\u6E90\u5DF2\u5C31\u7EEA":"\u5C1A\u672A\u786E\u8BA4\u79BB\u7EBF\u7F13\u5B58")+"</span></p><p>iPhone \u4E0A\u7528 Safari \u5206\u4EAB \u2192 \u6DFB\u52A0\u5230\u4E3B\u5C4F\u5E55 \u2192 \u4F5C\u4E3A\u7F51\u9875 App \u6253\u5F00\u3002\u8BF7\u4ECE\u684C\u9762\u56FE\u6807\u8FDB\u5165\u540E\u518D\u5F00\u59CB\u957F\u671F\u6E38\u73A9\u3002</p>";break;case"contents":e=S5();break;case"stats":e=b5();break;case"details":e=ni(q.people[t.who]+"\u7684\u59D4\u6258")+'<div class="commission">'+ke(40+t.who)+"<span>\u4EA4\u4ED8\u53EF\u5F97 "+ke(36)+q.reward(t)+" \u94F6\u5E01</span></div>"+(P.area?'<div class="favorite">'+ke(O0(q.preference[t.who]))+"\u559C\u6B22"+q.baths[q.preference[t.who]].name+" \xB7 "+(q.happy(P,t.who)?"\u672C\u5355\u597D\u611F +2":"\u6362\u6C64\u540E\u597D\u611F\u7FFB\u500D")+"</div>":"")+t.list.map(l=>ki(ke(l),q.items[l]+" \xB7 "+(l%8?q.items[l-1]+" \xD7 2":q.items[q.source(l)]+"\u4EA7\u51FA"))).join("")+"<p>\u53E6\u5F97 "+(Ct.xpBase+t.list.reduce((l,h)=>l+2**(h%8),0))+" \u7ECF\u9A8C"+(q.premium(t)?" \xB7 "+q.premium(t)+" \u91D1\u5E01":"")+"</p>"+(q.ready(P,t)?Pt("deliver:"+vt,"\u4EA4\u4ED8 \xB7 +"+q.reward(t)+" \u94F6\u5E01","ok"):Pt("close","\u7EE7\u7EED\u5236\u4F5C","ok"))+(t.cd?Pt("paidSwap:"+vt,"\u7ACB\u5373\u6362\u5355 \xB7 "+q.swapPrice+" \u94F6\u5E01")+'<p>\u8DDD\u4E0B\u6B21\u514D\u8D39\u6362\u5355 <b id="swapTimer">'+xn(t.cd)+"</b> \xB7 \u5F53\u524D\u6709 "+P.coins+" \u94F6\u5E01</p>":Pt("swap:"+vt,"\u514D\u8D39\u6362\u5355")+"<p>\u6BCF\u5F20\u59D4\u6258\u6BCF 5 \u5206\u949F\u53EF\u514D\u8D39\u6362\u4E00\u6B21\u3002\u7B49\u5F85\u671F\u95F4\u53EF\u7528 "+q.swapPrice+" \u94F6\u5E01\u6362\u5355\u3002</p>");break;case"bath":e=M5(Mn);break;case"bag":e=ni("\u968F\u8EAB\u4ED3\u5E93 \xB7 "+(P.cells.length-63)+" \u683C")+'<div class="grid">'+P.cells.slice(63).map((l,h)=>ze("store:"+(63+h),l<0?"\u7A7A\u4F4D":ke(l)+q.items[l],"",l<0)).join("")+"</div><p>\u70B9\u51FB\u53D6\u56DE\uFF0C\u59D4\u6258\u53EF\u76F4\u63A5\u4F7F\u7528\u4ED3\u5E93\u91CC\u7684\u7269\u54C1\u3002</p>"+Pt("wallet","\u6269\u5145\u4ED3\u5E93");break;case"restock":{let l=q.pool(P),h=q.tickets(P),c=!h;e=ni("\u53D1\u5C04\u5668\u81EA\u9009")+'<section class="ticketWallet"><b>\u81EA\u9009\u5238 \xD7 '+h+"</b><b>"+ke(36)+P.coins+" \u94F6\u5E01</b></section><p>"+(h?"\u9009\u4E00\u6B3E\uFF0C\u82B1 1 \u5F20\u5238\u9886\u4E00\u53F0 1 \u7EA7\u53D1\u5C04\u5668\u3002":"\u56DE\u4FE1\u6216\u6536\u96C6\u56FE\u9274\u53EF\u83B7\u5F97\u81EA\u9009\u5238\u3002\u5E97\u957F 6 \u7EA7\u8D77\uFF0C\u4E5F\u80FD\u7528 "+q.stockPrice+" \u94F6\u5E01\u8D2D\u4E70\u4E00\u53F0 1 \u7EA7\u53D1\u5C04\u5668\u3002")+"</p>"+(l.length?c&&q.level(P)<6?"":'<div class="grid stock">'+l.map(u=>{let d=q.machines.indexOf(u),f=P.cells.some((_,x)=>_===u&&q.levelAt(P,x)===1);return ze((c?"stock:":"ticket:")+d,yn(d,1)+q.items[u]+"<small>"+(c?q.stockPrice+" \u94F6\u5E01":"1 \u5238")+(f?" \xB7 \u53EF\u5408\u6210":"")+"</small>",f?"pairable":"",c&&P.coins<q.stockPrice)}).join("")+"</div>":"<p>\u5F53\u524D\u533A\u57DF\u7684\u53D1\u5C04\u5668\u5DF2\u5907\u9F50\u3002</p>")+"<p>\u6BCF\u6B21\u56DE\u4FE1\u9001 1 \u5F20\u5238\u3002\u6BCF\u6761\u7269\u54C1\u94FE\u9996\u6B21\u96C6\u9F50 6 \u79CD\u30018 \u79CD\u65F6\uFF0C\u5404\u9001 1 \u5F20\u3002</p>";break}case"gifts":{let l=q.gifts(P),h=!P.spentGifts,c=q.pool(P),u=q.sources(P),d=q.nextGift(P),f=q.tickets(P),_=d===1?0:d===10?1:d-15,x=d-P.done,g=Math.round(100*(P.done-_)/(d-_));e=ni("\u732B\u54AA\u8865\u7ED9\u793C")+'<div class="parcels"><section class="giftScene">'+Cc+ke(87,"cloth")+"<b>\u5F85\u5F00 \xD7 "+l+'</b></section><section class="trail"><span>'+(P.done?"\u518D\u4EA4\u4ED8 <b>"+x+"</b> \u5355\u5F97\u4E00\u5305":"\u4EA4\u4ED8\u9996\u5355\uFF0C\u6536\u4E0B\u89C1\u9762\u793C")+"</span><small>"+P.done+" / "+d+' \u5355</small><i><u style="width:'+g+'%">'+z0+"</u></i></section>"+(c.length?'<section class="loot"><small>\u968F\u673A\u83B7\u5F97\u4E00\u6B3E</small>'+c.map(m=>yn(q.machines.indexOf(m),1)).join("")+"</section>":"")+(c.length?l?h?Pt("parcel:1","\u6253\u5F00\u89C1\u9762\u793C \xB7 \u9886\u53D6 1 \u7EA7\u53D1\u5C04\u5668","ok"):'<section class="unpack">'+ze("parcel:1","\u6253\u5F00\u4E00\u5305<small>1 \u7EA7 70% \xB7 2 \u7EA7 25%<br>3 \u7EA7 5%</small>","btn ok")+ze("parcel:2","\u5408\u5F00\u4E24\u5305<small>2 \u7EA7 40%<br>3 \u7EA7 60%</small>","btn hot",l<2||!q.pool(P,2).length)+"</section>":Pt("goto:work","\u53BB\u5408\u6210\u4EA4\u5355","ok"):P.area===4?Pt("redeem","\u591A\u4F59\u793C\u5305\u6362 1 \u91D1\u5E01 \xB7 \u6301\u6709 "+P.gold,"ok",!l):"<p>\u672C\u533A\u5DF2\u5907\u9F50\uFF0C\u793C\u5305\u53EF\u7559\u5230\u4E0B\u6B21\u6269\u5EFA\u3002</p>")+ze("restock","<i>\u5238</i><span>\u81EA\u9009\u53D1\u5C04\u5668<small>\u56DE\u4FE1\u3001\u6536\u96C6\u56FE\u9274\u53EF\u5F97\u5238</small></span><b>\xD7 "+f+"\u3000\u203A</b>","redeemSlip")+'<section class="giftLinks">'+ze("letters",ke(40)+"\u732B\u54AA\u6765\u4FE1","btn")+ze("stats",ke(38)+"\u7BC7\u7AE0\u76D6\u7AE0","btn")+"</section><details><summary>\u793C\u5305\u6765\u6E90 \xB7 \u7D2F\u8BA1 "+Object.values(u).reduce((m,M)=>m+M,0)+" \u5305</summary><p>\u9996\u5355 1 \u5305\u3002\u7B2C 10 \u5355\u8D77\uFF0C\u6BCF 15 \u5355\u518D\u5F97 1 \u5305\uFF0810\u300125\u300140\u2026\uFF09\u3002\u6BCF\u7AE0\u9996\u6B21\u76D6\u7AE0\u9001 1 \u5305\uFF0C\u5DF2\u76D6 "+u.chapters+"/6 \u7AE0\u3002"+(u.carry?"\u542B\u65E7\u7248\u4FDD\u7559 "+u.carry+" \u5305\u3002":"")+"</p><p>\u540C\u4E00\u6863\u5185\u5404\u6B3E\u7B49\u6982\u7387\u3002\u5408\u5305\u53EA\u62BD\u8FD8\u80FD\u5BB9\u7EB3 2 \u7EA7\u7684\u6B3E\u5F0F\u3002\u63A5\u8FD1\u6EE1\u7EA7\u65F6\u81EA\u52A8\u4E0B\u8C03\uFF0C\u591F\u5408\u6210 5 \u7EA7\u540E\u4E0D\u518D\u6389\u843D\u3002</p></details></div>";break}case"machine":e=Dc({G:q,s:P,focus:vt,slot:D0,preview:vn,pic:ke,btn:ze,title:ni,wide:Pt});break;case"book":e=ni(gt===7?"\u5BA2\u4EBA\u624B\u8BB0":"\u65C5\u884C\u56FE\u9274")+ki(ze("prev","\u2039","btn turn"),gt===7?"\u65C5\u9986\u5BA2\u4EBA":q.lines[gt].name+" \xB7 "+q.chance(P,gt)+"% \u53CC\u4EFD",ze("next","\u203A","btn turn"))+'<div class="grid">'+Array.from({length:gt===7?6:8},(l,h)=>{let c=q.starts[gt]+h;return gt===7?ze("guest:"+h,ke(40+h)+q.people[h]+" "+P.love[h],P.love[h]?"":"unknown"):ze("item:"+c,ke(c)+q.items[c],P.seen.includes(c)?"":"unknown")}).join("")+"</div>"+(gt<7?Pt("machine:"+gt,yn(gt)+q.lines[gt].name+" \xB7 "+Da(gt,q.rank(P,gt))+(P.cells.includes(q.machines[gt])?" Lv."+q.rank(P,gt):" \xB7 \u672A\u89E3\u9501"),"ok catalogMachine"):"")+Pt(gt===7?"book":"people",gt===7?"\u7269\u54C1\u56FE\u9274":"\u5BA2\u4EBA\u624B\u8BB0")+(gt===7?"":"<p>\u672C\u7CFB\u5217 "+q.seriesCount(P,gt)+"/8 \xB7 "+(q.seriesCount(P,gt)===8?"\u7CFB\u5217\u5DF2\u96C6\u9F50":"\u96C6\u9F50 "+(q.seriesCount(P,gt)<6?6:8)+" \u79CD\u9001\u81EA\u9009\u5238")+"</p>")+"<p>\u5DF2\u6536\u96C6 "+P.seen.length+" / 56 \u4EF6\u7269\u54C1</p>";break;case"guest":{let l=P.love[vt];e=ni(q.people[vt]+" \xB7 \u597D\u611F "+l)+ki(ke(40+vt,(l>=8?"wave":"")+(l>=15?" framed":"")),l>=15?"\u7EAA\u5FF5\u7167\u5DF2\u6536\u85CF":"15 \u597D\u611F\u89E3\u9501\u7EAA\u5FF5\u7167")+"<p>"+(l>=3?["\u5C71\u8DEF\u5F88\u957F\uFF0C\u7EC8\u4E8E\u80FD\u6B47\u811A\u5566\u3002","\u70E4\u597D\u7684\u732B\u722A\u997C\u5E72\uFF0C\u8BB0\u5F97\u8D81\u70ED\u5403\u3002","\u8FD9\u9897\u67DA\u5B50\u5C31\u9001\u7ED9\u4F60\u5427\uFF01","\u60F3\u628A\u4ECA\u5929\u7684\u665A\u971E\u753B\u4E0B\u6765\u3002","\u95E8\u53E3\u7684\u82B1\uFF0C\u660E\u65E9\u5C31\u4F1A\u5F00\u5566\u3002","\u4E66\u8BFB\u5230\u4E00\u534A\uFF0C\u5E03\u4E01\u521A\u521A\u597D\u3002"][vt]:"3 \u597D\u611F\u89E3\u9501\u7559\u8A00")+"</p>"+Pt("menuBack","\u56DE\u5230\u624B\u8BB0");break}case"item":e=ni(q.items[vt])+ki(ke(vt),q.producer(vt)?"\u53CC\u4EFD\u6982\u7387 "+q.chance(P,q.machines.indexOf(vt))+"%":q.items[q.source(vt)]+" \xB7 "+(vt%8+1)+"\u9636")+"<p>"+(q.isItem(vt)&&vt%8?"\u7531\u4E24\u4EF6"+q.items[vt-1]+"\u5408\u6210\u3002":"\u70B9\u51FB\u5E26\u95EA\u7535\u7684\u751F\u4EA7\u5668\u83B7\u5F97\u7269\u54C1\u3002")+"</p>"+Pt("menuBack","\u56DE\u5230\u56FE\u9274");break;case"restore":e=ni("\u6062\u590D\u5B58\u6863")+"<p>\u6587\u4EF6\u4E2D\u7684\u8FDB\u5EA6\u4E3A "+Xo.done+" \u5355\u3001"+Xo.coins+" \u94F6\u5E01\u3002\u6062\u590D\u5C06\u66FF\u6362\u5F53\u524D\u8FDB\u5EA6\u3002</p>"+Pt("confirm","\u786E\u8BA4\u6062\u590D","hot")+Pt("close","\u53D6\u6D88");break}let i=Wt("article"),r=i.querySelector(".leaves"),a=Vo===je&&r?r.scrollTop:0,n=je==="restore"?"settings":_n.length?"menuBack":"",s=e+'<p id="notice" role="status">'+gi+"</p>";if(i.dataset.page=je,i.innerHTML=je==="tale"?s:Ec(D1,n)+'<div class="leaves">'+s+"</div>",Vo=je,je==="tale")return;let o=i.querySelector(".leaves");for(let l of o.querySelectorAll(".wide,.returnInn,.prize"))l.querySelector("img")||l.insertAdjacentHTML("afterbegin",z0);if(je==="settings"){for(let l of o.querySelectorAll("input"))l.style.setProperty("--level",l.value+"%");for(let[l,h]of[["free",P.free],["music",Si],["mute",!P.mute]]){let c=o.querySelector('[data-key="'+l+'"]');c.setAttribute("aria-pressed",h),c.insertAdjacentHTML("beforeend",z0)}}o.scrollTop=a}function Ft(e){clearTimeout(T1),gi=e;function t(){if(je)(je!=="tale"||gi.startsWith("\u4FDD\u5B58\u5931\u8D25"))&&(ht("notice").textContent=gi);else if(Mt){let i=ht("goal");i||(i=document.createElement("div"),i.id="goal",ht("mapUI").append(i)),i.textContent=gi||(Tt&&P.area<Tt?Tt===4?"\u5B8C\u6210 25 \u5355 \xB7 500 \u94F6\u5E01 \xB7 \u8D60 4 \u683C\u4ED3\u5E93":"\u4FEE\u597D\u5927\u5385 \xB7 \u5B8C\u6210 15 \u5355 \xB7 320 \u94F6\u5E01\u89E3\u9501\u82B1\u6D12":""),i.textContent||i.remove()}else B0()}t(),T1=setTimeout(()=>{gi="",t()},2300)}async function er(e,t,i,r){if(Ca)return;let a=JSON.parse(JSON.stringify(P));if(q.tick(a),e==="confirm")a={...Xo,rev:P.rev},B1(a),q.fill(a),yt.scrollLeft=0,Tt=!1,q.tick(a);else{let x=q.action(a,e,t,i);if(x){Ft(x);return}}let n=e==="move"&&P.cells[t]===P.cells[i];a.rev++,Ca=!0;try{await lc(a)}catch{Ft("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u5173\u95ED\u5176\u4ED6\u7A97\u53E3\u5E76\u5237\u65B0");return}finally{Ca=!1}let s=q.letters(a).find((x,g)=>x.open&&!q.letters(P)[g].open),o=q.gifts(a)-q.gifts(P),l=q.tickets(a)-q.tickets(P),h=a.coins-P.coins,c=q.level(a)>q.level(P),u=a.gold-P.gold,d=P.cells;P=a,gi="",At=-1;let f=n&&q.producer(d[t]),_=e==="takeKey"||e==="chapter"||e==="letter"||e==="redeem"?"claim":f||e==="parcel"||e==="stock"||e==="ticket"?"upgrade":n?"merge":["buy","build","raiseTub","expandTub"].includes(e)?"upgrade":e;if(e==="mute"?P.mute?In("stop"):Gr(2):!P.mute&&["deliver","spawn","move","merge","claim","upgrade","bath"].includes(_)&&In(_,n?P.cells[i]%8+1:1,n?q.family(P.cells[i]):0),["confirm","deliver","swap","paidSwap","build","bath","claim"].includes(e)&&(je=""),e==="expandTub"&&(Mn=1,je=""),e==="takeKey"&&(Ra=H0(Sn,1).length),e==="build"&&(Mt=!0,Tt=t>=3?t:!1,t===4&&(je="archive")),e==="confirm"&&(Mt=!1),(e==="parcel"||e==="stock"||e==="ticket")&&(je="",Mt=!1,Tt=!1),bn(d),e==="expandTub"&&Ft("\u6867\u6728\u6C60\u5F00\u5F20 \xB7 \u70B9\u51FB\u65B0\u6C60\u6362\u6C64"),e==="bath"&&Ft(jo(i||0)+"\u5DF2\u6362\u6210"+q.baths[t].name),Mt&&e==="claim"&&Wt(".bank")&&$o(Wt(".bank"),wn,!0),e==="swap"||e==="paidSwap"||e==="deliver"){let x=yt.children[t];matchMedia("(prefers-reduced-motion: reduce)").matches||x.animate([{opacity:.35,transform:"translateY(22%)"},{opacity:1,transform:"none"}],{duration:320}),e==="deliver"&&!u&&P.done!==3&&Ft("\u5DF2\u4EA4\u4ED8 \xB7 +"+h+" \u94F6\u5E01")}if(e==="parcel"||e==="stock"||e==="ticket"){let x=P.cells.findIndex((M,y)=>M!==d[y]),g=q.levelAt(P,x),m=P.cells.findIndex((M,y)=>y!==x&&M===P.cells[x]&&q.levelAt(P,y)===g);if(Ft("\u83B7\u5F97 "+Da(q.machines.indexOf(P.cells[x]),g)+" \xB7 "+g+" \u7EA7"+(m<0?"":"\uFF0C\u62D6\u5230\u4EAE\u6846\u5904\u5408\u6210")),m>=0)for(let M of[x,m]){let y=Et.children[M];y.classList.add("canFuse"),setTimeout(()=>y.classList.remove("canFuse"),4500)}matchMedia("(prefers-reduced-motion: reduce)").matches||Et.children[x].animate([{scale:".3"},{scale:"1.12"},{scale:"1"}],{duration:460})}if(l>0&&(e==="move"||e==="spawn")&&Ft("\u56FE\u9274\u6536\u96C6\u5956\u52B1 \xB7 \u81EA\u9009\u5238 +1"),f&&Ft("\u5408\u6210\u6210\u529F \xB7 "+Da(q.machines.indexOf(P.cells[i]),q.levelAt(P,i))+" \xB7 "+q.levelAt(P,i)+" \u7EA7"),e==="letter"||e==="chapter"){ht("notice").textContent="\u5DF2\u9886\u53D6 "+[h?h+" \u94F6\u5E01":"",u?u+" \u91D1\u5E01":"",o>0?o+" \u5305":"",l>0?"\u81EA\u9009\u5238 +1":""].filter(Boolean).join(" \xB7 "),Wt(".prize")?.scrollIntoView({block:"nearest"});let x=Wt(".journalTabs .active");matchMedia("(prefers-reduced-motion: reduce)").matches||x.animate([{scale:".86"},{scale:"1.07"},{scale:"1"}],{duration:330})}if((u>0||o>0)&&e==="deliver"&&Ft([c?"\u5E97\u957F "+q.level(P)+" \u7EA7":"",u?"+"+u+" \u91D1\u5E01":"",o?"+"+o+" \u793C\u5305":"",s?"\u624B\u8D26\u6709\u65B0\u4FE1":""].filter(Boolean).join(" \xB7 ")),!Mt&&!matchMedia("(prefers-reduced-motion: reduce)").matches){let x=(g,m)=>{let M=Et.children[g].getBoundingClientRect(),y=Et.children[m].getBoundingClientRect(),b=M.x-y.x,F=M.y-y.y,C=Et.children[m],L=Math.min(M.height*.64,Math.min(M.y,y.y)-Et.getBoundingClientRect().y+M.height*.12);C.animate([{zIndex:4},{zIndex:4}],{duration:355}),C.querySelector("img")?.animate([{transform:"translate("+b+"px,"+F+"px) scale(.5)"},{transform:"translate("+b*.48+"px,"+(F*.48-L)+"px) scale(.95) rotate(9deg)",offset:.45},{transform:"scale(1.11,.89)",offset:.77},{transform:"scale(.96,1.05)",offset:.9},{transform:"none"}],{duration:350,easing:"ease-out"})};e==="spawn"&&(Et.children[t].querySelector("img").animate([{transform:"scale(1.09,.77) translateY(10%)"},{transform:"translateY(-11%) scale(.91,1.14) rotate(-5deg)",offset:.32},{transform:"scale(1.06,.96) rotate(3deg)",offset:.68},{transform:"none"}],{duration:335,easing:"ease-out"}),P.cells.slice(0,63).forEach((g,m)=>{d[m]!==g&&x(t,m)})),e==="move"&&!n&&d[i]>=0&&(q.producer(d[t])||q.producer(d[i]))&&x(i,t),n&&Vc(Et.children[i],f?q.levelAt(P,i):P.cells[i]%8+1,yr[f?Ln(q.machines.indexOf(d[t]),q.levelAt(P,i)-1):d[t]],r||Et.children[t].getBoundingClientRect())}}function Gr(e=0){P.mute||!jr||(Pn(),In("tap",e))}var uc=0,w5=0,dc=[];function T5(){uc=performance.now()+6200;for(let e of dc)e.cancel();dc=[]}wn.addEventListener("pointerdown",T5,{passive:!0});function E5(){if(Mt||je||Ca||mi||At>=0||document.hidden||performance.now()<uc||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=new Map,t=[];P.cells.slice(0,63).forEach((i,r)=>{if(q.producer(i)){if(q.levelAt(P,r)===5)return;i=200+i*10+q.levelAt(P,r)}else if(!q.isItem(i)||i%8===7)return;e.has(i)?(t.push([e.get(i),r]),e.delete(i)):e.set(i,r)}),uc=performance.now()+8500,t.length&&(dc=t[w5++%t.length].map((i,r)=>Et.children[i].querySelector("img").animate([{transform:"none"},{transform:"scale(1.06,.91)",offset:.17},{transform:"translateY(-10%) scale(1.05) rotate("+(r?5:-5)+"deg)",offset:.45},{transform:"scale(1.06,.94)",offset:.74},{transform:"none"}],{delay:r*125,duration:510,iterations:2,easing:"ease-in-out"})))}function A5(e){let t=P.cells[e];if(t===-2){Gr(1),Mt=!0,At=-1,bn();return}if(q.producer(t))return er("spawn",e);if(At>=0&&At!==e&&(t<0||P.cells[At]===t))return er("move",At,e);(t>=0||At>=0)&&Gr(At===e||t<0?1:2),At=At===e||t<0?-1:e,gi="",mc(P.cells),B0()}function vc(){mi&&(Et.querySelectorAll(".fuseTarget").forEach(e=>e.classList.remove("fuseTarget")),clearTimeout(mi.timer),mi.node.classList.remove("source"),mi.ghost?.remove(),mi.target?.classList.remove("target"),mi=null)}Et.onpointerdown=e=>{if(mi||je||Ca||!e.isPrimary||e.button!==0)return;let t=e.target.closest("[data-cell]");if(!t)return;e.preventDefault(),Et.setPointerCapture(e.pointerId);let i=+t.dataset.cell;mi={i,node:t,x:e.clientX,y:e.clientY,ptr:e.pointerId,timer:setTimeout(()=>{let r=P.cells[i];r>=0&&(mi.held=!0,Gr(1),q.producer(r)?(D0=i,vn=0,vt=q.machines.indexOf(r),je="machine",tr()):Ft(q.items[r]+" \xB7 "+q.items[q.source(r)]+"\u4EA7\u51FA"))},550)}};Et.onpointermove=e=>{let t=mi;!t||t.ptr!==e.pointerId||!t.ghost&&Math.hypot(e.clientX-t.x,e.clientY-t.y)<7||(clearTimeout(t.timer),t.moved=!0,!(t.held||je||!(q.isItem(P.cells[t.i])||q.producer(P.cells[t.i])))&&(t.ghost||(q.producer(P.cells[t.i])&&P.cells.slice(0,63).forEach((i,r)=>{r!==t.i&&i===P.cells[t.i]&&q.levelAt(P,r)===q.levelAt(P,t.i)&&Et.children[r].classList.add("fuseTarget")}),gi="",B0(),t.ghost=new Image,t.ghost.src=t.node.querySelector("img").src,t.ghost.id="ghost",document.body.append(t.ghost),t.node.classList.add("source")),t.ghost.style.left=e.clientX+"px",t.ghost.style.top=e.clientY+"px",t.target?.classList.remove("target"),t.target=document.elementFromPoint(e.clientX,e.clientY)?.closest("[data-cell]"),t.target?.classList.add("target")))};Et.onpointerup=e=>{let t=mi;if(!t||t.ptr!==e.pointerId)return;!mi.moved&&Math.hypot(e.clientX-t.x,e.clientY-t.y)>=7&&Et.onpointermove(e);let i=document.elementFromPoint(e.clientX,e.clientY);if(vc(),!t.moved)return t.held?void 0:A5(t.i);let r=i?.closest("[data-cell]")?.dataset.cell;t.ghost&&r!==void 0&&+r!==t.i?er("move",t.i,+r,{left:e.clientX-25,top:e.clientY-39,width:50,height:50}):t.ghost&&i?.closest('[data-key="bag"]')&&er("store",t.i)};Et.onlostpointercapture=Et.onpointercancel=vc;Et.oncontextmenu=e=>e.preventDefault();function C5(){let e=H0(Sn,1).length;if(!N0&&Ra===e-1)return er("takeKey",Sn,1);Ra===(N0?e-1:e)?je=N0?"archive":"":Ra++,tr()}var L1=0;async function P1(e){if(performance.now()<L1)return;let t=Ct.areas[e],i=P.area>=e,r=P.decor[e];if(i&&r===4)return Ft(t.name+" \u5DF2\u6EE1\u7EA7");if(i&&P.done<5)return Ft("\u518D\u5B8C\u6210 "+(5-P.done)+" \u5355\u5373\u53EF\u5347\u7EA7");if(!i&&P.area+1!==e)return Ft("\u5148\u4FEE\u590D"+Ct.areas[P.area+1].name);if(!i&&P.done<t.orders)return Ft("\u8FD8\u9700\u5B8C\u6210 "+(t.orders-P.done)+" \u5355");let a=i?40<<r:t.price;if(P.coins<a)return Ft("\u8FD8\u5DEE "+(a-P.coins)+" \u94F6\u5E01\uFF0C\u53BB\u5408\u6210\u63A5\u5355\u5427");L1=performance.now()+850;let n=P.coins,s=q.level(P);if(await er(i?"buy":"build",e),P.coins!==n){let o=Wt('[data-key="upgrade:'+e+'"]');matchMedia("(prefers-reduced-motion: reduce)").matches||o?.animate([{scale:".65"},{scale:"1.14"},{scale:"1"}],{duration:420}),$o(o,wn),Wo?.cheer();let l=i?t.decor[r+1]+" \u5DF2\u6446\u597D \xB7 \u6BCF\u5C0F\u65F6 +1 \u94F6\u5E01":e===4?"\u6599\u7406\u5E97\u5F00\u4E1A \xB7 \u8D60\u4E24\u53F0\u53D1\u5C04\u5668\u548C 4 \u683C\u4ED3\u5E93":e===3?"\u82B1\u6D12\u5DF2\u653E\u5165\u68CB\u76D8 \xB7 \u6BCF\u5C0F\u65F6 +10 \u94F6\u5E01":t.name+" \u5DF2\u5F00\u4E1A";Ft(l+(q.level(P)>s?" \xB7 \u5347\u7EA7\u5956\u52B1\u5DF2\u5230\u8D26":""))}}wn.oninput=e=>{e.target.type==="range"&&e.target.style.setProperty("--level",e.target.value+"%"),e.target.id==="vol"&&Bc(+e.target.value),e.target.id==="musicVol"&&(ol(Si,+e.target.value),ht("musicValue").textContent=Wi+"%")};wn.onclick=e=>{if(Ca||mi)return;if(je==="tale")return ht("layer").contains(e.target)?(Gr(2),gi="",C5()):void 0;if(e.target===ht("layer")){Gr(1),je="",tr();return}if(e.target.closest("summary")){Gr();return}let t=e.target.closest("[data-key]:not(:disabled)")?.dataset.key;if(!t)return;let[i,r]=t.split(":"),a=Number(r);switch(gi="",(je&&["contents","stats","archive","item","guest","machine","restock","gifts","letters","wallet"].includes(i)||je&&i==="goto"&&["book","people"].includes(r))&&_n.push({panel:je,view:gt,focus:vt,preview:vn,machineSlot:D0,tab:$i,page:It,letterIndex:pi,scroll:Wt(".leaves").scrollTop}),["deliver","listen","ding","mute"].includes(i)||Gr(i==="close"||i==="map"||i==="toggle"&&!Mt?1:["stamp","story","today","nextPage","previousPage","look","prev","next"].includes(i)?2:0),i){case"backOrders":case"moreOrders":yt.scrollTo({left:i==="moreOrders"?yt.scrollWidth:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});return;case"close":je="";break;case"music":ol(!Si);break;case"ding":case"listen":P.mute||(Pn(),In(i==="ding"?"deliver":"merge",3));return;case"menuBack":{let n=_n.pop();if(!n)return;({panel:je,view:gt,focus:vt,preview:vn,machineSlot:D0,tab:$i,page:It,letterIndex:pi}=n),tr(),Wt(".leaves").scrollTop=n.scroll;return}case"archive":je="archive";break;case"tale":Sn=a,Ra=0,N0=!0,je="tale";break;case"construct":return a===P.area+1&&Wr(P,a)?P1(a):void 0;case"upgrade":return P1(a);case"map":Tt=!1,Mt=!0,je="",At=-1,bn();return;case"toggle":je="",Mt=!Mt,At=-1,bn();return;case"prev":case"next":gt=(gt+(i==="next"?1:7))%8;break;case"book":case"people":gt=i==="people"?7:0,je="book";break;case"travel":Tt=Tt?!1:3,qo();return;case"kitchen":Tt=4,qo();return;case"pairs":{let n=P.cells.slice(0,63),s=n.findIndex((o,l)=>q.isItem(o)&&o%8!==7&&n.indexOf(o,l+1)!==-1);if(s<0&&n.some((o,l)=>q.producer(o)&&n.some((h,c)=>c!==l&&o===h&&q.levelAt(P,l)===q.levelAt(P,c))))return Ft("\u540C\u6B3E\u540C\u7EA7\u53D1\u5C04\u5668\u53EF\u62D6\u52A8\u5408\u6210");if(s<0)return Ft("\u6CA1\u6709\u53EF\u914D\u5BF9\u7269\u54C1\uFF0C\u9009\u4E00\u4EF6\u5165\u5E93\u6216\u51FA\u552E");At=s,mc(P.cells),B0();return}case"stats":{let n=wr(P);It=n.findIndex(s=>s.done&&!s.claimed),pi=R1(),$i=Vo!=="gifts"&&It<0&&N1()?"today":"story",It<0&&(It=n.findIndex(s=>!s.claimed)),It<0&&(It=n.length-1),je="stats";break}case"contents":je="contents";break;case"readEntry":_n.pop(),$i==="story"?It=a:pi=a,je="stats";break;case"stamp":It=a,$i="story";break;case"letterPrev":pi=Math.max(0,pi-1);break;case"letterNext":pi=Math.min(5,pi+1);break;case"letters":case"today":if(i==="letters"){pi=R1();let n=wr(P).findIndex(s=>!s.claimed);It=Math.max(0,n)}je="stats",$i="today";break;case"story":$i=i;break;case"previousPage":It=Math.max(0,It-1);break;case"nextPage":It=Math.min(wr(P).length-1,It+1);break;case"goto":if(r==="book"||r==="people"){gt=r==="book"?0:7,je="book";break}Mt=r!=="work",Tt=r==="garden"?3:r==="diner"?4:!1,je="",At=-1,bn();return;case"restock":case"gifts":case"wallet":case"settings":case"bag":case"bathMenu":je=i;break;case"look":vn=a;break;case"machine":D0=-1,vn=0,vt=a,je=i;break;case"details":case"guest":case"item":vt=a,je=i;break;case"pool":if(!P.area||a&&!P.tub)return;Mn=a,je="bath";break;case"bath":return er("bath",a,Mn);case"raisePool":return Mn?er("raiseTub"):er("buy",1);case"import":ht("restore").click();return;case"export":{let n=document.createElement("a");n.href=URL.createObjectURL(new Blob([JSON.stringify(P)],{type:"application/json"})),n.download="\u80D6\u6A58\u65C5\u9986-"+P.rev+".json",n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),3e4);return}default:return er(i,a)}tr()};ht("restore").onchange=async e=>{let t=e.target.files[0];if(e.target.value="",!!t)try{if(t.size>65536)throw Error();let i=JSON.parse(await t.text());if(!q.valid(i))throw Error();Xo=i,je="restore",tr()}catch{Ft("\u65E0\u6CD5\u8BC6\u522B\u5B58\u6863\uFF0C\u539F\u8FDB\u5EA6\u672A\u6539\u53D8")}};function I1(){if(Ca||!P)return;let e=P.energy,t=P.bank,i=P.soup,r=P.tub?.soup;if(q.tick(P),e!==P.energy&&O1(),Mt&&(t!==P.bank||i!==P.soup||r!==P.tub?.soup)&&qo(),ht("bathClock")&&(ht("bathClock").textContent=xn(gc(Mn).left)),ht("timer")&&(ht("timer").textContent=P.energy===100?"\u5DF2\u6EE1":xn(120-P.partial)),(je==="wallet"&&P.energy!==e||["bath","details"].includes(je)&&(i!==P.soup||r!==P.tub?.soup))&&tr(),je==="details"&&P.orders[vt]?.cd>=0){let a=ht("swapTimer");a&&(P.orders[vt].cd?a.textContent=xn(P.orders[vt].cd):tr())}}function B1(e){q.migrateSupply(e),e.gold??=e.gems??5,delete e.gems,delete e.daily}async function R5(){Ct=await(await fetch("./data.json")).json(),q=b1(Ct);let[e]=await Promise.all([w1(q.valid),E1("inn",104,0),E1("machines",35,104)]);yr[87]=Ac,yr[36]=il(!1),yr[81]=il(!0);for(let t=0;t<6;t++)yr[40+t]=rl(t,!0),yr[48+t]=yr[54+t]=rl(t,!1);if(P=e||q.fresh(),B1(P),q.fill(P),q.tick(P),e||(P.rev++,await lc(P)),Mt=!0,bn(),ht("loading").remove(),setInterval(I1,1e3),setInterval(E5,1e3),document.addEventListener("visibilitychange",()=>{vc(),I1()}),location.protocol==="file:")cc=!0;else if("serviceWorker"in navigator)try{await navigator.serviceWorker.register("./sw.js"),await navigator.serviceWorker.ready,cc=!0,je==="settings"&&tr()}catch{}}R5().catch(e=>{console.error(e),ht("loading").textContent="\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u5B58\u50A8\u548C\u7F51\u7EDC\u540E\u5237\u65B0\u3002\u539F\u5B58\u6863\u5DF2\u4FDD\u7559\u3002"});})();
