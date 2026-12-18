"use strict";(()=>{var ei=(e,t,i)=>'<svg aria-hidden="true" class="'+i+'" viewBox="'+e+'" fill="none" stroke="#63382e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+t+"</svg>",Y0=ei("0 0 120 86",`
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
</g>`,"boss"),Pa=ei("0 0 34 29",'<path fill="#fff0cd" d="M2 15C2-2 32-3 32 15Q32 27 17 27T2 15Z"/><path d="M11 24v-6m11 6v-6" stroke-width="2"/>',"paw"),Hr=ei("-14 -14 28 28",'<path fill="#ffacc0" stroke="#983f43" stroke-width="1.4" d="M0-7C6-19 13-7 7-4C19-3 12 9 6 5C9 16-6 16-5 5C-15 11-18-5-7-4C-13-10-2-17 0-7Z"/><circle r="3.8" fill="#ffe38c" stroke="none"/>',"blossom"),mc=Y0,MM=Y0+"<strong>\u5408 \u6210</strong>"+Pa+Pa+Hr,Z0=Hr;var gc=ei("0 0 80 76",`
<path fill="#e8564b" d="M26 22L18 9Q26 2 39 10Q50-1 62 8L54 22Z"/>
<path fill="#ff8271" d="M28 18C5 35-13 70 41 70S74 32 52 18Z"/>
<path stroke="#c84944" stroke-width="6" d="M14 55Q28 74 64 56"/>
<rect fill="#ffdc68" x="23" y="15" width="34" height="8" rx="4"/>
<g stroke="#8c462b" fill="#ffcf51"><circle cx="40" cy="46" r="16"/><path stroke="#fff6a9" d="M29 44Q32 33 43 35"/></g>
<path fill="#e99841" stroke="#ad592b" d="M36 42h8v8h-8z"/>
<path stroke="#ffe3ac" d="M19 39l5-6"/>
`,"purse");function Q0(e,t,i=!1){if(!e||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let r=e.getBoundingClientRect(),a=t.getBoundingClientRect(),n=t.querySelector(".counter").getBoundingClientRect(),s=r.x+r.width/2-a.x,o=r.y+r.height/2-a.y;for(let l=0;l<11;l++){let h=document.createElement("i"),c=l*2.4,u=(.09+.12*(l%4)/3)*a.width;h.className="confetti",h.innerHTML=i?t.querySelector(".counter img").outerHTML:l%3===0?Z0:l%3===1?"<b>\u2665</b>":"<em>\u2726</em>",h.style.left=s+"px",h.style.top=o+"px",t.append(h);let d=Math.sin(c)*u,p=Math.cos(c)*u;h.animate([{transform:"scale(.1)"},{transform:"translate("+d+"px,"+(p-18)+"px) scale(1.1)",offset:.4},{opacity:0,transform:"translate("+(i?n.x-a.x-s:d*1.4)+"px,"+(i?n.y-a.y-o:p-55)+"px) scale(.55) rotate(40deg)"}],{duration:680+l*29,delay:l*14,fill:"both",easing:"ease-out"}).onfinish=()=>h.remove()}}var P1=ei("0 0 128 104",`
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
<path stroke="#ffe2a4" stroke-width="4" d="M64 44L64 36L74 41"/></g>`,"rice"),vc=Y0+P1+Pa+Pa+Hr+ei("0 0 40 45",'<path fill="#ffe36e" stroke-width="2" d="M13 2Q14 15 24 16Q15 17 12 31Q11 19 2 17Q12 14 13 2ZM30 23Q31 31 38 32Q31 33 29 42Q28 34 22 33Q29 30 30 23Z"/>',"glints"),Vs="M20 14Q36 9 53 12L91 9L109 11Q161 7 203 12L259 10L271 13L318 10L353 14Q376 16 374 35L377 64L374 82L376 125L373 139L375 162Q374 185 351 184L300 187L276 185Q223 190 175 185L132 187L85 184L41 188L24 184Q4 183 6 162L4 131L7 112L4 72L7 56L6 33Q5 18 20 14Z",U1=ei("0 0 380 196",`
<defs>
<pattern id="fiber" width="41" height="36" patternUnits="userSpaceOnUse"><path stroke="#dcb270" opacity=".22" stroke-width="1" d="M8 13l3-1M29 30l2 1M23 3l1 1M4 26h1"/></pattern>
<linearGradient id="wash" x2=".15" y2="1"><stop stop-color="#ffeaba"/><stop offset=".26" stop-color="#fffbed"/><stop offset=".75" stop-color="#fff9e6"/><stop offset="1" stop-color="#ffe6bb"/></linearGradient>
</defs>
<path d="${Vs}" transform="translate(0 4)" fill="#d6a26b" stroke-width="2"/>
<path d="${Vs}" fill="url(#wash)" stroke="#855239" stroke-width="2.4"/>
<path d="${Vs}" fill="url(#fiber)"/>
<path d="${Vs}" transform="translate(8 7) scale(.958 .925)" stroke="#d59860" stroke-dasharray="4 5 6 4" stroke-width="1.3"/>
<path fill="#eb9269" opacity=".22" stroke="none" d="M13 142Q22 153 39 149Q65 144 71 163Q99 151 110 178L26 180Q10 174 13 142"/>
<g stroke="#ad6550" stroke-width="1.8"><path d="M6 183Q25 161 74 157M36 165L34 149M52 161L65 171"/>
<path fill="#8bb69a" d="M20 173Q9 164 16 152Q26 157 20 173ZM44 163Q47 147 60 145Q58 157 44 163Z"/></g>
<path fill="#ffaab0" stroke="none" d="M82 148q14-7 8 1q-8 8-8-1M111 172q-10-11 0-8q6 2 0 8M313 35q10-13 12-6q0 6-12 6"/>
`,"stationery").replace("<svg ",'<svg preserveAspectRatio="none" '),_c=ei("0 0 96 34",'<path fill="#85c6b9" opacity=".82" stroke="none" d="M1 5L94 2L91 7L95 12L91 16L94 23L91 28L3 32L5 27L1 21L4 15L1 11L4 8Z"/><path stroke="#f5f4cd" opacity=".8" stroke-width="4" d="M11 24L20 10M26 23L35 9M41 22L50 8M56 21L65 7M71 20L80 6"/>',"tape"),xc=ei("0 0 144 52",'<path fill="#ae5538" d="M20 23L2 26L10 35L4 47L29 43L117 41L141 45L134 32L141 23L121 20Z"/><path fill="currentColor" d="M15 10Q66 1 127 7L131 40Q77 35 16 45Z"/><path stroke="#ffe6b2" stroke-width="1.4" stroke-dasharray="3 4" d="M20 14Q69 6 123 11M22 40Q77 31 126 36"/>',"nameBand"),yc=ei("0 0 36 32",'<path fill="currentColor" stroke="none" d="M8 21C15 8 21 10 28 21Q33 32 21 29Q18 27 14 29Q2 32 8 21ZM2 12C0 5 7 6 9 13S3 21 2 12ZM10 7C9-2 17-1 17 7S10 13 10 7ZM20 6C22-2 29 1 26 8S18 13 20 6ZM28 13C30 6 37 8 34 15S26 20 28 13Z"/>',"print"),J0=U1+_c+Hr+Hr,Mc=(e,t)=>"<b>"+xc+"<i>"+e+"</i>"+(t?Pa+Pa:"")+"</b>",$0="<em>\u8F7B\u89E6\u7EE7\u7EED"+yc+"</em>",D1=ei("0 0 360 490",`
<defs>
 <pattern id="fleck" width="47" height="39" patternUnits="userSpaceOnUse"><path d="M6 12l3 1m26 19 2-1M28 4l1 1M4 25l1 1" stroke="#b7884b" stroke-width=".85" opacity=".18"/></pattern>
 <linearGradient id="linen" x2=".1" y2="1"><stop stop-color="#ffe7be"/><stop offset=".23" stop-color="#fffaf0"/><stop offset=".74" stop-color="#fff9e9"/><stop offset="1" stop-color="#ffeac7"/></linearGradient>
 <path id="pageEdge" d="M27 13Q41 8 77 12L121 9Q209 14 259 10L324 12Q353 8 351 41L353 130L351 178L354 275L352 340L353 453Q352 481 329 477L265 480L182 477Q130 481 105 478L36 480Q5 481 8 452L6 361L8 308L6 231L9 174L7 103L9 36Q8 17 27 13Z"/>
</defs>
<use href="#pageEdge" transform="translate(0 4)" stroke="#66372c" fill="#cb875a" stroke-width="4"/>
<use href="#pageEdge" fill="url(#linen)" stroke="#724531" stroke-width="2.4"/>
<use href="#pageEdge" fill="url(#fleck)"/>
<use href="#pageEdge" transform="translate(6 7) scale(.967 .971)" stroke="#cb9161" stroke-width="1.2" stroke-dasharray="4 5 6 4"/>
`,"folio").replace("<svg ",'<svg preserveAspectRatio="none" '),N1=ei("0 0 85 58",`<path d="M3 51Q26 20 79 16M32 29L39 7M53 22L72 38" stroke="#8d533d" stroke-width="3"/>
<path d="M16 36Q2 27 14 8Q29 23 16 36M49 20Q58 3 72 5Q69 16 49 20M36 28Q40 46 56 46Q52 31 36 28" fill="#90b67a" stroke="#597057" stroke-width="1.7"/>
<path d="M15 16l1 15M64 10l-11 8M49 41l-10-9" stroke="#fff2be" stroke-width="1.6"/>`,"twig"),O1=ei("0 0 50 52",`<path fill="#c44f43" d="M9 16Q5 6 11 5Q17 5 22 11Q27 9 32 11Q44-2 42 16Q49 25 45 36Q42 46 24 46Q3 46 4 31Q4 21 9 16Z"/>
<path fill="#ee7c62" stroke="none" d="M10 20Q18 11 34 14Q44 16 43 29Q39 40 25 40Q-1 38 10 20"/>
<path d="M18 21l14 14m0-14L18 35" stroke="#fffdeb" stroke-width="4.6"/><path d="M11 15l2-5 4 4m18 0 4-4v6" fill="#ffc297" stroke="none"/>`,"knot"),F1=xc.replace("<svg ",'<svg preserveAspectRatio="none" '),fc=N1+Hr+Hr,B1=ei("0 0 46 40",'<path d="M18 7 4 21l15 12-1-7q17-4 23 8Q39 15 18 15Z" fill="#f9b660"/>',"backArrow");function bc(e,t){return D1+"<h2>"+(t?'<button aria-label="\u8FD4\u56DE\u4E0A\u4E00\u7EA7" data-key="'+t+'">'+B1+"</button>":"<i>"+fc+"</i>")+'<strong class="'+(e.length>=8?"longTitle":e.length>5?"midTitle":"")+'">'+F1+"<span>"+e+'</span></strong><button aria-label="\u5173\u95ED" data-key="close">'+O1+'</button></h2><i class="footSprig">'+fc+"</i>"+_c}var Gs=yc,Sc="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 120" stroke="#643a33" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round">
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
</svg>`),wc=ei("0 0 320 130",`
<path stroke="none" fill="#f9d9a3" d="M4 93Q20 74 51 85Q47 33 95 38Q129 -5 174 20Q222 2 246 43Q306 31 307 85Q325 87 315 112L5 113Z"/>
<path fill="#fff3cd" stroke="none" d="M16 84Q12 66 41 68Q69 14 117 48Q134 54 118 72L51 85M201 64Q207 38 230 54Q248 19 272 52Q312 54 303 67Z"/>
<path fill="#9dc3ab" stroke="none" d="M6 102Q24 66 55 79Q81 49 127 86L204 102Q258 32 307 89L316 112L6 113Z"/>
<path fill="#609888" stroke="none" d="M6 102Q33 75 70 97Q83 82 102 96L234 100Q255 85 277 96Q295 73 312 96L317 111H5Z"/>
<path stroke="#92533c" stroke-width="2" fill="#c05540" d="M251 101V63H256V101ZM281 101V63H286V101ZM246 70H291V74H246ZM240 57Q266 62 297 57L294 63Q270 67 243 63Z"/>
<path fill="#ffdda0" stroke="#ab7047" d="M7 105Q153 110 313 105L310 117Q170 122 10 117Z"/>
<ellipse fill="#bf7752" stroke="none" cx="159" cy="111" rx="65" ry="6"/>
<path stroke="#fffcde" stroke-width="4" d="M21 111h31m209 1h18m-229-9h8"/>
<path fill="#fff6b5" stroke="#c8873f" stroke-width="1.5" d="M86 30Q86 41 96 43Q86 43 84 56Q84 44 74 43Q84 40 86 30M224 21Q225 28 232 29Q225 30 223 37Q223 30 216 29Q223 28 224 21"/>
`,"hills");var Wi=[null,{title:"\u7AF9\u7B52\u91CC\u7684\u56DE\u4FE1",at:1,guest:0,icon:64,item:"\u5F15\u6CC9\u7AF9\u7B52",scene:"\u77F3\u6C60\u8FB9",intro:"\u80D6\u6A58\uFF0C\u8FD9\u5C01\u4FE1\u5728\u90AE\u5C40\u8EBA\u4E86\u5341\u5E74\u3002\u6536\u4EF6\u4EBA\u5199\u7684\u662F\u300C\u7B2C\u4E00\u4E2A\u56DE\u6765\u64E6\u4EAE\u62DB\u724C\u7684\u732B\u300D\u3002",question:"\u4FE1\u91CC\u753B\u4E86\u534A\u622A\u7AF9\u7B52\uFF0C\u548C\u4F60\u722A\u5B50\u5E95\u4E0B\u90A3\u622A\u4E00\u6A21\u4E00\u6837\u3002",replies:[["\u54A6\uFF0C\u91CC\u9762\u597D\u50CF\u6709\u58F0\u97F3","\u5618\u2026\u2026\u6709\u6C34\u58F0\uFF01\u628A\u7AF9\u7B52\u63A5\u56DE\u77F3\u6C60\uFF0C\u5C71\u6CC9\u5C31\u80FD\u81EA\u5DF1\u627E\u5230\u8DEF\u3002"],["\u7FFB\u8FC7\u6765\u770B\u770B\u80CC\u9762","\u80CC\u9762\u523B\u7740\u7BAD\u5934\uFF0C\u6307\u5411\u5C71\u6CC9\u3002\u539F\u6765\u8FD9\u622A\u7AF9\u7B52\u662F\u9732\u5929\u6C60\u7684\u8FDB\u6C34\u53E3\uFF01"]],end:"\u4FE1\u672B\u8FD8\u6709\u4E00\u53E5\uFF0C\u6CC9\u6C34\u518D\u54CD\u7684\u65F6\u5019\uFF0C\u8BB0\u5F97\u70B9\u4EAE\u7B49\u5BA2\u4EBA\u7684\u706F\u3002"},{title:"\u4E3A\u665A\u5F52\u7684\u4EBA\u7559\u706F",at:5,guest:1,icon:62,item:"\u67AB\u53F6\u8FCE\u5BA2\u706F",scene:"\u65E7\u5927\u5385",intro:"\u6211\u5C0F\u65F6\u5019\uFF0C\u70E4\u574F\u4E86\u7B2C\u4E00\u76D8\u5C0F\u997C\u5E72\u3002\u90A3\u665A\u6211\u8EB2\u5728\u95E8\u5916\uFF0C\u76F4\u5230\u4F60\u5916\u5A46\u70B9\u4EAE\u4E86\u8FD9\u76CF\u706F\u3002",question:"\u6211\u8BB0\u5F97\u90A3\u76CF\u706F\u3002\u53EF\u5B83\u7684\u706F\u7F69\u600E\u4E48\u5C11\u4E86\u4E00\u89D2\uFF1F",replies:[["\u662F\u88AB\u4F60\u54AC\u6389\u7684\u5417\uFF1F","\u624D\u6CA1\u6709\uFF01\u90A3\u662F\u7ED9\u706F\u5149\u7559\u7684\u5C0F\u7A97\u3002\u7167\u5728\u5730\u4E0A\uFF0C\u4F1A\u6709\u4E00\u7247\u67AB\u53F6\u3002"],["\u8BA9\u5149\u4ECE\u7F3A\u53E3\u900F\u51FA\u53BB\u5427","\u5BF9\u5566\uFF01\u8BA9\u665A\u5F52\u7684\u5BA2\u4EBA\u8DDF\u7740\u90A3\u7247\u5C0F\u5C0F\u7684\u5149\uFF0C\u627E\u5230\u5927\u5385\u91CC\u7684\u70ED\u8336\u3002"]],end:"\u628A\u706F\u6302\u56DE\u5927\u5385\u5427\u3002\u90A3\u5929\u5916\u5A46\u8FD8\u628A\u4E00\u9897\u6A31\u6843\u6838\uFF0C\u57CB\u5728\u4E86\u7A97\u5916\u3002"},{title:"\u7A97\u5916\u7684\u7B2C\u5341\u4E2A\u6625\u5929",at:12,guest:4,icon:79,item:"\u8001\u6A31\u6811\u82D7",scene:"\u957F\u6EE1\u9752\u82D4\u7684\u540E\u9662",intro:"\u679C\u519C\u6258\u6211\u628A\u8FD9\u76C6\u6811\u9001\u6765\u3002\u5341\u5E74\u524D\u7A97\u5916\u90A3\u9897\u6A31\u6843\u6838\uFF0C\u5DF2\u7ECF\u957F\u5F97\u5FEB\u628A\u82B1\u76C6\u6491\u7834\u5566\u3002",question:"\u5B83\u7684\u679D\u5934\u7CFB\u7740\u5C0F\u7EB8\u6761\uFF0C\u5199\u7740\u300C\u82B1\u5F00\u7684\u65F6\u5019\uFF0C\u5927\u5BB6\u4E00\u8D77\u5403\u996D\u300D\u3002",replies:[["\u6211\u4EEC\u628A\u5B83\u79CD\u5728\u5C0F\u6865\u8FB9\u5427","\u90A3\u513F\u671D\u5357\uFF0C\u9C7C\u6E38\u8FC7\u6765\u65F6\uFF0C\u8FD8\u80FD\u8EB2\u5728\u82B1\u5F71\u91CC\u4E58\u51C9\u3002"],["\u7ED9\u6811\u4E0B\u7559\u4E00\u5F20\u957F\u684C","\u6211\u6765\u91CF\u5730\u65B9\u3002\u684C\u8FB9\u8981\u591A\u7559\u4E00\u4E2A\u4F4D\u7F6E\uFF0C\u7ED9\u6700\u540E\u4E0A\u83DC\u7684\u90A3\u53EA\u732B\u3002"]],end:"\u6811\u4EA4\u7ED9\u4F60\u4E86\u3002\u7B49\u9662\u5B50\u6536\u62FE\u597D\uFF0C\u8BB0\u5F97\u8BF7\u753B\u5BB6\u6765\u753B\u4E00\u5E45\u5F00\u82B1\u7684\u6837\u5B50\u3002"},{title:"\u8FDF\u5230\u5341\u5E74\u7684\u6625\u591C\u5BB4",at:20,guest:3,icon:63,item:"\u6625\u5BB4\u6696\u5E18",scene:"\u6599\u7406\u5E97\u95E8\u524D",intro:"\u6211\u7167\u7740\u5EAD\u9662\u7684\u82B1\u753B\u4E86\u8FD9\u5E45\u6696\u5E18\u3002\u9ED1\u732B\u6559\u6388\u5728\u65E7\u8D26\u672C\u91CC\u627E\u5230\u4E86\u5F53\u5E74\u7684\u83DC\u5355\uFF0C\u6700\u540E\u4E00\u9053\u83DC\u8FD8\u7A7A\u7740\u3002",question:"\u5916\u5A46\u6BCF\u5E74\u90FD\u628A\u6700\u540E\u4E00\u9053\u83DC\u7559\u7ED9\u5BA2\u4EBA\u8D77\u540D\u5B57\u3002\u8FD9\u6B21\uFF0C\u8F6E\u5230\u6211\u4EEC\u5566\u3002",replies:[["\u53EB\u5B83\u300C\u56DE\u5BB6\u7684\u8DEF\u300D","\u597D\uFF0C\u6211\u5C31\u628A\u7AF9\u7B52\u3001\u706F\u548C\u5C0F\u6865\u90FD\u7EE3\u4E0A\u53BB\u3002\u987A\u7740\u8FD9\u6761\u8DEF\uFF0C\u8C01\u90FD\u627E\u5F97\u5230\u5BB6\u3002"],["\u53EB\u5B83\u300C\u591A\u4E00\u53CC\u7B77\u5B50\u300D","\u597D\uFF0C\u6211\u5728\u5E18\u89D2\u6DFB\u4E86\u4E00\u53CC\u5C0F\u7B77\u5B50\u3002\u4EE5\u540E\u4E34\u65F6\u8D76\u6765\u7684\u670B\u53CB\uFF0C\u4E5F\u80FD\u5750\u4E0B\u6765\u5403\u996D\u3002"]],end:"\u6302\u4E0A\u6696\u5E18\uFF0C\u5F00\u95E8\u5427\u3002\u7B2C\u4E00\u684C\u5BA2\u4EBA\uFF0C\u5DF2\u7ECF\u7B49\u5728\u6A31\u82B1\u6811\u4E0B\u4E86\u3002"}],Wr=(e,t)=>t>e.area&&!!e.replies?.[t-1],Cn=(e,t)=>!!Wi[t]&&t===e.area+1&&e.done>=Wi[t].at&&!Wr(e,t);function Tc(e,t,i){if(!Cn(e,t)||![1,2].includes(i))return"\u8FD9\u6BB5\u6545\u4E8B\u5C1A\u672A\u5F00\u542F\u6216\u5DF2\u7ECF\u5B8C\u6210";e.replies??=[0,0,0,0],e.replies[t-1]=i}function Ec(e){let t=e.replies;return t===void 0||Array.isArray(t)&&t.length===4&&t.every((i,r)=>[0,1,2].includes(i)&&(!i||r<=e.area&&(r===0||e.done>=Wi[r+1].at)))}function Ac(e,t,i,r){return Wi.slice(1).map((a,n)=>{let s=n+1,o=s<=e.area,l=Wr(e,s),h=Cn(e,s),c=o?"\u5DF2\u7528\u4E8E"+t.areas[s].name:l?"\u5DF2\u6536\u597D \xB7 "+t.areas[s].name:h?"\u6709\u65B0\u7684\u5BF9\u8BDD":s>e.area+1?"\u5148\u5F00\u653E"+t.areas[s-1].name:"\u4EA4\u4ED8 "+a.at+" \u5355\u5F00\u542F";return r("tale:"+s,i(a.icon)+"<span>"+a.title+"<small>"+a.item+" \xB7 "+c+"</small></span><b>"+(o||l?"\u56DE\u770B":"\u672A\u5F00\u542F")+"</b>","memory",!o&&!l&&!h)}).join("")}function Hs(e,t){let i=Wi[e],r=i.replies[t-1];return[[i.guest,i.intro],[6,i.question+r[0]+(r[0].endsWith("\uFF1F")?"":"\u3002")],[i.guest,r[1]],[i.guest,i.end]]}function Cc(e,t,i,r,a,n,s){let o=Wi[i],l=t.areas[i],h=Hs(i,e.replies?.[i-1]||1);if(r===h.length)return n("advance",'<span class="souvenir">'+J0+"<small>\u6625\u591C\u5BB4 \xB7 \u7B2C "+i+" \u5E55</small>"+a(o.icon)+"<b>\u83B7\u5F97"+o.item+"</b><span>\u5DF2\u5B58\u5165\u624B\u8D26<br>\u6269\u5EFA"+l.name+"\u65F6\u4F7F\u7528</span>"+$0+"</span>","sceneTap");let[c,u]=h[r],d=c===6;return n("advance",a(d?46:48+c,r===3?"actor stay":"actor")+'<span class="speech">'+J0+Mc(d?"\u80D6\u6A58":s[c],d)+"<small>"+o.title+"</small><span>"+u+"</span>"+$0+"</span>","sceneTap "+(d?"fromRight":"fromLeft"))}function K0(e){let[t,i,r,a,n]=e?["#874008","#cf740c","#ffbd28","#fff6a3","#bb5a06"]:["#354f6d","#6883a7","#d0e2f6","#ffffff","#59779c"],s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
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
 <path d="M75 48l2 6 7 2-7 2-2 7-2-7-7-2 7-2Z" fill="#fff"/></g></svg>`;return"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s)}function el(e,t){let i="#55342f",r=["#a6b8ce","#fffaf5","#ffbb6c","#fff7e8","#f9e4c9","#4a4862"][e],a=["#41639a","#fc94a4","#8cb85a","#568fa6","#e984a8","#8572a8"][e],n=c=>e===4?"#775342":e===3?c?"#444459":"#e58038":r,s=e===5?"#ffda77":"#38242a",o=['<path d="M37 22l4 12m9-13v15m13-14-4 12" stroke="#6a7f9a" stroke-width="5"/>',"",'<path d="M36 23l5 11m9-14v14m14-11-5 11M11 51l10 3M89 51l-10 3" stroke="#dc7630" stroke-width="5"/>','<path fill="#ee9849" d="M13 39Q25 15 47 23Q46 38 13 44Z"/><path fill="#464355" d="M58 22Q81 23 88 45Q62 44 58 22Z"/>','<path fill="#866254" d="M17 47Q21 30 42 40Q50 43 58 40Q81 30 83 49Q79 61 50 65Q18 59 17 47Z"/>',""][e],l=['<path fill="#395a8b" d="M23 22Q20 3 50 5Q80 3 77 22Z"/><path fill="#4b76b4" d="M23 21H77Q65 35 23 21"/><circle fill="#ffcc62" cx="50" cy="14" r="5"/>','<path fill="#fa7298" d="M71 21Q47 5 55 30L70 27Q94 41 84 17Z"/><circle fill="#ffd472" cx="70" cy="24" r="4"/>','<circle fill="#ffa829" cx="50" cy="16" r="11"/><path fill="#7bb745" d="M50 9Q52 0 65 5Q60 12 50 9Z"/>','<path fill="#356595" d="M47 11l3-6m-26 19Q22 10 50 10Q85 5 75 23Q53 29 24 24Z"/>','<g fill="#ff8cb6" stroke-width="1.5">'+Array.from({length:5},(c,u)=>'<ellipse cx="71" cy="15" rx="6" ry="8" transform="rotate('+u*72+' 71 23)"/>').join("")+'<circle cx="71" cy="23" r="5" fill="#ffcf58"/></g>','<g fill="none" stroke="#ebad4f" stroke-width="3"><circle cx="31" cy="48" r="12"/><circle cx="69" cy="48" r="12"/><path d="M43 48h14"/></g>'][e],h=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 ${t?80:118}"><g stroke="${i}" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" fill="${r}">
 ${t?"":`<path d="M70 94Q94 94 85 74Q79 70 77 78Q81 88 69 86Z"/><ellipse cx="36" cy="109" rx="10" ry="6"/><ellipse cx="64" cy="109" rx="10" ry="6"/><path fill="${a}" d="M31 63Q18 76 22 104Q50 114 78 104Q82 76 69 63Z"/><path fill="#fff3dc" d="M32 72L54 100L67 72H58L46 98L39 72Z"/><path fill="#ffca64" d="M23 91H77V99H23Z"/><ellipse cx="25" cy="85" rx="8" ry="11"/><ellipse cx="75" cy="85" rx="8" ry="11"/>`}
 <path fill="${n(0)}" d="M12 45Q8 9 15 10Q21 9 39 25"/><path fill="${n(1)}" d="M88 45Q92 9 85 10Q79 9 61 25"/>
 <g stroke="none"><path fill="#ffacaf" d="M17 36V17L32 29M83 36V17L68 29"/></g>
 <path d="M12 36Q25 20 50 20Q75 20 88 36C106 66 79 76 50 76S-6 66 12 36" stroke="none"/>
 <g stroke="none">${o}<ellipse fill="#fff4da" cx="50" cy="62" rx="23" ry="12"/><g fill="#ff9c94"><ellipse cx="21" cy="56" rx="7" ry="4"/><ellipse cx="79" cy="56" rx="7" ry="4"/></g></g>
 <path d="M12 36C-6 66 21 76 50 76S106 66 88 36M34 22Q50 18 66 22" fill="none"/>
 <g stroke="${s}" stroke-width="4" fill="none">${e===1||e===3?'<path d="M26 49q5-8 10 0m28 0q5-8 10 0"/>':'<path d="M31 45v5M69 45v5"/>'}</g>
 <path d="M42 58q4 7 8-1q4 8 8 1M48 54h4l-2 2Z" fill="none"/><path stroke-width="2" d="M14 56l-11-2m12 7L5 64m81-8 11-2m-12 7 10 3"/>${l}</g></svg>`;return"data:image/svg+xml;charset=UTF-8,"+encodeURIComponent(h)}var Rc=[["\u6850\u6728\u5C0F\u67DC","\u53CC\u5C42\u5E03\u67DC","\u5377\u5DFE\u6597\u67DC","\u84DD\u5E18\u8863\u67DC","\u91D1\u6885\u5927\u8863\u6A71"],["\u7682\u9999\u85E4\u7BEE","\u63D0\u6881\u6D74\u7BEE","\u82B1\u9999\u6D74\u7BEE","\u53CC\u5C42\u6C64\u6D74\u67B6","\u6A31\u82B1\u6D74\u5177\u8F66"],["\u9752\u53F6\u8336\u76D2","\u539F\u53F6\u8336\u7BB1","\u53CC\u7F50\u8336\u5323","\u56DB\u5B63\u8336\u67DC","\u7389\u58F6\u8336\u9601"],["\u5E03\u4E01\u63A8\u8F66","\u53CC\u62FC\u70B9\u5FC3\u8F66","\u6761\u7EB9\u7BF7\u8F66","\u53CC\u5C42\u86CB\u7CD5\u8F66","\u8349\u8393\u751C\u54C1\u94FA"],["\u7D20\u84DD\u82B1\u6D12","\u94DC\u5634\u82B1\u6D12","\u96CF\u83CA\u82B1\u6D12","\u6A31\u82B1\u82B1\u6D12","\u938F\u91D1\u5FA1\u82B1\u6D12"],["\u5C0F\u996D\u53F0","\u5907\u6599\u53F0","\u5BFF\u53F8\u6848\u53F0","\u6696\u5E18\u98DF\u644A","\u9752\u74E6\u6599\u7406\u5C4B"],["\u9C9C\u9C7C\u6728\u7BB1","\u51B0\u9C9C\u9C7C\u7BB1","\u9C7C\u867E\u9C9C\u6876","\u53CC\u5C42\u6D77\u9C9C\u67B6","\u6D6A\u82B1\u6D77\u9C9C\u94FA"]],Ua=(e,t)=>Rc[e][t-1],Rn=(e,t)=>104+e*5+t-1;function Lc({G:e,s:t,focus:i,slot:r,preview:a,pic:n,btn:s,title:o,wide:l}){let h=e.machines[i],c=t.cells[r]===h?e.levelAt(t,r):e.rank(t,i),u=t.cells.includes(h),d=a||Math.min(5,c+1),p=u&&c<5,_=(F,E)=>"<figure><small>"+E+"</small>"+n(Rn(i,F))+"<figcaption>"+Ua(i,F)+"</figcaption></figure>",v=_(c,u?"\u5F53\u524D \xB7 "+c+" \u7EA7":"\u521D\u59CB \xB7 1 \u7EA7"),g=c===d?v:v+"<b>\u279C</b>"+_(d,d+" \u7EA7"+(c+1===d?" \xB7 \u4E0B\u4E00\u7EA7":" \xB7 \u9884\u89C8")),m=Rc[i].map((F,E)=>{let C=E+1;return s("look:"+C,n(Rn(i,C))+"<span>"+C+" \u7EA7</span>",(u&&C===c?"owned ":"")+(C===d?"picked":""))}).join(""),M=(F,E)=>"<div>"+F+"<strong>"+E(c)+"%</strong>"+(d!==c?"<span>\u2192</span><strong>"+E(d)+"%</strong>":"")+"</div>",x=M("\u53CC\u4EFD\u6982\u7387",F=>e.chance(t,i,F))+M("\u76F4\u63A5\u4EA7\u51FA\u4E8C\u9636\u53CA\u4EE5\u4E0A",F=>(F-1)*10)+M("\u5176\u4E2D\u76F4\u63A5\u4EA7\u51FA\u4E09\u9636",F=>Math.max(0,F-3)*4),S=p?l("gifts","\u67E5\u770B\u8865\u7ED9\u793C \xB7 "+e.gifts(t)+" \u5305","ok"):l("close",u?"\u5DF2\u6EE1\u7EA7":"\u5C1A\u672A\u89E3\u9501");return o(e.items[h]+" \xB7 \u53D1\u5C04\u5668")+'<div class="workshop"><div class="compare">'+g+'</div><div class="variants">'+m+'</div><div class="rates">'+x+"</div><p>\u628A\u4E24\u53F0\u540C\u6B3E\u540C\u7EA7\u53D1\u5C04\u5668\u62D6\u5230\u4E00\u8D77\uFF0C\u5408\u6210\u66F4\u9AD8\u4E00\u7EA7\u3002\u6BCF\u53F0\u90FD\u80FD\u72EC\u7ACB\u751F\u4EA7\u3002</p>"+S+"</div>"}var br=e=>(e.chapters||0).toString(2).split("1").length-1;function Da(e){let t=new Set(e.seen),i=(o,l,h,c="work")=>({name:o,value:Math.min(l,h),target:h,go:c,done:l>=h}),r=(o,l)=>i(o,+(e.area>=l),1,l===3?"garden":l===4?"diner":"home"),a=(o,l,h)=>i(o,[...t].filter(c=>c>=l&&c<l+8).length,h),n=e.decor.reduce((o,l)=>o+l,0);return[["\u5C71\u95E8\u8FCE\u5BA2",60,[i("\u63A5\u5F85\u9996\u6279\u5BA2\u4EBA",e.done,3),r("\u4FEE\u597D\u9732\u5929\u6E29\u6CC9",1),i("\u7D2F\u8BA1\u4EA4\u4ED8\u4E94\u4EFD\u59D4\u6258",e.done,5)],30,1],["\u5348\u540E\u8336\u9999",19,[r("\u5F00\u653E\u4F11\u606F\u5927\u5385",2),a("\u53D1\u73B0\u8336\u996E\u56FE\u9274",16,4),i("\u6DFB\u7F6E\u5BB6\u5177",n,2,"home")],60,2],["\u6A31\u6811\u521D\u5F00",75,[r("\u5F00\u8F9F\u6A31\u82B1\u5EAD\u9662",3),a("\u53D1\u73B0\u82B1\u827A\u56FE\u9274",72,4),i("\u5EAD\u9662\u6DFB\u7F6E\u77F3\u706F",e.decor[3]||0,1,"garden")],90,2],["\u6696\u5E18\u5F00\u5F20",86,[r("\u65E5\u5F0F\u6599\u7406\u5E97\u5F00\u4E1A",4),a("\u53D1\u73B0\u6599\u7406\u56FE\u9274",88,4),a("\u53D1\u73B0\u6D77\u9C9C\u56FE\u9274",96,4)],120,3],["\u719F\u5BA2\u6EE1\u5802",48,[i("\u89E3\u9501\u5BA2\u4EBA\u7559\u8A00",e.love.filter(o=>o>=3).length,6,"people"),i("\u53D1\u5C04\u5668\u5347\u5230 3 \u7EA7",(e.ranks||[]).filter(o=>o>=3).length,3,"book"),i("\u6DFB\u7F6E\u5BB6\u5177",n,12,"home")],160,4],["\u5C71\u95F4\u540D\u5BBF",95,[i("\u6536\u96C6\u5BA2\u4EBA\u7EAA\u5FF5\u7167",e.love.filter(o=>o>=15).length,6,"people"),i("\u70B9\u4EAE\u7269\u54C1\u56FE\u9274",t.size,56,"book"),i("\u6DFB\u7F6E\u5168\u90E8\u5BB6\u5177",n,20,"home")],300,8]].map(([o,l,h,c,u],d)=>({name:o,icon:l,tasks:h,silver:c,gold:u,done:h.every(p=>p.done),claimed:!!(e.chapters&1<<d)}))}function Ic(e,t){let i=Da(e)[t];if(!i?.done||i.claimed)return"\u5956\u52B1\u672A\u8FBE\u6210\u6216\u5DF2\u7ECF\u9886\u53D6";e.chapters=(e.chapters||0)|1<<t,e.coins+=i.silver,e.gold+=i.gold}function Pc(e){return["chapters","letters"].every(t=>e[t]===void 0||Number.isInteger(e[t])&&e[t]>=0&&e[t]<=63)}function k1(e,t=e.destination){let i=e.createGain(),r=e.createBiquadFilter(),a=e.createDynamicsCompressor();i.gain.value=.71,r.frequency.value=3900,r.Q.value=.45,a.threshold.value=-14,a.knee.value=10,a.ratio.value=4,i.connect(r).connect(a).connect(t);let n=e.createGain();n.gain.value=.71,n.connect(a);let s=e.createBuffer(1,Math.ceil(.014*e.sampleRate),e.sampleRate),o=s.getChannelData(0),l=41,h=0;for(let E=0;E<o.length;E++){l=Math.imul(l,1664525)+1013904223>>>0;let C=l/2147483648-1;o[E]=(C-h)*.145*Math.exp(-E/(e.sampleRate*.0023)),h=C}let c=e.createDelay(),u=e.createGain();c.delayTime.value=.137,u.gain.value=.105,i.connect(c).connect(u).connect(r);let d=[293.665,329.628,369.994,440,493.883,587.33,659.255,739.99,880,987.77,1174.66,1318.51],p=-100,_=0,v=0,g=-100,m=0,M=0,x=0;function S(E,C,z,T,w=.007,O=1,A=0,U=i){let L=e.createOscillator(),X=e.createGain(),q=e.createStereoPanner();q.pan.value=A,L.frequency.setValueAtTime(C*O,E),L.frequency.exponentialRampToValueAtTime(C,E+Math.min(.067,z*.32)),X.gain.setValueAtTime(1e-5,E),X.gain.linearRampToValueAtTime(T,E+w),X.gain.exponentialRampToValueAtTime(1e-5,E+z),L.connect(X).connect(q).connect(U),L.start(E),L.stop(E+z+.01)}function F(E,C,z,T){S(E,C,1.27,z,.013,1.006,T),S(E,C*2.006,.74,.19*z,.009,1,-T),S(E,C*3.01,.31,.064*z,.004,1,T)}return(E,C=1,z=e.currentTime,T=0)=>{let w=z+.005;if(E==="stop"){for(let A of[i,n])A.gain.setTargetAtTime(1e-4,w,.012);return}if(i.gain.setTargetAtTime(.71,w,.015),E==="tap"){v=w-p<.18?Math.min(4,v+1):0,p=w;let U=([659.26,493.88,783.99][C]||659.26)*[1,1.045,.976,1.022,.99][_++%5],L=.166/(1+v*.26);S(w,U,.143,L,.009,.48),S(w+.003,U*.5,.092,L*.58,.004,.71),S(w+.012,U*2.01,.088,L*.21,.005,.53);return}if(E==="deliver"){n.gain.setTargetAtTime(.71,w,.001);let A=e.createBufferSource();A.buffer=s,A.connect(n),A.start(w),S(w,928,.105,.1,45e-5,1.09,0,n),S(w,1864.66,2.36,.237,8e-4,1,-.08,n),S(w,1871.1,1.8,.104,.001,1,.1,n),S(w,3653,.93,.124,5e-4,1,.14,n),S(w,3665,.68,.063,7e-4,1,-.16,n),S(w,4981,.62,.112,45e-5,1,-.07,n),S(w,6714,.37,.082,36e-5,1,.09,n),S(w,8977,.19,.055,3e-4,1,-.03,n);return}if(E==="spawn"){let A=d[[0,2,1,3,2,0][x++%6]];S(w,A,.29,.124,.006,.66),S(w+.025,A*1.998,.18,.046,.01,.87);return}if(E==="move"){S(w,268,.136,.066,.006,1.26);return}if(E==="merge"){m=w-g<1.45?(m+1)%6:0;let A=w-g<.29?.62:1;g=w;let U=Math.min(7,[0,2,1,3,2,4][M++%6]+Math.floor((C-1)/2)+Math.min(2,m)),L=d[U],X=.146*A;if(S(w,[185,247,164,220,293,196,233][T],.24,X,.006,1.38),T===0)S(w+.025,L,.55,X,.02,.89,-.13),S(w+.074,L*.5,.64,X*.55,.026,1,.11);else if(T===1)for(let q=0;q<3;q++)S(w+.028+q*.051,d[U+q],.28,X*(1-q*.23),.007,.47,q*.2-.2);else if(T===2)S(w+.019,L*.5,.52,X,.004,1.06),S(w+.023,L*2.77,.132,X*.42,.003,1),S(w+.088,L,.42,X*.77,.005,1.01);else if(T===3)F(w+.023,L,X,-.22),S(w+.105,L*1.5,.64,X*.52,.014,1,.24);else if(T===5)S(w+.02,L,.32,X,.004,1.15),S(w+.085,L*1.5,.26,X*.7,.006,1.05);else if(T===6)S(w+.025,L,.43,X,.013,.42),S(w+.095,L*2,.37,X*.59,.012,.69);else{for(let q=0;q<3;q++)F(w+.039+q*.09,d[U+2*q],X*(.81-q*.19),q*.25-.25);return}F(w+.125,d[U+2],.117*A,.18),(m||C>=3)&&F(w+.215,d[U+4],.058*A,-.22);return}(E==="upgrade"?[0,2,4,7]:[1,3,6]).forEach((A,U)=>F(w+U*.087,d[A],.119-U*.012,U%2?.22:-.22))}}var Ft,il,Na,jr=70;try{let e=Number(localStorage.getItem("onsen-volume")??70);e>=0&&e<=100&&(jr=e)}catch{}function Uc(e){jr=e,Na&&Na.gain.setTargetAtTime(e/70,Ft.currentTime,.015);try{localStorage.setItem("onsen-volume",String(e))}catch{}}function Ln(){try{Ft||(Ft=new(window.AudioContext||window.webkitAudioContext),Na=Ft.createGain(),Na.gain.value=jr/70,Na.connect(Ft.destination),il=k1(Ft,Na)),Ft.state!=="running"&&Ft.resume().catch(()=>{})}catch{}}function In(e,t,i){if(il){if(e==="deliver"&&tr&&Ei&&jr>0){let r=Ft.currentTime,a=tr.gain,n=Xi/115;a.cancelScheduledValues(r),a.setTargetAtTime(n*.57,r,.012),a.setTargetAtTime(n,r+.13,.105)}il(e,t,void 0,i)}}var tr,Xr,tl,Dc=!1,Ei=!0,Xi=36;try{Ei=localStorage.getItem("onsen-music")!=="off";let e=Number(localStorage.getItem("onsen-music-volume")??36);e>=0&&e<=100&&(Xi=e)}catch{}function Nc(){tr&&(tr.gain.cancelScheduledValues(Ft.currentTime),tr.gain.setTargetAtTime(Ei?Xi/115:0,Ft.currentTime,.055))}async function Oc(){if(!(!Ft||!Ei||tl||Xr||document.hidden)){tl=!0;try{let e=await fetch("./afternoon.mp3");if(!e.ok)throw Error("Music unavailable");let t=await Ft.decodeAudioData(await e.arrayBuffer());tr=Ft.createGain(),tr.gain.value=0,tr.connect(Ft.destination),Xr=Ft.createBufferSource(),Xr.buffer=t,Xr.loop=!0,Xr.connect(tr),Xr.start(),Nc()}catch(e){Xr=null,console.warn("\u80CC\u666F\u97F3\u4E50\u6682\u65F6\u65E0\u6CD5\u64AD\u653E",e)}finally{tl=!1}}}function rl(e){Dc=!0,(!e||Ei)&&(Ln(),Oc())}function al(e,t=Xi){Ei=e,Xi=Math.max(0,Math.min(100,t));try{localStorage.setItem("onsen-music",e?"on":"off"),localStorage.setItem("onsen-music-volume",String(Xi))}catch{}e&&rl(!1),Nc()}function Fc(){Ft?.state==="running"&&Ft.suspend().catch(()=>{})}function Bc(){Dc&&Ft&&!document.hidden&&(Ln(),Oc())}document.addEventListener("visibilitychange",()=>document.hidden?Fc():Bc());window.addEventListener("pagehide",Fc);window.addEventListener("pageshow",Bc);function kc(e,t,i,r){let a=e.querySelector("img");if(!a)return;let n=e.getBoundingClientRect(),s=r.left+r.width/2-n.left-n.width/2,o=r.top+r.height/2-n.top-n.height/2;for(let c of[1,-1]){let u=new Image;u.src=i,u.className="echo",e.append(u);let d=Math.hypot(s,o),p=d<22?c*n.width*.32:c>0?s:0,_=d<22?0:c>0?o:0;u.animate([{transform:"translate("+p+"px,"+_+"px) scale(.91)"},{transform:"scale(.56)",opacity:.82}],{duration:102,easing:"ease-in",fill:"both"}).onfinish=()=>u.remove()}a.animate([{transform:"scale(.52,.36)",filter:"brightness(1.65)"},{transform:"translateY(-14%) scale(1.11,1.26)",offset:.32},{transform:"translateY(4%) scale(1.08,.9)",offset:.57},{transform:"translateY(-3%) scale(.98,1.055)",offset:.78},{transform:"none"}],{delay:94,fill:"backwards",duration:390,easing:"ease-out"});let l=document.createElement("i");l.className="ripple",e.append(l),l.animate([{transform:"scale(.24)",opacity:1},{transform:"scale(1.6)",opacity:0}],{delay:98,fill:"both",duration:420,easing:"ease-out"}).onfinish=()=>l.remove();let h=6+Math.min(t,5);for(let c=0;c<h;c++){let u=2*Math.PI*c/h+.17*t,d=e.clientWidth*(.57+.17*(c%3)),p=document.createElement("i");p.className="mote "+(c%3===1?"glint":"dew"),e.append(p);let _=(v,g)=>"translate("+Math.cos(u)*d*v+"px,"+(Math.sin(u)*d*v+g)+"px) scale("+(1.45-.93*v)+")";p.animate([{transform:_(.18,0),opacity:0},{transform:_(.69,-7),opacity:1,offset:.37},{transform:_(1,5),opacity:0}],{duration:430+c%4*55,delay:115+c*5,easing:"ease-out",fill:"both"}).onfinish=()=>p.remove()}}var z1=Object.defineProperty,V1=(e,t)=>{for(var i in t)z1(e,i,{get:t[i],enumerable:!0})},G1=`# Exported by sculta-core 0.4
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
`,H1=`# Exported by sculta-core 0.4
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
`;function W1({world:e,group:t,batch:i,mesh:r,shape:a,soft:n,box:s,cyl:o,oval:l,tree:h,lantern:c,pet:u,pose:d,props:p}){let _=r(H1),v=()=>t(e),g=v(),m=v(),M=v(),x=v(),S=v(),F=v(),E=v();p.push(x,S,F,E);let C=(A,U,L,X,q,ee,K,he)=>n(A,he,U,K,L,X,ee,q),z=(A,U,L,X)=>{a(A,_,3489884,U,L,X,1,1,1),l(A,16774620,U,L+.29,X,.25,.093,.25);for(let q=0;q<6;q++)l(A,9548365,U+.12*Math.sin(q),L+.38,X+.08*Math.cos(q),.029,.021,.037)},T=(A,U,L,X,q)=>{if(n(A,16772028,U,L+.08,X,.34,.16,.44),n(A,[16742229,16237639,15490138][q%3],U,L+.18,X,.38,.09,.51),q%3===1)s(A,3158067,U,L+.15,X,.39,.18,.12);else for(let ee of[-.11,.06])s(A,16767152,U,L+.229,X+ee,.345,.011,.029).rotation.y=-.33};s(g,9419107,0,-.2,3.5,34,.36,24),s(g,9916209,0,.09,0,8.7,.3,10);for(let A=0;A<28;A++)s(g,A%2?15115366:15576944,0,.24,A*.355-4.8,8.62,.06,.34);for(let A of[-1,1]){for(let U=-4.8;U<5;U+=1.2)s(g,9916209,A*4.21,.75,U,.14,1,.14),s(g,16772028,A*4.21,1.26,U,.15,.055,.15);for(let U of[.5,1.11])s(g,9916209,A*4.21,U,0,.12,.1,9.8);for(let U=0;U<4;U++){let L=A*(1.55+.7*U);l(g,5802091,L,.38,4.69,.49,.39,.51);for(let X=0;X<6;X++)l(g,X%2?16759492:16745577,L+.27*Math.sin(X),.69,4.65+.24*Math.cos(X),.12)}for(let U=0;U<3;U++)s(m,13204807,A*2.08,.51+U*.23,-1.54,2.25,.19,.56);for(let U of[-2.5,.44])o(m,9916209,A*3,.83,U,.09,1.1)}for(let A=0;A<8;A++)a(g,_,12629145,.31*Math.sin(A),-.13,5.34+A*.62,1.83,.56,1.36);for(let A=0;A<3;A++)C(g,0,5.25+A*.29,2.5,.32,.16,.18-A*.075,15179096);for(let A=0;A<12;A++)s(m,A%2?16772028:12862007,-2.75+A*.5,1.04,.42,.51,.22,.09);C(M,0,-4.68,8.4,.21,2.52,1.49,16772028);for(let A=-8;A<=8;A++)s(M,9916209,A*.5,1.52,-4.54,.061,2.53,.12);for(let A of[.4,1.45,2.67])s(M,9916209,0,A,-4.47,8.35,.105,.13);for(let A of[-3.46,3.46]){s(M,6501932,A,1.89,-2.8,.23,3.36,.23);for(let U=0;U<4;U++)s(M,12862007,A,.83+U*.18,-2.8,.25,.067,.25);a(x,c,16737341,A,1.94,-2.28,1.58,1.58,1.58);for(let U of[1.94,2.83])o(x,6501932,A,U,-2.28,.27,.11);for(let U of[2.19,2.42,2.59])o(x,16757842,A,U,-2.28,.405,.038);o(x,6501932,A,3.04,-2.28,.045,.44),C(M,A,-3.81,1.03,.82,1.02,.78,9916209);for(let U=0;U<4;U++)a(M,_,U%2?16772028:3489884,A,1.29+U*.11,-3.81,1,1,1)}C(M,0,-1.95,6.68,1,1.01,.78,9916209);for(let A=0;A<31;A++)s(M,13204807,-3.13+A*.208,.79,-1.43,.151,1.02,.072);C(M,0,-1.91,6.95,1.28,.19,1.35,15179096);for(let A of[-1,1]){C(M,A*2.19,-1.94,1.9,.83,.058,1.47,6501932);for(let U=0;U<3;U++)z(M,A*(1.62+U*.58),1.51,-1.96)}C(M,0,-1.88,1.99,.7,.066,1.49,16772028);for(let A=0;A<4;A++)T(M,-.69+A*.46,1.53,-1.88,A);for(let A of[-2.48,0,2.48]){o(S,6501932,A,.65,-.57,.17,.77),o(S,12862007,A,1,-.57,.43,.16),C(S,A,-1.36,1.38,.47,.1,1.49,3489884);for(let U=-1;U<2;U++)T(S,A+U*.44,1.55,-1.36,U+1)}for(let A of[-1,1]){let U=A*2.08;C(F,U,2.54,2.84,3.46,.09,.32,10926449);for(let L of[1.39,3.65])C(F,U,L,1.17,.88,.19,.46,12862007);o(F,9916209,U,.65,2.54,.32,.68),o(F,6501932,U,.99,2.54,.95,.14),o(F,13204807,U,1.07,2.54,.88,.049),z(F,U-.37,1.1,2.53);for(let L=0;L<2;L++)T(F,U+.26,1.1,2.21+L*.59,L)}for(let A of[-1,1]){s(E,3489884,0,3.51,-3.61+A*.59,8.73,.17,1.41).rotation.x=A*.39;for(let U=-18;U<=18;U++)o(E,U%2?4544378:5465219,U*.236,3.61,-3.61+A*.59,.108,1.46).rotation.x=1.57+A*.39}o(E,3489884,0,4,-3.61,.18,8.99).rotation.z=1.57;for(let A=-3;A<=3;A++){C(E,A*.68,-2.74,.651,.059,.57,3.05,12862007);for(let U=0;U<5;U++)l(E,16772028,A*.68+.102*Math.sin(U*1.257),3.01+.105*Math.cos(U*1.257),-2.69,.065,.076,.028)}for(let A of[g,m,M,x,S,F,E])i(A),A.position.z=31;let w=u(6),O=u(1);return w.root.position.set(-.27,.4,31-2.93),O.root.position.set(2.08,.55,31+1.39),{closed:m,kitchen:M,frame(A,U){w.root.visible=U.area>=4,O.root.visible=U.decor[4]>=3,w.root.visible&&(d(w,A),w.head.rotation.x-=.17*Math.sin(A*2),w.arms[1].rotation.x=-1+.6*Math.sin(A*3)),O.root.visible&&(d(O,A+1,0,0,1),O.head.rotation.y=.22*Math.sin(A))}}}var ha={desk:{x:-1.56,z:5.86,yaw:-2.82,wait:17},bridge:{x:.29,z:9.13,yaw:1.26,wait:21},tea:{x:2.88,z:1.55,yaw:-2.93,wait:31}},yd=e=>Math.min(1,Math.max(0,e)),Ur=e=>{let t=yd(e);return t*t*(3-2*t)};function A0(e,t,i){let r=[ha[e]];for(let[n,s,o,l,h=ha[t].x,c=ha[t].z]of i){let u=r.at(-1);for(let d=1;d<=40;d++){let p=d/40,_=1-p,v=(x,S,F,E)=>_*_*_*x+3*_*_*p*S+3*_*p*p*F+p*p*p*E,g=r.at(-1),m=v(u.x,n,o,h),M=v(u.z,s,l,c);r.push({x:m,z:M,d:(g.d||0)+Math.hypot(m-g.x,M-g.z)})}}let a=r.at(-1).d;return{to:t,length:a,sample(n){let s=r.findIndex(c=>c.d>=n),o=r[s<0?r.length-1:s],l=r[s<0?r.length-2:s-1],h=yd((n-(l.d||0))/(o.d-(l.d||0)));return{x:l.x+(o.x-l.x)*h,z:l.z+(o.z-l.z)*h,yaw:Math.atan2(o.x-l.x,o.z-l.z)}}}}var X1=A0("desk","bridge",[[-.2,5.9,0,6.74,.03,7.53],[.04,8,.26,8.58]]),j1=A0("bridge","desk",[[.26,8.58,.04,8,.03,7.53],[0,6.74,-.2,5.9]]),q1=A0("bridge","tea",[[.2,8.43,0,7.34,.42,6.41],[.89,5.34,2.86,5.06,2.88,3.22],[2.89,2.61,2.88,2.02]]),Y1=A0("tea","desk",[[2.88,2.41,2.84,3.67,1.94,4.56],[.98,5.52,-.14,5.86]]);function Z1(){let e="desk",t=-10,i=null,r=0,a=0,n=0,s=ha.desk.yaw,o=0;return(l,h)=>{let c=Math.max(0,l-o);o=l,!i&&l-t>=ha[e].wait+a*7%9&&(i=e==="desk"?X1:e==="tea"?Y1:h>=2?q1:j1,r=l);let u=0,d=ha[e],p=e==="tea"?1:0;if(i){let g=l-r,m=i.length/1.12+.48,M=Math.max(0,g-.85),x=Math.max(0,m-M);u=Math.min(1,M/.48,x/.48);let S=1.12*(M<.48?M*M/.96:x<.48?m-.48-x*x/.96:M-.24);d=i.sample(S),n+=c*6.5*u,p=e==="tea"?1-Ur(g/.7):i.to==="tea"?Ur(1-x/.58):0,M>=m&&(e=i.to,i=null,t=l,a++,d=ha[e])}let _=d.yaw+(i?0:.19*Math.sin(l*.52));s+=Math.atan2(Math.sin(_-s),Math.cos(_-s))*(1-Math.exp(-5*c));let v=.026+.09*Ur((2.28-d.z)/.52)+.194*Ur((1.91-d.z)/.36);return{...d,yaw:s,move:u,sit:p,height:v,footfall:n,stop:i?"walking":e,rest:l-t}}}var Q1=`# Exported by sculta-core 0.4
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
`,Md=`# Exported by sculta-core 0.4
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
`,bd=`# Exported by sculta-core 0.4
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
`,Sd=`# Exported by sculta-core 0.4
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
`,wd=`# Exported by sculta-core 0.4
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
`;function J1({T:e,env:t,world:i,shape:r,box:a,oval:n,cyl:s,soft:o,mesh:l,water:h,group:c,wood:u,oak:d,ivory:p,navy:_,dark:v,mint:g,red:m}){let M=500,x=()=>(M=M*16807%2147483647)/2147483647,S=new e.SphereGeometry(1,8,5),F=new e.IcosahedronGeometry(1,1),E=(L,X,q,ee,K,he=K,ve=K)=>r(t,S,L,X,q,ee,K,he,ve),C=(L,X,q,ee)=>{let K=new e.Vector3(...q).sub(new e.Vector3(...X));s(t,L,...X.map((he,ve)=>(he+q[ve])/2),ee,K.length).quaternion.setFromUnitVectors(new e.Vector3(0,1,0),K.normalize())},z=(L,X,q,ee,K)=>{for(let he=0;he<5;he++){let ve=he*1.25664;E(K,L+Math.sin(ve)*ee,X,q+Math.cos(ve)*ee,.7*ee,.44*ee,1.03*ee).rotation.y=ve}E(16764514,L,X+.32*ee,q,.5*ee)},T=l(bd),w=l(Sd),O=l(wd);function A(L,X){r(t,T,9077620,L,0,X,1,1,1),o(t,16767361,L,1.14,X,.4,.45,.4);for(let q of[-1,1])for(let ee of[-1,1])a(t,7694679,L+q*.18,1.14,X+ee*.18,.06,.48,.06);r(t,w,7564642,L,1.36,X,1,1,1);for(let q=0;q<4;q++)E(7574615,L+.22*Math.sin(q),.12,X+.24*Math.cos(q),.17,.105,.15)}A(-4.14,-2.68),A(4.1,-2.87),A(-3.86,6.31),A(3.86,6.31);for(let[L,X]of[[2.97,-3.87],[3.68,-4.25],[-3.17,-2.56]]){r(t,O,15907702,L,.01,X,1,1,1);for(let q of[.11,.375])s(t,6768695,L,q,X,.283+q*.15,.038);s(t,8771534,L,.428,X,.293,.014),o(t,16774617,L+.16,.53,X,.31,.08,.58)}for(let L of[-1,1])s(t,9345092,2.96,.67,-5.75+L*.24,.095,1.45);C(10792019,[3.65,1.49,-5.75],[1.78,1.27,-5.75],.18);for(let L=0;L<4;L++)C(5527079,[2.8+L*.077,1.387+L*.009,-5.75],[2.85+L*.077,1.393+L*.009,-5.75],.203);C(4739899,[1.78,1.27,-5.75],[1.75,1.265,-5.75],.13),C(10676968,[1.77,1.24,-5.75],[1.54,.39,-5.75],.083);for(let L=0;L<12;L++)E(14942202,1.54+x()*.32-.16,.417,-5.75+x()*.34-.17,.065,.035,.055);for(let L=0;L<140;L++){let X=x()*6.28,q=-.65+Math.sin(X)*3.67,ee=-5.44+Math.cos(X)*2.75,K=.065+x()*.17;if(r(t,F,[9670782,12235420,7573337][L%3],q,.09,ee,K,K*.72,K*.86),L%4===0){for(let he=-2;he<=2;he++)E(5407835,q+he*.055,.26,ee,.06,.24,.054).rotation.z=-he*.46;L%8===0&&z(q,.45,ee,.09,16757933)}}for(let L=0;L<64;L++){let X=3.52+x()*.7,q=-7.35+x()*2.1,ee=.7+x()*1.94;E(6390608,X,ee,q,.058,.046,.34).rotation.set(x()-.45,x()*5,0)}for(let L of[-1,1]){o(t,9122856,-2+L*.29,1.345,4.29,.61,.067,.74),o(t,16773572,-2+L*.28,1.395,4.29,.537,.055,.675).rotation.z=-L*.065;for(let X=0;X<5;X++)a(t,11504485,-2+L*.28,1.43,4.05+X*.101,.21+x()*.21,.007,.018)}C(6435362,[-1.31,1.34,4.64],[-1.16,1.34,4.05],.036);for(let L=0;L<3;L++)a(t,11243178,-3.51,1.39+L*.16,4.512,.044,.13,.015);r(t,l(Md),4353138,2.74,.78,-.22,1,1,1),s(t,p,2.74,1.17,-.22,.18,.05),n(t,12085814,2.74,1.23,-.22,.056),r(t,new e.TorusGeometry(.27,.034,8,22,Math.PI),v,2.74,1.02,-.22,1,1.13,1),C(4353138,[2.91,.9,-.22],[3.2,1.11,-.22],.085),s(t,p,2.17,.8,-.36,.26,.045);for(let L=0;L<3;L++)E([15764625,16765593,9090383][L],2.17+.126*Math.sin(2*L),.883,-.36+.125*Math.cos(L*2),.099);for(let L of[0,1.57,3.14,4.71]){let X=2.88+1.44*Math.cos(L),q=-.1+1.44*Math.sin(L);o(t,16043651,X,.205,q,.83,.034,.83);for(let ee of[-1,1])for(let K of[-1,1])E(16768125,X+ee*.4,.19,q+K*.4,.053)}for(let L=0;L<38;L++){let X=-9+L*.431,q=(L%3-1)*2.97;a(t,12879441,q,.006,X,.024,.005,.407);for(let ee=0;ee<9;ee++)a(t,ee%3?14588256:15907712,x()*8-4,.007,X+(x()-.5)*.35,.25+x()*1.14,.003,.009+x()*.01);for(let ee of[-1,1])s(t,11036481,q+ee*.1,.011,X,.023,.007)}for(let L of[-1,1]){for(let X=0;X<12;X++){let q=7.3+X*.29;a(t,10041132,L*1.3,.46,q,.063,.5,.06)}a(t,9450280,L*1.3,.22,8.7,.124,.095,3.66);for(let X of[7.1,8.7,10.3])s(t,v,L*1.3,.93,X,.14,.08),E(15115595,L*1.3,1.054,X,.105,.15,.105)}o(t,u,-3,.36,-.45,2.54,.64,.91);for(let L=0;L<12;L++)a(t,d,-4.15+L*.21,.37,.015,.177,.52,.05);for(let L=0;L<96;L++){let X=-4.16+x()*2.31,q=-.77+x()*.66,ee=.69+x()*.38;E(L%2?4818781:8628817,X,ee,q,.105,.21,.09).rotation.z=x()*1.4-.7,L%3===0&&z(X,ee+.19,q,.084,[16742787,16771018,16760001,15178673][L%4])}let U={value:0};return h.onBeforeCompile=L=>{L.uniforms.uClock=U,L.vertexShader=`varying vec3 poolPoint;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 poolPoint=position;`),L.fragmentShader=`varying vec3 poolPoint;uniform float uClock;
`+L.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec2 p=poolPoint.xz*vec2(15.,11.);
   float t=uClock*.8;
   float wave=sin(p.x+t+sin(p.y*.65+t))+cos(p.y-t*.65+sin(p.x*.61))+sin(dot(p,vec2(.76,.68))+t);
   float edge=smoothstep(.46,1.,length(poolPoint.xz));
   diffuseColor.rgb*=.87+.085*wave+.14*edge;
   diffuseColor.rgb+=vec3(.4,.96,.94)*(.135*pow(max(0.,1.-abs(wave)*.99),7.)+.11*edge);
  `)},L=>U.value=L}var Td={};V1(Td,{ACESFilmicToneMapping:()=>Jd,AddEquation:()=>Ir,AddOperation:()=>qd,AdditiveAnimationBlendMode:()=>bh,AdditiveBlending:()=>Yl,AgXToneMapping:()=>Kd,AlphaFormat:()=>gh,AlwaysCompare:()=>fp,AlwaysDepth:()=>Ho,AlwaysStencilFunc:()=>$l,AmbientLight:()=>t1,AnimationAction:()=>d1,AnimationClip:()=>ys,AnimationLoader:()=>sy,AnimationMixer:()=>Ny,AnimationObjectGroup:()=>Uy,AnimationUtils:()=>iy,ArcCurve:()=>tf,ArrayCamera:()=>Bp,ArrowHelper:()=>aM,AttachedBindMode:()=>Jl,Audio:()=>c1,AudioAnalyser:()=>Sy,AudioContext:()=>ec,AudioListener:()=>yy,AudioLoader:()=>vy,AxesHelper:()=>nM,BackSide:()=>ni,BasicDepthPacking:()=>np,BasicShadowMap:()=>tm,BatchedMesh:()=>Jp,Bone:()=>Dh,BooleanKeyframeTrack:()=>Ta,Box2:()=>Wy,Box3:()=>si,Box3Helper:()=>iM,BoxGeometry:()=>wa,BoxHelper:()=>tM,BufferAttribute:()=>ft,BufferGeometry:()=>at,BufferGeometryLoader:()=>l1,ByteType:()=>ph,Cache:()=>cr,Camera:()=>k0,CameraHelper:()=>eM,CanvasTexture:()=>ef,CapsuleGeometry:()=>lf,CatmullRomCurve3:()=>rf,CineonToneMapping:()=>Qd,CircleGeometry:()=>cf,ClampToEdgeWrapping:()=>Ri,Clock:()=>h1,Color:()=>Le,ColorKeyframeTrack:()=>Zh,ColorManagement:()=>st,CompressedArrayTexture:()=>Tx,CompressedCubeTexture:()=>Ex,CompressedTexture:()=>G0,CompressedTextureLoader:()=>oy,ConeGeometry:()=>Wh,ConstantAlphaFactor:()=>Wd,ConstantColorFactor:()=>Gd,Controls:()=>oM,CubeCamera:()=>Rp,CubeReflectionMapping:()=>mr,CubeRefractionMapping:()=>Nr,CubeTexture:()=>Ts,CubeTextureLoader:()=>ly,CubeUVReflectionMapping:()=>pn,CubicBezierCurve:()=>Bh,CubicBezierCurve3:()=>af,CubicInterpolant:()=>Zf,CullFaceBack:()=>ql,CullFaceFront:()=>Ad,CullFaceFrontBack:()=>em,CullFaceNone:()=>Ed,Curve:()=>zi,CurvePath:()=>sf,CustomBlending:()=>Cd,CustomToneMapping:()=>$d,CylinderGeometry:()=>Rs,Cylindrical:()=>Gy,Data3DTexture:()=>Th,DataArrayTexture:()=>F0,DataTexture:()=>Qi,DataTextureLoader:()=>hy,DataUtils:()=>mg,DecrementStencilOp:()=>mm,DecrementWrapStencilOp:()=>vm,DefaultLoadingManager:()=>$f,DepthFormat:()=>ga,DepthStencilFormat:()=>Ma,DepthTexture:()=>Rh,DetachedBindMode:()=>tp,DirectionalLight:()=>Kh,DirectionalLightHelper:()=>Ky,DiscreteInterpolant:()=>Qf,DodecahedronGeometry:()=>mf,DoubleSide:()=>qi,DstAlphaFactor:()=>Fd,DstColorFactor:()=>kd,DynamicCopyUsage:()=>Pm,DynamicDrawUsage:()=>Em,DynamicReadUsage:()=>Rm,EdgesGeometry:()=>vf,EllipseCurve:()=>H0,EqualCompare:()=>cp,EqualDepth:()=>Xo,EqualStencilFunc:()=>Mm,EquirectangularReflectionMapping:()=>rs,EquirectangularRefractionMapping:()=>as,Euler:()=>Bi,EventDispatcher:()=>$i,ExtrudeGeometry:()=>bf,FileLoader:()=>vr,Float16BufferAttribute:()=>Mg,Float32BufferAttribute:()=>Fe,FloatType:()=>di,Fog:()=>Gp,FogExp2:()=>zp,FramebufferTexture:()=>wx,FrontSide:()=>fr,Frustum:()=>Es,GLBufferAttribute:()=>zy,GLSL1:()=>Dm,GLSL3:()=>Kl,GreaterCompare:()=>up,GreaterDepth:()=>qo,GreaterEqualCompare:()=>pp,GreaterEqualDepth:()=>jo,GreaterEqualStencilFunc:()=>Tm,GreaterStencilFunc:()=>Sm,GridHelper:()=>Jy,Group:()=>pa,HalfFloatType:()=>fn,HemisphereLight:()=>Jh,HemisphereLightHelper:()=>Qy,IcosahedronGeometry:()=>T0,ImageBitmapLoader:()=>gy,ImageLoader:()=>Ms,ImageUtils:()=>xp,IncrementStencilOp:()=>fm,IncrementWrapStencilOp:()=>gm,InstancedBufferAttribute:()=>dn,InstancedBufferGeometry:()=>o1,InstancedInterleavedBuffer:()=>ky,InstancedMesh:()=>Nh,Int16BufferAttribute:()=>xg,Int32BufferAttribute:()=>yg,Int8BufferAttribute:()=>gg,IntType:()=>L0,InterleavedBuffer:()=>V0,InterleavedBufferAttribute:()=>ds,Interpolant:()=>Ls,InterpolateDiscrete:()=>os,InterpolateLinear:()=>M0,InterpolateSmooth:()=>Oo,InvertStencilOp:()=>_m,KeepStencilOp:()=>sa,KeyframeTrack:()=>Vi,LOD:()=>qp,LatheGeometry:()=>Hh,Layers:()=>B0,LessCompare:()=>hp,LessDepth:()=>Wo,LessEqualCompare:()=>Sh,LessEqualDepth:()=>xa,LessEqualStencilFunc:()=>bm,LessStencilFunc:()=>ym,Light:()=>Br,LightProbe:()=>a1,Line:()=>Or,Line3:()=>Xy,LineBasicMaterial:()=>oi,LineCurve:()=>kh,LineCurve3:()=>nf,LineDashedMaterial:()=>jf,LineLoop:()=>$p,LineSegments:()=>Ki,LinearFilter:()=>Bt,LinearInterpolant:()=>Yh,LinearMipMapLinearFilter:()=>nm,LinearMipMapNearestFilter:()=>am,LinearMipmapLinearFilter:()=>Yi,LinearMipmapNearestFilter:()=>Yn,LinearSRGBColorSpace:()=>Sa,LinearToneMapping:()=>Yd,LinearTransfer:()=>ws,Loader:()=>fi,LoaderUtils:()=>lh,LoadingManager:()=>Qh,LoopOnce:()=>ip,LoopPingPong:()=>ap,LoopRepeat:()=>rp,LuminanceAlphaFormat:()=>xh,LuminanceFormat:()=>_h,MOUSE:()=>$1,Material:()=>Kt,MaterialLoader:()=>n1,MathUtils:()=>Jm,Matrix2:()=>Hy,Matrix3:()=>rt,Matrix4:()=>Ke,MaxEquation:()=>Pd,Mesh:()=>Pt,MeshBasicMaterial:()=>Li,MeshDepthMaterial:()=>Lh,MeshDistanceMaterial:()=>Ih,MeshLambertMaterial:()=>Wf,MeshMatcapMaterial:()=>Xf,MeshNormalMaterial:()=>Hf,MeshPhongMaterial:()=>Vf,MeshPhysicalMaterial:()=>zf,MeshStandardMaterial:()=>ln,MeshToonMaterial:()=>Gf,MinEquation:()=>Id,MirroredRepeatWrapping:()=>ss,MixOperation:()=>jd,MultiplyBlending:()=>Ql,MultiplyOperation:()=>bs,NearestFilter:()=>qt,NearestMipMapLinearFilter:()=>rm,NearestMipMapNearestFilter:()=>im,NearestMipmapLinearFilter:()=>rn,NearestMipmapNearestFilter:()=>dh,NeutralToneMapping:()=>ep,NeverCompare:()=>lp,NeverDepth:()=>Go,NeverStencilFunc:()=>xm,NoBlending:()=>ur,NoColorSpace:()=>lr,NoToneMapping:()=>dr,NormalAnimationBlendMode:()=>O0,NormalBlending:()=>ma,NotEqualCompare:()=>dp,NotEqualDepth:()=>Yo,NotEqualStencilFunc:()=>wm,NumberKeyframeTrack:()=>_s,Object3D:()=>dt,ObjectLoader:()=>fy,ObjectSpaceNormalMap:()=>op,OctahedronGeometry:()=>Xh,OneFactor:()=>Dd,OneMinusConstantAlphaFactor:()=>Xd,OneMinusConstantColorFactor:()=>Hd,OneMinusDstAlphaFactor:()=>Bd,OneMinusDstColorFactor:()=>zd,OneMinusSrcAlphaFactor:()=>Vo,OneMinusSrcColorFactor:()=>Od,OrthographicCamera:()=>Cs,PCFShadowMap:()=>ch,PCFSoftShadowMap:()=>uh,PMREMGenerator:()=>th,Path:()=>ps,PerspectiveCamera:()=>jt,Plane:()=>Lr,PlaneGeometry:()=>As,PlaneHelper:()=>rM,PointLight:()=>e1,PointLightHelper:()=>Yy,Points:()=>Kp,PointsMaterial:()=>Oh,PolarGridHelper:()=>$y,PolyhedronGeometry:()=>vn,PositionalAudio:()=>by,PropertyBinding:()=>vt,PropertyMixer:()=>u1,QuadraticBezierCurve:()=>zh,QuadraticBezierCurve3:()=>Vh,Quaternion:()=>pi,QuaternionKeyframeTrack:()=>Is,QuaternionLinearInterpolant:()=>Jf,RED_GREEN_RGTC2_Format:()=>x0,RED_RGTC1_Format:()=>Mh,REVISION:()=>C0,RGBADepthPacking:()=>sp,RGBAFormat:()=>ai,RGBAIntegerFormat:()=>N0,RGBA_ASTC_10x10_Format:()=>p0,RGBA_ASTC_10x5_Format:()=>c0,RGBA_ASTC_10x6_Format:()=>u0,RGBA_ASTC_10x8_Format:()=>d0,RGBA_ASTC_12x10_Format:()=>f0,RGBA_ASTC_12x12_Format:()=>m0,RGBA_ASTC_4x4_Format:()=>i0,RGBA_ASTC_5x4_Format:()=>r0,RGBA_ASTC_5x5_Format:()=>a0,RGBA_ASTC_6x5_Format:()=>n0,RGBA_ASTC_6x6_Format:()=>s0,RGBA_ASTC_8x5_Format:()=>o0,RGBA_ASTC_8x6_Format:()=>l0,RGBA_ASTC_8x8_Format:()=>h0,RGBA_BPTC_Format:()=>Kn,RGBA_ETC2_EAC_Format:()=>t0,RGBA_PVRTC_2BPPV1_Format:()=>$o,RGBA_PVRTC_4BPPV1_Format:()=>Jo,RGBA_S3TC_DXT1_Format:()=>Qn,RGBA_S3TC_DXT3_Format:()=>Jn,RGBA_S3TC_DXT5_Format:()=>$n,RGBDepthPacking:()=>cm,RGBFormat:()=>vh,RGBIntegerFormat:()=>sm,RGB_BPTC_SIGNED_Format:()=>g0,RGB_BPTC_UNSIGNED_Format:()=>v0,RGB_ETC1_Format:()=>Ko,RGB_ETC2_Format:()=>e0,RGB_PVRTC_2BPPV1_Format:()=>Qo,RGB_PVRTC_4BPPV1_Format:()=>Zo,RGB_S3TC_DXT1_Format:()=>Zn,RGDepthPacking:()=>um,RGFormat:()=>yh,RGIntegerFormat:()=>D0,RawShaderMaterial:()=>kf,Ray:()=>mn,Raycaster:()=>f1,RectAreaLight:()=>i1,RedFormat:()=>U0,RedIntegerFormat:()=>Ss,ReinhardToneMapping:()=>Zd,RenderTarget:()=>Mp,RepeatWrapping:()=>ns,ReplaceStencilOp:()=>pm,ReverseSubtractEquation:()=>Ld,RingGeometry:()=>jh,SIGNED_RED_GREEN_RGTC2_Format:()=>y0,SIGNED_RED_RGTC1_Format:()=>_0,SRGBColorSpace:()=>ui,SRGBTransfer:()=>ut,Scene:()=>Ph,ShaderChunk:()=>it,ShaderLib:()=>Oi,ShaderMaterial:()=>ki,ShadowMaterial:()=>Bf,Shape:()=>_a,ShapeGeometry:()=>Af,ShapePath:()=>sM,ShapeUtils:()=>Dr,ShortType:()=>fh,Skeleton:()=>Zp,SkeletonHelper:()=>qy,SkinnedMesh:()=>Yp,Source:()=>da,Sphere:()=>$t,SphereGeometry:()=>vs,Spherical:()=>Vy,SphericalHarmonics3:()=>r1,SplineCurve:()=>Gh,SpotLight:()=>Kf,SpotLightHelper:()=>jy,Sprite:()=>jp,SpriteMaterial:()=>Uh,SrcAlphaFactor:()=>zo,SrcAlphaSaturateFactor:()=>Vd,SrcColorFactor:()=>Nd,StaticCopyUsage:()=>Im,StaticDrawUsage:()=>hs,StaticReadUsage:()=>Cm,StereoCamera:()=>_y,StreamCopyUsage:()=>Um,StreamDrawUsage:()=>Am,StreamReadUsage:()=>Lm,StringKeyframeTrack:()=>Ea,SubtractEquation:()=>Rd,SubtractiveBlending:()=>Zl,TOUCH:()=>K1,TangentSpaceNormalMap:()=>Fr,TetrahedronGeometry:()=>Lf,Texture:()=>Wt,TextureLoader:()=>cy,TextureUtils:()=>ax,TorusGeometry:()=>E0,TorusKnotGeometry:()=>Uf,Triangle:()=>Pr,TriangleFanDrawMode:()=>hm,TriangleStripDrawMode:()=>lm,TrianglesDrawMode:()=>om,TubeGeometry:()=>Nf,UVMapping:()=>R0,Uint16BufferAttribute:()=>Eh,Uint32BufferAttribute:()=>Ah,Uint8BufferAttribute:()=>vg,Uint8ClampedBufferAttribute:()=>_g,Uniform:()=>Oy,UniformsGroup:()=>By,UniformsLib:()=>Ee,UniformsUtils:()=>Cp,UnsignedByteType:()=>Ji,UnsignedInt248Type:()=>ya,UnsignedInt5999Type:()=>mh,UnsignedIntType:()=>gr,UnsignedShort4444Type:()=>I0,UnsignedShort5551Type:()=>P0,UnsignedShortType:()=>hn,VSMShadowMap:()=>ji,Vector2:()=>ce,Vector3:()=>D,Vector4:()=>lt,VectorKeyframeTrack:()=>xs,VideoTexture:()=>Sx,WebGL3DRenderTarget:()=>ng,WebGLArrayRenderTarget:()=>ag,WebGLCoordinateSystem:()=>Zi,WebGLCubeRenderTarget:()=>Lp,WebGLMultipleRenderTargets:()=>lM,WebGLRenderTarget:()=>Fi,WebGLRenderer:()=>kp,WebGLUtils:()=>Fp,WebGPUCoordinateSystem:()=>cs,WireframeGeometry:()=>Ff,WrapAroundEnding:()=>ls,ZeroCurvatureEnding:()=>ca,ZeroFactor:()=>Ud,ZeroSlopeEnding:()=>ua,ZeroStencilOp:()=>dm,createCanvasElement:()=>_p});var C0="170",$1={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},K1={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ed=0,ql=1,Ad=2,em=3,tm=0,ch=1,uh=2,ji=3,fr=0,ni=1,qi=2,ur=0,ma=1,Yl=2,Zl=3,Ql=4,Cd=5,Ir=100,Rd=101,Ld=102,Id=103,Pd=104,Ud=200,Dd=201,Nd=202,Od=203,zo=204,Vo=205,Fd=206,Bd=207,kd=208,zd=209,Vd=210,Gd=211,Hd=212,Wd=213,Xd=214,Go=0,Ho=1,Wo=2,xa=3,Xo=4,jo=5,qo=6,Yo=7,bs=0,jd=1,qd=2,dr=0,Yd=1,Zd=2,Qd=3,Jd=4,$d=5,Kd=6,ep=7,Jl="attached",tp="detached",R0=300,mr=301,Nr=302,rs=303,as=304,pn=306,ns=1e3,Ri=1001,ss=1002,qt=1003,dh=1004,im=1004,rn=1005,rm=1005,Bt=1006,Yn=1007,am=1007,Yi=1008,nm=1008,Ji=1009,ph=1010,fh=1011,hn=1012,L0=1013,gr=1014,di=1015,fn=1016,I0=1017,P0=1018,ya=1020,mh=35902,gh=1021,vh=1022,ai=1023,_h=1024,xh=1025,ga=1026,Ma=1027,U0=1028,Ss=1029,yh=1030,D0=1031,sm=1032,N0=1033,Zn=33776,Qn=33777,Jn=33778,$n=33779,Zo=35840,Qo=35841,Jo=35842,$o=35843,Ko=36196,e0=37492,t0=37496,i0=37808,r0=37809,a0=37810,n0=37811,s0=37812,o0=37813,l0=37814,h0=37815,c0=37816,u0=37817,d0=37818,p0=37819,f0=37820,m0=37821,Kn=36492,g0=36494,v0=36495,Mh=36283,_0=36284,x0=36285,y0=36286,ip=2200,rp=2201,ap=2202,os=2300,M0=2301,Oo=2302,ca=2400,ua=2401,ls=2402,O0=2500,bh=2501,om=0,lm=1,hm=2,np=3200,sp=3201,cm=3202,um=3203,Fr=0,op=1,lr="",ui="srgb",Sa="srgb-linear",ws="linear",ut="srgb",dm=0,sa=7680,pm=7681,fm=7682,mm=7683,gm=34055,vm=34056,_m=5386,xm=512,ym=513,Mm=514,bm=515,Sm=516,wm=517,Tm=518,$l=519,lp=512,hp=513,cp=514,Sh=515,up=516,dp=517,pp=518,fp=519,hs=35044,Em=35048,Am=35040,Cm=35045,Rm=35049,Lm=35041,Im=35046,Pm=35050,Um=35042,Dm="100",Kl="300 es",Zi=2e3,cs=2001,$i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zc=1234567,va=Math.PI/180,cn=180/Math.PI;function bi(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Zt[e&255]+Zt[e>>8&255]+Zt[e>>16&255]+Zt[e>>24&255]+"-"+Zt[t&255]+Zt[t>>8&255]+"-"+Zt[t>>16&15|64]+Zt[t>>24&255]+"-"+Zt[i&63|128]+Zt[i>>8&255]+"-"+Zt[i>>16&255]+Zt[i>>24&255]+Zt[r&255]+Zt[r>>8&255]+Zt[r>>16&255]+Zt[r>>24&255]).toLowerCase()}function Ct(e,t,i){return Math.max(t,Math.min(i,e))}function wh(e,t){return(e%t+t)%t}function Nm(e,t,i,r,a){return r+(e-t)*(a-r)/(i-t)}function Om(e,t,i){return e!==t?(i-e)/(t-e):0}function es(e,t,i){return(1-i)*e+i*t}function Fm(e,t,i,r){return es(e,t,1-Math.exp(-i*r))}function Bm(e,t=1){return t-Math.abs(wh(e,t*2)-t)}function km(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*(3-2*e))}function zm(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*e*(e*(e*6-15)+10))}function Vm(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Gm(e,t){return e+Math.random()*(t-e)}function Hm(e){return e*(.5-Math.random())}function Wm(e){e!==void 0&&(zc=e);let t=zc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xm(e){return e*va}function jm(e){return e*cn}function qm(e){return(e&e-1)===0&&e!==0}function Ym(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function Zm(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Qm(e,t,i,r,a){let n=Math.cos,s=Math.sin,o=n(i/2),l=s(i/2),h=n((t+r)/2),c=s((t+r)/2),u=n((t-r)/2),d=s((t-r)/2),p=n((r-t)/2),_=s((r-t)/2);switch(a){case"XYX":e.set(o*c,l*u,l*d,o*h);break;case"YZY":e.set(l*d,o*c,l*u,o*h);break;case"ZXZ":e.set(l*u,l*d,o*c,o*h);break;case"XZX":e.set(o*c,l*_,l*p,o*h);break;case"YXY":e.set(l*p,o*c,l*_,o*h);break;case"ZYZ":e.set(l*_,l*p,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function ri(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function et(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var Jm={DEG2RAD:va,RAD2DEG:cn,generateUUID:bi,clamp:Ct,euclideanModulo:wh,mapLinear:Nm,inverseLerp:Om,lerp:es,damp:Fm,pingpong:Bm,smoothstep:km,smootherstep:zm,randInt:Vm,randFloat:Gm,randFloatSpread:Hm,seededRandom:Wm,degToRad:Xm,radToDeg:jm,isPowerOfTwo:qm,ceilPowerOfTwo:Ym,floorPowerOfTwo:Zm,setQuaternionFromProperEuler:Qm,normalize:et,denormalize:ri},ce=class mp{constructor(t=0,i=0){mp.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(Ct(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),a=Math.sin(i),n=this.x-t.x,s=this.y-t.y;return this.x=n*r-s*a+t.x,this.y=n*a+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rt=class gp{constructor(t,i,r,a,n,s,o,l,h){gp.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h)}set(t,i,r,a,n,s,o,l,h){let c=this.elements;return c[0]=t,c[1]=a,c[2]=o,c[3]=i,c[4]=n,c[5]=l,c[6]=r,c[7]=s,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[3],l=r[6],h=r[1],c=r[4],u=r[7],d=r[2],p=r[5],_=r[8],v=a[0],g=a[3],m=a[6],M=a[1],x=a[4],S=a[7],F=a[2],E=a[5],C=a[8];return n[0]=s*v+o*M+l*F,n[3]=s*g+o*x+l*E,n[6]=s*m+o*S+l*C,n[1]=h*v+c*M+u*F,n[4]=h*g+c*x+u*E,n[7]=h*m+c*S+u*C,n[2]=d*v+p*M+_*F,n[5]=d*g+p*x+_*E,n[8]=d*m+p*S+_*C,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return i*s*c-i*o*h-r*n*c+r*o*l+a*n*h-a*s*l}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*s-o*h,d=o*l-c*n,p=h*n-s*l,_=i*u+r*d+a*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return t[0]=u*v,t[1]=(a*h-c*r)*v,t[2]=(o*r-a*s)*v,t[3]=d*v,t[4]=(c*i-a*l)*v,t[5]=(a*n-o*i)*v,t[6]=p*v,t[7]=(r*l-h*i)*v,t[8]=(s*i-r*n)*v,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,n,s,o){let l=Math.cos(n),h=Math.sin(n);return this.set(r*l,r*h,-r*(l*s+h*o)+s+t,-a*h,a*l,-a*(-h*s+l*o)+o+i,0,0,1),this}scale(t,i){return this.premultiply(nl.makeScale(t,i)),this}rotate(t){return this.premultiply(nl.makeRotation(-t)),this}translate(t,i){return this.premultiply(nl.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},nl=new rt;function vp(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var $m={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function an(e,t){return new $m[e](t)}function us(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function _p(){let e=us("canvas");return e.style.display="block",e}var Vc={};function Xn(e){e in Vc||(Vc[e]=!0,console.warn(e))}function Km(e,t,i){return new Promise(function(r,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}function eg(e){let t=e.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function tg(e){let t=e.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var st={enabled:!0,workingColorSpace:Sa,spaces:{},convert:function(e,t,i){return this.enabled===!1||t===i||!t||!i||(this.spaces[t].transfer===ut&&(e.r=pr(e.r),e.g=pr(e.g),e.b=pr(e.b)),this.spaces[t].primaries!==this.spaces[i].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===ut&&(e.r=on(e.r),e.g=on(e.g),e.b=on(e.b))),e},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===lr?ws:this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,i){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}};function pr(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function on(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Gc=[.64,.33,.3,.6,.15,.06],Hc=[.2126,.7152,.0722],Wc=[.3127,.329],Xc=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jc=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);st.define({[Sa]:{primaries:Gc,whitePoint:Wc,transfer:ws,toXYZ:Xc,fromXYZ:jc,luminanceCoefficients:Hc,workingColorSpaceConfig:{unpackColorSpace:ui},outputColorSpaceConfig:{drawingBufferColorSpace:ui}},[ui]:{primaries:Gc,whitePoint:Wc,transfer:ut,toXYZ:Xc,fromXYZ:jc,luminanceCoefficients:Hc,outputColorSpaceConfig:{drawingBufferColorSpace:ui}}});var Oa,xp=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Oa===void 0&&(Oa=us("canvas")),Oa.width=e.width,Oa.height=e.height;let i=Oa.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Oa}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/webp")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=us("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=pr(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(pr(t[i]/255)*255):t[i]=pr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ig=0,da=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=bi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(sl(r[n].image)):a.push(sl(r[n]))}else a=sl(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function sl(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?xp.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var rg=0,Wt=class Fo extends $i{constructor(t=Fo.DEFAULT_IMAGE,i=Fo.DEFAULT_MAPPING,r=Ri,a=Ri,n=Bt,s=Yi,o=ai,l=Ji,h=Fo.DEFAULT_ANISOTROPY,c=lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=bi(),this.name="",this.source=new da(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==R0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ns:t.x=t.x-Math.floor(t.x);break;case Ri:t.x=t.x<0?0:1;break;case ss:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ns:t.y=t.y-Math.floor(t.y);break;case Ri:t.y=t.y<0?0:1;break;case ss:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=R0;Wt.DEFAULT_ANISOTROPY=1;var lt=class yp{constructor(t=0,i=0,r=0,a=1){yp.prototype.isVector4=!0,this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=this.w,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*a+s[12]*n,this.y=s[1]*i+s[5]*r+s[9]*a+s[13]*n,this.z=s[2]*i+s[6]*r+s[10]*a+s[14]*n,this.w=s[3]*i+s[7]*r+s[11]*a+s[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,a,n,s=t.elements,o=s[0],l=s[4],h=s[8],c=s[1],u=s[5],d=s[9],p=s[2],_=s[6],v=s[10];if(Math.abs(l-c)<.01&&Math.abs(h-p)<.01&&Math.abs(d-_)<.01){if(Math.abs(l+c)<.1&&Math.abs(h+p)<.1&&Math.abs(d+_)<.1&&Math.abs(o+u+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let m=(o+1)/2,M=(u+1)/2,x=(v+1)/2,S=(l+c)/4,F=(h+p)/4,E=(d+_)/4;return m>M&&m>x?m<.01?(r=0,a=.707106781,n=.707106781):(r=Math.sqrt(m),a=S/r,n=F/r):M>x?M<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(M),r=S/a,n=E/a):x<.01?(r=.707106781,a=.707106781,n=0):(n=Math.sqrt(x),r=F/n,a=E/n),this.set(r,a,n,i),this}let g=Math.sqrt((_-d)*(_-d)+(h-p)*(h-p)+(c-l)*(c-l));return Math.abs(g)<.001&&(g=1),this.x=(_-d)/g,this.y=(h-p)/g,this.z=(c-l)/g,this.w=Math.acos((o+u+v-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mp=class extends $i{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new Wt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=a.clone(),this.textures[s].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new da(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fi=class extends Mp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},F0=class extends Wt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=qt,this.minFilter=qt,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ag=class extends Fi{constructor(e=1,t=1,i=1,r={}){super(e,t,r),this.isWebGLArrayRenderTarget=!0,this.depth=i,this.texture=new F0(null,e,t,i),this.texture.isRenderTargetTexture=!0}},Th=class extends Wt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=qt,this.minFilter=qt,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ng=class extends Fi{constructor(e=1,t=1,i=1,r={}){super(e,t,r),this.isWebGL3DRenderTarget=!0,this.depth=i,this.texture=new Th(null,e,t,i),this.texture.isRenderTargetTexture=!0}},pi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let o=i[r+0],l=i[r+1],h=i[r+2],c=i[r+3],u=a[n+0],d=a[n+1],p=a[n+2],_=a[n+3];if(s===0){e[t+0]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c;return}if(s===1){e[t+0]=u,e[t+1]=d,e[t+2]=p,e[t+3]=_;return}if(c!==_||o!==u||l!==d||h!==p){let v=1-s,g=o*u+l*d+h*p+c*_,m=g>=0?1:-1,M=1-g*g;if(M>Number.EPSILON){let S=Math.sqrt(M),F=Math.atan2(S,g*m);v=Math.sin(v*F)/S,s=Math.sin(s*F)/S}let x=s*m;if(o=o*v+u*x,l=l*v+d*x,h=h*v+p*x,c=c*v+_*x,v===1-s){let S=1/Math.sqrt(o*o+l*l+h*h+c*c);o*=S,l*=S,h*=S,c*=S}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],h=i[r+3],c=a[n],u=a[n+1],d=a[n+2],p=a[n+3];return e[t]=s*p+h*c+o*d-l*u,e[t+1]=o*p+h*u+l*c-s*d,e[t+2]=l*p+h*d+s*u-o*c,e[t+3]=h*p-s*c-o*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(i/2),h=s(r/2),c=s(a/2),u=o(i/2),d=o(r/2),p=o(a/2);switch(n){case"XYZ":this._x=u*h*c+l*d*p,this._y=l*d*c-u*h*p,this._z=l*h*p+u*d*c,this._w=l*h*c-u*d*p;break;case"YXZ":this._x=u*h*c+l*d*p,this._y=l*d*c-u*h*p,this._z=l*h*p-u*d*c,this._w=l*h*c+u*d*p;break;case"ZXY":this._x=u*h*c-l*d*p,this._y=l*d*c+u*h*p,this._z=l*h*p+u*d*c,this._w=l*h*c-u*d*p;break;case"ZYX":this._x=u*h*c-l*d*p,this._y=l*d*c+u*h*p,this._z=l*h*p-u*d*c,this._w=l*h*c+u*d*p;break;case"YZX":this._x=u*h*c+l*d*p,this._y=l*d*c+u*h*p,this._z=l*h*p-u*d*c,this._w=l*h*c-u*d*p;break;case"XZY":this._x=u*h*c-l*d*p,this._y=l*d*c-u*h*p,this._z=l*h*p+u*d*c,this._w=l*h*c+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],c=t[10],u=i+s+c;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-o)*d,this._y=(a-l)*d,this._z=(n-r)*d}else if(i>s&&i>c){let d=2*Math.sqrt(1+i-s-c);this._w=(h-o)/d,this._x=.25*d,this._y=(r+n)/d,this._z=(a+l)/d}else if(s>c){let d=2*Math.sqrt(1+s-i-c);this._w=(a-l)/d,this._x=(r+n)/d,this._y=.25*d,this._z=(o+h)/d}else{let d=2*Math.sqrt(1+c-i-s);this._w=(n-r)/d,this._x=(a+l)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,h=t._w;return this._x=i*h+n*s+r*l-a*o,this._y=r*h+n*o+a*s-i*l,this._z=a*h+n*l+i*o-r*s,this._w=n*h-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,n=this._w,s=n*e._w+i*e._x+r*e._y+a*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=n,this._x=i,this._y=r,this._z=a,this;let o=1-s*s;if(o<=Number.EPSILON){let d=1-t;return this._w=d*n+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*a+t*this._z,this.normalize(),this}let l=Math.sqrt(o),h=Math.atan2(l,s),c=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=n*c+this._w*u,this._x=i*c+this._x*u,this._y=r*c+this._y*u,this._z=a*c+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class bp{constructor(t=0,i=0,r=0){bp.prototype.isVector3=!0,this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(qc.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(qc.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[3]*r+n[6]*a,this.y=n[1]*i+n[4]*r+n[7]*a,this.z=n[2]*i+n[5]*r+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=t.elements,s=1/(n[3]*i+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*i+n[4]*r+n[8]*a+n[12])*s,this.y=(n[1]*i+n[5]*r+n[9]*a+n[13])*s,this.z=(n[2]*i+n[6]*r+n[10]*a+n[14])*s,this}applyQuaternion(t){let i=this.x,r=this.y,a=this.z,n=t.x,s=t.y,o=t.z,l=t.w,h=2*(s*a-o*r),c=2*(o*i-n*a),u=2*(n*r-s*i);return this.x=i+l*h+s*u-o*c,this.y=r+l*c+o*h-n*u,this.z=a+l*u+n*c-s*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[4]*r+n[8]*a,this.y=n[1]*i+n[5]*r+n[9]*a,this.z=n[2]*i+n[6]*r+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,a=t.y,n=t.z,s=i.x,o=i.y,l=i.z;return this.x=a*l-n*o,this.y=n*s-r*l,this.z=r*o-a*s,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return ol.copy(this).projectOnVector(t),this.sub(ol)}reflect(t){return this.sub(ol.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(Ct(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ol=new D,qc=new pi,si=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,Ui):Ui.fromBufferAttribute(a,n),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ws.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ws.copy(i.boundingBox)),Ws.applyMatrix4(e.matrixWorld),this.union(Ws)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Pn),Xs.subVectors(this.max,Pn),Fa.subVectors(e.a,Pn),Ba.subVectors(e.b,Pn),ka.subVectors(e.c,Pn),Sr.subVectors(Ba,Fa),wr.subVectors(ka,Ba),qr.subVectors(Fa,ka);let t=[0,-Sr.z,Sr.y,0,-wr.z,wr.y,0,-qr.z,qr.y,Sr.z,0,-Sr.x,wr.z,0,-wr.x,qr.z,0,-qr.x,-Sr.y,Sr.x,0,-wr.y,wr.x,0,-qr.y,qr.x,0];return!ll(t,Fa,Ba,ka,Xs)||(t=[1,0,0,0,1,0,0,0,1],!ll(t,Fa,Ba,ka,Xs))?!1:(js.crossVectors(Sr,wr),t=[js.x,js.y,js.z],ll(t,Fa,Ba,ka,Xs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ir[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ir[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ir[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ir[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ir[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ir[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ir[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ir[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ir),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ir=[new D,new D,new D,new D,new D,new D,new D,new D],Ui=new D,Ws=new si,Fa=new D,Ba=new D,ka=new D,Sr=new D,wr=new D,qr=new D,Pn=new D,Xs=new D,js=new D,Yr=new D;function ll(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){Yr.fromArray(e,n);let o=a.x*Math.abs(Yr.x)+a.y*Math.abs(Yr.y)+a.z*Math.abs(Yr.z),l=t.dot(Yr),h=i.dot(Yr),c=r.dot(Yr);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var sg=new si,Un=new D,hl=new D,$t=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):sg.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Un.subVectors(e,this.center);let t=Un.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Un,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Un.copy(e.center).add(hl)),this.expandByPoint(Un.copy(e.center).sub(hl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},rr=new D,cl=new D,qs=new D,Tr=new D,ul=new D,Ys=new D,dl=new D,mn=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rr.copy(this.origin).addScaledVector(this.direction,t),rr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){cl.copy(e).add(t).multiplyScalar(.5),qs.copy(t).sub(e).normalize(),Tr.copy(this.origin).sub(cl);let a=e.distanceTo(t)*.5,n=-this.direction.dot(qs),s=Tr.dot(this.direction),o=-Tr.dot(qs),l=Tr.lengthSq(),h=Math.abs(1-n*n),c,u,d,p;if(h>0)if(c=n*o-s,u=n*s-o,p=a*h,c>=0)if(u>=-p)if(u<=p){let _=1/h;c*=_,u*=_,d=c*(c+n*u+2*s)+u*(n*c+u+2*o)+l}else u=a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;else u=-a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;else u<=-p?(c=Math.max(0,-(-n*a+s)),u=c>0?-a:Math.min(Math.max(-a,-o),a),d=-c*c+u*(u+2*o)+l):u<=p?(c=0,u=Math.min(Math.max(-a,-o),a),d=u*(u+2*o)+l):(c=Math.max(0,-(n*a+s)),u=c>0?a:Math.min(Math.max(-a,-o),a),d=-c*c+u*(u+2*o)+l);else u=n>0?-a:a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(cl).addScaledVector(qs,u),d}intersectSphere(e,t){rr.subVectors(e.center,this.origin);let i=rr.dot(this.direction),r=rr.dot(rr)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,o,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),h>=0?(a=(e.min.y-u.y)*h,n=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,n=(e.min.y-u.y)*h),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),c>=0?(s=(e.min.z-u.z)*c,o=(e.max.z-u.z)*c):(s=(e.max.z-u.z)*c,o=(e.min.z-u.z)*c),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,rr)!==null}intersectTriangle(e,t,i,r,a){ul.subVectors(t,e),Ys.subVectors(i,e),dl.crossVectors(ul,Ys);let n=this.direction.dot(dl),s;if(n>0){if(r)return null;s=1}else if(n<0)s=-1,n=-n;else return null;Tr.subVectors(this.origin,e);let o=s*this.direction.dot(Ys.crossVectors(Tr,Ys));if(o<0)return null;let l=s*this.direction.dot(ul.cross(Tr));if(l<0||o+l>n)return null;let h=-s*Tr.dot(dl);return h<0?null:this.at(h/n,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ke=class eh{constructor(t,i,r,a,n,s,o,l,h,c,u,d,p,_,v,g){eh.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h,c,u,d,p,_,v,g)}set(t,i,r,a,n,s,o,l,h,c,u,d,p,_,v,g){let m=this.elements;return m[0]=t,m[4]=i,m[8]=r,m[12]=a,m[1]=n,m[5]=s,m[9]=o,m[13]=l,m[2]=h,m[6]=c,m[10]=u,m[14]=d,m[3]=p,m[7]=_,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new eh().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){let i=this.elements,r=t.elements,a=1/za.setFromMatrixColumn(t,0).length(),n=1/za.setFromMatrixColumn(t,1).length(),s=1/za.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),h=Math.sin(a),c=Math.cos(n),u=Math.sin(n);if(t.order==="XYZ"){let d=s*c,p=s*u,_=o*c,v=o*u;i[0]=l*c,i[4]=-l*u,i[8]=h,i[1]=p+_*h,i[5]=d-v*h,i[9]=-o*l,i[2]=v-d*h,i[6]=_+p*h,i[10]=s*l}else if(t.order==="YXZ"){let d=l*c,p=l*u,_=h*c,v=h*u;i[0]=d+v*o,i[4]=_*o-p,i[8]=s*h,i[1]=s*u,i[5]=s*c,i[9]=-o,i[2]=p*o-_,i[6]=v+d*o,i[10]=s*l}else if(t.order==="ZXY"){let d=l*c,p=l*u,_=h*c,v=h*u;i[0]=d-v*o,i[4]=-s*u,i[8]=_+p*o,i[1]=p+_*o,i[5]=s*c,i[9]=v-d*o,i[2]=-s*h,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let d=s*c,p=s*u,_=o*c,v=o*u;i[0]=l*c,i[4]=_*h-p,i[8]=d*h+v,i[1]=l*u,i[5]=v*h+d,i[9]=p*h-_,i[2]=-h,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let d=s*l,p=s*h,_=o*l,v=o*h;i[0]=l*c,i[4]=v-d*u,i[8]=_*u+p,i[1]=u,i[5]=s*c,i[9]=-o*c,i[2]=-h*c,i[6]=p*u+_,i[10]=d-v*u}else if(t.order==="XZY"){let d=s*l,p=s*h,_=o*l,v=o*h;i[0]=l*c,i[4]=-u,i[8]=h*c,i[1]=d*u+v,i[5]=s*c,i[9]=p*u-_,i[2]=_*u-p,i[6]=o*c,i[10]=v*u+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(og,t,lg)}lookAt(t,i,r){let a=this.elements;return yi.subVectors(t,i),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),Er.crossVectors(r,yi),Er.lengthSq()===0&&(Math.abs(r.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),Er.crossVectors(r,yi)),Er.normalize(),Zs.crossVectors(yi,Er),a[0]=Er.x,a[4]=Zs.x,a[8]=yi.x,a[1]=Er.y,a[5]=Zs.y,a[9]=yi.y,a[2]=Er.z,a[6]=Zs.z,a[10]=yi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],h=r[12],c=r[1],u=r[5],d=r[9],p=r[13],_=r[2],v=r[6],g=r[10],m=r[14],M=r[3],x=r[7],S=r[11],F=r[15],E=a[0],C=a[4],z=a[8],T=a[12],w=a[1],O=a[5],A=a[9],U=a[13],L=a[2],X=a[6],q=a[10],ee=a[14],K=a[3],he=a[7],ve=a[11],Pe=a[15];return n[0]=s*E+o*w+l*L+h*K,n[4]=s*C+o*O+l*X+h*he,n[8]=s*z+o*A+l*q+h*ve,n[12]=s*T+o*U+l*ee+h*Pe,n[1]=c*E+u*w+d*L+p*K,n[5]=c*C+u*O+d*X+p*he,n[9]=c*z+u*A+d*q+p*ve,n[13]=c*T+u*U+d*ee+p*Pe,n[2]=_*E+v*w+g*L+m*K,n[6]=_*C+v*O+g*X+m*he,n[10]=_*z+v*A+g*q+m*ve,n[14]=_*T+v*U+g*ee+m*Pe,n[3]=M*E+x*w+S*L+F*K,n[7]=M*C+x*O+S*X+F*he,n[11]=M*z+x*A+S*q+F*ve,n[15]=M*T+x*U+S*ee+F*Pe,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],p=t[14],_=t[3],v=t[7],g=t[11],m=t[15];return _*(+n*l*u-a*h*u-n*o*d+r*h*d+a*o*p-r*l*p)+v*(+i*l*p-i*h*d+n*s*d-a*s*p+a*h*c-n*l*c)+g*(+i*h*u-i*o*p-n*s*u+r*s*p+n*o*c-r*h*c)+m*(-a*o*c-i*l*u+i*o*d+a*s*u-r*s*d+r*l*c)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],p=t[11],_=t[12],v=t[13],g=t[14],m=t[15],M=u*g*h-v*d*h+v*l*p-o*g*p-u*l*m+o*d*m,x=_*d*h-c*g*h-_*l*p+s*g*p+c*l*m-s*d*m,S=c*v*h-_*u*h+_*o*p-s*v*p-c*o*m+s*u*m,F=_*u*l-c*v*l-_*o*d+s*v*d+c*o*g-s*u*g,E=i*M+r*x+a*S+n*F;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/E;return t[0]=M*C,t[1]=(v*d*n-u*g*n-v*a*p+r*g*p+u*a*m-r*d*m)*C,t[2]=(o*g*n-v*l*n+v*a*h-r*g*h-o*a*m+r*l*m)*C,t[3]=(u*l*n-o*d*n-u*a*h+r*d*h+o*a*p-r*l*p)*C,t[4]=x*C,t[5]=(c*g*n-_*d*n+_*a*p-i*g*p-c*a*m+i*d*m)*C,t[6]=(_*l*n-s*g*n-_*a*h+i*g*h+s*a*m-i*l*m)*C,t[7]=(s*d*n-c*l*n+c*a*h-i*d*h-s*a*p+i*l*p)*C,t[8]=S*C,t[9]=(_*u*n-c*v*n-_*r*p+i*v*p+c*r*m-i*u*m)*C,t[10]=(s*v*n-_*o*n+_*r*h-i*v*h-s*r*m+i*o*m)*C,t[11]=(c*o*n-s*u*n-c*r*h+i*u*h+s*r*p-i*o*p)*C,t[12]=F*C,t[13]=(c*v*a-_*u*a+_*r*d-i*v*d-c*r*g+i*u*g)*C,t[14]=(_*o*a-s*v*a-_*r*l+i*v*l+s*r*g-i*o*g)*C,t[15]=(s*u*a-c*o*a+c*r*l-i*u*l-s*r*d+i*o*d)*C,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,o=t.y,l=t.z,h=n*s,c=n*o;return this.set(h*s+r,h*o-a*l,h*l+a*o,0,h*o+a*l,c*o+r,c*l-a*s,0,h*l-a*o,c*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,h=n+n,c=s+s,u=o+o,d=n*h,p=n*c,_=n*u,v=s*c,g=s*u,m=o*u,M=l*h,x=l*c,S=l*u,F=r.x,E=r.y,C=r.z;return a[0]=(1-(v+m))*F,a[1]=(p+S)*F,a[2]=(_-x)*F,a[3]=0,a[4]=(p-S)*E,a[5]=(1-(d+m))*E,a[6]=(g+M)*E,a[7]=0,a[8]=(_+x)*C,a[9]=(g-M)*C,a[10]=(1-(d+v))*C,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements,n=za.set(a[0],a[1],a[2]).length(),s=za.set(a[4],a[5],a[6]).length(),o=za.set(a[8],a[9],a[10]).length();this.determinant()<0&&(n=-n),t.x=a[12],t.y=a[13],t.z=a[14],Di.copy(this);let l=1/n,h=1/s,c=1/o;return Di.elements[0]*=l,Di.elements[1]*=l,Di.elements[2]*=l,Di.elements[4]*=h,Di.elements[5]*=h,Di.elements[6]*=h,Di.elements[8]*=c,Di.elements[9]*=c,Di.elements[10]*=c,i.setFromRotationMatrix(Di),r.x=n,r.y=s,r.z=o,this}makePerspective(t,i,r,a,n,s,o=Zi){let l=this.elements,h=2*n/(i-t),c=2*n/(r-a),u=(i+t)/(i-t),d=(r+a)/(r-a),p,_;if(o===Zi)p=-(s+n)/(s-n),_=-2*s*n/(s-n);else if(o===cs)p=-s/(s-n),_=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,i,r,a,n,s,o=Zi){let l=this.elements,h=1/(i-t),c=1/(r-a),u=1/(s-n),d=(i+t)*h,p=(r+a)*c,_,v;if(o===Zi)_=(s+n)*u,v=-2*u;else if(o===cs)_=n*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},za=new D,Di=new Ke,og=new D(0,0,0),lg=new D(1,1,1),Er=new D,Zs=new D,yi=new D,Yc=new Ke,Zc=new pi,Bi=class Sp{constructor(t=0,i=0,r=0,a=Sp.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],h=a[5],c=a[9],u=a[2],d=a[6],p=a[10];switch(i){case"XYZ":this._y=Math.asin(Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,n),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-Ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(Ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,n)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ct(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return Yc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yc,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Zc.setFromEuler(this),this.setFromQuaternion(Zc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bi.DEFAULT_ORDER="XYZ";var B0=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hg=0,Qc=new D,Va=new pi,ar=new Ke,Qs=new D,Dn=new D,cg=new D,ug=new pi,Jc=new D(1,0,0),$c=new D(0,1,0),Kc=new D(0,0,1),eu={type:"added"},dg={type:"removed"},Ga={type:"childadded",child:null},pl={type:"childremoved",child:null},dt=class Bo extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bo.DEFAULT_UP.clone();let t=new D,i=new Bi,r=new pi,a=new D(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Ke},normalMatrix:{value:new rt}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=Bo.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bo.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new B0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Va.setFromAxisAngle(t,i),this.quaternion.multiply(Va),this}rotateOnWorldAxis(t,i){return Va.setFromAxisAngle(t,i),this.quaternion.premultiply(Va),this}rotateX(t){return this.rotateOnAxis(Jc,t)}rotateY(t){return this.rotateOnAxis($c,t)}rotateZ(t){return this.rotateOnAxis(Kc,t)}translateOnAxis(t,i){return Qc.copy(t).applyQuaternion(this.quaternion),this.position.add(Qc.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Jc,t)}translateY(t){return this.translateOnAxis($c,t)}translateZ(t){return this.translateOnAxis(Kc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ar.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?Qs.copy(t):Qs.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),Dn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ar.lookAt(Dn,Qs,this.up):ar.lookAt(Qs,Dn,this.up),this.quaternion.setFromRotationMatrix(ar),a&&(ar.extractRotation(a.matrixWorld),Va.setFromRotationMatrix(ar),this.quaternion.premultiply(Va.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(eu),Ga.child=t,this.dispatchEvent(Ga),Ga.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(dg),pl.child=t,this.dispatchEvent(pl),pl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ar.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ar.multiply(t.parent.matrixWorld)),t.applyMatrix4(ar),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(eu),Ga.child=t,this.dispatchEvent(Ga),Ga.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dn,t,cg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dn,ug,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].updateWorldMatrix(!1,!0)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];n(t.shapes,u)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),h=s(t.textures),c=s(t.images),u=s(t.shapes),d=s(t.skeletons),p=s(t.animations),_=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),h.length>0&&(r.textures=h),c.length>0&&(r.images=c),u.length>0&&(r.shapes=u),d.length>0&&(r.skeletons=d),p.length>0&&(r.animations=p),_.length>0&&(r.nodes=_)}return r.object=a,r;function s(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}};dt.DEFAULT_UP=new D(0,1,0);dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ni=new D,nr=new D,fl=new D,sr=new D,Ha=new D,Wa=new D,tu=new D,ml=new D,gl=new D,vl=new D,_l=new lt,xl=new lt,yl=new lt,Pr=class en{constructor(t=new D,i=new D,r=new D){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),Ni.subVectors(t,i),a.cross(Ni);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){Ni.subVectors(a,i),nr.subVectors(r,i),fl.subVectors(t,i);let s=Ni.dot(Ni),o=Ni.dot(nr),l=Ni.dot(fl),h=nr.dot(nr),c=nr.dot(fl),u=s*h-o*o;if(u===0)return n.set(0,0,0),null;let d=1/u,p=(h*l-o*c)*d,_=(s*c-o*l)*d;return n.set(1-p-_,_,p)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,sr)===null?!1:sr.x>=0&&sr.y>=0&&sr.x+sr.y<=1}static getInterpolation(t,i,r,a,n,s,o,l){return this.getBarycoord(t,i,r,a,sr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,sr.x),l.addScaledVector(s,sr.y),l.addScaledVector(o,sr.z),l)}static getInterpolatedAttribute(t,i,r,a,n,s){return _l.setScalar(0),xl.setScalar(0),yl.setScalar(0),_l.fromBufferAttribute(t,i),xl.fromBufferAttribute(t,r),yl.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(_l,n.x),s.addScaledVector(xl,n.y),s.addScaledVector(yl,n.z),s}static isFrontFacing(t,i,r,a){return Ni.subVectors(r,i),nr.subVectors(t,i),Ni.cross(nr).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ni.subVectors(this.c,this.b),nr.subVectors(this.a,this.b),Ni.cross(nr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return en.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return en.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return en.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return en.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return en.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,o;Ha.subVectors(a,r),Wa.subVectors(n,r),ml.subVectors(t,r);let l=Ha.dot(ml),h=Wa.dot(ml);if(l<=0&&h<=0)return i.copy(r);gl.subVectors(t,a);let c=Ha.dot(gl),u=Wa.dot(gl);if(c>=0&&u<=c)return i.copy(a);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return s=l/(l-c),i.copy(r).addScaledVector(Ha,s);vl.subVectors(t,n);let p=Ha.dot(vl),_=Wa.dot(vl);if(_>=0&&p<=_)return i.copy(n);let v=p*h-l*_;if(v<=0&&h>=0&&_<=0)return o=h/(h-_),i.copy(r).addScaledVector(Wa,o);let g=c*_-p*u;if(g<=0&&u-c>=0&&p-_>=0)return tu.subVectors(n,a),o=(u-c)/(u-c+(p-_)),i.copy(a).addScaledVector(tu,o);let m=1/(g+v+d);return s=v*m,o=d*m,i.copy(r).addScaledVector(Ha,s).addScaledVector(Wa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ar={h:0,s:0,l:0},Js={h:0,s:0,l:0};function Ml(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var Le=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ui){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=st.workingColorSpace){if(e=wh(e,1),t=Ct(t,0,1),i=Ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=Ml(n,a,e+1/3),this.g=Ml(n,a,e),this.b=Ml(n,a,e-1/3)}return st.toWorkingColorSpace(this,r),this}setStyle(e,t=ui){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ui){let i=wp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}copyLinearToSRGB(e){return this.r=on(e.r),this.g=on(e.g),this.b=on(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ui){return st.fromWorkingColorSpace(Qt.copy(this),e),Math.round(Ct(Qt.r*255,0,255))*65536+Math.round(Ct(Qt.g*255,0,255))*256+Math.round(Ct(Qt.b*255,0,255))}getHexString(e=ui){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace(Qt.copy(this),t);let i=Qt.r,r=Qt.g,a=Qt.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,h=(s+n)/2;if(s===n)o=0,l=0;else{let c=n-s;switch(l=h<=.5?c/(n+s):c/(2-n-s),n){case i:o=(r-a)/c+(r<a?6:0);break;case r:o=(a-i)/c+2;break;case a:o=(i-r)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=ui){st.fromWorkingColorSpace(Qt.copy(this),e);let t=Qt.r,i=Qt.g,r=Qt.b;return e!==ui?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ar),this.setHSL(Ar.h+e,Ar.s+t,Ar.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ar),e.getHSL(Js);let i=es(Ar.h,Js.h,t),r=es(Ar.s,Js.s,t),a=es(Ar.l,Js.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new Le;Le.NAMES=wp;var pg=0,Kt=class extends $i{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=bi(),this.name="",this.blending=ma,this.side=fr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zo,this.blendDst=Vo,this.blendEquation=Ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=xa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$l,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sa,this.stencilZFail=sa,this.stencilZPass=sa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ma&&(i.blending=this.blending),this.side!==fr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==zo&&(i.blendSrc=this.blendSrc),this.blendDst!==Vo&&(i.blendDst=this.blendDst),this.blendEquation!==Ir&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==xa&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$l&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==sa&&(i.stencilFail=this.stencilFail),this.stencilZFail!==sa&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==sa&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Li=class extends Kt{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=bs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hr=fg();function fg(){let e=new ArrayBuffer(4),t=new Float32Array(e),i=new Uint32Array(e),r=new Uint32Array(512),a=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(r[l]=0,r[l|256]=32768,a[l]=24,a[l|256]=24):h<-14?(r[l]=1024>>-h-14,r[l|256]=1024>>-h-14|32768,a[l]=-h-1,a[l|256]=-h-1):h<=15?(r[l]=h+15<<10,r[l|256]=h+15<<10|32768,a[l]=13,a[l|256]=13):h<128?(r[l]=31744,r[l|256]=64512,a[l]=24,a[l|256]=24):(r[l]=31744,r[l|256]=64512,a[l]=13,a[l|256]=13)}let n=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,c=0;for(;(h&8388608)===0;)h<<=1,c-=8388608;h&=-8388609,c+=947912704,n[l]=h|c}for(let l=1024;l<2048;++l)n[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:i,baseTable:r,shiftTable:a,mantissaTable:n,exponentTable:s,offsetTable:o}}function ci(e){Math.abs(e)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),e=Ct(e,-65504,65504),hr.floatView[0]=e;let t=hr.uint32View[0],i=t>>23&511;return hr.baseTable[i]+((t&8388607)>>hr.shiftTable[i])}function jn(e){let t=e>>10;return hr.uint32View[0]=hr.mantissaTable[hr.offsetTable[t]+(e&1023)]+hr.exponentTable[t],hr.floatView[0]}var mg={toHalfFloat:ci,fromHalfFloat:jn},Dt=new D,$s=new ce,ft=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=hs,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)$s.fromBufferAttribute(this,t),$s.applyMatrix3(e),this.setXY(t,$s.x,$s.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ri(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=et(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ri(t,this.array)),t}setX(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ri(t,this.array)),t}setY(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ri(t,this.array)),t}setZ(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ri(t,this.array)),t}setW(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),i=et(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),i=et(i,this.array),r=et(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),i=et(i,this.array),r=et(r,this.array),a=et(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==hs&&(e.usage=this.usage),e}},gg=class extends ft{constructor(e,t,i){super(new Int8Array(e),t,i)}},vg=class extends ft{constructor(e,t,i){super(new Uint8Array(e),t,i)}},_g=class extends ft{constructor(e,t,i){super(new Uint8ClampedArray(e),t,i)}},xg=class extends ft{constructor(e,t,i){super(new Int16Array(e),t,i)}},Eh=class extends ft{constructor(e,t,i){super(new Uint16Array(e),t,i)}},yg=class extends ft{constructor(e,t,i){super(new Int32Array(e),t,i)}},Ah=class extends ft{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Mg=class extends ft{constructor(e,t,i){super(new Uint16Array(e),t,i),this.isFloat16BufferAttribute=!0}getX(e){let t=jn(this.array[e*this.itemSize]);return this.normalized&&(t=ri(t,this.array)),t}setX(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize]=ci(t),this}getY(e){let t=jn(this.array[e*this.itemSize+1]);return this.normalized&&(t=ri(t,this.array)),t}setY(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+1]=ci(t),this}getZ(e){let t=jn(this.array[e*this.itemSize+2]);return this.normalized&&(t=ri(t,this.array)),t}setZ(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+2]=ci(t),this}getW(e){let t=jn(this.array[e*this.itemSize+3]);return this.normalized&&(t=ri(t,this.array)),t}setW(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+3]=ci(t),this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),i=et(i,this.array)),this.array[e+0]=ci(t),this.array[e+1]=ci(i),this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),i=et(i,this.array),r=et(r,this.array)),this.array[e+0]=ci(t),this.array[e+1]=ci(i),this.array[e+2]=ci(r),this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),i=et(i,this.array),r=et(r,this.array),a=et(a,this.array)),this.array[e+0]=ci(t),this.array[e+1]=ci(i),this.array[e+2]=ci(r),this.array[e+3]=ci(a),this}},Fe=class extends ft{constructor(e,t,i){super(new Float32Array(e),t,i)}},bg=0,Ai=new Ke,bl=new dt,Xa=new D,Mi=new si,Nn=new si,Ht=new D,at=class Tp extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vp(t)?Ah:Eh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new rt().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ai.makeRotationFromQuaternion(t),this.applyMatrix4(Ai),this}rotateX(t){return Ai.makeRotationX(t),this.applyMatrix4(Ai),this}rotateY(t){return Ai.makeRotationY(t),this.applyMatrix4(Ai),this}rotateZ(t){return Ai.makeRotationZ(t),this.applyMatrix4(Ai),this}translate(t,i,r){return Ai.makeTranslation(t,i,r),this.applyMatrix4(Ai),this}scale(t,i,r){return Ai.makeScale(t,i,r),this.applyMatrix4(Ai),this}lookAt(t){return bl.lookAt(t),bl.updateMatrix(),this.applyMatrix4(bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xa).negate(),this.translate(Xa.x,Xa.y,Xa.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Fe(r,3))}else{for(let r=0,a=i.count;r<a;r++){let n=t[r];i.setXYZ(r,n.x,n.y,n.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];Mi.setFromBufferAttribute(n),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,Mi.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,Mi.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(Mi.min),this.boundingBox.expandByPoint(Mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $t);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let r=this.boundingSphere.center;if(Mi.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];Nn.setFromBufferAttribute(o),this.morphTargetsRelative?(Ht.addVectors(Mi.min,Nn.min),Mi.expandByPoint(Ht),Ht.addVectors(Mi.max,Nn.max),Mi.expandByPoint(Ht)):(Mi.expandByPoint(Nn.min),Mi.expandByPoint(Nn.max))}Mi.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)Ht.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(Ht));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Ht.fromBufferAttribute(o,h),l&&(Xa.fromBufferAttribute(t,h),Ht.add(Xa)),a=Math.max(a,r.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ft(new Float32Array(4*r.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let z=0;z<r.count;z++)o[z]=new D,l[z]=new D;let h=new D,c=new D,u=new D,d=new ce,p=new ce,_=new ce,v=new D,g=new D;function m(z,T,w){h.fromBufferAttribute(r,z),c.fromBufferAttribute(r,T),u.fromBufferAttribute(r,w),d.fromBufferAttribute(n,z),p.fromBufferAttribute(n,T),_.fromBufferAttribute(n,w),c.sub(h),u.sub(h),p.sub(d),_.sub(d);let O=1/(p.x*_.y-_.x*p.y);isFinite(O)&&(v.copy(c).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(O),g.copy(u).multiplyScalar(p.x).addScaledVector(c,-_.x).multiplyScalar(O),o[z].add(v),o[T].add(v),o[w].add(v),l[z].add(g),l[T].add(g),l[w].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let z=0,T=M.length;z<T;++z){let w=M[z],O=w.start,A=w.count;for(let U=O,L=O+A;U<L;U+=3)m(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let x=new D,S=new D,F=new D,E=new D;function C(z){F.fromBufferAttribute(a,z),E.copy(F);let T=o[z];x.copy(T),x.sub(F.multiplyScalar(F.dot(T))).normalize(),S.crossVectors(E,T);let w=S.dot(l[z])<0?-1:1;s.setXYZW(z,x.x,x.y,x.z,w)}for(let z=0,T=M.length;z<T;++z){let w=M[z],O=w.start,A=w.count;for(let U=O,L=O+A;U<L;U+=3)C(t.getX(U+0)),C(t.getX(U+1)),C(t.getX(U+2))}}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new ft(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let d=0,p=r.count;d<p;d++)r.setXYZ(d,0,0,0);let a=new D,n=new D,s=new D,o=new D,l=new D,h=new D,c=new D,u=new D;if(t)for(let d=0,p=t.count;d<p;d+=3){let _=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);a.fromBufferAttribute(i,_),n.fromBufferAttribute(i,v),s.fromBufferAttribute(i,g),c.subVectors(s,n),u.subVectors(a,n),c.cross(u),o.fromBufferAttribute(r,_),l.fromBufferAttribute(r,v),h.fromBufferAttribute(r,g),o.add(c),l.add(c),h.add(c),r.setXYZ(_,o.x,o.y,o.z),r.setXYZ(v,l.x,l.y,l.z),r.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,p=i.count;d<p;d+=3)a.fromBufferAttribute(i,d+0),n.fromBufferAttribute(i,d+1),s.fromBufferAttribute(i,d+2),c.subVectors(s,n),u.subVectors(a,n),c.cross(u),r.setXYZ(d+0,c.x,c.y,c.z),r.setXYZ(d+1,c.x,c.y,c.z),r.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)Ht.fromBufferAttribute(t,i),Ht.normalize(),t.setXYZ(i,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c),p=0,_=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*c;for(let m=0;m<c;m++)d[_++]=h[p++]}return new ft(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new Tp,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],h=t(l,r);i.setAttribute(o,h)}let n=this.morphAttributes;for(let o in n){let l=[],h=n[o];for(let c=0,u=h.length;c<u;c++){let d=h[c],p=t(d,r);l.push(p)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let h=s[o];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let h=r[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let p=h[u];c.push(p.toJSON(t.data))}c.length>0&&(a[l]=c,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone(i));let a=t.attributes;for(let h in a){let c=a[h];this.setAttribute(h,c.clone(i))}let n=t.morphAttributes;for(let h in n){let c=[],u=n[h];for(let d=0,p=u.length;d<p;d++)c.push(u[d].clone(i));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,c=s.length;h<c;h++){let u=s[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},iu=new Ke,Zr=new mn,Ks=new $t,ru=new D,eo=new D,to=new D,io=new D,Sl=new D,ro=new D,au=new D,ao=new D,Pt=class extends dt{constructor(e=new at,t=new Li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,n=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let s=this.morphTargetInfluences;if(a&&s){ro.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let h=s[o],c=a[o];h!==0&&(Sl.fromBufferAttribute(c,e),n?ro.addScaledVector(Sl,h):ro.addScaledVector(Sl.sub(t),h))}t.add(ro)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ks.copy(i.boundingSphere),Ks.applyMatrix4(a),Zr.copy(e.ray).recast(e.near),!(Ks.containsPoint(Zr.origin)===!1&&(Zr.intersectSphere(Ks,ru)===null||Zr.origin.distanceToSquared(ru)>(e.far-e.near)**2))&&(iu.copy(a).invert(),Zr.copy(e.ray).applyMatrix4(iu),!(i.boundingBox!==null&&Zr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Zr)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,c=a.attributes.normal,u=a.groups,d=a.drawRange;if(s!==null)if(Array.isArray(n))for(let p=0,_=u.length;p<_;p++){let v=u[p],g=n[v.materialIndex],m=Math.max(v.start,d.start),M=Math.min(s.count,Math.min(v.start+v.count,d.start+d.count));for(let x=m,S=M;x<S;x+=3){let F=s.getX(x),E=s.getX(x+1),C=s.getX(x+2);r=no(this,g,e,i,l,h,c,F,E,C),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),_=Math.min(s.count,d.start+d.count);for(let v=p,g=_;v<g;v+=3){let m=s.getX(v),M=s.getX(v+1),x=s.getX(v+2);r=no(this,n,e,i,l,h,c,m,M,x),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let p=0,_=u.length;p<_;p++){let v=u[p],g=n[v.materialIndex],m=Math.max(v.start,d.start),M=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));for(let x=m,S=M;x<S;x+=3){let F=x,E=x+1,C=x+2;r=no(this,g,e,i,l,h,c,F,E,C),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let v=p,g=_;v<g;v+=3){let m=v,M=v+1,x=v+2;r=no(this,n,e,i,l,h,c,m,M,x),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}};function Sg(e,t,i,r,a,n,s,o){let l;if(t.side===ni?l=r.intersectTriangle(s,n,a,!0,o):l=r.intersectTriangle(a,n,s,t.side===fr,o),l===null)return null;ao.copy(o),ao.applyMatrix4(e.matrixWorld);let h=i.ray.origin.distanceTo(ao);return h<i.near||h>i.far?null:{distance:h,point:ao.clone(),object:e}}function no(e,t,i,r,a,n,s,o,l,h){e.getVertexPosition(o,eo),e.getVertexPosition(l,to),e.getVertexPosition(h,io);let c=Sg(e,t,i,r,eo,to,io,au);if(c){let u=new D;Pr.getBarycoord(au,eo,to,io,u),a&&(c.uv=Pr.getInterpolatedAttribute(a,o,l,h,u,new ce)),n&&(c.uv1=Pr.getInterpolatedAttribute(n,o,l,h,u,new ce)),s&&(c.normal=Pr.getInterpolatedAttribute(s,o,l,h,u,new D),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new D,materialIndex:0};Pr.getNormal(eo,to,io,d.normal),c.face=d,c.barycoord=u}return c}var wa=class Ep extends at{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],h=[],c=[],u=[],d=0,p=0;_("z","y","x",-1,-1,r,i,t,s,n,0),_("z","y","x",1,-1,r,i,-t,s,n,1),_("x","z","y",1,1,t,r,i,a,s,2),_("x","z","y",1,-1,t,r,-i,a,s,3),_("x","y","z",1,-1,t,i,r,a,n,4),_("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new Fe(h,3)),this.setAttribute("normal",new Fe(c,3)),this.setAttribute("uv",new Fe(u,2));function _(v,g,m,M,x,S,F,E,C,z,T){let w=S/C,O=F/z,A=S/2,U=F/2,L=E/2,X=C+1,q=z+1,ee=0,K=0,he=new D;for(let ve=0;ve<q;ve++){let Pe=ve*O-U;for(let qe=0;qe<X;qe++){let re=qe*w-A;he[v]=re*M,he[g]=Pe*x,he[m]=L,h.push(he.x,he.y,he.z),he[v]=0,he[g]=0,he[m]=E>0?1:-1,c.push(he.x,he.y,he.z),u.push(qe/C),u.push(1-ve/z),ee+=1}}for(let ve=0;ve<z;ve++)for(let Pe=0;Pe<C;Pe++){let qe=d+Pe+X*ve,re=d+Pe+X*(ve+1),ge=d+(Pe+1)+X*(ve+1),Ue=d+(Pe+1)+X*ve;l.push(qe,re,Ue),l.push(re,ge,Ue),K+=6}o.addGroup(p,K,T),p+=K,d+=ee}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ep(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function un(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone():Array.isArray(a)?t[i][r]=a.slice():t[i][r]=a}}return t}function ii(e){let t={};for(let i=0;i<e.length;i++){let r=un(e[i]);for(let a in r)t[a]=r[a]}return t}function wg(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function Ap(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:st.workingColorSpace}var Cp={clone:un,merge:ii},Tg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ki=class extends Kt{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tg,this.fragmentShader=Eg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=un(e.uniforms),this.uniformsGroups=wg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},k0=class extends dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Zi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Cr=new D,nu=new ce,su=new ce,jt=class extends k0{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(va*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cn*2*Math.atan(Math.tan(va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z),Cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z)}getViewSize(e,t){return this.getViewBounds(e,nu,su),t.subVectors(su,nu)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(va*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,t-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ja=-90,qa=1,Rp=class extends dt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new jt(ja,qa,e,t);r.layers=this.layers,this.add(r);let a=new jt(ja,qa,e,t);a.layers=this.layers,this.add(a);let n=new jt(ja,qa,e,t);n.layers=this.layers,this.add(n);let s=new jt(ja,qa,e,t);s.layers=this.layers,this.add(s);let o=new jt(ja,qa,e,t);o.layers=this.layers,this.add(o);let l=new jt(ja,qa,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===Zi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===cs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,h]=this.children,c=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,n),e.setRenderTarget(i,2,r),e.render(t,s),e.setRenderTarget(i,3,r),e.render(t,o),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(c,u,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Ts=class extends Wt{constructor(e,t,i,r,a,n,s,o,l,h){e=e!==void 0?e:[],t=t!==void 0?t:mr,super(e,t,i,r,a,n,s,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Lp=class extends Fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ts(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Bt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new wa(5,5,5),a=new ki({name:"CubemapFromEquirect",uniforms:un(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ni,blending:ur});a.uniforms.tEquirect.value=t;let n=new Pt(r,a),s=t.minFilter;return t.minFilter===Yi&&(t.minFilter=Bt),new Rp(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},wl=new D,Ag=new D,Cg=new rt,Lr=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=wl.subVectors(i,t).cross(Ag.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(wl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Cg.getNormalMatrix(e),r=this.coplanarPoint(wl).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qr=new $t,so=new D,Es=class{constructor(e=new Lr,t=new Lr,i=new Lr,r=new Lr,a=new Lr,n=new Lr){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Zi){let i=this.planes,r=e.elements,a=r[0],n=r[1],s=r[2],o=r[3],l=r[4],h=r[5],c=r[6],u=r[7],d=r[8],p=r[9],_=r[10],v=r[11],g=r[12],m=r[13],M=r[14],x=r[15];if(i[0].setComponents(o-a,u-l,v-d,x-g).normalize(),i[1].setComponents(o+a,u+l,v+d,x+g).normalize(),i[2].setComponents(o+n,u+h,v+p,x+m).normalize(),i[3].setComponents(o-n,u-h,v-p,x-m).normalize(),i[4].setComponents(o-s,u-c,v-_,x-M).normalize(),t===Zi)i[5].setComponents(o+s,u+c,v+_,x+M).normalize();else if(t===cs)i[5].setComponents(s,c,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qr)}intersectsSprite(e){return Qr.center.set(0,0,0),Qr.radius=.7071067811865476,Qr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(so.x=r.normal.x>0?e.max.x:e.min.x,so.y=r.normal.y>0?e.max.y:e.min.y,so.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(so)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ip(){let e=null,t=!1,i=null,r=null;function a(n,s){i(n,s),r=e.requestAnimationFrame(a)}return{start:function(){t!==!0&&i!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function Rg(e){let t=new WeakMap;function i(o,l){let h=o.array,c=o.usage,u=h.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,h,c),o.onUploadCallback();let p;if(h instanceof Float32Array)p=e.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=e.SHORT;else if(h instanceof Uint32Array)p=e.UNSIGNED_INT;else if(h instanceof Int32Array)p=e.INT;else if(h instanceof Int8Array)p=e.BYTE;else if(h instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function r(o,l,h){let c=l.array,u=l.updateRanges;if(e.bindBuffer(h,o),u.length===0)e.bufferSubData(h,0,c);else{u.sort((p,_)=>p.start-_.start);let d=0;for(let p=1;p<u.length;p++){let _=u[d],v=u[p];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,_=u.length;p<_;p++){let v=u[p];e.bufferSubData(h,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,i(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,o,l),h.version=o.version}}return{get:a,remove:n,update:s}}var As=class Pp extends at{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,o=Math.floor(r),l=Math.floor(a),h=o+1,c=l+1,u=t/o,d=i/l,p=[],_=[],v=[],g=[];for(let m=0;m<c;m++){let M=m*d-s;for(let x=0;x<h;x++){let S=x*u-n;_.push(S,-M,0),v.push(0,0,1),g.push(x/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let x=M+h*m,S=M+h*(m+1),F=M+1+h*(m+1),E=M+1+h*m;p.push(x,S,E),p.push(S,F,E)}this.setIndex(p),this.setAttribute("position",new Fe(_,3)),this.setAttribute("normal",new Fe(v,3)),this.setAttribute("uv",new Fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pp(t.width,t.height,t.widthSegments,t.heightSegments)}},Lg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ig=`#ifdef USE_ALPHAHASH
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
#endif`,Pg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ug=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ng=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Og=`#ifdef USE_AOMAP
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
#endif`,Fg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bg=`#ifdef USE_BATCHING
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
#endif`,kg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hg=`#ifdef USE_IRIDESCENCE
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
#endif`,Wg=`#ifdef USE_BUMPMAP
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
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$g=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Kg=`#define PI 3.141592653589793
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
} // validated`,ev=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tv=`vec3 transformedNormal = objectNormal;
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
#endif`,iv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,av=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sv="gl_FragColor = linearToOutputTexel( gl_FragColor );",ov=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lv=`#ifdef USE_ENVMAP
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
#endif`,hv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cv=`#ifdef USE_ENVMAP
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
#endif`,uv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dv=`#ifdef USE_ENVMAP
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
#endif`,pv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vv=`#ifdef USE_GRADIENTMAP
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
}`,_v=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mv=`uniform bool receiveShadow;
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
#endif`,bv=`#ifdef USE_ENVMAP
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
#endif`,Sv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ev=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Av=`PhysicalMaterial material;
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
#endif`,Cv=`struct PhysicalMaterial {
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
}`,Rv=`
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
#endif`,Lv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Iv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Uv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ov=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kv=`#if defined( USE_POINTS_UV )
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
#endif`,zv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xv=`#ifdef USE_MORPHTARGETS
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
#endif`,jv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$v=`#ifdef USE_NORMALMAP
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
#endif`,Kv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,n2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,s2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,h2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,f2=`float getShadowMask() {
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
}`,m2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g2=`#ifdef USE_SKINNING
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
#endif`,v2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_2=`#ifdef USE_SKINNING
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
#endif`,x2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S2=`#ifdef USE_TRANSMISSION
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
#endif`,w2=`#ifdef USE_TRANSMISSION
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
#endif`,T2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,R2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L2=`uniform sampler2D t2D;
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
}`,I2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,U2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N2=`#include <common>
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
}`,O2=`#if DEPTH_PACKING == 3200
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
}`,F2=`#define DISTANCE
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
}`,B2=`#define DISTANCE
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
}`,k2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V2=`uniform float scale;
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
}`,G2=`uniform vec3 diffuse;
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
}`,H2=`#include <common>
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
}`,W2=`uniform vec3 diffuse;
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
}`,X2=`#define LAMBERT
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
}`,j2=`#define LAMBERT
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
}`,q2=`#define MATCAP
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
}`,Y2=`#define MATCAP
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
}`,Z2=`#define NORMAL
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
}`,Q2=`#define NORMAL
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
}`,J2=`#define PHONG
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
}`,$2=`#define PHONG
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
}`,K2=`#define STANDARD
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
}`,e3=`#define STANDARD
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
}`,t3=`#define TOON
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
}`,i3=`#define TOON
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
}`,r3=`uniform float size;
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
}`,a3=`uniform vec3 diffuse;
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
}`,n3=`#include <common>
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
}`,s3=`uniform vec3 color;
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
}`,o3=`uniform float rotation;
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
}`,l3=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:Lg,alphahash_pars_fragment:Ig,alphamap_fragment:Pg,alphamap_pars_fragment:Ug,alphatest_fragment:Dg,alphatest_pars_fragment:Ng,aomap_fragment:Og,aomap_pars_fragment:Fg,batching_pars_vertex:Bg,batching_vertex:kg,begin_vertex:zg,beginnormal_vertex:Vg,bsdfs:Gg,iridescence_fragment:Hg,bumpmap_pars_fragment:Wg,clipping_planes_fragment:Xg,clipping_planes_pars_fragment:jg,clipping_planes_pars_vertex:qg,clipping_planes_vertex:Yg,color_fragment:Zg,color_pars_fragment:Qg,color_pars_vertex:Jg,color_vertex:$g,common:Kg,cube_uv_reflection_fragment:ev,defaultnormal_vertex:tv,displacementmap_pars_vertex:iv,displacementmap_vertex:rv,emissivemap_fragment:av,emissivemap_pars_fragment:nv,colorspace_fragment:sv,colorspace_pars_fragment:ov,envmap_fragment:lv,envmap_common_pars_fragment:hv,envmap_pars_fragment:cv,envmap_pars_vertex:uv,envmap_physical_pars_fragment:bv,envmap_vertex:dv,fog_vertex:pv,fog_pars_vertex:fv,fog_fragment:mv,fog_pars_fragment:gv,gradientmap_pars_fragment:vv,lightmap_pars_fragment:_v,lights_lambert_fragment:xv,lights_lambert_pars_fragment:yv,lights_pars_begin:Mv,lights_toon_fragment:Sv,lights_toon_pars_fragment:wv,lights_phong_fragment:Tv,lights_phong_pars_fragment:Ev,lights_physical_fragment:Av,lights_physical_pars_fragment:Cv,lights_fragment_begin:Rv,lights_fragment_maps:Lv,lights_fragment_end:Iv,logdepthbuf_fragment:Pv,logdepthbuf_pars_fragment:Uv,logdepthbuf_pars_vertex:Dv,logdepthbuf_vertex:Nv,map_fragment:Ov,map_pars_fragment:Fv,map_particle_fragment:Bv,map_particle_pars_fragment:kv,metalnessmap_fragment:zv,metalnessmap_pars_fragment:Vv,morphinstance_vertex:Gv,morphcolor_vertex:Hv,morphnormal_vertex:Wv,morphtarget_pars_vertex:Xv,morphtarget_vertex:jv,normal_fragment_begin:qv,normal_fragment_maps:Yv,normal_pars_fragment:Zv,normal_pars_vertex:Qv,normal_vertex:Jv,normalmap_pars_fragment:$v,clearcoat_normal_fragment_begin:Kv,clearcoat_normal_fragment_maps:e2,clearcoat_pars_fragment:t2,iridescence_pars_fragment:i2,opaque_fragment:r2,packing:a2,premultiplied_alpha_fragment:n2,project_vertex:s2,dithering_fragment:o2,dithering_pars_fragment:l2,roughnessmap_fragment:h2,roughnessmap_pars_fragment:c2,shadowmap_pars_fragment:u2,shadowmap_pars_vertex:d2,shadowmap_vertex:p2,shadowmask_pars_fragment:f2,skinbase_vertex:m2,skinning_pars_vertex:g2,skinning_vertex:v2,skinnormal_vertex:_2,specularmap_fragment:x2,specularmap_pars_fragment:y2,tonemapping_fragment:M2,tonemapping_pars_fragment:b2,transmission_fragment:S2,transmission_pars_fragment:w2,uv_pars_fragment:T2,uv_pars_vertex:E2,uv_vertex:A2,worldpos_vertex:C2,background_vert:R2,background_frag:L2,backgroundCube_vert:I2,backgroundCube_frag:P2,cube_vert:U2,cube_frag:D2,depth_vert:N2,depth_frag:O2,distanceRGBA_vert:F2,distanceRGBA_frag:B2,equirect_vert:k2,equirect_frag:z2,linedashed_vert:V2,linedashed_frag:G2,meshbasic_vert:H2,meshbasic_frag:W2,meshlambert_vert:X2,meshlambert_frag:j2,meshmatcap_vert:q2,meshmatcap_frag:Y2,meshnormal_vert:Z2,meshnormal_frag:Q2,meshphong_vert:J2,meshphong_frag:$2,meshphysical_vert:K2,meshphysical_frag:e3,meshtoon_vert:t3,meshtoon_frag:i3,points_vert:r3,points_frag:a3,shadow_vert:n3,shadow_frag:s3,sprite_vert:o3,sprite_frag:l3},Ee={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Oi={basic:{uniforms:ii([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:ii([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Le(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:ii([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:ii([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:ii([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Le(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:ii([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:ii([Ee.points,Ee.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:ii([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:ii([Ee.common,Ee.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:ii([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:ii([Ee.sprite,Ee.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:ii([Ee.common,Ee.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:ii([Ee.lights,Ee.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Oi.physical={uniforms:ii([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var oo={r:0,b:0,g:0},Jr=new Bi,h3=new Ke;function c3(e,t,i,r,a,n,s){let o=new Le(0),l=n===!0?0:1,h,c,u=null,d=0,p=null;function _(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?i:t).get(x)),x}function v(M){let x=!1,S=_(M);S===null?m(o,l):S&&S.isColor&&(m(S,1),x=!0);let F=e.xr.getEnvironmentBlendMode();F==="additive"?r.buffers.color.setClear(0,0,0,1,s):F==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,s),(e.autoClear||x)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(M,x){let S=_(x);S&&(S.isCubeTexture||S.mapping===pn)?(c===void 0&&(c=new Pt(new wa(1,1,1),new ki({name:"BackgroundCubeMaterial",uniforms:un(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(F,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(c)),Jr.copy(x.backgroundRotation),Jr.x*=-1,Jr.y*=-1,Jr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Jr.y*=-1,Jr.z*=-1),c.material.uniforms.envMap.value=S,c.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(h3.makeRotationFromEuler(Jr)),c.material.toneMapped=st.getTransfer(S.colorSpace)!==ut,(u!==S||d!==S.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,u=S,d=S.version,p=e.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(h===void 0&&(h=new Pt(new As(2,2),new ki({name:"BackgroundMaterial",uniforms:un(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:fr,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(h)),h.material.uniforms.t2D.value=S,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.toneMapped=st.getTransfer(S.colorSpace)!==ut,S.matrixAutoUpdate===!0&&S.updateMatrix(),h.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||p!==e.toneMapping)&&(h.material.needsUpdate=!0,u=S,d=S.version,p=e.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null))}function m(M,x){M.getRGB(oo,Ap(e)),r.buffers.color.setClear(oo.r,oo.g,oo.b,x,s)}return{getClearColor:function(){return o},setClearColor:function(M,x=1){o.set(M),l=x,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,m(o,l)},render:v,addToRenderList:g}}function u3(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=d(null),n=a,s=!1;function o(w,O,A,U,L){let X=!1,q=u(U,A,O);n!==q&&(n=q,h(n.object)),X=p(w,U,A,L),X&&_(w,U,A,L),L!==null&&t.update(L,e.ELEMENT_ARRAY_BUFFER),(X||s)&&(s=!1,S(w,O,A,U),L!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return e.createVertexArray()}function h(w){return e.bindVertexArray(w)}function c(w){return e.deleteVertexArray(w)}function u(w,O,A){let U=A.wireframe===!0,L=r[w.id];L===void 0&&(L={},r[w.id]=L);let X=L[O.id];X===void 0&&(X={},L[O.id]=X);let q=X[U];return q===void 0&&(q=d(l()),X[U]=q),q}function d(w){let O=[],A=[],U=[];for(let L=0;L<i;L++)O[L]=0,A[L]=0,U[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:A,attributeDivisors:U,object:w,attributes:{},index:null}}function p(w,O,A,U){let L=n.attributes,X=O.attributes,q=0,ee=A.getAttributes();for(let K in ee)if(ee[K].location>=0){let he=L[K],ve=X[K];if(ve===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(ve=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(ve=w.instanceColor)),he===void 0||he.attribute!==ve||ve&&he.data!==ve.data)return!0;q++}return n.attributesNum!==q||n.index!==U}function _(w,O,A,U){let L={},X=O.attributes,q=0,ee=A.getAttributes();for(let K in ee)if(ee[K].location>=0){let he=X[K];he===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(he=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(he=w.instanceColor));let ve={};ve.attribute=he,he&&he.data&&(ve.data=he.data),L[K]=ve,q++}n.attributes=L,n.attributesNum=q,n.index=U}function v(){let w=n.newAttributes;for(let O=0,A=w.length;O<A;O++)w[O]=0}function g(w){m(w,0)}function m(w,O){let A=n.newAttributes,U=n.enabledAttributes,L=n.attributeDivisors;A[w]=1,U[w]===0&&(e.enableVertexAttribArray(w),U[w]=1),L[w]!==O&&(e.vertexAttribDivisor(w,O),L[w]=O)}function M(){let w=n.newAttributes,O=n.enabledAttributes;for(let A=0,U=O.length;A<U;A++)O[A]!==w[A]&&(e.disableVertexAttribArray(A),O[A]=0)}function x(w,O,A,U,L,X,q){q===!0?e.vertexAttribIPointer(w,O,A,L,X):e.vertexAttribPointer(w,O,A,U,L,X)}function S(w,O,A,U){v();let L=U.attributes,X=A.getAttributes(),q=O.defaultAttributeValues;for(let ee in X){let K=X[ee];if(K.location>=0){let he=L[ee];if(he===void 0&&(ee==="instanceMatrix"&&w.instanceMatrix&&(he=w.instanceMatrix),ee==="instanceColor"&&w.instanceColor&&(he=w.instanceColor)),he!==void 0){let ve=he.normalized,Pe=he.itemSize,qe=t.get(he);if(qe===void 0)continue;let re=qe.buffer,ge=qe.type,Ue=qe.bytesPerElement,Ie=ge===e.INT||ge===e.UNSIGNED_INT||he.gpuType===L0;if(he.isInterleavedBufferAttribute){let Me=he.data,He=Me.stride,Ze=he.offset;if(Me.isInstancedInterleavedBuffer){for(let je=0;je<K.locationSize;je++)m(K.location+je,Me.meshPerAttribute);w.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let je=0;je<K.locationSize;je++)g(K.location+je);e.bindBuffer(e.ARRAY_BUFFER,re);for(let je=0;je<K.locationSize;je++)x(K.location+je,Pe/K.locationSize,ge,ve,He*Ue,(Ze+Pe/K.locationSize*je)*Ue,Ie)}else{if(he.isInstancedBufferAttribute){for(let Me=0;Me<K.locationSize;Me++)m(K.location+Me,he.meshPerAttribute);w.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Me=0;Me<K.locationSize;Me++)g(K.location+Me);e.bindBuffer(e.ARRAY_BUFFER,re);for(let Me=0;Me<K.locationSize;Me++)x(K.location+Me,Pe/K.locationSize,ge,ve,Pe*Ue,Pe/K.locationSize*Me*Ue,Ie)}}else if(q!==void 0){let ve=q[ee];if(ve!==void 0)switch(ve.length){case 2:e.vertexAttrib2fv(K.location,ve);break;case 3:e.vertexAttrib3fv(K.location,ve);break;case 4:e.vertexAttrib4fv(K.location,ve);break;default:e.vertexAttrib1fv(K.location,ve)}}}}M()}function F(){z();for(let w in r){let O=r[w];for(let A in O){let U=O[A];for(let L in U)c(U[L].object),delete U[L];delete O[A]}delete r[w]}}function E(w){if(r[w.id]===void 0)return;let O=r[w.id];for(let A in O){let U=O[A];for(let L in U)c(U[L].object),delete U[L];delete O[A]}delete r[w.id]}function C(w){for(let O in r){let A=r[O];if(A[w.id]===void 0)continue;let U=A[w.id];for(let L in U)c(U[L].object),delete U[L];delete A[w.id]}}function z(){T(),s=!0,n!==a&&(n=a,h(n.object))}function T(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:z,resetDefaultState:T,dispose:F,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function d3(e,t,i){let r;function a(h){r=h}function n(h,c){e.drawArrays(r,h,c),i.update(c,r,1)}function s(h,c,u){u!==0&&(e.drawArraysInstanced(r,h,c,u),i.update(c,r,u))}function o(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,h,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];i.update(d,r,1)}function l(h,c,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<h.length;_++)s(h[_],c[_],d[_]);else{p.multiDrawArraysInstancedWEBGL(r,h,0,c,0,d,0,u);let _=0;for(let v=0;v<u;v++)_+=c[v]*d[v];i.update(_,r,1)}}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function p3(e,t,i,r){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(C){return!(C!==ai&&r.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let z=C===fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Ji&&r.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==di&&!z)}function l(C){if(C==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=i.logarithmicDepthBuffer===!0,d=i.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),x=e.getParameter(e.MAX_VARYING_VECTORS),S=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),F=_>0,E=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:S,vertexTextures:F,maxSamples:E}}function f3(e){let t=this,i=null,r=0,a=!1,n=!1,s=new Lr,o=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||r!==0||a;return a=d,r=u.length,p},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(u,d){i=c(u,d,0)},this.setState=function(u,d,p){let _=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=e.get(u);if(!a||_===null||_.length===0||n&&!g)n?c(null):h();else{let M=n?0:r,x=M*4,S=m.clippingState||null;l.value=S,S=c(_,d,x,p);for(let F=0;F!==x;++F)S[F]=i[F];m.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function c(u,d,p,_){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,_!==!0||g===null){let m=p+v*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,S=p;x!==v;++x,S+=4)s.copy(u[x]).applyMatrix4(M,o),s.normal.toArray(g,S),g[S+3]=s.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function m3(e){let t=new WeakMap;function i(s,o){return o===rs?s.mapping=mr:o===as&&(s.mapping=Nr),s}function r(s){if(s&&s.isTexture){let o=s.mapping;if(o===rs||o===as)if(t.has(s)){let l=t.get(s).texture;return i(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let h=new Lp(l.height);return h.fromEquirectangularTexture(e,s),t.set(s,h),s.addEventListener("dispose",a),i(h.texture,s.mapping)}else return null}}return s}function a(s){let o=s.target;o.removeEventListener("dispose",a);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function n(){t=new WeakMap}return{get:r,dispose:n}}var Cs=class extends k0{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=h*this.view.offsetY,o=s-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nn=4,ou=[.125,.215,.35,.446,.526,.582],la=20,Tl=new Cs,lu=new Le,El=null,Al=0,Cl=0,Rl=!1,oa=(1+Math.sqrt(5))/2,Ya=1/oa,hu=[new D(-oa,Ya,0),new D(oa,Ya,0),new D(-Ya,0,oa),new D(Ya,0,oa),new D(0,oa,-Ya),new D(0,oa,Ya),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],th=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){El=this._renderer.getRenderTarget(),Al=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),Rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=du(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(El,Al,Cl),this._renderer.xr.enabled=Rl,e.scissorTest=!1,lo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===mr||e.mapping===Nr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),El=this._renderer.getRenderTarget(),Al=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),Rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Bt,minFilter:Bt,generateMipmaps:!1,type:fn,format:ai,colorSpace:Sa,depthBuffer:!1},r=cu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cu(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=g3(a)),this._blurMaterial=v3(a,e,t)}return r}_compileMaterial(e){let t=new Pt(this._lodPlanes[0],e);this._renderer.compile(t,Tl)}_sceneToCubeUV(e,t,i,r){let a=new jt(90,1,t,i),n=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],o=this._renderer,l=o.autoClear,h=o.toneMapping;o.getClearColor(lu),o.toneMapping=dr,o.autoClear=!1;let c=new Li({name:"PMREM.Background",side:ni,depthWrite:!1,depthTest:!1}),u=new Pt(new wa,c),d=!1,p=e.background;p?p.isColor&&(c.color.copy(p),e.background=null,d=!0):(c.color.copy(lu),d=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(a.up.set(0,n[_],0),a.lookAt(s[_],0,0)):v===1?(a.up.set(0,0,n[_]),a.lookAt(0,s[_],0)):(a.up.set(0,n[_],0),a.lookAt(0,0,s[_]));let g=this._cubeSize;lo(r,v*g,_>2?g:0,g,g),o.setRenderTarget(r),d&&o.render(u,a),o.render(e,a)}u.geometry.dispose(),u.material.dispose(),o.toneMapping=h,o.autoClear=l,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===mr||e.mapping===Nr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=du()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uu());let a=r?this._cubemapMaterial:this._equirectMaterial,n=new Pt(this._lodPlanes[0],a),s=a.uniforms;s.envMap.value=e;let o=this._cubeSize;lo(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(n,Tl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let n=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),s=hu[(r-a-1)%hu.length];this._blur(e,a-1,a,n,s)}t.autoClear=i}_blur(e,t,i,r,a){let n=this._pingPongRenderTarget;this._halfBlur(e,n,t,i,r,"latitudinal",a),this._halfBlur(n,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,n,s){let o=this._renderer,l=this._blurMaterial;n!=="latitudinal"&&n!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,c=new Pt(this._lodPlanes[r],l),u=l.uniforms,d=this._sizeLods[i]-1,p=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*la-1),_=a/p,v=isFinite(a)?1+Math.floor(h*_):la;v>la&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${la}`);let g=[],m=0;for(let E=0;E<la;++E){let C=E/_,z=Math.exp(-C*C/2);g.push(z),E===0?m+=z:E<v&&(m+=2*z)}for(let E=0;E<g.length;E++)g[E]=g[E]/m;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=g,u.latitudinal.value=n==="latitudinal",s&&(u.poleAxis.value=s);let{_lodMax:M}=this;u.dTheta.value=p,u.mipInt.value=M-i;let x=this._sizeLods[r],S=3*x*(r>M-nn?r-M+nn:0),F=4*(this._cubeSize-x);lo(t,S,F,3*x,2*x),o.setRenderTarget(t),o.render(c,Tl)}};function g3(e){let t=[],i=[],r=[],a=e,n=e-nn+1+ou.length;for(let s=0;s<n;s++){let o=Math.pow(2,a);i.push(o);let l=1/o;s>e-nn?l=ou[s-e+nn-1]:s===0&&(l=0),r.push(l);let h=1/(o-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],p=6,_=6,v=3,g=2,m=1,M=new Float32Array(v*_*p),x=new Float32Array(g*_*p),S=new Float32Array(m*_*p);for(let E=0;E<p;E++){let C=E%3*2/3-1,z=E>2?0:-1,T=[C,z,0,C+2/3,z,0,C+2/3,z+1,0,C,z,0,C+2/3,z+1,0,C,z+1,0];M.set(T,v*_*E),x.set(d,g*_*E);let w=[E,E,E,E,E,E];S.set(w,m*_*E)}let F=new at;F.setAttribute("position",new ft(M,v)),F.setAttribute("uv",new ft(x,g)),F.setAttribute("faceIndex",new ft(S,m)),t.push(F),a>nn&&a--}return{lodPlanes:t,sizeLods:i,sigmas:r}}function cu(e,t,i){let r=new Fi(e,t,i);return r.texture.mapping=pn,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function lo(e,t,i,r,a){e.viewport.set(t,i,r,a),e.scissor.set(t,i,r,a)}function v3(e,t,i){let r=new Float32Array(la),a=new D(0,1,0);return new ki({name:"SphericalGaussianBlur",defines:{n:la,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Ch(),fragmentShader:`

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
		`,blending:ur,depthTest:!1,depthWrite:!1})}function uu(){return new ki({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ch(),fragmentShader:`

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
		`,blending:ur,depthTest:!1,depthWrite:!1})}function du(){return new ki({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ur,depthTest:!1,depthWrite:!1})}function Ch(){return`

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
	`}function _3(e){let t=new WeakMap,i=null;function r(o){if(o&&o.isTexture){let l=o.mapping,h=l===rs||l===as,c=l===mr||l===Nr;if(h||c){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return i===null&&(i=new th(e)),u=h?i.fromEquirectangular(o,u):i.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return h&&p&&p.height>0||c&&p&&a(p)?(i===null&&(i=new th(e)),u=h?i.fromEquirectangular(o):i.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",n),u.texture):null}}}return o}function a(o){let l=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function n(o){let l=o.target;l.removeEventListener("dispose",n);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function s(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:s}}function x3(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a;switch(r){case"WEBGL_depth_texture":a=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=e.getExtension(r)}return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&Xn("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function y3(e,t,i,r){let a={},n=new WeakMap;function s(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let _ in d.attributes)t.remove(d.attributes[_]);for(let _ in d.morphAttributes){let v=d.morphAttributes[_];for(let g=0,m=v.length;g<m;g++)t.remove(v[g])}d.removeEventListener("dispose",s),delete a[d.id];let p=n.get(d);p&&(t.remove(p),n.delete(d)),r.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,i.memory.geometries--}function o(u,d){return a[d.id]===!0||(d.addEventListener("dispose",s),a[d.id]=!0,i.memory.geometries++),d}function l(u){let d=u.attributes;for(let _ in d)t.update(d[_],e.ARRAY_BUFFER);let p=u.morphAttributes;for(let _ in p){let v=p[_];for(let g=0,m=v.length;g<m;g++)t.update(v[g],e.ARRAY_BUFFER)}}function h(u){let d=[],p=u.index,_=u.attributes.position,v=0;if(p!==null){let M=p.array;v=p.version;for(let x=0,S=M.length;x<S;x+=3){let F=M[x+0],E=M[x+1],C=M[x+2];d.push(F,E,E,C,C,F)}}else if(_!==void 0){let M=_.array;v=_.version;for(let x=0,S=M.length/3-1;x<S;x+=3){let F=x+0,E=x+1,C=x+2;d.push(F,E,E,C,C,F)}}else return;let g=new(vp(d)?Ah:Eh)(d,1);g.version=v;let m=n.get(u);m&&t.remove(m),n.set(u,g)}function c(u){let d=n.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&h(u)}else h(u);return n.get(u)}return{get:o,update:l,getWireframeAttribute:c}}function M3(e,t,i){let r;function a(d){r=d}let n,s;function o(d){n=d.type,s=d.bytesPerElement}function l(d,p){e.drawElements(r,p,n,d*s),i.update(p,r,1)}function h(d,p,_){_!==0&&(e.drawElementsInstanced(r,p,n,d*s,_),i.update(p,r,_))}function c(d,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,p,0,n,d,0,_);let v=0;for(let g=0;g<_;g++)v+=p[g];i.update(v,r,1)}function u(d,p,_,v){if(_===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)h(d[m]/s,p[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(r,p,0,n,d,0,v,0,_);let m=0;for(let M=0;M<_;M++)m+=p[M]*v[M];i.update(m,r,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function b3(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(n/3);break;case e.LINES:i.lines+=o*(n/2);break;case e.LINE_STRIP:i.lines+=o*(n-1);break;case e.LINE_LOOP:i.lines+=o*n;break;case e.POINTS:i.points+=o*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function S3(e,t,i){let r=new WeakMap,a=new lt;function n(s,o,l){let h=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,d=r.get(o);if(d===void 0||d.count!==u){let p=function(){z.dispose(),r.delete(o),o.removeEventListener("dispose",p)};d!==void 0&&d.texture.dispose();let _=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],S=0;_===!0&&(S=1),v===!0&&(S=2),g===!0&&(S=3);let F=o.attributes.position.count*S,E=1;F>t.maxTextureSize&&(E=Math.ceil(F/t.maxTextureSize),F=t.maxTextureSize);let C=new Float32Array(F*E*4*u),z=new F0(C,F,E,u);z.type=di,z.needsUpdate=!0;let T=S*4;for(let w=0;w<u;w++){let O=m[w],A=M[w],U=x[w],L=F*E*4*w;for(let X=0;X<O.count;X++){let q=X*T;_===!0&&(a.fromBufferAttribute(O,X),C[L+q+0]=a.x,C[L+q+1]=a.y,C[L+q+2]=a.z,C[L+q+3]=0),v===!0&&(a.fromBufferAttribute(A,X),C[L+q+4]=a.x,C[L+q+5]=a.y,C[L+q+6]=a.z,C[L+q+7]=0),g===!0&&(a.fromBufferAttribute(U,X),C[L+q+8]=a.x,C[L+q+9]=a.y,C[L+q+10]=a.z,C[L+q+11]=U.itemSize===4?a.w:1)}}d={count:u,texture:z,size:new ce(F,E)},r.set(o,d),o.addEventListener("dispose",p)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let p=0;for(let v=0;v<h.length;v++)p+=h[v];let _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:n}}function w3(e,t,i,r){let a=new WeakMap;function n(l){let h=r.render.frame,c=l.geometry,u=t.get(l,c);if(a.get(u)!==h&&(t.update(u),a.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==h&&(i.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&i.update(l.instanceColor,e.ARRAY_BUFFER),a.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;a.get(d)!==h&&(d.update(),a.set(d,h))}return u}function s(){a=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),i.remove(h.instanceMatrix),h.instanceColor!==null&&i.remove(h.instanceColor)}return{update:n,dispose:s}}var Rh=class extends Wt{constructor(e,t,i,r,a,n,s,o,l,h=ga){if(h!==ga&&h!==Ma)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ga&&(i=gr),i===void 0&&h===Ma&&(i=ya),super(null,r,a,n,s,o,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=s!==void 0?s:qt,this.minFilter=o!==void 0?o:qt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Up=new Wt,pu=new Rh(1,1),Dp=new F0,Np=new Th,Op=new Ts,fu=[],mu=[],gu=new Float32Array(16),vu=new Float32Array(9),_u=new Float32Array(4);function gn(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=fu[a];if(n===void 0&&(n=new Float32Array(a),fu[a]=n),t!==0){r.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function kt(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function zt(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function z0(e,t){let i=mu[t];i===void 0&&(i=new Int32Array(t),mu[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function T3(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function E3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(kt(i,t))return;e.uniform2fv(this.addr,t),zt(i,t)}}function A3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(kt(i,t))return;e.uniform3fv(this.addr,t),zt(i,t)}}function C3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(kt(i,t))return;e.uniform4fv(this.addr,t),zt(i,t)}}function R3(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(kt(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),zt(i,t)}else{if(kt(i,r))return;_u.set(r),e.uniformMatrix2fv(this.addr,!1,_u),zt(i,r)}}function L3(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(kt(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),zt(i,t)}else{if(kt(i,r))return;vu.set(r),e.uniformMatrix3fv(this.addr,!1,vu),zt(i,r)}}function I3(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(kt(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),zt(i,t)}else{if(kt(i,r))return;gu.set(r),e.uniformMatrix4fv(this.addr,!1,gu),zt(i,r)}}function P3(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function U3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(kt(i,t))return;e.uniform2iv(this.addr,t),zt(i,t)}}function D3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(kt(i,t))return;e.uniform3iv(this.addr,t),zt(i,t)}}function N3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(kt(i,t))return;e.uniform4iv(this.addr,t),zt(i,t)}}function O3(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function F3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(kt(i,t))return;e.uniform2uiv(this.addr,t),zt(i,t)}}function B3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(kt(i,t))return;e.uniform3uiv(this.addr,t),zt(i,t)}}function k3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(kt(i,t))return;e.uniform4uiv(this.addr,t),zt(i,t)}}function z3(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?(pu.compareFunction=Sh,n=pu):n=Up,i.setTexture2D(t||n,a)}function V3(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||Np,a)}function G3(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTextureCube(t||Op,a)}function H3(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||Dp,a)}function W3(e){switch(e){case 5126:return T3;case 35664:return E3;case 35665:return A3;case 35666:return C3;case 35674:return R3;case 35675:return L3;case 35676:return I3;case 5124:case 35670:return P3;case 35667:case 35671:return U3;case 35668:case 35672:return D3;case 35669:case 35673:return N3;case 5125:return O3;case 36294:return F3;case 36295:return B3;case 36296:return k3;case 35678:case 36198:case 36298:case 36306:case 35682:return z3;case 35679:case 36299:case 36307:return V3;case 35680:case 36300:case 36308:case 36293:return G3;case 36289:case 36303:case 36311:case 36292:return H3}}function X3(e,t){e.uniform1fv(this.addr,t)}function j3(e,t){let i=gn(t,this.size,2);e.uniform2fv(this.addr,i)}function q3(e,t){let i=gn(t,this.size,3);e.uniform3fv(this.addr,i)}function Y3(e,t){let i=gn(t,this.size,4);e.uniform4fv(this.addr,i)}function Z3(e,t){let i=gn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function Q3(e,t){let i=gn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function J3(e,t){let i=gn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function $3(e,t){e.uniform1iv(this.addr,t)}function K3(e,t){e.uniform2iv(this.addr,t)}function e_(e,t){e.uniform3iv(this.addr,t)}function t_(e,t){e.uniform4iv(this.addr,t)}function i_(e,t){e.uniform1uiv(this.addr,t)}function r_(e,t){e.uniform2uiv(this.addr,t)}function a_(e,t){e.uniform3uiv(this.addr,t)}function n_(e,t){e.uniform4uiv(this.addr,t)}function s_(e,t,i){let r=this.cache,a=t.length,n=z0(i,a);kt(r,n)||(e.uniform1iv(this.addr,n),zt(r,n));for(let s=0;s!==a;++s)i.setTexture2D(t[s]||Up,n[s])}function o_(e,t,i){let r=this.cache,a=t.length,n=z0(i,a);kt(r,n)||(e.uniform1iv(this.addr,n),zt(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||Np,n[s])}function l_(e,t,i){let r=this.cache,a=t.length,n=z0(i,a);kt(r,n)||(e.uniform1iv(this.addr,n),zt(r,n));for(let s=0;s!==a;++s)i.setTextureCube(t[s]||Op,n[s])}function h_(e,t,i){let r=this.cache,a=t.length,n=z0(i,a);kt(r,n)||(e.uniform1iv(this.addr,n),zt(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||Dp,n[s])}function c_(e){switch(e){case 5126:return X3;case 35664:return j3;case 35665:return q3;case 35666:return Y3;case 35674:return Z3;case 35675:return Q3;case 35676:return J3;case 5124:case 35670:return $3;case 35667:case 35671:return K3;case 35668:case 35672:return e_;case 35669:case 35673:return t_;case 5125:return i_;case 36294:return r_;case 36295:return a_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return s_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return h_}}var u_=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=W3(t.type)}},d_=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=c_(t.type)}},p_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},Ll=/(\w+)(\])?(\[|\.)?/g;function xu(e,t){e.seq.push(t),e.map[t.id]=t}function f_(e,t,i){let r=e.name,a=r.length;for(Ll.lastIndex=0;;){let n=Ll.exec(r),s=Ll.lastIndex,o=n[1],l=n[2]==="]",h=n[3];if(l&&(o=o|0),h===void 0||h==="["&&s+2===a){xu(i,h===void 0?new u_(o,e,t):new d_(o,e,t));break}else{let c=i.map[o];c===void 0&&(c=new p_(o),xu(i,c)),i=c}}}var ko=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r),n=e.getUniformLocation(t,a.name);f_(a,n,this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};function yu(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var m_=37297,g_=0;function v_(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=a;s<n;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}var Mu=new rt;function __(e){st._getMatrix(Mu,st.workingColorSpace,e);let t=`mat3( ${Mu.elements.map(i=>i.toFixed(4))} )`;switch(st.getTransfer(e)){case ws:return[t,"LinearTransferOETF"];case ut:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function bu(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=e.getShaderInfoLog(t).trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+v_(e.getShaderSource(t),s)}else return a}function x_(e,t){let i=__(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function y_(e,t){let i;switch(t){case Yd:i="Linear";break;case Zd:i="Reinhard";break;case Qd:i="Cineon";break;case Jd:i="ACESFilmic";break;case Kd:i="AgX";break;case ep:i="Neutral";break;case $d:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var ho=new D;function M_(){st.getLuminanceCoefficients(ho);let e=ho.x.toFixed(4),t=ho.y.toFixed(4),i=ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b_(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qn).join(`
`)}function S_(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function w_(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function qn(e){return e!==""}function Su(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var T_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ih(e){return e.replace(T_,A_)}var E_=new Map;function A_(e,t){let i=it[t];if(i===void 0){let r=E_.get(t);if(r!==void 0)i=it[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return ih(i)}var C_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tu(e){return e.replace(C_,R_)}function R_(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function Eu(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function L_(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===ch?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===uh?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===ji&&(t="SHADOWMAP_TYPE_VSM"),t}function I_(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case mr:case Nr:t="ENVMAP_TYPE_CUBE";break;case pn:t="ENVMAP_TYPE_CUBE_UV";break}return t}function P_(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case Nr:t="ENVMAP_MODE_REFRACTION";break}return t}function U_(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case bs:t="ENVMAP_BLENDING_MULTIPLY";break;case jd:t="ENVMAP_BLENDING_MIX";break;case qd:t="ENVMAP_BLENDING_ADD";break}return t}function D_(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),7*16)),texelHeight:r,maxMip:i}}function N_(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=L_(i),h=I_(i),c=P_(i),u=U_(i),d=D_(i),p=b_(i),_=S_(n),v=a.createProgram(),g,m,M=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(g=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,_].filter(qn).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,_].filter(qn).join(`
`),m.length>0&&(m+=`
`)):(g=[Eu(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,_,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qn).join(`
`),m=[Eu(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,_,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+c:"",i.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==dr?"#define TONE_MAPPING":"",i.toneMapping!==dr?it.tonemapping_pars_fragment:"",i.toneMapping!==dr?y_("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,x_("linearToOutputTexel",i.outputColorSpace),M_(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(qn).join(`
`)),s=ih(s),s=Su(s,i),s=wu(s,i),o=ih(o),o=Su(o,i),o=wu(o,i),s=Tu(s),o=Tu(o),i.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",i.glslVersion===Kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=M+g+s,S=M+m+o,F=yu(a,a.VERTEX_SHADER,x),E=yu(a,a.FRAGMENT_SHADER,S);a.attachShader(v,F),a.attachShader(v,E),i.index0AttributeName!==void 0?a.bindAttribLocation(v,0,i.index0AttributeName):i.morphTargets===!0&&a.bindAttribLocation(v,0,"position"),a.linkProgram(v);function C(O){if(e.debug.checkShaderErrors){let A=a.getProgramInfoLog(v).trim(),U=a.getShaderInfoLog(F).trim(),L=a.getShaderInfoLog(E).trim(),X=!0,q=!0;if(a.getProgramParameter(v,a.LINK_STATUS)===!1)if(X=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,v,F,E);else{let ee=bu(a,F,"vertex"),K=bu(a,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(v,a.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+A+`
`+ee+`
`+K)}else A!==""?console.warn("THREE.WebGLProgram: Program Info Log:",A):(U===""||L==="")&&(q=!1);q&&(O.diagnostics={runnable:X,programLog:A,vertexShader:{log:U,prefix:g},fragmentShader:{log:L,prefix:m}})}a.deleteShader(F),a.deleteShader(E),z=new ko(a,v),T=w_(a,v)}let z;this.getUniforms=function(){return z===void 0&&C(this),z};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let w=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=a.getProgramParameter(v,m_)),w},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(v),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=g_++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=F,this.fragmentShader=E,this}var O_=0,F_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),n=this._getShaderCacheForMaterial(e);return n.has(r)===!1&&(n.add(r),r.usedTimes++),n.has(a)===!1&&(n.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new B_(e),t.set(e,i)),i}},B_=class{constructor(e){this.id=O_++,this.code=e,this.usedTimes=0}};function k_(e,t,i,r,a,n,s){let o=new B0,l=new F_,h=new Set,c=[],u=a.logarithmicDepthBuffer,d=a.vertexTextures,p=a.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return h.add(T),T===0?"uv":`uv${T}`}function g(T,w,O,A,U){let L=A.fog,X=U.geometry,q=T.isMeshStandardMaterial?A.environment:null,ee=(T.isMeshStandardMaterial?i:t).get(T.envMap||q),K=ee&&ee.mapping===pn?ee.image.height:null,he=_[T.type];T.precision!==null&&(p=a.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));let ve=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Pe=ve!==void 0?ve.length:0,qe=0;X.morphAttributes.position!==void 0&&(qe=1),X.morphAttributes.normal!==void 0&&(qe=2),X.morphAttributes.color!==void 0&&(qe=3);let re,ge,Ue,Ie;if(he){let ot=Oi[he];re=ot.vertexShader,ge=ot.fragmentShader}else re=T.vertexShader,ge=T.fragmentShader,l.update(T),Ue=l.getVertexShaderID(T),Ie=l.getFragmentShaderID(T);let Me=e.getRenderTarget(),He=e.state.buffers.depth.getReversed(),Ze=U.isInstancedMesh===!0,je=U.isBatchedMesh===!0,ie=!!T.map,_e=!!T.matcap,B=!!ee,Ae=!!T.aoMap,me=!!T.lightMap,Ne=!!T.bumpMap,de=!!T.normalMap,Xe=!!T.displacementMap,be=!!T.emissiveMap,De=!!T.metalnessMap,f=!!T.roughnessMap,y=T.anisotropy>0,P=T.clearcoat>0,j=T.dispersion>0,Z=T.iridescence>0,J=T.sheen>0,pe=T.transmission>0,$=y&&!!T.anisotropyMap,fe=P&&!!T.clearcoatMap,Re=P&&!!T.clearcoatNormalMap,ne=P&&!!T.clearcoatRoughnessMap,xe=Z&&!!T.iridescenceMap,ze=Z&&!!T.iridescenceThicknessMap,Oe=J&&!!T.sheenColorMap,Se=J&&!!T.sheenRoughnessMap,Je=!!T.specularMap,$e=!!T.specularColorMap,mt=!!T.specularIntensityMap,Y=pe&&!!T.transmissionMap,ue=pe&&!!T.thicknessMap,ae=!!T.gradientMap,se=!!T.alphaMap,Ce=T.alphaTest>0,we=!!T.alphaHash,tt=!!T.extensions,xt=dr;T.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(xt=e.toneMapping);let gt={shaderID:he,shaderType:T.type,shaderName:T.name,vertexShader:re,fragmentShader:ge,defines:T.defines,customVertexShaderID:Ue,customFragmentShaderID:Ie,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:je,batchingColor:je&&U._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&U.instanceColor!==null,instancingMorph:Ze&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Me===null?e.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:Sa,alphaToCoverage:!!T.alphaToCoverage,map:ie,matcap:_e,envMap:B,envMapMode:B&&ee.mapping,envMapCubeUVHeight:K,aoMap:Ae,lightMap:me,bumpMap:Ne,normalMap:de,displacementMap:d&&Xe,emissiveMap:be,normalMapObjectSpace:de&&T.normalMapType===op,normalMapTangentSpace:de&&T.normalMapType===Fr,metalnessMap:De,roughnessMap:f,anisotropy:y,anisotropyMap:$,clearcoat:P,clearcoatMap:fe,clearcoatNormalMap:Re,clearcoatRoughnessMap:ne,dispersion:j,iridescence:Z,iridescenceMap:xe,iridescenceThicknessMap:ze,sheen:J,sheenColorMap:Oe,sheenRoughnessMap:Se,specularMap:Je,specularColorMap:$e,specularIntensityMap:mt,transmission:pe,transmissionMap:Y,thicknessMap:ue,gradientMap:ae,opaque:T.transparent===!1&&T.blending===ma&&T.alphaToCoverage===!1,alphaMap:se,alphaTest:Ce,alphaHash:we,combine:T.combine,mapUv:ie&&v(T.map.channel),aoMapUv:Ae&&v(T.aoMap.channel),lightMapUv:me&&v(T.lightMap.channel),bumpMapUv:Ne&&v(T.bumpMap.channel),normalMapUv:de&&v(T.normalMap.channel),displacementMapUv:Xe&&v(T.displacementMap.channel),emissiveMapUv:be&&v(T.emissiveMap.channel),metalnessMapUv:De&&v(T.metalnessMap.channel),roughnessMapUv:f&&v(T.roughnessMap.channel),anisotropyMapUv:$&&v(T.anisotropyMap.channel),clearcoatMapUv:fe&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:Re&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:Se&&v(T.sheenRoughnessMap.channel),specularMapUv:Je&&v(T.specularMap.channel),specularColorMapUv:$e&&v(T.specularColorMap.channel),specularIntensityMapUv:mt&&v(T.specularIntensityMap.channel),transmissionMapUv:Y&&v(T.transmissionMap.channel),thicknessMapUv:ue&&v(T.thicknessMap.channel),alphaMapUv:se&&v(T.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(de||y),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!X.attributes.uv&&(ie||se),fog:!!L,useFog:T.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:He,skinning:U.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Pe,morphTextureStride:qe,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:T.dithering,shadowMapEnabled:e.shadowMap.enabled&&O.length>0,shadowMapType:e.shadowMap.type,toneMapping:xt,decodeVideoTexture:ie&&T.map.isVideoTexture===!0&&st.getTransfer(T.map.colorSpace)===ut,decodeVideoTextureEmissive:be&&T.emissiveMap.isVideoTexture===!0&&st.getTransfer(T.emissiveMap.colorSpace)===ut,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===qi,flipSided:T.side===ni,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:tt&&T.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&T.extensions.multiDraw===!0||je)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return gt.vertexUv1s=h.has(1),gt.vertexUv2s=h.has(2),gt.vertexUv3s=h.has(3),h.clear(),gt}function m(T){let w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(let O in T.defines)w.push(O),w.push(T.defines[O]);return T.isRawShaderMaterial===!1&&(M(w,T),x(w,T),w.push(e.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function M(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function x(T,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),T.push(o.mask)}function S(T){let w=_[T.type],O;if(w){let A=Oi[w];O=Cp.clone(A.uniforms)}else O=T.uniforms;return O}function F(T,w){let O;for(let A=0,U=c.length;A<U;A++){let L=c[A];if(L.cacheKey===w){O=L,++O.usedTimes;break}}return O===void 0&&(O=new N_(e,w,T,n),c.push(O)),O}function E(T){if(--T.usedTimes===0){let w=c.indexOf(T);c[w]=c[c.length-1],c.pop(),T.destroy()}}function C(T){l.remove(T)}function z(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:S,acquireProgram:F,releaseProgram:E,releaseShaderCache:C,programs:c,dispose:z}}function z_(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function r(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:n}}function V_(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Au(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Cu(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function s(u,d,p,_,v,g){let m=e[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:p,groupOrder:_,renderOrder:u.renderOrder,z:v,group:g},e[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=p,m.groupOrder=_,m.renderOrder=u.renderOrder,m.z=v,m.group=g),t++,m}function o(u,d,p,_,v,g){let m=s(u,d,p,_,v,g);p.transmission>0?r.push(m):p.transparent===!0?a.push(m):i.push(m)}function l(u,d,p,_,v,g){let m=s(u,d,p,_,v,g);p.transmission>0?r.unshift(m):p.transparent===!0?a.unshift(m):i.unshift(m)}function h(u,d){i.length>1&&i.sort(u||V_),r.length>1&&r.sort(d||Au),a.length>1&&a.sort(d||Au)}function c(){for(let u=t,d=e.length;u<d;u++){let p=e[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:o,unshift:l,finish:c,sort:h}}function G_(){let e=new WeakMap;function t(r,a){let n=e.get(r),s;return n===void 0?(s=new Cu,e.set(r,[s])):a>=n.length?(s=new Cu,n.push(s)):s=n[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function H_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new D,color:new Le};break;case"SpotLight":i={position:new D,direction:new D,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new D,color:new Le,distance:0,decay:0};break;case"HemisphereLight":i={direction:new D,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":i={color:new Le,position:new D,halfWidth:new D,halfHeight:new D};break}return e[t.id]=i,i}}}function W_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var X_=0;function j_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function q_(e){let t=new H_,i=W_(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new D);let a=new D,n=new Ke,s=new Ke;function o(h){let c=0,u=0,d=0;for(let T=0;T<9;T++)r.probe[T].set(0,0,0);let p=0,_=0,v=0,g=0,m=0,M=0,x=0,S=0,F=0,E=0,C=0;h.sort(j_);for(let T=0,w=h.length;T<w;T++){let O=h[T],A=O.color,U=O.intensity,L=O.distance,X=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)c+=A.r*U,u+=A.g*U,d+=A.b*U;else if(O.isLightProbe){for(let q=0;q<9;q++)r.probe[q].addScaledVector(O.sh.coefficients[q],U);C++}else if(O.isDirectionalLight){let q=t.get(O);if(q.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let ee=O.shadow,K=i.get(O);K.shadowIntensity=ee.intensity,K.shadowBias=ee.bias,K.shadowNormalBias=ee.normalBias,K.shadowRadius=ee.radius,K.shadowMapSize=ee.mapSize,r.directionalShadow[p]=K,r.directionalShadowMap[p]=X,r.directionalShadowMatrix[p]=O.shadow.matrix,M++}r.directional[p]=q,p++}else if(O.isSpotLight){let q=t.get(O);q.position.setFromMatrixPosition(O.matrixWorld),q.color.copy(A).multiplyScalar(U),q.distance=L,q.coneCos=Math.cos(O.angle),q.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),q.decay=O.decay,r.spot[v]=q;let ee=O.shadow;if(O.map&&(r.spotLightMap[F]=O.map,F++,ee.updateMatrices(O),O.castShadow&&E++),r.spotLightMatrix[v]=ee.matrix,O.castShadow){let K=i.get(O);K.shadowIntensity=ee.intensity,K.shadowBias=ee.bias,K.shadowNormalBias=ee.normalBias,K.shadowRadius=ee.radius,K.shadowMapSize=ee.mapSize,r.spotShadow[v]=K,r.spotShadowMap[v]=X,S++}v++}else if(O.isRectAreaLight){let q=t.get(O);q.color.copy(A).multiplyScalar(U),q.halfWidth.set(O.width*.5,0,0),q.halfHeight.set(0,O.height*.5,0),r.rectArea[g]=q,g++}else if(O.isPointLight){let q=t.get(O);if(q.color.copy(O.color).multiplyScalar(O.intensity),q.distance=O.distance,q.decay=O.decay,O.castShadow){let ee=O.shadow,K=i.get(O);K.shadowIntensity=ee.intensity,K.shadowBias=ee.bias,K.shadowNormalBias=ee.normalBias,K.shadowRadius=ee.radius,K.shadowMapSize=ee.mapSize,K.shadowCameraNear=ee.camera.near,K.shadowCameraFar=ee.camera.far,r.pointShadow[_]=K,r.pointShadowMap[_]=X,r.pointShadowMatrix[_]=O.shadow.matrix,x++}r.point[_]=q,_++}else if(O.isHemisphereLight){let q=t.get(O);q.skyColor.copy(O.color).multiplyScalar(U),q.groundColor.copy(O.groundColor).multiplyScalar(U),r.hemi[m]=q,m++}}g>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ee.LTC_FLOAT_1,r.rectAreaLTC2=Ee.LTC_FLOAT_2):(r.rectAreaLTC1=Ee.LTC_HALF_1,r.rectAreaLTC2=Ee.LTC_HALF_2)),r.ambient[0]=c,r.ambient[1]=u,r.ambient[2]=d;let z=r.hash;(z.directionalLength!==p||z.pointLength!==_||z.spotLength!==v||z.rectAreaLength!==g||z.hemiLength!==m||z.numDirectionalShadows!==M||z.numPointShadows!==x||z.numSpotShadows!==S||z.numSpotMaps!==F||z.numLightProbes!==C)&&(r.directional.length=p,r.spot.length=v,r.rectArea.length=g,r.point.length=_,r.hemi.length=m,r.directionalShadow.length=M,r.directionalShadowMap.length=M,r.pointShadow.length=x,r.pointShadowMap.length=x,r.spotShadow.length=S,r.spotShadowMap.length=S,r.directionalShadowMatrix.length=M,r.pointShadowMatrix.length=x,r.spotLightMatrix.length=S+F-E,r.spotLightMap.length=F,r.numSpotLightShadowsWithMaps=E,r.numLightProbes=C,z.directionalLength=p,z.pointLength=_,z.spotLength=v,z.rectAreaLength=g,z.hemiLength=m,z.numDirectionalShadows=M,z.numPointShadows=x,z.numSpotShadows=S,z.numSpotMaps=F,z.numLightProbes=C,r.version=X_++)}function l(h,c){let u=0,d=0,p=0,_=0,v=0,g=c.matrixWorldInverse;for(let m=0,M=h.length;m<M;m++){let x=h[m];if(x.isDirectionalLight){let S=r.directional[u];S.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(g),u++}else if(x.isSpotLight){let S=r.spot[p];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(g),p++}else if(x.isRectAreaLight){let S=r.rectArea[_];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(g),s.identity(),n.copy(x.matrixWorld),n.premultiply(g),s.extractRotation(n),S.halfWidth.set(x.width*.5,0,0),S.halfHeight.set(0,x.height*.5,0),S.halfWidth.applyMatrix4(s),S.halfHeight.applyMatrix4(s),_++}else if(x.isPointLight){let S=r.point[d];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){let S=r.hemi[v];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:r}}function Ru(e){let t=new q_(e),i=[],r=[];function a(c){h.camera=c,i.length=0,r.length=0}function n(c){i.push(c)}function s(c){r.push(c)}function o(){t.setup(i)}function l(c){t.setupView(i,c)}let h={lightsArray:i,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:a,state:h,setupLights:o,setupLightsView:l,pushLight:n,pushShadow:s}}function Y_(e){let t=new WeakMap;function i(a,n=0){let s=t.get(a),o;return s===void 0?(o=new Ru(e),t.set(a,[o])):n>=s.length?(o=new Ru(e),s.push(o)):o=s[n],o}function r(){t=new WeakMap}return{get:i,dispose:r}}var Lh=class extends Kt{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ih=class extends Kt{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Z_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q_=`uniform sampler2D shadow_pass;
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
}`;function J_(e,t,i){let r=new Es,a=new ce,n=new ce,s=new lt,o=new Lh({depthPacking:sp}),l=new Ih,h={},c=i.maxTextureSize,u={[fr]:ni,[ni]:fr,[qi]:qi},d=new ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:Z_,fragmentShader:Q_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let _=new at;_.setAttribute("position",new ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Pt(_,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ch;let m=this.type;this.render=function(E,C,z){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let T=e.getRenderTarget(),w=e.getActiveCubeFace(),O=e.getActiveMipmapLevel(),A=e.state;A.setBlending(ur),A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let U=m!==ji&&this.type===ji,L=m===ji&&this.type!==ji;for(let X=0,q=E.length;X<q;X++){let ee=E[X],K=ee.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;a.copy(K.mapSize);let he=K.getFrameExtents();if(a.multiply(he),n.copy(K.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(n.x=Math.floor(c/he.x),a.x=n.x*he.x,K.mapSize.x=n.x),a.y>c&&(n.y=Math.floor(c/he.y),a.y=n.y*he.y,K.mapSize.y=n.y)),K.map===null||U===!0||L===!0){let Pe=this.type!==ji?{minFilter:qt,magFilter:qt}:{};K.map!==null&&K.map.dispose(),K.map=new Fi(a.x,a.y,Pe),K.map.texture.name=ee.name+".shadowMap",K.camera.updateProjectionMatrix()}e.setRenderTarget(K.map),e.clear();let ve=K.getViewportCount();for(let Pe=0;Pe<ve;Pe++){let qe=K.getViewport(Pe);s.set(n.x*qe.x,n.y*qe.y,n.x*qe.z,n.y*qe.w),A.viewport(s),K.updateMatrices(ee,Pe),r=K.getFrustum(),S(C,z,K.camera,ee,this.type)}K.isPointLightShadow!==!0&&this.type===ji&&M(K,z),K.needsUpdate=!1}m=this.type,g.needsUpdate=!1,e.setRenderTarget(T,w,O)};function M(E,C){let z=t.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Fi(a.x,a.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(C,null,z,d,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(C,null,z,p,v,null)}function x(E,C,z,T){let w=null,O=z.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(O!==void 0)w=O;else if(w=z.isPointLight===!0?l:o,e.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let A=w.uuid,U=C.uuid,L=h[A];L===void 0&&(L={},h[A]=L);let X=L[U];X===void 0&&(X=w.clone(),L[U]=X,C.addEventListener("dispose",F)),w=X}if(w.visible=C.visible,w.wireframe=C.wireframe,T===ji?w.side=C.shadowSide!==null?C.shadowSide:C.side:w.side=C.shadowSide!==null?C.shadowSide:u[C.side],w.alphaMap=C.alphaMap,w.alphaTest=C.alphaTest,w.map=C.map,w.clipShadows=C.clipShadows,w.clippingPlanes=C.clippingPlanes,w.clipIntersection=C.clipIntersection,w.displacementMap=C.displacementMap,w.displacementScale=C.displacementScale,w.displacementBias=C.displacementBias,w.wireframeLinewidth=C.wireframeLinewidth,w.linewidth=C.linewidth,z.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let A=e.properties.get(w);A.light=z}return w}function S(E,C,z,T,w){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&w===ji)&&(!E.frustumCulled||r.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,E.matrixWorld);let A=t.update(E),U=E.material;if(Array.isArray(U)){let L=A.groups;for(let X=0,q=L.length;X<q;X++){let ee=L[X],K=U[ee.materialIndex];if(K&&K.visible){let he=x(E,K,T,w);E.onBeforeShadow(e,E,C,z,A,he,ee),e.renderBufferDirect(z,null,A,he,E,ee),E.onAfterShadow(e,E,C,z,A,he,ee)}}}else if(U.visible){let L=x(E,U,T,w);E.onBeforeShadow(e,E,C,z,A,L,null),e.renderBufferDirect(z,null,A,L,E,null),E.onAfterShadow(e,E,C,z,A,L,null)}}let O=E.children;for(let A=0,U=O.length;A<U;A++)S(O[A],C,z,T,w)}function F(E){E.target.removeEventListener("dispose",F);for(let C in h){let z=h[C],T=E.target.uuid;T in z&&(z[T].dispose(),delete z[T])}}}var $_={[Go]:Ho,[Wo]:qo,[Xo]:Yo,[xa]:jo,[Ho]:Go,[qo]:Wo,[Yo]:Xo,[jo]:xa};function K_(e,t){function i(){let Y=!1,ue=new lt,ae=null,se=new lt(0,0,0,0);return{setMask:function(Ce){ae!==Ce&&!Y&&(e.colorMask(Ce,Ce,Ce,Ce),ae=Ce)},setLocked:function(Ce){Y=Ce},setClear:function(Ce,we,tt,xt,gt){gt===!0&&(Ce*=xt,we*=xt,tt*=xt),ue.set(Ce,we,tt,xt),se.equals(ue)===!1&&(e.clearColor(Ce,we,tt,xt),se.copy(ue))},reset:function(){Y=!1,ae=null,se.set(-1,0,0,0)}}}function r(){let Y=!1,ue=!1,ae=null,se=null,Ce=null;return{setReversed:function(we){if(ue!==we){let tt=t.get("EXT_clip_control");ue?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT);let xt=Ce;Ce=null,this.setClear(xt)}ue=we},getReversed:function(){return ue},setTest:function(we){we?Me(e.DEPTH_TEST):He(e.DEPTH_TEST)},setMask:function(we){ae!==we&&!Y&&(e.depthMask(we),ae=we)},setFunc:function(we){if(ue&&(we=$_[we]),se!==we){switch(we){case Go:e.depthFunc(e.NEVER);break;case Ho:e.depthFunc(e.ALWAYS);break;case Wo:e.depthFunc(e.LESS);break;case xa:e.depthFunc(e.LEQUAL);break;case Xo:e.depthFunc(e.EQUAL);break;case jo:e.depthFunc(e.GEQUAL);break;case qo:e.depthFunc(e.GREATER);break;case Yo:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}se=we}},setLocked:function(we){Y=we},setClear:function(we){Ce!==we&&(ue&&(we=1-we),e.clearDepth(we),Ce=we)},reset:function(){Y=!1,ae=null,se=null,Ce=null,ue=!1}}}function a(){let Y=!1,ue=null,ae=null,se=null,Ce=null,we=null,tt=null,xt=null,gt=null;return{setTest:function(ot){Y||(ot?Me(e.STENCIL_TEST):He(e.STENCIL_TEST))},setMask:function(ot){ue!==ot&&!Y&&(e.stencilMask(ot),ue=ot)},setFunc:function(ot,wi,_i){(ae!==ot||se!==wi||Ce!==_i)&&(e.stencilFunc(ot,wi,_i),ae=ot,se=wi,Ce=_i)},setOp:function(ot,wi,_i){(we!==ot||tt!==wi||xt!==_i)&&(e.stencilOp(ot,wi,_i),we=ot,tt=wi,xt=_i)},setLocked:function(ot){Y=ot},setClear:function(ot){gt!==ot&&(e.clearStencil(ot),gt=ot)},reset:function(){Y=!1,ue=null,ae=null,se=null,Ce=null,we=null,tt=null,xt=null,gt=null}}}let n=new i,s=new r,o=new a,l=new WeakMap,h=new WeakMap,c={},u={},d=new WeakMap,p=[],_=null,v=!1,g=null,m=null,M=null,x=null,S=null,F=null,E=null,C=new Le(0,0,0),z=0,T=!1,w=null,O=null,A=null,U=null,L=null,X=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ee=0,K=e.getParameter(e.VERSION);K.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(K)[1]),q=ee>=1):K.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),q=ee>=2);let he=null,ve={},Pe=e.getParameter(e.SCISSOR_BOX),qe=e.getParameter(e.VIEWPORT),re=new lt().fromArray(Pe),ge=new lt().fromArray(qe);function Ue(Y,ue,ae,se){let Ce=new Uint8Array(4),we=e.createTexture();e.bindTexture(Y,we),e.texParameteri(Y,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(Y,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let tt=0;tt<ae;tt++)Y===e.TEXTURE_3D||Y===e.TEXTURE_2D_ARRAY?e.texImage3D(ue,0,e.RGBA,1,1,se,0,e.RGBA,e.UNSIGNED_BYTE,Ce):e.texImage2D(ue+tt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Ce);return we}let Ie={};Ie[e.TEXTURE_2D]=Ue(e.TEXTURE_2D,e.TEXTURE_2D,1),Ie[e.TEXTURE_CUBE_MAP]=Ue(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[e.TEXTURE_2D_ARRAY]=Ue(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ie[e.TEXTURE_3D]=Ue(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),Me(e.DEPTH_TEST),s.setFunc(xa),Ne(!1),de(ql),Me(e.CULL_FACE),Ae(ur);function Me(Y){c[Y]!==!0&&(e.enable(Y),c[Y]=!0)}function He(Y){c[Y]!==!1&&(e.disable(Y),c[Y]=!1)}function Ze(Y,ue){return u[Y]!==ue?(e.bindFramebuffer(Y,ue),u[Y]=ue,Y===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=ue),Y===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=ue),!0):!1}function je(Y,ue){let ae=p,se=!1;if(Y){ae=d.get(ue),ae===void 0&&(ae=[],d.set(ue,ae));let Ce=Y.textures;if(ae.length!==Ce.length||ae[0]!==e.COLOR_ATTACHMENT0){for(let we=0,tt=Ce.length;we<tt;we++)ae[we]=e.COLOR_ATTACHMENT0+we;ae.length=Ce.length,se=!0}}else ae[0]!==e.BACK&&(ae[0]=e.BACK,se=!0);se&&e.drawBuffers(ae)}function ie(Y){return _!==Y?(e.useProgram(Y),_=Y,!0):!1}let _e={[Ir]:e.FUNC_ADD,[Rd]:e.FUNC_SUBTRACT,[Ld]:e.FUNC_REVERSE_SUBTRACT};_e[Id]=e.MIN,_e[Pd]=e.MAX;let B={[Ud]:e.ZERO,[Dd]:e.ONE,[Nd]:e.SRC_COLOR,[zo]:e.SRC_ALPHA,[Vd]:e.SRC_ALPHA_SATURATE,[kd]:e.DST_COLOR,[Fd]:e.DST_ALPHA,[Od]:e.ONE_MINUS_SRC_COLOR,[Vo]:e.ONE_MINUS_SRC_ALPHA,[zd]:e.ONE_MINUS_DST_COLOR,[Bd]:e.ONE_MINUS_DST_ALPHA,[Gd]:e.CONSTANT_COLOR,[Hd]:e.ONE_MINUS_CONSTANT_COLOR,[Wd]:e.CONSTANT_ALPHA,[Xd]:e.ONE_MINUS_CONSTANT_ALPHA};function Ae(Y,ue,ae,se,Ce,we,tt,xt,gt,ot){if(Y===ur){v===!0&&(He(e.BLEND),v=!1);return}if(v===!1&&(Me(e.BLEND),v=!0),Y!==Cd){if(Y!==g||ot!==T){if((m!==Ir||S!==Ir)&&(e.blendEquation(e.FUNC_ADD),m=Ir,S=Ir),ot)switch(Y){case ma:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Yl:e.blendFunc(e.ONE,e.ONE);break;case Zl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ql:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case ma:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Yl:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case Zl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ql:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}M=null,x=null,F=null,E=null,C.set(0,0,0),z=0,g=Y,T=ot}return}Ce=Ce||ue,we=we||ae,tt=tt||se,(ue!==m||Ce!==S)&&(e.blendEquationSeparate(_e[ue],_e[Ce]),m=ue,S=Ce),(ae!==M||se!==x||we!==F||tt!==E)&&(e.blendFuncSeparate(B[ae],B[se],B[we],B[tt]),M=ae,x=se,F=we,E=tt),(xt.equals(C)===!1||gt!==z)&&(e.blendColor(xt.r,xt.g,xt.b,gt),C.copy(xt),z=gt),g=Y,T=!1}function me(Y,ue){Y.side===qi?He(e.CULL_FACE):Me(e.CULL_FACE);let ae=Y.side===ni;ue&&(ae=!ae),Ne(ae),Y.blending===ma&&Y.transparent===!1?Ae(ur):Ae(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),s.setFunc(Y.depthFunc),s.setTest(Y.depthTest),s.setMask(Y.depthWrite),n.setMask(Y.colorWrite);let se=Y.stencilWrite;o.setTest(se),se&&(o.setMask(Y.stencilWriteMask),o.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),o.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),be(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?Me(e.SAMPLE_ALPHA_TO_COVERAGE):He(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(Y){w!==Y&&(Y?e.frontFace(e.CW):e.frontFace(e.CCW),w=Y)}function de(Y){Y!==Ed?(Me(e.CULL_FACE),Y!==O&&(Y===ql?e.cullFace(e.BACK):Y===Ad?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):He(e.CULL_FACE),O=Y}function Xe(Y){Y!==A&&(q&&e.lineWidth(Y),A=Y)}function be(Y,ue,ae){Y?(Me(e.POLYGON_OFFSET_FILL),(U!==ue||L!==ae)&&(e.polygonOffset(ue,ae),U=ue,L=ae)):He(e.POLYGON_OFFSET_FILL)}function De(Y){Y?Me(e.SCISSOR_TEST):He(e.SCISSOR_TEST)}function f(Y){Y===void 0&&(Y=e.TEXTURE0+X-1),he!==Y&&(e.activeTexture(Y),he=Y)}function y(Y,ue,ae){ae===void 0&&(he===null?ae=e.TEXTURE0+X-1:ae=he);let se=ve[ae];se===void 0&&(se={type:void 0,texture:void 0},ve[ae]=se),(se.type!==Y||se.texture!==ue)&&(he!==ae&&(e.activeTexture(ae),he=ae),e.bindTexture(Y,ue||Ie[Y]),se.type=Y,se.texture=ue)}function P(){let Y=ve[he];Y!==void 0&&Y.type!==void 0&&(e.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function j(){try{e.compressedTexImage2D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Z(){try{e.compressedTexImage3D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function J(){try{e.texSubImage2D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function pe(){try{e.texSubImage3D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function $(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function fe(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Re(){try{e.texStorage2D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ne(){try{e.texStorage3D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function xe(){try{e.texImage2D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ze(){try{e.texImage3D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Oe(Y){re.equals(Y)===!1&&(e.scissor(Y.x,Y.y,Y.z,Y.w),re.copy(Y))}function Se(Y){ge.equals(Y)===!1&&(e.viewport(Y.x,Y.y,Y.z,Y.w),ge.copy(Y))}function Je(Y,ue){let ae=h.get(ue);ae===void 0&&(ae=new WeakMap,h.set(ue,ae));let se=ae.get(Y);se===void 0&&(se=e.getUniformBlockIndex(ue,Y.name),ae.set(Y,se))}function $e(Y,ue){let ae=h.get(ue).get(Y);l.get(ue)!==ae&&(e.uniformBlockBinding(ue,ae,Y.__bindingPointIndex),l.set(ue,ae))}function mt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),c={},he=null,ve={},u={},d=new WeakMap,p=[],_=null,v=!1,g=null,m=null,M=null,x=null,S=null,F=null,E=null,C=new Le(0,0,0),z=0,T=!1,w=null,O=null,A=null,U=null,L=null,re.set(0,0,e.canvas.width,e.canvas.height),ge.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:Me,disable:He,bindFramebuffer:Ze,drawBuffers:je,useProgram:ie,setBlending:Ae,setMaterial:me,setFlipSided:Ne,setCullFace:de,setLineWidth:Xe,setPolygonOffset:be,setScissorTest:De,activeTexture:f,bindTexture:y,unbindTexture:P,compressedTexImage2D:j,compressedTexImage3D:Z,texImage2D:xe,texImage3D:ze,updateUBOMapping:Je,uniformBlockBinding:$e,texStorage2D:Re,texStorage3D:ne,texSubImage2D:J,texSubImage3D:pe,compressedTexSubImage2D:$,compressedTexSubImage3D:fe,scissor:Oe,viewport:Se,reset:mt}}function ex(e,t){let i=e.image&&e.image.width?e.image.width/e.image.height:1;return i>t?(e.repeat.x=1,e.repeat.y=i/t,e.offset.x=0,e.offset.y=(1-e.repeat.y)/2):(e.repeat.x=t/i,e.repeat.y=1,e.offset.x=(1-e.repeat.x)/2,e.offset.y=0),e}function tx(e,t){let i=e.image&&e.image.width?e.image.width/e.image.height:1;return i>t?(e.repeat.x=t/i,e.repeat.y=1,e.offset.x=(1-e.repeat.x)/2,e.offset.y=0):(e.repeat.x=1,e.repeat.y=i/t,e.offset.x=0,e.offset.y=(1-e.repeat.y)/2),e}function ix(e){return e.repeat.x=1,e.repeat.y=1,e.offset.x=0,e.offset.y=0,e}function rh(e,t,i,r){let a=rx(r);switch(i){case gh:return e*t;case _h:return e*t;case xh:return e*t*2;case U0:return e*t/a.components*a.byteLength;case Ss:return e*t/a.components*a.byteLength;case yh:return e*t*2/a.components*a.byteLength;case D0:return e*t*2/a.components*a.byteLength;case vh:return e*t*3/a.components*a.byteLength;case ai:return e*t*4/a.components*a.byteLength;case N0:return e*t*4/a.components*a.byteLength;case Zn:case Qn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Jn:case $n:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Qo:case $o:return Math.max(e,16)*Math.max(t,8)/4;case Zo:case Jo:return Math.max(e,8)*Math.max(t,8)/2;case Ko:case e0:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case t0:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case i0:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case r0:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case a0:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case n0:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case s0:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case o0:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case l0:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case h0:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case c0:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case u0:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case d0:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case p0:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case f0:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case m0:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Kn:case g0:case v0:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Mh:case _0:return Math.ceil(e/4)*Math.ceil(t/4)*8;case x0:case y0:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function rx(e){switch(e){case Ji:case ph:return{byteLength:1,components:1};case hn:case fh:case fn:return{byteLength:2,components:1};case I0:case P0:return{byteLength:2,components:4};case gr:case L0:case di:return{byteLength:4,components:1};case mh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}var ax={contain:ex,cover:tx,fill:ix,getByteLength:rh};function nx(e,t,i,r,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ce,c=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(f,y){return p?new OffscreenCanvas(f,y):us("canvas")}function v(f,y,P){let j=1,Z=De(f);if((Z.width>P||Z.height>P)&&(j=P/Math.max(Z.width,Z.height)),j<1)if(typeof HTMLImageElement<"u"&&f instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&f instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&f instanceof ImageBitmap||typeof VideoFrame<"u"&&f instanceof VideoFrame){let J=Math.floor(j*Z.width),pe=Math.floor(j*Z.height);u===void 0&&(u=_(J,pe));let $=y?_(J,pe):u;return $.width=J,$.height=pe,$.getContext("2d").drawImage(f,0,0,J,pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+J+"x"+pe+")."),$}else return"data"in f&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),f;return f}function g(f){return f.generateMipmaps}function m(f){e.generateMipmap(f)}function M(f){return f.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:f.isWebGL3DRenderTarget?e.TEXTURE_3D:f.isWebGLArrayRenderTarget||f.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function x(f,y,P,j,Z=!1){if(f!==null){if(e[f]!==void 0)return e[f];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+f+"'")}let J=y;if(y===e.RED&&(P===e.FLOAT&&(J=e.R32F),P===e.HALF_FLOAT&&(J=e.R16F),P===e.UNSIGNED_BYTE&&(J=e.R8)),y===e.RED_INTEGER&&(P===e.UNSIGNED_BYTE&&(J=e.R8UI),P===e.UNSIGNED_SHORT&&(J=e.R16UI),P===e.UNSIGNED_INT&&(J=e.R32UI),P===e.BYTE&&(J=e.R8I),P===e.SHORT&&(J=e.R16I),P===e.INT&&(J=e.R32I)),y===e.RG&&(P===e.FLOAT&&(J=e.RG32F),P===e.HALF_FLOAT&&(J=e.RG16F),P===e.UNSIGNED_BYTE&&(J=e.RG8)),y===e.RG_INTEGER&&(P===e.UNSIGNED_BYTE&&(J=e.RG8UI),P===e.UNSIGNED_SHORT&&(J=e.RG16UI),P===e.UNSIGNED_INT&&(J=e.RG32UI),P===e.BYTE&&(J=e.RG8I),P===e.SHORT&&(J=e.RG16I),P===e.INT&&(J=e.RG32I)),y===e.RGB_INTEGER&&(P===e.UNSIGNED_BYTE&&(J=e.RGB8UI),P===e.UNSIGNED_SHORT&&(J=e.RGB16UI),P===e.UNSIGNED_INT&&(J=e.RGB32UI),P===e.BYTE&&(J=e.RGB8I),P===e.SHORT&&(J=e.RGB16I),P===e.INT&&(J=e.RGB32I)),y===e.RGBA_INTEGER&&(P===e.UNSIGNED_BYTE&&(J=e.RGBA8UI),P===e.UNSIGNED_SHORT&&(J=e.RGBA16UI),P===e.UNSIGNED_INT&&(J=e.RGBA32UI),P===e.BYTE&&(J=e.RGBA8I),P===e.SHORT&&(J=e.RGBA16I),P===e.INT&&(J=e.RGBA32I)),y===e.RGB&&P===e.UNSIGNED_INT_5_9_9_9_REV&&(J=e.RGB9_E5),y===e.RGBA){let pe=Z?ws:st.getTransfer(j);P===e.FLOAT&&(J=e.RGBA32F),P===e.HALF_FLOAT&&(J=e.RGBA16F),P===e.UNSIGNED_BYTE&&(J=pe===ut?e.SRGB8_ALPHA8:e.RGBA8),P===e.UNSIGNED_SHORT_4_4_4_4&&(J=e.RGBA4),P===e.UNSIGNED_SHORT_5_5_5_1&&(J=e.RGB5_A1)}return(J===e.R16F||J===e.R32F||J===e.RG16F||J===e.RG32F||J===e.RGBA16F||J===e.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function S(f,y){let P;return f?y===null||y===gr||y===ya?P=e.DEPTH24_STENCIL8:y===di?P=e.DEPTH32F_STENCIL8:y===hn&&(P=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===gr||y===ya?P=e.DEPTH_COMPONENT24:y===di?P=e.DEPTH_COMPONENT32F:y===hn&&(P=e.DEPTH_COMPONENT16),P}function F(f,y){return g(f)===!0||f.isFramebufferTexture&&f.minFilter!==qt&&f.minFilter!==Bt?Math.log2(Math.max(y.width,y.height))+1:f.mipmaps!==void 0&&f.mipmaps.length>0?f.mipmaps.length:f.isCompressedTexture&&Array.isArray(f.image)?y.mipmaps.length:1}function E(f){let y=f.target;y.removeEventListener("dispose",E),z(y),y.isVideoTexture&&c.delete(y)}function C(f){let y=f.target;y.removeEventListener("dispose",C),w(y)}function z(f){let y=r.get(f);if(y.__webglInit===void 0)return;let P=f.source,j=d.get(P);if(j){let Z=j[y.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&T(f),Object.keys(j).length===0&&d.delete(P)}r.remove(f)}function T(f){let y=r.get(f);e.deleteTexture(y.__webglTexture);let P=f.source,j=d.get(P);delete j[y.__cacheKey],s.memory.textures--}function w(f){let y=r.get(f);if(f.depthTexture&&(f.depthTexture.dispose(),r.remove(f.depthTexture)),f.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let Z=0;Z<y.__webglFramebuffer[j].length;Z++)e.deleteFramebuffer(y.__webglFramebuffer[j][Z]);else e.deleteFramebuffer(y.__webglFramebuffer[j]);y.__webglDepthbuffer&&e.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)e.deleteFramebuffer(y.__webglFramebuffer[j]);else e.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&e.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&e.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let j=0;j<y.__webglColorRenderbuffer.length;j++)y.__webglColorRenderbuffer[j]&&e.deleteRenderbuffer(y.__webglColorRenderbuffer[j]);y.__webglDepthRenderbuffer&&e.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let P=f.textures;for(let j=0,Z=P.length;j<Z;j++){let J=r.get(P[j]);J.__webglTexture&&(e.deleteTexture(J.__webglTexture),s.memory.textures--),r.remove(P[j])}r.remove(f)}let O=0;function A(){O=0}function U(){let f=O;return f>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+f+" texture units while this GPU supports only "+a.maxTextures),O+=1,f}function L(f){let y=[];return y.push(f.wrapS),y.push(f.wrapT),y.push(f.wrapR||0),y.push(f.magFilter),y.push(f.minFilter),y.push(f.anisotropy),y.push(f.internalFormat),y.push(f.format),y.push(f.type),y.push(f.generateMipmaps),y.push(f.premultiplyAlpha),y.push(f.flipY),y.push(f.unpackAlignment),y.push(f.colorSpace),y.join()}function X(f,y){let P=r.get(f);if(f.isVideoTexture&&Xe(f),f.isRenderTargetTexture===!1&&f.version>0&&P.__version!==f.version){let j=f.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ge(P,f,y);return}}i.bindTexture(e.TEXTURE_2D,P.__webglTexture,e.TEXTURE0+y)}function q(f,y){let P=r.get(f);if(f.version>0&&P.__version!==f.version){ge(P,f,y);return}i.bindTexture(e.TEXTURE_2D_ARRAY,P.__webglTexture,e.TEXTURE0+y)}function ee(f,y){let P=r.get(f);if(f.version>0&&P.__version!==f.version){ge(P,f,y);return}i.bindTexture(e.TEXTURE_3D,P.__webglTexture,e.TEXTURE0+y)}function K(f,y){let P=r.get(f);if(f.version>0&&P.__version!==f.version){Ue(P,f,y);return}i.bindTexture(e.TEXTURE_CUBE_MAP,P.__webglTexture,e.TEXTURE0+y)}let he={[ns]:e.REPEAT,[Ri]:e.CLAMP_TO_EDGE,[ss]:e.MIRRORED_REPEAT},ve={[qt]:e.NEAREST,[dh]:e.NEAREST_MIPMAP_NEAREST,[rn]:e.NEAREST_MIPMAP_LINEAR,[Bt]:e.LINEAR,[Yn]:e.LINEAR_MIPMAP_NEAREST,[Yi]:e.LINEAR_MIPMAP_LINEAR},Pe={[lp]:e.NEVER,[fp]:e.ALWAYS,[hp]:e.LESS,[Sh]:e.LEQUAL,[cp]:e.EQUAL,[pp]:e.GEQUAL,[up]:e.GREATER,[dp]:e.NOTEQUAL};function qe(f,y){if(y.type===di&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Bt||y.magFilter===Yn||y.magFilter===rn||y.magFilter===Yi||y.minFilter===Bt||y.minFilter===Yn||y.minFilter===rn||y.minFilter===Yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(f,e.TEXTURE_WRAP_S,he[y.wrapS]),e.texParameteri(f,e.TEXTURE_WRAP_T,he[y.wrapT]),(f===e.TEXTURE_3D||f===e.TEXTURE_2D_ARRAY)&&e.texParameteri(f,e.TEXTURE_WRAP_R,he[y.wrapR]),e.texParameteri(f,e.TEXTURE_MAG_FILTER,ve[y.magFilter]),e.texParameteri(f,e.TEXTURE_MIN_FILTER,ve[y.minFilter]),y.compareFunction&&(e.texParameteri(f,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(f,e.TEXTURE_COMPARE_FUNC,Pe[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===qt||y.minFilter!==rn&&y.minFilter!==Yi||y.type===di&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||r.get(y).__currentAnisotropy){let P=t.get("EXT_texture_filter_anisotropic");e.texParameterf(f,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,a.getMaxAnisotropy())),r.get(y).__currentAnisotropy=y.anisotropy}}}function re(f,y){let P=!1;f.__webglInit===void 0&&(f.__webglInit=!0,y.addEventListener("dispose",E));let j=y.source,Z=d.get(j);Z===void 0&&(Z={},d.set(j,Z));let J=L(y);if(J!==f.__cacheKey){Z[J]===void 0&&(Z[J]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,P=!0),Z[J].usedTimes++;let pe=Z[f.__cacheKey];pe!==void 0&&(Z[f.__cacheKey].usedTimes--,pe.usedTimes===0&&T(y)),f.__cacheKey=J,f.__webglTexture=Z[J].texture}return P}function ge(f,y,P){let j=e.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(j=e.TEXTURE_2D_ARRAY),y.isData3DTexture&&(j=e.TEXTURE_3D);let Z=re(f,y),J=y.source;i.bindTexture(j,f.__webglTexture,e.TEXTURE0+P);let pe=r.get(J);if(J.version!==pe.__version||Z===!0){i.activeTexture(e.TEXTURE0+P);let $=st.getPrimaries(st.workingColorSpace),fe=y.colorSpace===lr?null:st.getPrimaries(y.colorSpace),Re=y.colorSpace===lr||$===fe?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let ne=v(y.image,!1,a.maxTextureSize);ne=be(y,ne);let xe=n.convert(y.format,y.colorSpace),ze=n.convert(y.type),Oe=x(y.internalFormat,xe,ze,y.colorSpace,y.isVideoTexture);qe(j,y);let Se,Je=y.mipmaps,$e=y.isVideoTexture!==!0,mt=pe.__version===void 0||Z===!0,Y=J.dataReady,ue=F(y,ne);if(y.isDepthTexture)Oe=S(y.format===Ma,y.type),mt&&($e?i.texStorage2D(e.TEXTURE_2D,1,Oe,ne.width,ne.height):i.texImage2D(e.TEXTURE_2D,0,Oe,ne.width,ne.height,0,xe,ze,null));else if(y.isDataTexture)if(Je.length>0){$e&&mt&&i.texStorage2D(e.TEXTURE_2D,ue,Oe,Je[0].width,Je[0].height);for(let ae=0,se=Je.length;ae<se;ae++)Se=Je[ae],$e?Y&&i.texSubImage2D(e.TEXTURE_2D,ae,0,0,Se.width,Se.height,xe,ze,Se.data):i.texImage2D(e.TEXTURE_2D,ae,Oe,Se.width,Se.height,0,xe,ze,Se.data);y.generateMipmaps=!1}else $e?(mt&&i.texStorage2D(e.TEXTURE_2D,ue,Oe,ne.width,ne.height),Y&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,ne.width,ne.height,xe,ze,ne.data)):i.texImage2D(e.TEXTURE_2D,0,Oe,ne.width,ne.height,0,xe,ze,ne.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){$e&&mt&&i.texStorage3D(e.TEXTURE_2D_ARRAY,ue,Oe,Je[0].width,Je[0].height,ne.depth);for(let ae=0,se=Je.length;ae<se;ae++)if(Se=Je[ae],y.format!==ai)if(xe!==null)if($e){if(Y)if(y.layerUpdates.size>0){let Ce=rh(Se.width,Se.height,y.format,y.type);for(let we of y.layerUpdates){let tt=Se.data.subarray(we*Ce/Se.data.BYTES_PER_ELEMENT,(we+1)*Ce/Se.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ae,0,0,we,Se.width,Se.height,1,xe,tt)}y.clearLayerUpdates()}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ae,0,0,0,Se.width,Se.height,ne.depth,xe,Se.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ae,Oe,Se.width,Se.height,ne.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?Y&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,ae,0,0,0,Se.width,Se.height,ne.depth,xe,ze,Se.data):i.texImage3D(e.TEXTURE_2D_ARRAY,ae,Oe,Se.width,Se.height,ne.depth,0,xe,ze,Se.data)}else{$e&&mt&&i.texStorage2D(e.TEXTURE_2D,ue,Oe,Je[0].width,Je[0].height);for(let ae=0,se=Je.length;ae<se;ae++)Se=Je[ae],y.format!==ai?xe!==null?$e?Y&&i.compressedTexSubImage2D(e.TEXTURE_2D,ae,0,0,Se.width,Se.height,xe,Se.data):i.compressedTexImage2D(e.TEXTURE_2D,ae,Oe,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?Y&&i.texSubImage2D(e.TEXTURE_2D,ae,0,0,Se.width,Se.height,xe,ze,Se.data):i.texImage2D(e.TEXTURE_2D,ae,Oe,Se.width,Se.height,0,xe,ze,Se.data)}else if(y.isDataArrayTexture)if($e){if(mt&&i.texStorage3D(e.TEXTURE_2D_ARRAY,ue,Oe,ne.width,ne.height,ne.depth),Y)if(y.layerUpdates.size>0){let ae=rh(ne.width,ne.height,y.format,y.type);for(let se of y.layerUpdates){let Ce=ne.data.subarray(se*ae/ne.data.BYTES_PER_ELEMENT,(se+1)*ae/ne.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,se,ne.width,ne.height,1,xe,ze,Ce)}y.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,xe,ze,ne.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,Oe,ne.width,ne.height,ne.depth,0,xe,ze,ne.data);else if(y.isData3DTexture)$e?(mt&&i.texStorage3D(e.TEXTURE_3D,ue,Oe,ne.width,ne.height,ne.depth),Y&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,xe,ze,ne.data)):i.texImage3D(e.TEXTURE_3D,0,Oe,ne.width,ne.height,ne.depth,0,xe,ze,ne.data);else if(y.isFramebufferTexture){if(mt)if($e)i.texStorage2D(e.TEXTURE_2D,ue,Oe,ne.width,ne.height);else{let ae=ne.width,se=ne.height;for(let Ce=0;Ce<ue;Ce++)i.texImage2D(e.TEXTURE_2D,Ce,Oe,ae,se,0,xe,ze,null),ae>>=1,se>>=1}}else if(Je.length>0){if($e&&mt){let ae=De(Je[0]);i.texStorage2D(e.TEXTURE_2D,ue,Oe,ae.width,ae.height)}for(let ae=0,se=Je.length;ae<se;ae++)Se=Je[ae],$e?Y&&i.texSubImage2D(e.TEXTURE_2D,ae,0,0,xe,ze,Se):i.texImage2D(e.TEXTURE_2D,ae,Oe,xe,ze,Se);y.generateMipmaps=!1}else if($e){if(mt){let ae=De(ne);i.texStorage2D(e.TEXTURE_2D,ue,Oe,ae.width,ae.height)}Y&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,xe,ze,ne)}else i.texImage2D(e.TEXTURE_2D,0,Oe,xe,ze,ne);g(y)&&m(j),pe.__version=J.version,y.onUpdate&&y.onUpdate(y)}f.__version=y.version}function Ue(f,y,P){if(y.image.length!==6)return;let j=re(f,y),Z=y.source;i.bindTexture(e.TEXTURE_CUBE_MAP,f.__webglTexture,e.TEXTURE0+P);let J=r.get(Z);if(Z.version!==J.__version||j===!0){i.activeTexture(e.TEXTURE0+P);let pe=st.getPrimaries(st.workingColorSpace),$=y.colorSpace===lr?null:st.getPrimaries(y.colorSpace),fe=y.colorSpace===lr||pe===$?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let Re=y.isCompressedTexture||y.image[0].isCompressedTexture,ne=y.image[0]&&y.image[0].isDataTexture,xe=[];for(let se=0;se<6;se++)!Re&&!ne?xe[se]=v(y.image[se],!0,a.maxCubemapSize):xe[se]=ne?y.image[se].image:y.image[se],xe[se]=be(y,xe[se]);let ze=xe[0],Oe=n.convert(y.format,y.colorSpace),Se=n.convert(y.type),Je=x(y.internalFormat,Oe,Se,y.colorSpace),$e=y.isVideoTexture!==!0,mt=J.__version===void 0||j===!0,Y=Z.dataReady,ue=F(y,ze);qe(e.TEXTURE_CUBE_MAP,y);let ae;if(Re){$e&&mt&&i.texStorage2D(e.TEXTURE_CUBE_MAP,ue,Je,ze.width,ze.height);for(let se=0;se<6;se++){ae=xe[se].mipmaps;for(let Ce=0;Ce<ae.length;Ce++){let we=ae[Ce];y.format!==ai?Oe!==null?$e?Y&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce,0,0,we.width,we.height,Oe,we.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce,Je,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?Y&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce,0,0,we.width,we.height,Oe,Se,we.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce,Je,we.width,we.height,0,Oe,Se,we.data)}}}else{if(ae=y.mipmaps,$e&&mt){ae.length>0&&ue++;let se=De(xe[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,ue,Je,se.width,se.height)}for(let se=0;se<6;se++)if(ne){$e?Y&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,xe[se].width,xe[se].height,Oe,Se,xe[se].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Je,xe[se].width,xe[se].height,0,Oe,Se,xe[se].data);for(let Ce=0;Ce<ae.length;Ce++){let we=ae[Ce].image[se].image;$e?Y&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce+1,0,0,we.width,we.height,Oe,Se,we.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce+1,Je,we.width,we.height,0,Oe,Se,we.data)}}else{$e?Y&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Oe,Se,xe[se]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Je,Oe,Se,xe[se]);for(let Ce=0;Ce<ae.length;Ce++){let we=ae[Ce];$e?Y&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce+1,0,0,Oe,Se,we.image[se]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce+1,Je,Oe,Se,we.image[se])}}}g(y)&&m(e.TEXTURE_CUBE_MAP),J.__version=Z.version,y.onUpdate&&y.onUpdate(y)}f.__version=y.version}function Ie(f,y,P,j,Z,J){let pe=n.convert(P.format,P.colorSpace),$=n.convert(P.type),fe=x(P.internalFormat,pe,$,P.colorSpace),Re=r.get(y),ne=r.get(P);if(ne.__renderTarget=y,!Re.__hasExternalTextures){let xe=Math.max(1,y.width>>J),ze=Math.max(1,y.height>>J);Z===e.TEXTURE_3D||Z===e.TEXTURE_2D_ARRAY?i.texImage3D(Z,J,fe,xe,ze,y.depth,0,pe,$,null):i.texImage2D(Z,J,fe,xe,ze,0,pe,$,null)}i.bindFramebuffer(e.FRAMEBUFFER,f),de(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,j,Z,ne.__webglTexture,0,Ne(y)):(Z===e.TEXTURE_2D||Z>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,j,Z,ne.__webglTexture,J),i.bindFramebuffer(e.FRAMEBUFFER,null)}function Me(f,y,P){if(e.bindRenderbuffer(e.RENDERBUFFER,f),y.depthBuffer){let j=y.depthTexture,Z=j&&j.isDepthTexture?j.type:null,J=S(y.stencilBuffer,Z),pe=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,$=Ne(y);de(y)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,$,J,y.width,y.height):P?e.renderbufferStorageMultisample(e.RENDERBUFFER,$,J,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,J,y.width,y.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,pe,e.RENDERBUFFER,f)}else{let j=y.textures;for(let Z=0;Z<j.length;Z++){let J=j[Z],pe=n.convert(J.format,J.colorSpace),$=n.convert(J.type),fe=x(J.internalFormat,pe,$,J.colorSpace),Re=Ne(y);P&&de(y)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Re,fe,y.width,y.height):de(y)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Re,fe,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,fe,y.width,y.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function He(f,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(e.FRAMEBUFFER,f),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let P=r.get(y.depthTexture);P.__renderTarget=y,(!P.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),X(y.depthTexture,0);let j=P.__webglTexture,Z=Ne(y);if(y.depthTexture.format===ga)de(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0,Z):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0);else if(y.depthTexture.format===Ma)de(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0,Z):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Ze(f){let y=r.get(f),P=f.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==f.depthTexture){let j=f.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),j){let Z=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,j.removeEventListener("dispose",Z)};j.addEventListener("dispose",Z),y.__depthDisposeCallback=Z}y.__boundDepthTexture=j}if(f.depthTexture&&!y.__autoAllocateDepthBuffer){if(P)throw new Error("target.depthTexture not supported in Cube render targets");He(y.__webglFramebuffer,f)}else if(P){y.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(i.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[j]),y.__webglDepthbuffer[j]===void 0)y.__webglDepthbuffer[j]=e.createRenderbuffer(),Me(y.__webglDepthbuffer[j],f,!1);else{let Z=f.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,J=y.__webglDepthbuffer[j];e.bindRenderbuffer(e.RENDERBUFFER,J),e.framebufferRenderbuffer(e.FRAMEBUFFER,Z,e.RENDERBUFFER,J)}}else if(i.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=e.createRenderbuffer(),Me(y.__webglDepthbuffer,f,!1);else{let j=f.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Z=y.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Z),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,Z)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function je(f,y,P){let j=r.get(f);y!==void 0&&Ie(j.__webglFramebuffer,f,f.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),P!==void 0&&Ze(f)}function ie(f){let y=f.texture,P=r.get(f),j=r.get(y);f.addEventListener("dispose",C);let Z=f.textures,J=f.isWebGLCubeRenderTarget===!0,pe=Z.length>1;if(pe||(j.__webglTexture===void 0&&(j.__webglTexture=e.createTexture()),j.__version=y.version,s.memory.textures++),J){P.__webglFramebuffer=[];for(let $=0;$<6;$++)if(y.mipmaps&&y.mipmaps.length>0){P.__webglFramebuffer[$]=[];for(let fe=0;fe<y.mipmaps.length;fe++)P.__webglFramebuffer[$][fe]=e.createFramebuffer()}else P.__webglFramebuffer[$]=e.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){P.__webglFramebuffer=[];for(let $=0;$<y.mipmaps.length;$++)P.__webglFramebuffer[$]=e.createFramebuffer()}else P.__webglFramebuffer=e.createFramebuffer();if(pe)for(let $=0,fe=Z.length;$<fe;$++){let Re=r.get(Z[$]);Re.__webglTexture===void 0&&(Re.__webglTexture=e.createTexture(),s.memory.textures++)}if(f.samples>0&&de(f)===!1){P.__webglMultisampledFramebuffer=e.createFramebuffer(),P.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let $=0;$<Z.length;$++){let fe=Z[$];P.__webglColorRenderbuffer[$]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,P.__webglColorRenderbuffer[$]);let Re=n.convert(fe.format,fe.colorSpace),ne=n.convert(fe.type),xe=x(fe.internalFormat,Re,ne,fe.colorSpace,f.isXRRenderTarget===!0),ze=Ne(f);e.renderbufferStorageMultisample(e.RENDERBUFFER,ze,xe,f.width,f.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+$,e.RENDERBUFFER,P.__webglColorRenderbuffer[$])}e.bindRenderbuffer(e.RENDERBUFFER,null),f.depthBuffer&&(P.__webglDepthRenderbuffer=e.createRenderbuffer(),Me(P.__webglDepthRenderbuffer,f,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(J){i.bindTexture(e.TEXTURE_CUBE_MAP,j.__webglTexture),qe(e.TEXTURE_CUBE_MAP,y);for(let $=0;$<6;$++)if(y.mipmaps&&y.mipmaps.length>0)for(let fe=0;fe<y.mipmaps.length;fe++)Ie(P.__webglFramebuffer[$][fe],f,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+$,fe);else Ie(P.__webglFramebuffer[$],f,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);g(y)&&m(e.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(pe){for(let $=0,fe=Z.length;$<fe;$++){let Re=Z[$],ne=r.get(Re);i.bindTexture(e.TEXTURE_2D,ne.__webglTexture),qe(e.TEXTURE_2D,Re),Ie(P.__webglFramebuffer,f,Re,e.COLOR_ATTACHMENT0+$,e.TEXTURE_2D,0),g(Re)&&m(e.TEXTURE_2D)}i.unbindTexture()}else{let $=e.TEXTURE_2D;if((f.isWebGL3DRenderTarget||f.isWebGLArrayRenderTarget)&&($=f.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture($,j.__webglTexture),qe($,y),y.mipmaps&&y.mipmaps.length>0)for(let fe=0;fe<y.mipmaps.length;fe++)Ie(P.__webglFramebuffer[fe],f,y,e.COLOR_ATTACHMENT0,$,fe);else Ie(P.__webglFramebuffer,f,y,e.COLOR_ATTACHMENT0,$,0);g(y)&&m($),i.unbindTexture()}f.depthBuffer&&Ze(f)}function _e(f){let y=f.textures;for(let P=0,j=y.length;P<j;P++){let Z=y[P];if(g(Z)){let J=M(f),pe=r.get(Z).__webglTexture;i.bindTexture(J,pe),m(J),i.unbindTexture()}}}let B=[],Ae=[];function me(f){if(f.samples>0){if(de(f)===!1){let y=f.textures,P=f.width,j=f.height,Z=e.COLOR_BUFFER_BIT,J=f.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pe=r.get(f),$=y.length>1;if($)for(let fe=0;fe<y.length;fe++)i.bindFramebuffer(e.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let fe=0;fe<y.length;fe++){if(f.resolveDepthBuffer&&(f.depthBuffer&&(Z|=e.DEPTH_BUFFER_BIT),f.stencilBuffer&&f.resolveStencilBuffer&&(Z|=e.STENCIL_BUFFER_BIT)),$){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,pe.__webglColorRenderbuffer[fe]);let Re=r.get(y[fe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Re,0)}e.blitFramebuffer(0,0,P,j,0,0,P,j,Z,e.NEAREST),l===!0&&(B.length=0,Ae.length=0,B.push(e.COLOR_ATTACHMENT0+fe),f.depthBuffer&&f.resolveDepthBuffer===!1&&(B.push(J),Ae.push(J),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ae)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,B))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),$)for(let fe=0;fe<y.length;fe++){i.bindFramebuffer(e.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.RENDERBUFFER,pe.__webglColorRenderbuffer[fe]);let Re=r.get(y[fe]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.TEXTURE_2D,Re,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(f.depthBuffer&&f.resolveDepthBuffer===!1&&l){let y=f.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[y])}}}function Ne(f){return Math.min(a.maxSamples,f.samples)}function de(f){let y=r.get(f);return f.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Xe(f){let y=s.render.frame;c.get(f)!==y&&(c.set(f,y),f.update())}function be(f,y){let P=f.colorSpace,j=f.format,Z=f.type;return f.isCompressedTexture===!0||f.isVideoTexture===!0||P!==Sa&&P!==lr&&(st.getTransfer(P)===ut?(j!==ai||Z!==Ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",P)),y}function De(f){return typeof HTMLImageElement<"u"&&f instanceof HTMLImageElement?(h.width=f.naturalWidth||f.width,h.height=f.naturalHeight||f.height):typeof VideoFrame<"u"&&f instanceof VideoFrame?(h.width=f.displayWidth,h.height=f.displayHeight):(h.width=f.width,h.height=f.height),h}this.allocateTextureUnit=U,this.resetTextureUnits=A,this.setTexture2D=X,this.setTexture2DArray=q,this.setTexture3D=ee,this.setTextureCube=K,this.rebindTextures=je,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=de}function Fp(e,t){function i(r,a=lr){let n,s=st.getTransfer(a);if(r===Ji)return e.UNSIGNED_BYTE;if(r===I0)return e.UNSIGNED_SHORT_4_4_4_4;if(r===P0)return e.UNSIGNED_SHORT_5_5_5_1;if(r===mh)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===ph)return e.BYTE;if(r===fh)return e.SHORT;if(r===hn)return e.UNSIGNED_SHORT;if(r===L0)return e.INT;if(r===gr)return e.UNSIGNED_INT;if(r===di)return e.FLOAT;if(r===fn)return e.HALF_FLOAT;if(r===gh)return e.ALPHA;if(r===vh)return e.RGB;if(r===ai)return e.RGBA;if(r===_h)return e.LUMINANCE;if(r===xh)return e.LUMINANCE_ALPHA;if(r===ga)return e.DEPTH_COMPONENT;if(r===Ma)return e.DEPTH_STENCIL;if(r===U0)return e.RED;if(r===Ss)return e.RED_INTEGER;if(r===yh)return e.RG;if(r===D0)return e.RG_INTEGER;if(r===N0)return e.RGBA_INTEGER;if(r===Zn||r===Qn||r===Jn||r===$n)if(s===ut)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===Zn)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Qn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Jn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===$n)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===Zn)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Qn)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Jn)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===$n)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Zo||r===Qo||r===Jo||r===$o)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===Zo)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Qo)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Jo)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===$o)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Ko||r===e0||r===t0)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===Ko||r===e0)return s===ut?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===t0)return s===ut?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===i0||r===r0||r===a0||r===n0||r===s0||r===o0||r===l0||r===h0||r===c0||r===u0||r===d0||r===p0||r===f0||r===m0)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===i0)return s===ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===r0)return s===ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===a0)return s===ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===n0)return s===ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===s0)return s===ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===o0)return s===ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===l0)return s===ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===h0)return s===ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===c0)return s===ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===u0)return s===ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===d0)return s===ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===p0)return s===ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===f0)return s===ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===m0)return s===ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Kn||r===g0||r===v0)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===Kn)return s===ut?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===g0)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===v0)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Mh||r===_0||r===x0||r===y0)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===Kn)return n.COMPRESSED_RED_RGTC1_EXT;if(r===_0)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===x0)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===y0)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ya?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var Bp=class extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},pa=class extends dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},sx={type:"move"},Il=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let _ of e.hand.values()){let v=t.getJointPose(_,i),g=this._getHandJoint(l,_);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],u=h.position.distanceTo(c.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(sx)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new pa;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ox=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lx=`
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

}`,hx=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new Wt,a=e.properties.get(r);a.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ki({vertexShader:ox,fragmentShader:lx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new As(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cx=class extends $i{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,h=null,c=null,u=null,d=null,p=null,_=new hx,v=t.getContextAttributes(),g=null,m=null,M=[],x=[],S=new ce,F=null,E=new jt;E.viewport=new lt;let C=new jt;C.viewport=new lt;let z=[E,C],T=new Bp,w=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let ge=M[re];return ge===void 0&&(ge=new Il,M[re]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(re){let ge=M[re];return ge===void 0&&(ge=new Il,M[re]=ge),ge.getGripSpace()},this.getHand=function(re){let ge=M[re];return ge===void 0&&(ge=new Il,M[re]=ge),ge.getHandSpace()};function A(re){let ge=x.indexOf(re.inputSource);if(ge===-1)return;let Ue=M[ge];Ue!==void 0&&(Ue.update(re.inputSource,re.frame,l||n),Ue.dispatchEvent({type:re.type,data:re.inputSource}))}function U(){r.removeEventListener("select",A),r.removeEventListener("selectstart",A),r.removeEventListener("selectend",A),r.removeEventListener("squeeze",A),r.removeEventListener("squeezestart",A),r.removeEventListener("squeezeend",A),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",L);for(let re=0;re<M.length;re++){let ge=x[re];ge!==null&&(x[re]=null,M[re].disconnect(ge))}w=null,O=null,_.reset(),e.setRenderTarget(g),d=null,u=null,c=null,r=null,m=null,qe.stop(),i.isPresenting=!1,e.setPixelRatio(F),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){a=re,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){s=re,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(re){l=re},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return c},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(re){if(r=re,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",A),r.addEventListener("selectstart",A),r.addEventListener("selectend",A),r.addEventListener("squeeze",A),r.addEventListener("squeezestart",A),r.addEventListener("squeezeend",A),r.addEventListener("end",U),r.addEventListener("inputsourceschange",L),v.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(S),r.renderState.layers===void 0){let ge={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(r,t,ge),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new Fi(d.framebufferWidth,d.framebufferHeight,{format:ai,type:Ji,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let ge=null,Ue=null,Ie=null;v.depth&&(Ie=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=v.stencil?Ma:ga,Ue=v.stencil?ya:gr);let Me={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:a};c=new XRWebGLBinding(r,t),u=c.createProjectionLayer(Me),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),m=new Fi(u.textureWidth,u.textureHeight,{format:ai,type:Ji,depthTexture:new Rh(u.textureWidth,u.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}m.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),qe.setContext(r),qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function L(re){for(let ge=0;ge<re.removed.length;ge++){let Ue=re.removed[ge],Ie=x.indexOf(Ue);Ie>=0&&(x[Ie]=null,M[Ie].disconnect(Ue))}for(let ge=0;ge<re.added.length;ge++){let Ue=re.added[ge],Ie=x.indexOf(Ue);if(Ie===-1){for(let He=0;He<M.length;He++)if(He>=x.length){x.push(Ue),Ie=He;break}else if(x[He]===null){x[He]=Ue,Ie=He;break}if(Ie===-1)break}let Me=M[Ie];Me&&Me.connect(Ue)}}let X=new D,q=new D;function ee(re,ge,Ue){X.setFromMatrixPosition(ge.matrixWorld),q.setFromMatrixPosition(Ue.matrixWorld);let Ie=X.distanceTo(q),Me=ge.projectionMatrix.elements,He=Ue.projectionMatrix.elements,Ze=Me[14]/(Me[10]-1),je=Me[14]/(Me[10]+1),ie=(Me[9]+1)/Me[5],_e=(Me[9]-1)/Me[5],B=(Me[8]-1)/Me[0],Ae=(He[8]+1)/He[0],me=Ze*B,Ne=Ze*Ae,de=Ie/(-B+Ae),Xe=de*-B;if(ge.matrixWorld.decompose(re.position,re.quaternion,re.scale),re.translateX(Xe),re.translateZ(de),re.matrixWorld.compose(re.position,re.quaternion,re.scale),re.matrixWorldInverse.copy(re.matrixWorld).invert(),Me[10]===-1)re.projectionMatrix.copy(ge.projectionMatrix),re.projectionMatrixInverse.copy(ge.projectionMatrixInverse);else{let be=Ze+de,De=je+de,f=me-Xe,y=Ne+(Ie-Xe),P=ie*je/De*be,j=_e*je/De*be;re.projectionMatrix.makePerspective(f,y,P,j,be,De),re.projectionMatrixInverse.copy(re.projectionMatrix).invert()}}function K(re,ge){ge===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(ge.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(r===null)return;let ge=re.near,Ue=re.far;_.texture!==null&&(_.depthNear>0&&(ge=_.depthNear),_.depthFar>0&&(Ue=_.depthFar)),T.near=C.near=E.near=ge,T.far=C.far=E.far=Ue,(w!==T.near||O!==T.far)&&(r.updateRenderState({depthNear:T.near,depthFar:T.far}),w=T.near,O=T.far),E.layers.mask=re.layers.mask|2,C.layers.mask=re.layers.mask|4,T.layers.mask=E.layers.mask|C.layers.mask;let Ie=re.parent,Me=T.cameras;K(T,Ie);for(let He=0;He<Me.length;He++)K(Me[He],Ie);Me.length===2?ee(T,E,C):T.projectionMatrix.copy(E.projectionMatrix),he(re,T,Ie)};function he(re,ge,Ue){Ue===null?re.matrix.copy(ge.matrixWorld):(re.matrix.copy(Ue.matrixWorld),re.matrix.invert(),re.matrix.multiply(ge.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(ge.projectionMatrix),re.projectionMatrixInverse.copy(ge.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=cn*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(u===null&&d===null))return o},this.setFoveation=function(re){o=re,u!==null&&(u.fixedFoveation=re),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=re)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(T)};let ve=null;function Pe(re,ge){if(h=ge.getViewerPose(l||n),p=ge,h!==null){let Ue=h.views;d!==null&&(e.setRenderTargetFramebuffer(m,d.framebuffer),e.setRenderTarget(m));let Ie=!1;Ue.length!==T.cameras.length&&(T.cameras.length=0,Ie=!0);for(let He=0;He<Ue.length;He++){let Ze=Ue[He],je=null;if(d!==null)je=d.getViewport(Ze);else{let _e=c.getViewSubImage(u,Ze);je=_e.viewport,He===0&&(e.setRenderTargetTextures(m,_e.colorTexture,u.ignoreDepthValues?void 0:_e.depthStencilTexture),e.setRenderTarget(m))}let ie=z[He];ie===void 0&&(ie=new jt,ie.layers.enable(He),ie.viewport=new lt,z[He]=ie),ie.matrix.fromArray(Ze.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(Ze.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(je.x,je.y,je.width,je.height),He===0&&(T.matrix.copy(ie.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),Ie===!0&&T.cameras.push(ie)}let Me=r.enabledFeatures;if(Me&&Me.includes("depth-sensing")){let He=c.getDepthInformation(Ue[0]);He&&He.isValid&&He.texture&&_.init(e,He,r.renderState)}}for(let Ue=0;Ue<M.length;Ue++){let Ie=x[Ue],Me=M[Ue];Ie!==null&&Me!==void 0&&Me.update(Ie,ge,l||n)}ve&&ve(re,ge),ge.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ge}),p=null}let qe=new Ip;qe.setAnimationLoop(Pe),this.setAnimationLoop=function(re){ve=re},this.dispose=function(){}}},$r=new Bi,ux=new Ke;function dx(e,t){function i(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function r(g,m){m.color.getRGB(g.fogColor.value,Ap(e)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function a(g,m,M,x,S){m.isMeshBasicMaterial||m.isMeshLambertMaterial?n(g,m):m.isMeshToonMaterial?(n(g,m),u(g,m)):m.isMeshPhongMaterial?(n(g,m),c(g,m)):m.isMeshStandardMaterial?(n(g,m),d(g,m),m.isMeshPhysicalMaterial&&p(g,m,S)):m.isMeshMatcapMaterial?(n(g,m),_(g,m)):m.isMeshDepthMaterial?n(g,m):m.isMeshDistanceMaterial?(n(g,m),v(g,m)):m.isMeshNormalMaterial?n(g,m):m.isLineBasicMaterial?(s(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,M,x):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function n(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,i(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,i(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,i(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ni&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,i(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ni&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,i(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,i(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,i(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=t.get(m),x=M.envMap,S=M.envMapRotation;x&&(g.envMap.value=x,$r.copy(S),$r.x*=-1,$r.y*=-1,$r.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&($r.y*=-1,$r.z*=-1),g.envMapRotation.value.setFromMatrix4(ux.makeRotationFromEuler($r)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,i(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,i(m.aoMap,g.aoMapTransform))}function s(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,i(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,x){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=x*.5,m.map&&(g.map.value=m.map,i(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,i(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,i(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,i(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,i(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,i(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,i(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,i(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,i(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,i(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,i(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ni&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,i(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,i(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,i(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,i(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,i(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,i(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,i(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function px(e,t,i,r){let a={},n={},s=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,x){let S=x.program;r.uniformBlockBinding(M,S)}function h(M,x){let S=a[M.id];S===void 0&&(_(M),S=c(M),a[M.id]=S,M.addEventListener("dispose",g));let F=x.program;r.updateUBOMapping(M,F);let E=t.render.frame;n[M.id]!==E&&(d(M),n[M.id]=E)}function c(M){let x=u();M.__bindingPointIndex=x;let S=e.createBuffer(),F=M.__size,E=M.usage;return e.bindBuffer(e.UNIFORM_BUFFER,S),e.bufferData(e.UNIFORM_BUFFER,F,E),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,x,S),S}function u(){for(let M=0;M<o;M++)if(s.indexOf(M)===-1)return s.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let x=a[M.id],S=M.uniforms,F=M.__cache;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let E=0,C=S.length;E<C;E++){let z=Array.isArray(S[E])?S[E]:[S[E]];for(let T=0,w=z.length;T<w;T++){let O=z[T];if(p(O,E,T,F)===!0){let A=O.__offset,U=Array.isArray(O.value)?O.value:[O.value],L=0;for(let X=0;X<U.length;X++){let q=U[X],ee=v(q);typeof q=="number"||typeof q=="boolean"?(O.__data[0]=q,e.bufferSubData(e.UNIFORM_BUFFER,A+L,O.__data)):q.isMatrix3?(O.__data[0]=q.elements[0],O.__data[1]=q.elements[1],O.__data[2]=q.elements[2],O.__data[3]=0,O.__data[4]=q.elements[3],O.__data[5]=q.elements[4],O.__data[6]=q.elements[5],O.__data[7]=0,O.__data[8]=q.elements[6],O.__data[9]=q.elements[7],O.__data[10]=q.elements[8],O.__data[11]=0):(q.toArray(O.__data,L),L+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,A,O.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(M,x,S,F){let E=M.value,C=x+"_"+S;if(F[C]===void 0)return typeof E=="number"||typeof E=="boolean"?F[C]=E:F[C]=E.clone(),!0;{let z=F[C];if(typeof E=="number"||typeof E=="boolean"){if(z!==E)return F[C]=E,!0}else if(z.equals(E)===!1)return z.copy(E),!0}return!1}function _(M){let x=M.uniforms,S=0,F=16;for(let C=0,z=x.length;C<z;C++){let T=Array.isArray(x[C])?x[C]:[x[C]];for(let w=0,O=T.length;w<O;w++){let A=T[w],U=Array.isArray(A.value)?A.value:[A.value];for(let L=0,X=U.length;L<X;L++){let q=U[L],ee=v(q),K=S%F,he=K%ee.boundary,ve=K+he;S+=he,ve!==0&&F-ve<ee.storage&&(S+=F-ve),A.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=S,S+=ee.storage}}}let E=S%F;return E>0&&(S+=F-E),M.__size=S,M.__cache={},this}function v(M){let x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function g(M){let x=M.target;x.removeEventListener("dispose",g);let S=s.indexOf(x.__bindingPointIndex);s.splice(S,1),e.deleteBuffer(a[x.id]),delete a[x.id],delete n[x.id]}function m(){for(let M in a)e.deleteBuffer(a[M]);s=[],a={},n={}}return{bind:l,update:h,dispose:m}}var kp=class{constructor(e={}){let{canvas:t=_p(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=n;let p=new Uint32Array(4),_=new Int32Array(4),v=null,g=null,m=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ui,this.toneMapping=dr,this.toneMappingExposure=1;let x=this,S=!1,F=0,E=0,C=null,z=-1,T=null,w=new lt,O=new lt,A=null,U=new Le(0),L=0,X=t.width,q=t.height,ee=1,K=null,he=null,ve=new lt(0,0,X,q),Pe=new lt(0,0,X,q),qe=!1,re=new Es,ge=!1,Ue=!1,Ie=new Ke,Me=new Ke,He=new D,Ze=new lt,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function _e(){return C===null?ee:1}let B=i;function Ae(b,I){return t.getContext(b,I)}try{let b={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${C0}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",se,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),B===null){let I="webgl2";if(B=Ae(I,b),B===null)throw Ae(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let me,Ne,de,Xe,be,De,f,y,P,j,Z,J,pe,$,fe,Re,ne,xe,ze,Oe,Se,Je,$e,mt;function Y(){me=new x3(B),me.init(),Je=new Fp(B,me),Ne=new p3(B,me,e,Je),de=new K_(B,me),Ne.reverseDepthBuffer&&u&&de.buffers.depth.setReversed(!0),Xe=new b3(B),be=new z_,De=new nx(B,me,de,be,Ne,Je,Xe),f=new m3(x),y=new _3(x),P=new Rg(B),$e=new u3(B,P),j=new y3(B,P,Xe,$e),Z=new w3(B,j,P,Xe),ze=new S3(B,Ne,De),Re=new f3(be),J=new k_(x,f,y,me,Ne,$e,Re),pe=new dx(x,be),$=new G_,fe=new Y_(me),xe=new c3(x,f,y,de,Z,d,o),ne=new J_(x,Z,Ne),mt=new px(B,Xe,Ne,de),Oe=new d3(B,me,Xe),Se=new M3(B,me,Xe),Xe.programs=J.programs,x.capabilities=Ne,x.extensions=me,x.properties=be,x.renderLists=$,x.shadowMap=ne,x.state=de,x.info=Xe}Y();let ue=new cx(x,B);this.xr=ue,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let b=me.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=me.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(b){b!==void 0&&(ee=b,this.setSize(X,q,!1))},this.getSize=function(b){return b.set(X,q)},this.setSize=function(b,I,G=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=b,q=I,t.width=Math.floor(b*ee),t.height=Math.floor(I*ee),G===!0&&(t.style.width=b+"px",t.style.height=I+"px"),this.setViewport(0,0,b,I)},this.getDrawingBufferSize=function(b){return b.set(X*ee,q*ee).floor()},this.setDrawingBufferSize=function(b,I,G){X=b,q=I,ee=G,t.width=Math.floor(b*G),t.height=Math.floor(I*G),this.setViewport(0,0,b,I)},this.getCurrentViewport=function(b){return b.copy(w)},this.getViewport=function(b){return b.copy(ve)},this.setViewport=function(b,I,G,W){b.isVector4?ve.set(b.x,b.y,b.z,b.w):ve.set(b,I,G,W),de.viewport(w.copy(ve).multiplyScalar(ee).round())},this.getScissor=function(b){return b.copy(Pe)},this.setScissor=function(b,I,G,W){b.isVector4?Pe.set(b.x,b.y,b.z,b.w):Pe.set(b,I,G,W),de.scissor(O.copy(Pe).multiplyScalar(ee).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(b){de.setScissorTest(qe=b)},this.setOpaqueSort=function(b){K=b},this.setTransparentSort=function(b){he=b},this.getClearColor=function(b){return b.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor.apply(xe,arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha.apply(xe,arguments)},this.clear=function(b=!0,I=!0,G=!0){let W=0;if(b){let k=!1;if(C!==null){let le=C.texture.format;k=le===N0||le===D0||le===Ss}if(k){let le=C.texture.type,ye=le===Ji||le===gr||le===hn||le===ya||le===I0||le===P0,oe=xe.getClearColor(),Te=xe.getClearAlpha(),ke=oe.r,Qe=oe.g,We=oe.b;ye?(p[0]=ke,p[1]=Qe,p[2]=We,p[3]=Te,B.clearBufferuiv(B.COLOR,0,p)):(_[0]=ke,_[1]=Qe,_[2]=We,_[3]=Te,B.clearBufferiv(B.COLOR,0,_))}else W|=B.COLOR_BUFFER_BIT}I&&(W|=B.DEPTH_BUFFER_BIT),G&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",se,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),$.dispose(),fe.dispose(),be.dispose(),f.dispose(),y.dispose(),Z.dispose(),$e.dispose(),mt.dispose(),J.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",_i),ue.removeEventListener("sessionend",yr),Yt.stop()};function ae(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function se(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let b=Xe.autoReset,I=ne.enabled,G=ne.autoUpdate,W=ne.needsUpdate,k=ne.type;Y(),Xe.autoReset=b,ne.enabled=I,ne.autoUpdate=G,ne.needsUpdate=W,ne.type=k}function Ce(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function we(b){let I=b.target;I.removeEventListener("dispose",we),tt(I)}function tt(b){xt(b),be.remove(b)}function xt(b){let I=be.get(b).programs;I!==void 0&&(I.forEach(function(G){J.releaseProgram(G)}),b.isShaderMaterial&&J.releaseShaderCache(b))}this.renderBufferDirect=function(b,I,G,W,k,le){I===null&&(I=je);let ye=k.isMesh&&k.matrixWorld.determinant()<0,oe=H(b,I,G,W,k);de.setMaterial(W,ye);let Te=G.index,ke=1;if(W.wireframe===!0){if(Te=j.getWireframeAttribute(G),Te===void 0)return;ke=2}let Qe=G.drawRange,We=G.attributes.position,nt=Qe.start*ke,ht=(Qe.start+Qe.count)*ke;le!==null&&(nt=Math.max(nt,le.start*ke),ht=Math.min(ht,(le.start+le.count)*ke)),Te!==null?(nt=Math.max(nt,0),ht=Math.min(ht,Te.count)):We!=null&&(nt=Math.max(nt,0),ht=Math.min(ht,We.count));let ct=ht-nt;if(ct<0||ct===1/0)return;$e.setup(k,W,oe,G,Te);let Ut,bt=Oe;if(Te!==null&&(Ut=P.get(Te),bt=Se,bt.setIndex(Ut)),k.isMesh)W.wireframe===!0?(de.setLineWidth(W.wireframeLinewidth*_e()),bt.setMode(B.LINES)):bt.setMode(B.TRIANGLES);else if(k.isLine){let Ve=W.linewidth;Ve===void 0&&(Ve=1),de.setLineWidth(Ve*_e()),k.isLineSegments?bt.setMode(B.LINES):k.isLineLoop?bt.setMode(B.LINE_LOOP):bt.setMode(B.LINE_STRIP)}else k.isPoints?bt.setMode(B.POINTS):k.isSprite&&bt.setMode(B.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)bt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(me.get("WEBGL_multi_draw"))bt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Ve=k._multiDrawStarts,Vr=k._multiDrawCounts,Gr=k._multiDrawCount,Pi=Te?P.get(Te).bytesPerElement:1,Ia=be.get(W).currentProgram.getUniforms();for(let xi=0;xi<Gr;xi++)Ia.setValue(B,"_gl_DrawID",xi),bt.render(Ve[xi]/Pi,Vr[xi])}else if(k.isInstancedMesh)bt.renderInstances(nt,ct,k.count);else if(G.isInstancedBufferGeometry){let Ve=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Vr=Math.min(G.instanceCount,Ve);bt.renderInstances(nt,ct,Vr)}else bt.render(nt,ct)};function gt(b,I,G){b.transparent===!0&&b.side===qi&&b.forceSinglePass===!1?(b.side=ni,b.needsUpdate=!0,La(b,I,G),b.side=fr,b.needsUpdate=!0,La(b,I,G),b.side=qi):La(b,I,G)}this.compile=function(b,I,G=null){G===null&&(G=b),g=fe.get(G),g.init(I),M.push(g),G.traverseVisible(function(k){k.isLight&&k.layers.test(I.layers)&&(g.pushLight(k),k.castShadow&&g.pushShadow(k))}),b!==G&&b.traverseVisible(function(k){k.isLight&&k.layers.test(I.layers)&&(g.pushLight(k),k.castShadow&&g.pushShadow(k))}),g.setupLights();let W=new Set;return b.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let le=k.material;if(le)if(Array.isArray(le))for(let ye=0;ye<le.length;ye++){let oe=le[ye];gt(oe,G,k),W.add(oe)}else gt(le,G,k),W.add(le)}),M.pop(),g=null,W},this.compileAsync=function(b,I,G=null){let W=this.compile(b,I,G);return new Promise(k=>{function le(){if(W.forEach(function(ye){be.get(ye).currentProgram.isReady()&&W.delete(ye)}),W.size===0){k(b);return}setTimeout(le,10)}me.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let ot=null;function wi(b){ot&&ot(b)}function _i(){Yt.stop()}function yr(){Yt.start()}let Yt=new Ip;Yt.setAnimationLoop(wi),typeof self<"u"&&Yt.setContext(self),this.setAnimationLoop=function(b){ot=b,ue.setAnimationLoop(b),b===null?Yt.stop():Yt.start()},ue.addEventListener("sessionstart",_i),ue.addEventListener("sessionend",yr),this.render=function(b,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(I),I=ue.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,I,C),g=fe.get(b,M.length),g.init(I),M.push(g),Me.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),re.setFromProjectionMatrix(Me),Ue=this.localClippingEnabled,ge=Re.init(this.clippingPlanes,Ue),v=$.get(b,m.length),v.init(),m.push(v),ue.enabled===!0&&ue.isPresenting===!0){let le=x.xr.getDepthSensingMesh();le!==null&&wn(le,I,-1/0,x.sortObjects)}wn(b,I,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(K,he),ie=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,ie&&xe.addToRenderList(v,b),this.info.render.frame++,ge===!0&&Re.beginShadows();let G=g.state.shadowsArray;ne.render(G,b,I),ge===!0&&Re.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=v.opaque,k=v.transmissive;if(g.setupLights(),I.isArrayCamera){let le=I.cameras;if(k.length>0)for(let ye=0,oe=le.length;ye<oe;ye++){let Te=le[ye];ks(W,k,b,Te)}ie&&xe.render(b);for(let ye=0,oe=le.length;ye<oe;ye++){let Te=le[ye];Bs(v,b,Te,Te.viewport)}}else k.length>0&&ks(W,k,b,I),ie&&xe.render(b),Bs(v,b,I);C!==null&&(De.updateMultisampleRenderTarget(C),De.updateRenderTargetMipmap(C)),b.isScene===!0&&b.onAfterRender(x,b,I),$e.resetDefaultState(),z=-1,T=null,M.pop(),M.length>0?(g=M[M.length-1],ge===!0&&Re.setGlobalState(x.clippingPlanes,g.state.camera)):g=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function wn(b,I,G,W){if(b.visible===!1)return;if(b.layers.test(I.layers)){if(b.isGroup)G=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(I);else if(b.isLight)g.pushLight(b),b.castShadow&&g.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||re.intersectsSprite(b)){W&&Ze.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Me);let le=Z.update(b),ye=b.material;ye.visible&&v.push(b,le,ye,G,Ze.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||re.intersectsObject(b))){let le=Z.update(b),ye=b.material;if(W&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ze.copy(b.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),Ze.copy(le.boundingSphere.center)),Ze.applyMatrix4(b.matrixWorld).applyMatrix4(Me)),Array.isArray(ye)){let oe=le.groups;for(let Te=0,ke=oe.length;Te<ke;Te++){let Qe=oe[Te],We=ye[Qe.materialIndex];We&&We.visible&&v.push(b,le,We,G,Ze.z,Qe)}}else ye.visible&&v.push(b,le,ye,G,Ze.z,null)}}let k=b.children;for(let le=0,ye=k.length;le<ye;le++)wn(k[le],I,G,W)}function Bs(b,I,G,W){let k=b.opaque,le=b.transmissive,ye=b.transparent;g.setupLightsView(G),ge===!0&&Re.setGlobalState(x.clippingPlanes,G),W&&de.viewport(w.copy(W)),k.length>0&&Ti(k,I,G),le.length>0&&Ti(le,I,G),ye.length>0&&Ti(ye,I,G),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function ks(b,I,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[W.id]===void 0&&(g.state.transmissionRenderTarget[W.id]=new Fi(1,1,{generateMipmaps:!0,type:me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float")?fn:Ji,minFilter:Yi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let k=g.state.transmissionRenderTarget[W.id],le=W.viewport||w;k.setSize(le.z,le.w);let ye=x.getRenderTarget();x.setRenderTarget(k),x.getClearColor(U),L=x.getClearAlpha(),L<1&&x.setClearColor(16777215,.5),x.clear(),ie&&xe.render(G);let oe=x.toneMapping;x.toneMapping=dr;let Te=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),g.setupLightsView(W),ge===!0&&Re.setGlobalState(x.clippingPlanes,W),Ti(b,G,W),De.updateMultisampleRenderTarget(k),De.updateRenderTargetMipmap(k),me.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Qe=0,We=I.length;Qe<We;Qe++){let nt=I[Qe],ht=nt.object,ct=nt.geometry,Ut=nt.material,bt=nt.group;if(Ut.side===qi&&ht.layers.test(W.layers)){let Ve=Ut.side;Ut.side=ni,Ut.needsUpdate=!0,Ra(ht,G,W,ct,Ut,bt),Ut.side=Ve,Ut.needsUpdate=!0,ke=!0}}ke===!0&&(De.updateMultisampleRenderTarget(k),De.updateRenderTargetMipmap(k))}x.setRenderTarget(ye),x.setClearColor(U,L),Te!==void 0&&(W.viewport=Te),x.toneMapping=oe}function Ti(b,I,G){let W=I.isScene===!0?I.overrideMaterial:null;for(let k=0,le=b.length;k<le;k++){let ye=b[k],oe=ye.object,Te=ye.geometry,ke=W===null?ye.material:W,Qe=ye.group;oe.layers.test(G.layers)&&Ra(oe,I,G,Te,ke,Qe)}}function Ra(b,I,G,W,k,le){b.onBeforeRender(x,I,G,W,k,le),b.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),k.onBeforeRender(x,I,G,W,b,le),k.transparent===!0&&k.side===qi&&k.forceSinglePass===!1?(k.side=ni,k.needsUpdate=!0,x.renderBufferDirect(G,I,W,k,b,le),k.side=fr,k.needsUpdate=!0,x.renderBufferDirect(G,I,W,k,b,le),k.side=qi):x.renderBufferDirect(G,I,W,k,b,le),b.onAfterRender(x,I,G,W,k,le)}function La(b,I,G){I.isScene!==!0&&(I=je);let W=be.get(b),k=g.state.lights,le=g.state.shadowsArray,ye=k.state.version,oe=J.getParameters(b,k.state,le,I,G),Te=J.getProgramCacheKey(oe),ke=W.programs;W.environment=b.isMeshStandardMaterial?I.environment:null,W.fog=I.fog,W.envMap=(b.isMeshStandardMaterial?y:f).get(b.envMap||W.environment),W.envMapRotation=W.environment!==null&&b.envMap===null?I.environmentRotation:b.envMapRotation,ke===void 0&&(b.addEventListener("dispose",we),ke=new Map,W.programs=ke);let Qe=ke.get(Te);if(Qe!==void 0){if(W.currentProgram===Qe&&W.lightsStateVersion===ye)return R(b,oe),Qe}else oe.uniforms=J.getUniforms(b),b.onBeforeCompile(oe,x),Qe=J.acquireProgram(oe,Te),ke.set(Te,Qe),W.uniforms=oe.uniforms;let We=W.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(We.clippingPlanes=Re.uniform),R(b,oe),W.needsLights=te(b),W.lightsStateVersion=ye,W.needsLights&&(We.ambientLightColor.value=k.state.ambient,We.lightProbe.value=k.state.probe,We.directionalLights.value=k.state.directional,We.directionalLightShadows.value=k.state.directionalShadow,We.spotLights.value=k.state.spot,We.spotLightShadows.value=k.state.spotShadow,We.rectAreaLights.value=k.state.rectArea,We.ltc_1.value=k.state.rectAreaLTC1,We.ltc_2.value=k.state.rectAreaLTC2,We.pointLights.value=k.state.point,We.pointLightShadows.value=k.state.pointShadow,We.hemisphereLights.value=k.state.hemi,We.directionalShadowMap.value=k.state.directionalShadowMap,We.directionalShadowMatrix.value=k.state.directionalShadowMatrix,We.spotShadowMap.value=k.state.spotShadowMap,We.spotLightMatrix.value=k.state.spotLightMatrix,We.spotLightMap.value=k.state.spotLightMap,We.pointShadowMap.value=k.state.pointShadowMap,We.pointShadowMatrix.value=k.state.pointShadowMatrix),W.currentProgram=Qe,W.uniformsList=null,Qe}function zs(b){if(b.uniformsList===null){let I=b.currentProgram.getUniforms();b.uniformsList=ko.seqWithValue(I.seq,b.uniforms)}return b.uniformsList}function R(b,I){let G=be.get(b);G.outputColorSpace=I.outputColorSpace,G.batching=I.batching,G.batchingColor=I.batchingColor,G.instancing=I.instancing,G.instancingColor=I.instancingColor,G.instancingMorph=I.instancingMorph,G.skinning=I.skinning,G.morphTargets=I.morphTargets,G.morphNormals=I.morphNormals,G.morphColors=I.morphColors,G.morphTargetsCount=I.morphTargetsCount,G.numClippingPlanes=I.numClippingPlanes,G.numIntersection=I.numClipIntersection,G.vertexAlphas=I.vertexAlphas,G.vertexTangents=I.vertexTangents,G.toneMapping=I.toneMapping}function H(b,I,G,W,k){I.isScene!==!0&&(I=je),De.resetTextureUnits();let le=I.fog,ye=W.isMeshStandardMaterial?I.environment:null,oe=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Sa,Te=(W.isMeshStandardMaterial?y:f).get(W.envMap||ye),ke=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Qe=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),We=!!G.morphAttributes.position,nt=!!G.morphAttributes.normal,ht=!!G.morphAttributes.color,ct=dr;W.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ct=x.toneMapping);let Ut=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,bt=Ut!==void 0?Ut.length:0,Ve=be.get(W),Vr=g.state.lights;if(ge===!0&&(Ue===!0||b!==T)){let li=b===T&&W.id===z;Re.setState(W,b,li)}let Gr=!1;W.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==Vr.state.version||Ve.outputColorSpace!==oe||k.isBatchedMesh&&Ve.batching===!1||!k.isBatchedMesh&&Ve.batching===!0||k.isBatchedMesh&&Ve.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ve.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ve.instancing===!1||!k.isInstancedMesh&&Ve.instancing===!0||k.isSkinnedMesh&&Ve.skinning===!1||!k.isSkinnedMesh&&Ve.skinning===!0||k.isInstancedMesh&&Ve.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ve.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ve.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ve.instancingMorph===!1&&k.morphTexture!==null||Ve.envMap!==Te||W.fog===!0&&Ve.fog!==le||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==Re.numPlanes||Ve.numIntersection!==Re.numIntersection)||Ve.vertexAlphas!==ke||Ve.vertexTangents!==Qe||Ve.morphTargets!==We||Ve.morphNormals!==nt||Ve.morphColors!==ht||Ve.toneMapping!==ct||Ve.morphTargetsCount!==bt)&&(Gr=!0):(Gr=!0,Ve.__version=W.version);let Pi=Ve.currentProgram;Gr===!0&&(Pi=La(W,I,k));let Ia=!1,xi=!1,Tn=!1,Mt=Pi.getUniforms(),Hi=Ve.uniforms;if(de.useProgram(Pi.program)&&(Ia=!0,xi=!0,Tn=!0),W.id!==z&&(z=W.id,xi=!0),Ia||T!==b){de.buffers.depth.getReversed()?(Ie.copy(b.projectionMatrix),eg(Ie),tg(Ie),Mt.setValue(B,"projectionMatrix",Ie)):Mt.setValue(B,"projectionMatrix",b.projectionMatrix),Mt.setValue(B,"viewMatrix",b.matrixWorldInverse);let li=Mt.map.cameraPosition;li!==void 0&&li.setValue(B,He.setFromMatrixPosition(b.matrixWorld)),Ne.logarithmicDepthBuffer&&Mt.setValue(B,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Mt.setValue(B,"isOrthographic",b.isOrthographicCamera===!0),T!==b&&(T=b,xi=!0,Tn=!0)}if(k.isSkinnedMesh){Mt.setOptional(B,k,"bindMatrix"),Mt.setOptional(B,k,"bindMatrixInverse");let li=k.skeleton;li&&(li.boneTexture===null&&li.computeBoneTexture(),Mt.setValue(B,"boneTexture",li.boneTexture,De))}k.isBatchedMesh&&(Mt.setOptional(B,k,"batchingTexture"),Mt.setValue(B,"batchingTexture",k._matricesTexture,De),Mt.setOptional(B,k,"batchingIdTexture"),Mt.setValue(B,"batchingIdTexture",k._indirectTexture,De),Mt.setOptional(B,k,"batchingColorTexture"),k._colorsTexture!==null&&Mt.setValue(B,"batchingColorTexture",k._colorsTexture,De));let En=G.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&ze.update(k,G,Pi),(xi||Ve.receiveShadow!==k.receiveShadow)&&(Ve.receiveShadow=k.receiveShadow,Mt.setValue(B,"receiveShadow",k.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Hi.envMap.value=Te,Hi.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&I.environment!==null&&(Hi.envMapIntensity.value=I.environmentIntensity),xi&&(Mt.setValue(B,"toneMappingExposure",x.toneMappingExposure),Ve.needsLights&&V(Hi,Tn),le&&W.fog===!0&&pe.refreshFogUniforms(Hi,le),pe.refreshMaterialUniforms(Hi,W,ee,q,g.state.transmissionRenderTarget[b.id]),ko.upload(B,zs(Ve),Hi,De)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ko.upload(B,zs(Ve),Hi,De),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Mt.setValue(B,"center",k.center),Mt.setValue(B,"modelViewMatrix",k.modelViewMatrix),Mt.setValue(B,"normalMatrix",k.normalMatrix),Mt.setValue(B,"modelMatrix",k.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let li=W.uniformsGroups;for(let An=0,Mr=li.length;An<Mr;An++){let pc=li[An];mt.update(pc,Pi),mt.bind(pc,Pi)}}return Pi}function V(b,I){b.ambientLightColor.needsUpdate=I,b.lightProbe.needsUpdate=I,b.directionalLights.needsUpdate=I,b.directionalLightShadows.needsUpdate=I,b.pointLights.needsUpdate=I,b.pointLightShadows.needsUpdate=I,b.spotLights.needsUpdate=I,b.spotLightShadows.needsUpdate=I,b.rectAreaLights.needsUpdate=I,b.hemisphereLights.needsUpdate=I}function te(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(b,I,G){be.get(b.texture).__webglTexture=I,be.get(b.depthTexture).__webglTexture=G;let W=be.get(b);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||me.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,I){let G=be.get(b);G.__webglFramebuffer=I,G.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(b,I=0,G=0){C=b,F=I,E=G;let W=!0,k=null,le=!1,ye=!1;if(b){let oe=be.get(b);if(oe.__useDefaultFramebuffer!==void 0)de.bindFramebuffer(B.FRAMEBUFFER,null),W=!1;else if(oe.__webglFramebuffer===void 0)De.setupRenderTarget(b);else if(oe.__hasExternalTextures)De.rebindTextures(b,be.get(b.texture).__webglTexture,be.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Qe=b.depthTexture;if(oe.__boundDepthTexture!==Qe){if(Qe!==null&&be.has(Qe)&&(b.width!==Qe.image.width||b.height!==Qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(b)}}let Te=b.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(ye=!0);let ke=be.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(ke[I])?k=ke[I][G]:k=ke[I],le=!0):b.samples>0&&De.useMultisampledRTT(b)===!1?k=be.get(b).__webglMultisampledFramebuffer:Array.isArray(ke)?k=ke[G]:k=ke,w.copy(b.viewport),O.copy(b.scissor),A=b.scissorTest}else w.copy(ve).multiplyScalar(ee).floor(),O.copy(Pe).multiplyScalar(ee).floor(),A=qe;if(de.bindFramebuffer(B.FRAMEBUFFER,k)&&W&&de.drawBuffers(b,k),de.viewport(w),de.scissor(O),de.setScissorTest(A),le){let oe=be.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+I,oe.__webglTexture,G)}else if(ye){let oe=be.get(b.texture),Te=I||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,oe.__webglTexture,G||0,Te)}z=-1},this.readRenderTargetPixels=function(b,I,G,W,k,le,ye){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let oe=be.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ye!==void 0&&(oe=oe[ye]),oe){de.bindFramebuffer(B.FRAMEBUFFER,oe);try{let Te=b.texture,ke=Te.format,Qe=Te.type;if(!Ne.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=b.width-W&&G>=0&&G<=b.height-k&&B.readPixels(I,G,W,k,Je.convert(ke),Je.convert(Qe),le)}finally{let Te=C!==null?be.get(C).__webglFramebuffer:null;de.bindFramebuffer(B.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(b,I,G,W,k,le,ye){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let oe=be.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ye!==void 0&&(oe=oe[ye]),oe){let Te=b.texture,ke=Te.format,Qe=Te.type;if(!Ne.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=b.width-W&&G>=0&&G<=b.height-k){de.bindFramebuffer(B.FRAMEBUFFER,oe);let We=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,We),B.bufferData(B.PIXEL_PACK_BUFFER,le.byteLength,B.STREAM_READ),B.readPixels(I,G,W,k,Je.convert(ke),Je.convert(Qe),0);let nt=C!==null?be.get(C).__webglFramebuffer:null;de.bindFramebuffer(B.FRAMEBUFFER,nt);let ht=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Km(B,ht,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,We),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,le),B.deleteBuffer(We),B.deleteSync(ht),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,I=null,G=0){b.isTexture!==!0&&(Xn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,b=arguments[1]);let W=Math.pow(2,-G),k=Math.floor(b.image.width*W),le=Math.floor(b.image.height*W),ye=I!==null?I.x:0,oe=I!==null?I.y:0;De.setTexture2D(b,0),B.copyTexSubImage2D(B.TEXTURE_2D,G,0,0,ye,oe,k,le),de.unbindTexture()},this.copyTextureToTexture=function(b,I,G=null,W=null,k=0){b.isTexture!==!0&&(Xn("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,b=arguments[1],I=arguments[2],k=arguments[3]||0,G=null);let le,ye,oe,Te,ke,Qe,We,nt,ht,ct=b.isCompressedTexture?b.mipmaps[k]:b.image;G!==null?(le=G.max.x-G.min.x,ye=G.max.y-G.min.y,oe=G.isBox3?G.max.z-G.min.z:1,Te=G.min.x,ke=G.min.y,Qe=G.isBox3?G.min.z:0):(le=ct.width,ye=ct.height,oe=ct.depth||1,Te=0,ke=0,Qe=0),W!==null?(We=W.x,nt=W.y,ht=W.z):(We=0,nt=0,ht=0);let Ut=Je.convert(I.format),bt=Je.convert(I.type),Ve;I.isData3DTexture?(De.setTexture3D(I,0),Ve=B.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(De.setTexture2DArray(I,0),Ve=B.TEXTURE_2D_ARRAY):(De.setTexture2D(I,0),Ve=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,I.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,I.unpackAlignment);let Vr=B.getParameter(B.UNPACK_ROW_LENGTH),Gr=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Pi=B.getParameter(B.UNPACK_SKIP_PIXELS),Ia=B.getParameter(B.UNPACK_SKIP_ROWS),xi=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,ct.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ct.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Te),B.pixelStorei(B.UNPACK_SKIP_ROWS,ke),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Qe);let Tn=b.isDataArrayTexture||b.isData3DTexture,Mt=I.isDataArrayTexture||I.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){let Hi=be.get(b),En=be.get(I),li=be.get(Hi.__renderTarget),An=be.get(En.__renderTarget);de.bindFramebuffer(B.READ_FRAMEBUFFER,li.__webglFramebuffer),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,An.__webglFramebuffer);for(let Mr=0;Mr<oe;Mr++)Tn&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,be.get(b).__webglTexture,k,Qe+Mr),b.isDepthTexture?(Mt&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,be.get(I).__webglTexture,k,ht+Mr),B.blitFramebuffer(Te,ke,le,ye,We,nt,le,ye,B.DEPTH_BUFFER_BIT,B.NEAREST)):Mt?B.copyTexSubImage3D(Ve,k,We,nt,ht+Mr,Te,ke,le,ye):B.copyTexSubImage2D(Ve,k,We,nt,ht+Mr,Te,ke,le,ye);de.bindFramebuffer(B.READ_FRAMEBUFFER,null),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Mt?b.isDataTexture||b.isData3DTexture?B.texSubImage3D(Ve,k,We,nt,ht,le,ye,oe,Ut,bt,ct.data):I.isCompressedArrayTexture?B.compressedTexSubImage3D(Ve,k,We,nt,ht,le,ye,oe,Ut,ct.data):B.texSubImage3D(Ve,k,We,nt,ht,le,ye,oe,Ut,bt,ct):b.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,k,We,nt,le,ye,Ut,bt,ct.data):b.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,k,We,nt,ct.width,ct.height,Ut,ct.data):B.texSubImage2D(B.TEXTURE_2D,k,We,nt,le,ye,Ut,bt,ct);B.pixelStorei(B.UNPACK_ROW_LENGTH,Vr),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Gr),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Pi),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ia),B.pixelStorei(B.UNPACK_SKIP_IMAGES,xi),k===0&&I.generateMipmaps&&B.generateMipmap(Ve),de.unbindTexture()},this.copyTextureToTexture3D=function(b,I,G=null,W=null,k=0){return b.isTexture!==!0&&(Xn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,b=arguments[2],I=arguments[3],k=arguments[4]||0),Xn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,I,G,W,k)},this.initRenderTarget=function(b){be.get(b).__webglFramebuffer===void 0&&De.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?De.setTextureCube(b,0):b.isData3DTexture?De.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?De.setTexture2DArray(b,0):De.setTexture2D(b,0),de.unbindTexture()},this.resetState=function(){F=0,E=0,C=null,de.reset(),$e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}},zp=class Vp{constructor(t,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new Le(t),this.density=i}clone(){return new Vp(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Gp=class Hp{constructor(t,i=1,r=1e3){this.isFog=!0,this.name="",this.color=new Le(t),this.near=i,this.far=r}clone(){return new Hp(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ph=class extends dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},V0=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=hs,this.updateRanges=[],this.version=0,this.uuid=bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ti=new D,ds=class Wp{constructor(t,i,r,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=r,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,r=this.data.count;i<r;i++)ti.fromBufferAttribute(this,i),ti.applyMatrix4(t),this.setXYZ(i,ti.x,ti.y,ti.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)ti.fromBufferAttribute(this,i),ti.applyNormalMatrix(t),this.setXYZ(i,ti.x,ti.y,ti.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)ti.fromBufferAttribute(this,i),ti.transformDirection(t),this.setXYZ(i,ti.x,ti.y,ti.z);return this}getComponent(t,i){let r=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(r=ri(r,this.array)),r}setComponent(t,i,r){return this.normalized&&(r=et(r,this.array)),this.data.array[t*this.data.stride+this.offset+i]=r,this}setX(t,i){return this.normalized&&(i=et(i,this.array)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=et(i,this.array)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=et(i,this.array)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=et(i,this.array)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=ri(i,this.array)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=ri(i,this.array)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=ri(i,this.array)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=ri(i,this.array)),i}setXY(t,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(i=et(i,this.array),r=et(r,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this}setXYZ(t,i,r,a){return t=t*this.data.stride+this.offset,this.normalized&&(i=et(i,this.array),r=et(r,this.array),a=et(a,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this}setXYZW(t,i,r,a,n){return t=t*this.data.stride+this.offset,this.normalized&&(i=et(i,this.array),r=et(r,this.array),a=et(a,this.array),n=et(n,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this.data.array[t+3]=n,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return new ft(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Wp(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Uh=class extends Kt{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Za,On=new D,Qa=new D,Ja=new D,$a=new ce,Fn=new ce,Xp=new Ke,co=new D,Bn=new D,uo=new D,Lu=new ce,Pl=new ce,Iu=new ce,jp=class extends dt{constructor(e=new Uh){if(super(),this.isSprite=!0,this.type="Sprite",Za===void 0){Za=new at;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new V0(t,5);Za.setIndex([0,1,2,0,2,3]),Za.setAttribute("position",new ds(i,3,0,!1)),Za.setAttribute("uv",new ds(i,2,3,!1))}this.geometry=Za,this.material=e,this.center=new ce(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qa.setFromMatrixScale(this.matrixWorld),Xp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ja.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qa.multiplyScalar(-Ja.z);let i=this.material.rotation,r,a;i!==0&&(a=Math.cos(i),r=Math.sin(i));let n=this.center;po(co.set(-.5,-.5,0),Ja,n,Qa,r,a),po(Bn.set(.5,-.5,0),Ja,n,Qa,r,a),po(uo.set(.5,.5,0),Ja,n,Qa,r,a),Lu.set(0,0),Pl.set(1,0),Iu.set(1,1);let s=e.ray.intersectTriangle(co,Bn,uo,!1,On);if(s===null&&(po(Bn.set(-.5,.5,0),Ja,n,Qa,r,a),Pl.set(0,1),s=e.ray.intersectTriangle(co,uo,Bn,!1,On),s===null))return;let o=e.ray.origin.distanceTo(On);o<e.near||o>e.far||t.push({distance:o,point:On.clone(),uv:Pr.getInterpolation(On,co,Bn,uo,Lu,Pl,Iu,new ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function po(e,t,i,r,a,n){$a.subVectors(e,i).addScalar(.5).multiply(r),a!==void 0?(Fn.x=n*$a.x-a*$a.y,Fn.y=a*$a.x+n*$a.y):Fn.copy($a),e.copy(t),e.x+=Fn.x,e.y+=Fn.y,e.applyMatrix4(Xp)}var fo=new D,Pu=new D,qp=class extends dt{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let i=0,r=t.length;i<r;i++){let a=t[i];this.addLevel(a.object.clone(),a.distance,a.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,i=0){t=Math.abs(t);let r=this.levels,a;for(a=0;a<r.length&&!(t<r[a].distance);a++);return r.splice(a,0,{distance:t,hysteresis:i,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let i=0;i<t.length;i++)if(t[i].distance===e){let r=t.splice(i,1);return this.remove(r[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let i,r;for(i=1,r=t.length;i<r;i++){let a=t[i].distance;if(t[i].object.visible&&(a-=a*t[i].hysteresis),e<a)break}return t[i-1].object}return null}raycast(e,t){if(this.levels.length>0){fo.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo(fo);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){fo.setFromMatrixPosition(e.matrixWorld),Pu.setFromMatrixPosition(this.matrixWorld);let i=fo.distanceTo(Pu)/e.zoom;t[0].object.visible=!0;let r,a;for(r=1,a=t.length;r<a;r++){let n=t[r].distance;if(t[r].object.visible&&(n-=n*t[r].hysteresis),i>=n)t[r-1].object.visible=!1,t[r].object.visible=!0;else break}for(this._currentLevel=r-1;r<a;r++)t[r].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let i=this.levels;for(let r=0,a=i.length;r<a;r++){let n=i[r];t.object.levels.push({object:n.object.uuid,distance:n.distance,hysteresis:n.hysteresis})}return t}},Uu=new D,Du=new lt,Nu=new lt,fx=new D,Ou=new Ke,mo=new D,Ul=new $t,Fu=new Ke,Dl=new mn,Yp=class extends Pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Jl,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new si),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,mo),this.boundingBox.expandByPoint(mo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new $t),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,mo),this.boundingSphere.expandByPoint(mo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ul.copy(this.boundingSphere),Ul.applyMatrix4(r),e.ray.intersectsSphere(Ul)!==!1&&(Fu.copy(r).invert(),Dl.copy(e.ray).applyMatrix4(Fu),!(this.boundingBox!==null&&Dl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Dl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Jl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===tp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;Du.fromBufferAttribute(r.attributes.skinIndex,e),Nu.fromBufferAttribute(r.attributes.skinWeight,e),Uu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){let n=Nu.getComponent(a);if(n!==0){let s=Du.getComponent(a);Ou.multiplyMatrices(i.bones[s].matrixWorld,i.boneInverses[s]),t.addScaledVector(fx.copy(Uu).applyMatrix4(Ou),n)}}return t.applyMatrix4(this.bindMatrixInverse)}},Dh=class extends dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Qi=class extends Wt{constructor(e=null,t=1,i=1,r,a,n,s,o,l=qt,h=qt,c,u){super(null,n,s,o,l,h,r,a,c,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Bu=new Ke,mx=new Ke,Zp=class Qp{constructor(t=[],i=[]){this.uuid=bi(),this.bones=t.slice(0),this.boneInverses=i,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,i=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),i.length===0)this.calculateInverses();else if(t.length!==i.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let r=0,a=this.bones.length;r<a;r++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,i=this.bones.length;t<i;t++){let r=new Ke;this.bones[t]&&r.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(r)}}pose(){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];r&&r.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];r&&(r.parent&&r.parent.isBone?(r.matrix.copy(r.parent.matrixWorld).invert(),r.matrix.multiply(r.matrixWorld)):r.matrix.copy(r.matrixWorld),r.matrix.decompose(r.position,r.quaternion,r.scale))}}update(){let t=this.bones,i=this.boneInverses,r=this.boneMatrices,a=this.boneTexture;for(let n=0,s=t.length;n<s;n++){let o=t[n]?t[n].matrixWorld:mx;Bu.multiplyMatrices(o,i[n]),Bu.toArray(r,n*16)}a!==null&&(a.needsUpdate=!0)}clone(){return new Qp(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let i=new Float32Array(t*t*4);i.set(this.boneMatrices);let r=new Qi(i,t,t,ai,di);return r.needsUpdate=!0,this.boneMatrices=i,this.boneTexture=r,this}getBoneByName(t){for(let i=0,r=this.bones.length;i<r;i++){let a=this.bones[i];if(a.name===t)return a}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,i){this.uuid=t.uuid;for(let r=0,a=t.bones.length;r<a;r++){let n=t.bones[r],s=i[n];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",n),s=new Dh),this.bones.push(s),this.boneInverses.push(new Ke().fromArray(t.boneInverses[r]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let i=this.bones,r=this.boneInverses;for(let a=0,n=i.length;a<n;a++){let s=i[a];t.bones.push(s.uuid);let o=r[a];t.boneInverses.push(o.toArray())}return t}},dn=class extends ft{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ka=new Ke,ku=new Ke,go=[],zu=new si,gx=new Ke,kn=new Pt,zn=new $t,Nh=class extends Pt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new dn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,gx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ka),zu.copy(e.boundingBox).applyMatrix4(Ka),this.boundingBox.union(zu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $t),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ka),zn.copy(e.boundingSphere).applyMatrix4(Ka),this.boundingSphere.union(zn)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,n=e*a+1;for(let s=0;s<i.length;s++)i[s]=r[n+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(kn.geometry=this.geometry,kn.material=this.material,kn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zn.copy(this.boundingSphere),zn.applyMatrix4(i),e.ray.intersectsSphere(zn)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Ka),ku.multiplyMatrices(i,Ka),kn.matrixWorld=ku,kn.raycast(e,go);for(let n=0,s=go.length;n<s;n++){let o=go[n];o.instanceId=a,o.object=this,t.push(o)}go.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new dn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Qi(new Float32Array(r*this.count),r,this.count,U0,di));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<i.length;l++)n+=i[l];let s=this.geometry.morphTargetsRelative?1:1-n,o=r*e;a[o]=s,a.set(i,o+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};function Nl(e,t){return e-t}function vx(e,t){return e.z-t.z}function _x(e,t){return t.z-e.z}var xx=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,n=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let s=a[this.index];n.push(s),this.index++,s.start=e,s.count=t,s.z=i,s.index=r}reset(){this.list.length=0,this.index=0}},hi=new Ke,yx=new Le(1,1,1),Ol=new Es,vo=new si,Kr=new $t,Vn=new D,Vu=new D,Mx=new D,Fl=new xx,Jt=new Pt,_o=[];function bx(e,t,i=0){let r=t.itemSize;if(e.isInterleavedBufferAttribute||e.array.constructor!==t.array.constructor){let a=e.count;for(let n=0;n<a;n++)for(let s=0;s<r;s++)t.setComponent(n+i,s,e.getComponent(n,s))}else t.array.set(e.array,i*r);t.needsUpdate=!0}function ea(e,t){if(e.constructor!==t.constructor){let i=Math.min(e.length,t.length);for(let r=0;r<i;r++)t[r]=e[r]}else{let i=Math.min(e.length,t.length);t.set(new e.constructor(e.buffer,0,i))}}var Jp=class extends Pt{get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}constructor(e,t,i=t*2,r){super(new at,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),i=new Qi(t,e,e,ai,di);this._matricesTexture=i}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),i=new Qi(t,e,e,Ss,gr);this._indirectTexture=i}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),i=new Qi(t,e,e,ai,di);i.colorSpace=st.workingColorSpace,this._colorsTexture=i}_initializeGeometry(e){let t=this.geometry,i=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let a in e.attributes){let n=e.getAttribute(a),{array:s,itemSize:o,normalized:l}=n,h=new s.constructor(i*o),c=new ft(h,o,l);t.setAttribute(a,c)}if(e.getIndex()!==null){let a=i>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new ft(a,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('BatchedMesh: All geometries must consistently have "index".');for(let i in t.attributes){if(!e.hasAttribute(i))throw new Error(`BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let r=e.getAttribute(i),a=t.getAttribute(i);if(r.itemSize!==a.itemSize||r.normalized!==a.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let a=t[i].geometryIndex;this.getMatrixAt(i,hi),this.getBoundingBoxAt(a,vo).applyMatrix4(hi),e.union(vo)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $t);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let a=t[i].geometryIndex;this.getMatrixAt(i,hi),this.getBoundingSphereAt(a,Kr).applyMatrix4(hi),e.union(Kr)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("BatchedMesh: Maximum item count reached.");let t={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Nl),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=t):(i=this._instanceInfo.length,this._instanceInfo.push(t));let r=this._matricesTexture;hi.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(yx.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,i=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},a=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let n=e.getIndex();if(n!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=i===-1?n.count:i),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");let s;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Nl),s=this._availableGeometryIds.shift(),a[s]=r):(s=this._geometryCount,this._geometryCount++,a.push(r)),this.setGeometryAt(s,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,s}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let i=this.geometry,r=i.getIndex()!==null,a=i.getIndex(),n=t.getIndex(),s=this._geometryInfo[e];if(r&&n.count>s.reservedIndexCount||t.attributes.position.count>s.reservedVertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");let o=s.vertexStart,l=s.reservedVertexCount;s.vertexCount=t.getAttribute("position").count;for(let h in i.attributes){let c=t.getAttribute(h),u=i.getAttribute(h);bx(c,u,o);let d=c.itemSize;for(let p=c.count,_=l;p<_;p++){let v=o+p;for(let g=0;g<d;g++)u.setComponent(v,g,0)}u.needsUpdate=!0,u.addUpdateRange(o*d,l*d)}if(r){let h=s.indexStart,c=s.reservedIndexCount;s.indexCount=t.getIndex().count;for(let u=0;u<n.count;u++)a.setX(h+u,o+n.getX(u));for(let u=n.count,d=c;u<d;u++)a.setX(h+u,o);a.needsUpdate=!0,a.addUpdateRange(h,s.reservedIndexCount)}return s.start=r?s.indexStart:s.vertexStart,s.count=r?s.indexCount:s.vertexCount,s.boundingBox=null,t.boundingBox!==null&&(s.boundingBox=t.boundingBox.clone()),s.boundingSphere=null,t.boundingSphere!==null&&(s.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let i=this._instanceInfo;for(let r=0,a=i.length;r<a;r++)i[r].geometryIndex===e&&this.deleteInstance(r);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){let t=this._instanceInfo;return e>=t.length||t[e].active===!1?this:(t[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this)}optimize(){let e=0,t=0,i=this._geometryInfo,r=i.map((n,s)=>s).sort((n,s)=>i[n].vertexStart-i[s].vertexStart),a=this.geometry;for(let n=0,s=i.length;n<s;n++){let o=r[n],l=i[o];if(l.active!==!1){if(a.index!==null){if(l.indexStart!==t){let{indexStart:h,vertexStart:c,reservedIndexCount:u}=l,d=a.index,p=d.array,_=e-c;for(let v=h;v<h+u;v++)p[v]=p[v]+_;d.array.copyWithin(t,h,h+u),d.addUpdateRange(t,u),l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){let{vertexStart:h,reservedVertexCount:c}=l,u=a.attributes;for(let d in u){let p=u[d],{array:_,itemSize:v}=p;_.copyWithin(e*v,h*v,(h+c)*v),p.addUpdateRange(e*v,c*v)}l.vertexStart=e}e+=l.reservedVertexCount,l.start=a.index?l.indexStart:l.vertexStart,this._nextIndexStart=a.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let a=new si,n=i.index,s=i.attributes.position;for(let o=r.start,l=r.start+r.count;o<l;o++){let h=o;n&&(h=n.getX(h)),a.expandByPoint(Vn.fromBufferAttribute(s,h))}r.boundingBox=a}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let a=new $t;this.getBoundingBoxAt(e,vo),vo.getCenter(a.center);let n=i.index,s=i.attributes.position,o=0;for(let l=r.start,h=r.start+r.count;l<h;l++){let c=l;n&&(c=n.getX(c)),Vn.fromBufferAttribute(s,c),o=Math.max(o,a.center.distanceToSquared(Vn))}a.radius=Math.sqrt(o),r.boundingSphere=a}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){let i=this._instanceInfo,r=this._matricesTexture,a=this._matricesTexture.image.data;return e>=i.length||i[e].active===!1?this:(t.toArray(a,e*16),r.needsUpdate=!0,this)}getMatrixAt(e,t){let i=this._instanceInfo,r=this._matricesTexture.image.data;return e>=i.length||i[e].active===!1?null:t.fromArray(r,e*16)}setColorAt(e,t){this._colorsTexture===null&&this._initColorsTexture();let i=this._colorsTexture,r=this._colorsTexture.image.data,a=this._instanceInfo;return e>=a.length||a[e].active===!1?this:(t.toArray(r,e*4),i.needsUpdate=!0,this)}getColorAt(e,t){let i=this._colorsTexture.image.data,r=this._instanceInfo;return e>=r.length||r[e].active===!1?null:t.fromArray(i,e*4)}setVisibleAt(e,t){let i=this._instanceInfo;return e>=i.length||i[e].active===!1||i[e].visible===t?this:(i[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){let t=this._instanceInfo;return e>=t.length||t[e].active===!1?!1:t[e].visible}setGeometryIdAt(e,t){let i=this._instanceInfo,r=this._geometryInfo;return e>=i.length||i[e].active===!1||t>=r.length||r[t].active===!1?null:(i[e].geometryIndex=t,this)}getGeometryIdAt(e){let t=this._instanceInfo;return e>=t.length||t[e].active===!1?-1:t[e].geometryIndex}getGeometryRangeAt(e,t={}){if(e<0||e>=this._geometryCount)return null;let i=this._geometryInfo[e];return t.vertexStart=i.vertexStart,t.vertexCount=i.vertexCount,t.reservedVertexCount=i.reservedVertexCount,t.indexStart=i.indexStart,t.indexCount=i.indexCount,t.reservedIndexCount=i.reservedIndexCount,t.start=i.start,t.count=i.count,t}setInstanceCount(e){let t=this._availableInstanceIds,i=this._instanceInfo;for(t.sort(Nl);t[t.length-1]===i.length;)i.pop(),t.pop();if(e<i.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),a=new Int32Array(e);ea(this._multiDrawCounts,r),ea(this._multiDrawStarts,a),this._multiDrawCounts=r,this._multiDrawStarts=a,this._maxInstanceCount=e;let n=this._indirectTexture,s=this._matricesTexture,o=this._colorsTexture;n.dispose(),this._initIndirectTexture(),ea(n.image.data,this._indirectTexture.image.data),s.dispose(),this._initMatricesTexture(),ea(s.image.data,this._matricesTexture.image.data),o&&(o.dispose(),this._initColorsTexture(),ea(o.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let i=[...this._geometryInfo].filter(n=>n.active);if(Math.max(...i.map(n=>n.vertexStart+n.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(n=>n.indexStart+n.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new at,this._initializeGeometry(r));let a=this.geometry;r.index&&ea(r.index.array,a.index.array);for(let n in r.attributes)ea(r.attributes[n].array,a.attributes[n].array)}raycast(e,t){let i=this._instanceInfo,r=this._geometryInfo,a=this.matrixWorld,n=this.geometry;Jt.material=this.material,Jt.geometry.index=n.index,Jt.geometry.attributes=n.attributes,Jt.geometry.boundingBox===null&&(Jt.geometry.boundingBox=new si),Jt.geometry.boundingSphere===null&&(Jt.geometry.boundingSphere=new $t);for(let s=0,o=i.length;s<o;s++){if(!i[s].visible||!i[s].active)continue;let l=i[s].geometryIndex,h=r[l];Jt.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(s,Jt.matrixWorld).premultiply(a),this.getBoundingBoxAt(l,Jt.geometry.boundingBox),this.getBoundingSphereAt(l,Jt.geometry.boundingSphere),Jt.raycast(e,_o);for(let c=0,u=_o.length;c<u;c++){let d=_o[c];d.object=this,d.batchId=s,t.push(d)}_o.length=0}Jt.material=null,Jt.geometry.index=null,Jt.geometry.attributes={},Jt.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._geometryCount=e._geometryCount,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this}onBeforeRender(e,t,i,r,a){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let n=r.getIndex(),s=n===null?1:n.array.BYTES_PER_ELEMENT,o=this._instanceInfo,l=this._multiDrawStarts,h=this._multiDrawCounts,c=this._geometryInfo,u=this.perObjectFrustumCulled,d=this._indirectTexture,p=d.image.data;u&&(hi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(this.matrixWorld),Ol.setFromProjectionMatrix(hi,e.coordinateSystem));let _=0;if(this.sortObjects){hi.copy(this.matrixWorld).invert(),Vn.setFromMatrixPosition(i.matrixWorld).applyMatrix4(hi),Vu.set(0,0,-1).transformDirection(i.matrixWorld).transformDirection(hi);for(let m=0,M=o.length;m<M;m++)if(o[m].visible&&o[m].active){let x=o[m].geometryIndex;this.getMatrixAt(m,hi),this.getBoundingSphereAt(x,Kr).applyMatrix4(hi);let S=!1;if(u&&(S=!Ol.intersectsSphere(Kr)),!S){let F=c[x],E=Mx.subVectors(Kr.center,Vn).dot(Vu);Fl.push(F.start,F.count,E,m)}}let v=Fl.list,g=this.customSort;g===null?v.sort(a.transparent?_x:vx):g.call(this,v,i);for(let m=0,M=v.length;m<M;m++){let x=v[m];l[_]=x.start*s,h[_]=x.count,p[_]=x.index,_++}Fl.reset()}else for(let v=0,g=o.length;v<g;v++)if(o[v].visible&&o[v].active){let m=o[v].geometryIndex,M=!1;if(u&&(this.getMatrixAt(v,hi),this.getBoundingSphereAt(m,Kr).applyMatrix4(hi),M=!Ol.intersectsSphere(Kr)),!M){let x=c[m];l[_]=x.start*s,h[_]=x.count,p[_]=v,_++}}d.needsUpdate=!0,this._multiDrawCount=_,this._visibilityChanged=!1}onBeforeShadow(e,t,i,r,a,n){this.onBeforeRender(e,null,r,a,n)}},oi=class extends Kt{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},b0=new D,S0=new D,Gu=new Ke,Gn=new mn,xo=new $t,Bl=new D,Hu=new D,Or=class extends dt{constructor(e=new at,t=new oi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)b0.fromBufferAttribute(t,r-1),S0.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=b0.distanceTo(S0);e.setAttribute("lineDistance",new Fe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xo.copy(i.boundingSphere),xo.applyMatrix4(r),xo.radius+=a,e.ray.intersectsSphere(xo)===!1)return;Gu.copy(r).invert(),Gn.copy(e.ray).applyMatrix4(Gu);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=this.isLineSegments?2:1,h=i.index,c=i.attributes.position;if(h!==null){let u=Math.max(0,n.start),d=Math.min(h.count,n.start+n.count);for(let p=u,_=d-1;p<_;p+=l){let v=h.getX(p),g=h.getX(p+1),m=yo(this,e,Gn,o,v,g);m&&t.push(m)}if(this.isLineLoop){let p=h.getX(d-1),_=h.getX(u),v=yo(this,e,Gn,o,p,_);v&&t.push(v)}}else{let u=Math.max(0,n.start),d=Math.min(c.count,n.start+n.count);for(let p=u,_=d-1;p<_;p+=l){let v=yo(this,e,Gn,o,p,p+1);v&&t.push(v)}if(this.isLineLoop){let p=yo(this,e,Gn,o,d-1,u);p&&t.push(p)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function yo(e,t,i,r,a,n){let s=e.geometry.attributes.position;if(b0.fromBufferAttribute(s,a),S0.fromBufferAttribute(s,n),i.distanceSqToSegment(b0,S0,Bl,Hu)>r)return;Bl.applyMatrix4(e.matrixWorld);let o=t.ray.origin.distanceTo(Bl);if(!(o<t.near||o>t.far))return{distance:o,point:Hu.clone().applyMatrix4(e.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:e}}var Wu=new D,Xu=new D,Ki=class extends Or{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)Wu.fromBufferAttribute(t,r),Xu.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Wu.distanceTo(Xu);e.setAttribute("lineDistance",new Fe(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},$p=class extends Or{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Oh=class extends Kt{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ju=new Ke,ah=new mn,Mo=new $t,bo=new D,Kp=class extends dt{constructor(e=new at,t=new Oh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Mo.copy(i.boundingSphere),Mo.applyMatrix4(r),Mo.radius+=a,e.ray.intersectsSphere(Mo)===!1)return;ju.copy(r).invert(),ah.copy(e.ray).applyMatrix4(ju);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=i.index,h=i.attributes.position;if(l!==null){let c=Math.max(0,n.start),u=Math.min(l.count,n.start+n.count);for(let d=c,p=u;d<p;d++){let _=l.getX(d);bo.fromBufferAttribute(h,_),qu(bo,_,o,r,e,t,this)}}else{let c=Math.max(0,n.start),u=Math.min(h.count,n.start+n.count);for(let d=c,p=u;d<p;d++)bo.fromBufferAttribute(h,d),qu(bo,d,o,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function qu(e,t,i,r,a,n,s){let o=ah.distanceSqToPoint(e);if(o<i){let l=new D;ah.closestPointToPoint(e,l),l.applyMatrix4(r);let h=a.ray.origin.distanceTo(l);if(h<a.near||h>a.far)return;n.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var Sx=class extends Wt{constructor(e,t,i,r,a,n,s,o,l){super(e,t,i,r,a,n,s,o,l),this.isVideoTexture=!0,this.minFilter=n!==void 0?n:Bt,this.magFilter=a!==void 0?a:Bt,this.generateMipmaps=!1;let h=this;function c(){h.needsUpdate=!0,e.requestVideoFrameCallback(c)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(c)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;!("requestVideoFrameCallback"in e)&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}},wx=class extends Wt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=qt,this.minFilter=qt,this.generateMipmaps=!1,this.needsUpdate=!0}},G0=class extends Wt{constructor(e,t,i,r,a,n,s,o,l,h,c,u){super(null,n,s,o,l,h,r,a,c,u),this.isCompressedTexture=!0,this.image={width:t,height:i},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Tx=class extends G0{constructor(e,t,i,r,a,n){super(e,t,i,a,n),this.isCompressedArrayTexture=!0,this.image.depth=r,this.wrapR=Ri,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ex=class extends G0{constructor(e,t,i){super(void 0,e[0].width,e[0].height,t,i,mr),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},ef=class extends Wt{constructor(e,t,i,r,a,n,s,o,l){super(e,t,i,r,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},zi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)i=this.getPoint(n/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,a=i.length,n;t?n=t:n=e*i[a-1];let s=0,o=a-1,l;for(;s<=o;)if(r=Math.floor(s+(o-s)/2),l=i[r]-n,l<0)s=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===n)return r/(a-1);let h=i[r],c=i[r+1]-h,u=(n-h)/c;return(r+u)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),n=this.getPoint(r),s=t||(a.isVector2?new ce:new D);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new D,r=[],a=[],n=[],s=new D,o=new Ke;for(let d=0;d<=e;d++){let p=d/e;r[d]=this.getTangentAt(p,new D)}a[0]=new D,n[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),c=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),c<=l&&(l=c,i.set(0,1,0)),u<=l&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],s),n[0].crossVectors(r[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),n[d]=n[d-1].clone(),s.crossVectors(r[d-1],r[d]),s.length()>Number.EPSILON){s.normalize();let p=Math.acos(Ct(r[d-1].dot(r[d]),-1,1));a[d].applyMatrix4(o.makeRotationAxis(s,p))}n[d].crossVectors(r[d],a[d])}if(t===!0){let d=Math.acos(Ct(a[0].dot(a[e]),-1,1));d/=e,r[0].dot(s.crossVectors(a[0],a[e]))>0&&(d=-d);for(let p=1;p<=e;p++)a[p].applyMatrix4(o.makeRotationAxis(r[p],d*p)),n[p].crossVectors(r[p],a[p])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},H0=class extends zi{constructor(e=0,t=0,i=1,r=1,a=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new ce){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(n?a=0:a=r),this.aClockwise===!0&&!n&&(a===r?a=-r:a=a-r);let s=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let h=Math.cos(this.aRotation),c=Math.sin(this.aRotation),u=o-this.aX,d=l-this.aY;o=u*h-d*c+this.aX,l=u*c+d*h+this.aY}return i.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},tf=class extends H0{constructor(e,t,i,r,a,n){super(e,t,i,i,r,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function Fh(){let e=0,t=0,i=0,r=0;function a(n,s,o,l){e=n,t=o,i=-3*n+3*s-2*o-l,r=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,h){a(s,o,h*(o-n),h*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,h,c,u){let d=(s-n)/h-(o-n)/(h+c)+(o-s)/c,p=(o-s)/c-(l-s)/(c+u)+(l-o)/u;d*=c,p*=c,a(s,o,d,p)},calc:function(n){let s=n*n,o=s*n;return e+t*n+i*s+r*o}}}var So=new D,kl=new Fh,zl=new Fh,Vl=new Fh,rf=class extends zi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new D){let i=t,r=this.points,a=r.length,n=(a-(this.closed?0:1))*e,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let l,h;this.closed||s>0?l=r[(s-1)%a]:(So.subVectors(r[0],r[1]).add(r[0]),l=So);let c=r[s%a],u=r[(s+1)%a];if(this.closed||s+2<a?h=r[(s+2)%a]:(So.subVectors(r[a-1],r[a-2]).add(r[a-1]),h=So),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(c),d),_=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),v<1e-4&&(v=_),kl.initNonuniformCatmullRom(l.x,c.x,u.x,h.x,p,_,v),zl.initNonuniformCatmullRom(l.y,c.y,u.y,h.y,p,_,v),Vl.initNonuniformCatmullRom(l.z,c.z,u.z,h.z,p,_,v)}else this.curveType==="catmullrom"&&(kl.initCatmullRom(l.x,c.x,u.x,h.x,this.tension),zl.initCatmullRom(l.y,c.y,u.y,h.y,this.tension),Vl.initCatmullRom(l.z,c.z,u.z,h.z,this.tension));return i.set(kl.calc(o),zl.calc(o),Vl.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Yu(e,t,i,r,a){let n=(r-t)*.5,s=(a-i)*.5,o=e*e,l=e*o;return(2*i-2*r+n+s)*l+(-3*i+3*r-2*n-s)*o+n*e+i}function Ax(e,t){let i=1-e;return i*i*t}function Cx(e,t){return 2*(1-e)*e*t}function Rx(e,t){return e*e*t}function ts(e,t,i,r){return Ax(e,t)+Cx(e,i)+Rx(e,r)}function Lx(e,t){let i=1-e;return i*i*i*t}function Ix(e,t){let i=1-e;return 3*i*i*e*t}function Px(e,t){return 3*(1-e)*e*e*t}function Ux(e,t){return e*e*e*t}function is(e,t,i,r,a){return Lx(e,t)+Ix(e,i)+Px(e,r)+Ux(e,a)}var Bh=class extends zi{constructor(e=new ce,t=new ce,i=new ce,r=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ce){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(is(e,r.x,a.x,n.x,s.x),is(e,r.y,a.y,n.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},af=class extends zi{constructor(e=new D,t=new D,i=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new D){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(is(e,r.x,a.x,n.x,s.x),is(e,r.y,a.y,n.y,s.y),is(e,r.z,a.z,n.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},kh=class extends zi{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nf=class extends zi{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zh=class extends zi{constructor(e=new ce,t=new ce,i=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ce){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(ts(e,r.x,a.x,n.x),ts(e,r.y,a.y,n.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vh=class extends zi{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(ts(e,r.x,a.x,n.x),ts(e,r.y,a.y,n.y),ts(e,r.z,a.z,n.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gh=class extends zi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let i=t,r=this.points,a=(r.length-1)*e,n=Math.floor(a),s=a-n,o=r[n===0?n:n-1],l=r[n],h=r[n>r.length-2?r.length-1:n+1],c=r[n>r.length-3?r.length-1:n+2];return i.set(Yu(s,o.x,l.x,h.x,c.x),Yu(s,o.y,l.y,h.y,c.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ce().fromArray(r))}return this}},w0=Object.freeze({__proto__:null,ArcCurve:tf,CatmullRomCurve3:rf,CubicBezierCurve:Bh,CubicBezierCurve3:af,EllipseCurve:H0,LineCurve:kh,LineCurve3:nf,QuadraticBezierCurve:zh,QuadraticBezierCurve3:Vh,SplineCurve:Gh}),sf=class extends zi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new w0[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let n=r[a]-i,s=this.curves[a],o=s.getLength(),l=o===0?0:1-n/o;return s.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let n=a[r],s=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,o=n.getPoints(s);for(let l=0;l<o.length;l++){let h=o[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new w0[r.type]().fromJSON(r))}return this}},ps=class extends sf{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new kh(this.currentPoint.clone(),new ce(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new zh(this.currentPoint.clone(),new ce(e,t),new ce(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,n){let s=new Bh(this.currentPoint.clone(),new ce(e,t),new ce(i,r),new ce(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Gh(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,n){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,i,r,a,n),this}absarc(e,t,i,r,a,n){return this.absellipse(e,t,i,i,r,a,n),this}ellipse(e,t,i,r,a,n,s,o){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,a,n,s,o),this}absellipse(e,t,i,r,a,n,s,o){let l=new H0(e,t,i,r,a,n,s,o);if(this.curves.length>0){let c=l.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Hh=class of extends at{constructor(t=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],i=12,r=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:r,phiLength:a},i=Math.floor(i),a=Ct(a,0,Math.PI*2);let n=[],s=[],o=[],l=[],h=[],c=1/i,u=new D,d=new ce,p=new D,_=new D,v=new D,g=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,p.x=m*1,p.y=-g,p.z=m*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,p.x=m*1,p.y=-g,p.z=m*0,_.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(_)}for(let M=0;M<=i;M++){let x=r+M*c*a,S=Math.sin(x),F=Math.cos(x);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*S,u.y=t[E].y,u.z=t[E].x*F,s.push(u.x,u.y,u.z),d.x=M/i,d.y=E/(t.length-1),o.push(d.x,d.y);let C=l[3*E+0]*S,z=l[3*E+1],T=l[3*E+0]*F;h.push(C,z,T)}}for(let M=0;M<i;M++)for(let x=0;x<t.length-1;x++){let S=x+M*t.length,F=S,E=S+t.length,C=S+t.length+1,z=S+1;n.push(F,E,z),n.push(C,z,E)}this.setIndex(n),this.setAttribute("position",new Fe(s,3)),this.setAttribute("uv",new Fe(o,2)),this.setAttribute("normal",new Fe(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new of(t.points,t.segments,t.phiStart,t.phiLength)}},lf=class hf extends Hh{constructor(t=1,i=1,r=4,a=8){let n=new ps;n.absarc(0,-i/2,t,Math.PI*1.5,0),n.absarc(0,i/2,t,0,Math.PI*.5),super(n.getPoints(r),a),this.type="CapsuleGeometry",this.parameters={radius:t,length:i,capSegments:r,radialSegments:a}}static fromJSON(t){return new hf(t.radius,t.length,t.capSegments,t.radialSegments)}},cf=class uf extends at{constructor(t=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let n=[],s=[],o=[],l=[],h=new D,c=new ce;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=i;u++,d+=3){let p=r+u/i*a;h.x=t*Math.cos(p),h.y=t*Math.sin(p),s.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(s[d]/t+1)/2,c.y=(s[d+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=i;u++)n.push(u,u+1,0);this.setIndex(n),this.setAttribute("position",new Fe(s,3)),this.setAttribute("normal",new Fe(o,3)),this.setAttribute("uv",new Fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new uf(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Rs=class df extends at{constructor(t=1,i=1,r=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let h=this;a=Math.floor(a),n=Math.floor(n);let c=[],u=[],d=[],p=[],_=0,v=[],g=r/2,m=0;M(),s===!1&&(t>0&&x(!0),i>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(d,3)),this.setAttribute("uv",new Fe(p,2));function M(){let S=new D,F=new D,E=0,C=(i-t)/r;for(let z=0;z<=n;z++){let T=[],w=z/n,O=w*(i-t)+t;for(let A=0;A<=a;A++){let U=A/a,L=U*l+o,X=Math.sin(L),q=Math.cos(L);F.x=O*X,F.y=-w*r+g,F.z=O*q,u.push(F.x,F.y,F.z),S.set(X,C,q).normalize(),d.push(S.x,S.y,S.z),p.push(U,1-w),T.push(_++)}v.push(T)}for(let z=0;z<a;z++)for(let T=0;T<n;T++){let w=v[T][z],O=v[T+1][z],A=v[T+1][z+1],U=v[T][z+1];(t>0||T!==0)&&(c.push(w,O,U),E+=3),(i>0||T!==n-1)&&(c.push(O,A,U),E+=3)}h.addGroup(m,E,0),m+=E}function x(S){let F=_,E=new ce,C=new D,z=0,T=S===!0?t:i,w=S===!0?1:-1;for(let A=1;A<=a;A++)u.push(0,g*w,0),d.push(0,w,0),p.push(.5,.5),_++;let O=_;for(let A=0;A<=a;A++){let U=A/a*l+o,L=Math.cos(U),X=Math.sin(U);C.x=T*X,C.y=g*w,C.z=T*L,u.push(C.x,C.y,C.z),d.push(0,w,0),E.x=L*.5+.5,E.y=X*.5*w+.5,p.push(E.x,E.y),_++}for(let A=0;A<a;A++){let U=F+A,L=O+A;S===!0?c.push(L,L+1,U):c.push(L+1,L,U),z+=3}h.addGroup(m,z,S===!0?1:2),m+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new df(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wh=class pf extends Rs{constructor(t=1,i=1,r=32,a=1,n=!1,s=0,o=Math.PI*2){super(0,t,i,r,a,n,s,o),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:r,heightSegments:a,openEnded:n,thetaStart:s,thetaLength:o}}static fromJSON(t){return new pf(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vn=class ff extends at{constructor(t=[],i=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:a};let n=[],s=[];o(a),h(r),c(),this.setAttribute("position",new Fe(n,3)),this.setAttribute("normal",new Fe(n.slice(),3)),this.setAttribute("uv",new Fe(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let x=new D,S=new D,F=new D;for(let E=0;E<i.length;E+=3)p(i[E+0],x),p(i[E+1],S),p(i[E+2],F),l(x,S,F,M)}function l(M,x,S,F){let E=F+1,C=[];for(let z=0;z<=E;z++){C[z]=[];let T=M.clone().lerp(S,z/E),w=x.clone().lerp(S,z/E),O=E-z;for(let A=0;A<=O;A++)A===0&&z===E?C[z][A]=T:C[z][A]=T.clone().lerp(w,A/O)}for(let z=0;z<E;z++)for(let T=0;T<2*(E-z)-1;T++){let w=Math.floor(T/2);T%2===0?(d(C[z][w+1]),d(C[z+1][w]),d(C[z][w])):(d(C[z][w+1]),d(C[z+1][w+1]),d(C[z+1][w]))}}function h(M){let x=new D;for(let S=0;S<n.length;S+=3)x.x=n[S+0],x.y=n[S+1],x.z=n[S+2],x.normalize().multiplyScalar(M),n[S+0]=x.x,n[S+1]=x.y,n[S+2]=x.z}function c(){let M=new D;for(let x=0;x<n.length;x+=3){M.x=n[x+0],M.y=n[x+1],M.z=n[x+2];let S=g(M)/2/Math.PI+.5,F=m(M)/Math.PI+.5;s.push(S,1-F)}_(),u()}function u(){for(let M=0;M<s.length;M+=6){let x=s[M+0],S=s[M+2],F=s[M+4],E=Math.max(x,S,F),C=Math.min(x,S,F);E>.9&&C<.1&&(x<.2&&(s[M+0]+=1),S<.2&&(s[M+2]+=1),F<.2&&(s[M+4]+=1))}}function d(M){n.push(M.x,M.y,M.z)}function p(M,x){let S=M*3;x.x=t[S+0],x.y=t[S+1],x.z=t[S+2]}function _(){let M=new D,x=new D,S=new D,F=new D,E=new ce,C=new ce,z=new ce;for(let T=0,w=0;T<n.length;T+=9,w+=6){M.set(n[T+0],n[T+1],n[T+2]),x.set(n[T+3],n[T+4],n[T+5]),S.set(n[T+6],n[T+7],n[T+8]),E.set(s[w+0],s[w+1]),C.set(s[w+2],s[w+3]),z.set(s[w+4],s[w+5]),F.copy(M).add(x).add(S).divideScalar(3);let O=g(F);v(E,w+0,M,O),v(C,w+2,x,O),v(z,w+4,S,O)}}function v(M,x,S,F){F<0&&M.x===1&&(s[x]=M.x-1),S.x===0&&S.z===0&&(s[x]=F/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ff(t.vertices,t.indices,t.radius,t.details)}},mf=class gf extends vn{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=1/r,n=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-r,0,-a,r,0,a,-r,0,a,r,-a,-r,0,-a,r,0,a,-r,0,a,r,0,-r,0,-a,r,0,-a,-r,0,a,r,0,a],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(n,s,t,i),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new gf(t.radius,t.detail)}},wo=new D,To=new D,Gl=new D,Eo=new Pr,vf=class extends at{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(va*t),a=e.getIndex(),n=e.getAttribute("position"),s=a?a.count:n.count,o=[0,0,0],l=["a","b","c"],h=new Array(3),c={},u=[];for(let d=0;d<s;d+=3){a?(o[0]=a.getX(d),o[1]=a.getX(d+1),o[2]=a.getX(d+2)):(o[0]=d,o[1]=d+1,o[2]=d+2);let{a:p,b:_,c:v}=Eo;if(p.fromBufferAttribute(n,o[0]),_.fromBufferAttribute(n,o[1]),v.fromBufferAttribute(n,o[2]),Eo.getNormal(Gl),h[0]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,h[1]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,h[2]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let g=0;g<3;g++){let m=(g+1)%3,M=h[g],x=h[m],S=Eo[l[g]],F=Eo[l[m]],E=`${M}_${x}`,C=`${x}_${M}`;C in c&&c[C]?(Gl.dot(c[C].normal)<=r&&(u.push(S.x,S.y,S.z),u.push(F.x,F.y,F.z)),c[C]=null):E in c||(c[E]={index0:o[g],index1:o[m],normal:Gl.clone()})}}for(let d in c)if(c[d]){let{index0:p,index1:_}=c[d];wo.fromBufferAttribute(n,p),To.fromBufferAttribute(n,_),u.push(wo.x,wo.y,wo.z),u.push(To.x,To.y,To.z)}this.setAttribute("position",new Fe(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},_a=class extends ps{constructor(e){super(e),this.uuid=bi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new ps().fromJSON(r))}return this}},Dx={triangulate:function(e,t,i=2){let r=t&&t.length,a=r?t[0]*i:e.length,n=_f(e,0,a,i,!0),s=[];if(!n||n.next===n.prev)return s;let o,l,h,c,u,d,p;if(r&&(n=kx(e,t,n,i)),e.length>80*i){o=h=e[0],l=c=e[1];for(let _=i;_<a;_+=i)u=e[_],d=e[_+1],u<o&&(o=u),d<l&&(l=d),u>h&&(h=u),d>c&&(c=d);p=Math.max(h-o,c-l),p=p!==0?32767/p:0}return fs(n,s,i,o,l,p,0),s}};function _f(e,t,i,r,a){let n,s;if(a===Qx(e,t,i,r)>0)for(n=t;n<i;n+=r)s=Zu(n,e[n],e[n+1],s);else for(n=i-r;n>=t;n-=r)s=Zu(n,e[n],e[n+1],s);return s&&W0(s,s.next)&&(gs(s),s=s.next),s}function ba(e,t){if(!e)return e;t||(t=e);let i=e,r;do if(r=!1,!i.steiner&&(W0(i,i.next)||St(i.prev,i,i.next)===0)){if(gs(i),i=t=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function fs(e,t,i,r,a,n,s){if(!e)return;!s&&n&&Wx(e,r,a,n);let o=e,l,h;for(;e.prev!==e.next;){if(l=e.prev,h=e.next,n?Ox(e,r,a,n):Nx(e)){t.push(l.i/i|0),t.push(e.i/i|0),t.push(h.i/i|0),gs(e),e=h.next,o=h.next;continue}if(e=h,e===o){s?s===1?(e=Fx(ba(e),t,i),fs(e,t,i,r,a,n,2)):s===2&&Bx(e,t,i,r,a,n):fs(ba(e),t,i,r,a,n,1);break}}}function Nx(e){let t=e.prev,i=e,r=e.next;if(St(t,i,r)>=0)return!1;let a=t.x,n=i.x,s=r.x,o=t.y,l=i.y,h=r.y,c=a<n?a<s?a:s:n<s?n:s,u=o<l?o<h?o:h:l<h?l:h,d=a>n?a>s?a:s:n>s?n:s,p=o>l?o>h?o:h:l>h?l:h,_=r.next;for(;_!==t;){if(_.x>=c&&_.x<=d&&_.y>=u&&_.y<=p&&sn(a,o,n,l,s,h,_.x,_.y)&&St(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Ox(e,t,i,r){let a=e.prev,n=e,s=e.next;if(St(a,n,s)>=0)return!1;let o=a.x,l=n.x,h=s.x,c=a.y,u=n.y,d=s.y,p=o<l?o<h?o:h:l<h?l:h,_=c<u?c<d?c:d:u<d?u:d,v=o>l?o>h?o:h:l>h?l:h,g=c>u?c>d?c:d:u>d?u:d,m=nh(p,_,t,i,r),M=nh(v,g,t,i,r),x=e.prevZ,S=e.nextZ;for(;x&&x.z>=m&&S&&S.z<=M;){if(x.x>=p&&x.x<=v&&x.y>=_&&x.y<=g&&x!==a&&x!==s&&sn(o,c,l,u,h,d,x.x,x.y)&&St(x.prev,x,x.next)>=0||(x=x.prevZ,S.x>=p&&S.x<=v&&S.y>=_&&S.y<=g&&S!==a&&S!==s&&sn(o,c,l,u,h,d,S.x,S.y)&&St(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;x&&x.z>=m;){if(x.x>=p&&x.x<=v&&x.y>=_&&x.y<=g&&x!==a&&x!==s&&sn(o,c,l,u,h,d,x.x,x.y)&&St(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;S&&S.z<=M;){if(S.x>=p&&S.x<=v&&S.y>=_&&S.y<=g&&S!==a&&S!==s&&sn(o,c,l,u,h,d,S.x,S.y)&&St(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Fx(e,t,i){let r=e;do{let a=r.prev,n=r.next.next;!W0(a,n)&&xf(a,r,r.next,n)&&ms(a,n)&&ms(n,a)&&(t.push(a.i/i|0),t.push(r.i/i|0),t.push(n.i/i|0),gs(r),gs(r.next),r=e=n),r=r.next}while(r!==e);return ba(r)}function Bx(e,t,i,r,a,n){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&qx(s,o)){let l=yf(s,o);s=ba(s,s.next),l=ba(l,l.next),fs(s,t,i,r,a,n,0),fs(l,t,i,r,a,n,0);return}o=o.next}s=s.next}while(s!==e)}function kx(e,t,i,r){let a=[],n,s,o,l,h;for(n=0,s=t.length;n<s;n++)o=t[n]*r,l=n<s-1?t[n+1]*r:e.length,h=_f(e,o,l,r,!1),h===h.next&&(h.steiner=!0),a.push(jx(h));for(a.sort(zx),n=0;n<a.length;n++)i=Vx(a[n],i);return i}function zx(e,t){return e.x-t.x}function Vx(e,t){let i=Gx(e,t);if(!i)return t;let r=yf(i,e);return ba(r,r.next),ba(i,i.next)}function Gx(e,t){let i=t,r=-1/0,a,n=e.x,s=e.y;do{if(s<=i.y&&s>=i.next.y&&i.next.y!==i.y){let d=i.x+(s-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(d<=n&&d>r&&(r=d,a=i.x<i.next.x?i:i.next,d===n))return a}i=i.next}while(i!==t);if(!a)return null;let o=a,l=a.x,h=a.y,c=1/0,u;i=a;do n>=i.x&&i.x>=l&&n!==i.x&&sn(s<h?n:r,s,l,h,s<h?r:n,s,i.x,i.y)&&(u=Math.abs(s-i.y)/(n-i.x),ms(i,e)&&(u<c||u===c&&(i.x>a.x||i.x===a.x&&Hx(a,i)))&&(a=i,c=u)),i=i.next;while(i!==o);return a}function Hx(e,t){return St(e.prev,e,t.prev)<0&&St(t.next,e,e.next)<0}function Wx(e,t,i,r){let a=e;do a.z===0&&(a.z=nh(a.x,a.y,t,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,Xx(a)}function Xx(e){let t,i,r,a,n,s,o,l,h=1;do{for(i=e,e=null,n=null,s=0;i;){for(s++,r=i,o=0,t=0;t<h&&(o++,r=r.nextZ,!!r);t++);for(l=h;o>0||l>0&&r;)o!==0&&(l===0||!r||i.z<=r.z)?(a=i,i=i.nextZ,o--):(a=r,r=r.nextZ,l--),n?n.nextZ=a:e=a,a.prevZ=n,n=a;i=r}n.nextZ=null,h*=2}while(s>1);return e}function nh(e,t,i,r,a){return e=(e-i)*a|0,t=(t-r)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function jx(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function sn(e,t,i,r,a,n,s,o){return(a-s)*(t-o)>=(e-s)*(n-o)&&(e-s)*(r-o)>=(i-s)*(t-o)&&(i-s)*(n-o)>=(a-s)*(r-o)}function qx(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Yx(e,t)&&(ms(e,t)&&ms(t,e)&&Zx(e,t)&&(St(e.prev,e,t.prev)||St(e,t.prev,t))||W0(e,t)&&St(e.prev,e,e.next)>0&&St(t.prev,t,t.next)>0)}function St(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function W0(e,t){return e.x===t.x&&e.y===t.y}function xf(e,t,i,r){let a=Co(St(e,t,i)),n=Co(St(e,t,r)),s=Co(St(i,r,e)),o=Co(St(i,r,t));return!!(a!==n&&s!==o||a===0&&Ao(e,i,t)||n===0&&Ao(e,r,t)||s===0&&Ao(i,e,r)||o===0&&Ao(i,t,r))}function Ao(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function Co(e){return e>0?1:e<0?-1:0}function Yx(e,t){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&xf(i,i.next,e,t))return!0;i=i.next}while(i!==e);return!1}function ms(e,t){return St(e.prev,e,e.next)<0?St(e,t,e.next)>=0&&St(e,e.prev,t)>=0:St(e,t,e.prev)<0||St(e,e.next,t)<0}function Zx(e,t){let i=e,r=!1,a=(e.x+t.x)/2,n=(e.y+t.y)/2;do i.y>n!=i.next.y>n&&i.next.y!==i.y&&a<(i.next.x-i.x)*(n-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==e);return r}function yf(e,t){let i=new sh(e.i,e.x,e.y),r=new sh(t.i,t.x,t.y),a=e.next,n=t.prev;return e.next=t,t.prev=e,i.next=a,a.prev=i,r.next=i,i.prev=r,n.next=r,r.prev=n,r}function Zu(e,t,i,r){let a=new sh(e,t,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function gs(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function sh(e,t,i){this.i=e,this.x=t,this.y=i,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Qx(e,t,i,r){let a=0;for(let n=t,s=i-r;n<i;n+=r)a+=(e[s]-e[n])*(e[n+1]+e[s+1]),s=n;return a}var Dr=class Mf{static area(t){let i=t.length,r=0;for(let a=i-1,n=0;n<i;a=n++)r+=t[a].x*t[n].y-t[n].x*t[a].y;return r*.5}static isClockWise(t){return Mf.area(t)<0}static triangulateShape(t,i){let r=[],a=[],n=[];Qu(t),Ju(r,t);let s=t.length;i.forEach(Qu);for(let l=0;l<i.length;l++)a.push(s),s+=i[l].length,Ju(r,i[l]);let o=Dx.triangulate(r,a);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}};function Qu(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Ju(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}var bf=class Sf extends at{constructor(t=new _a([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let r=this,a=[],n=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];s(h)}this.setAttribute("position",new Fe(a,3)),this.setAttribute("uv",new Fe(n,2)),this.computeVertexNormals();function s(o){let l=[],h=i.curveSegments!==void 0?i.curveSegments:12,c=i.steps!==void 0?i.steps:1,u=i.depth!==void 0?i.depth:1,d=i.bevelEnabled!==void 0?i.bevelEnabled:!0,p=i.bevelThickness!==void 0?i.bevelThickness:.2,_=i.bevelSize!==void 0?i.bevelSize:p-.1,v=i.bevelOffset!==void 0?i.bevelOffset:0,g=i.bevelSegments!==void 0?i.bevelSegments:3,m=i.extrudePath,M=i.UVGenerator!==void 0?i.UVGenerator:Jx,x,S=!1,F,E,C,z;m&&(x=m.getSpacedPoints(c),S=!0,d=!1,F=m.computeFrenetFrames(c,!1),E=new D,C=new D,z=new D),d||(g=0,p=0,_=0,v=0);let T=o.extractPoints(h),w=T.shape,O=T.holes;if(!Dr.isClockWise(w)){w=w.reverse();for(let ie=0,_e=O.length;ie<_e;ie++){let B=O[ie];Dr.isClockWise(B)&&(O[ie]=B.reverse())}}let A=Dr.triangulateShape(w,O),U=w;for(let ie=0,_e=O.length;ie<_e;ie++){let B=O[ie];w=w.concat(B)}function L(ie,_e,B){return _e||console.error("THREE.ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(_e,B)}let X=w.length,q=A.length;function ee(ie,_e,B){let Ae,me,Ne,de=ie.x-_e.x,Xe=ie.y-_e.y,be=B.x-ie.x,De=B.y-ie.y,f=de*de+Xe*Xe,y=de*De-Xe*be;if(Math.abs(y)>Number.EPSILON){let P=Math.sqrt(f),j=Math.sqrt(be*be+De*De),Z=_e.x-Xe/P,J=_e.y+de/P,pe=B.x-De/j,$=B.y+be/j,fe=((pe-Z)*De-($-J)*be)/(de*De-Xe*be);Ae=Z+de*fe-ie.x,me=J+Xe*fe-ie.y;let Re=Ae*Ae+me*me;if(Re<=2)return new ce(Ae,me);Ne=Math.sqrt(Re/2)}else{let P=!1;de>Number.EPSILON?be>Number.EPSILON&&(P=!0):de<-Number.EPSILON?be<-Number.EPSILON&&(P=!0):Math.sign(Xe)===Math.sign(De)&&(P=!0),P?(Ae=-Xe,me=de,Ne=Math.sqrt(f)):(Ae=de,me=Xe,Ne=Math.sqrt(f/2))}return new ce(Ae/Ne,me/Ne)}let K=[];for(let ie=0,_e=U.length,B=_e-1,Ae=ie+1;ie<_e;ie++,B++,Ae++)B===_e&&(B=0),Ae===_e&&(Ae=0),K[ie]=ee(U[ie],U[B],U[Ae]);let he=[],ve,Pe=K.concat();for(let ie=0,_e=O.length;ie<_e;ie++){let B=O[ie];ve=[];for(let Ae=0,me=B.length,Ne=me-1,de=Ae+1;Ae<me;Ae++,Ne++,de++)Ne===me&&(Ne=0),de===me&&(de=0),ve[Ae]=ee(B[Ae],B[Ne],B[de]);he.push(ve),Pe=Pe.concat(ve)}for(let ie=0;ie<g;ie++){let _e=ie/g,B=p*Math.cos(_e*Math.PI/2),Ae=_*Math.sin(_e*Math.PI/2)+v;for(let me=0,Ne=U.length;me<Ne;me++){let de=L(U[me],K[me],Ae);Ie(de.x,de.y,-B)}for(let me=0,Ne=O.length;me<Ne;me++){let de=O[me];ve=he[me];for(let Xe=0,be=de.length;Xe<be;Xe++){let De=L(de[Xe],ve[Xe],Ae);Ie(De.x,De.y,-B)}}}let qe=_+v;for(let ie=0;ie<X;ie++){let _e=d?L(w[ie],Pe[ie],qe):w[ie];S?(C.copy(F.normals[0]).multiplyScalar(_e.x),E.copy(F.binormals[0]).multiplyScalar(_e.y),z.copy(x[0]).add(C).add(E),Ie(z.x,z.y,z.z)):Ie(_e.x,_e.y,0)}for(let ie=1;ie<=c;ie++)for(let _e=0;_e<X;_e++){let B=d?L(w[_e],Pe[_e],qe):w[_e];S?(C.copy(F.normals[ie]).multiplyScalar(B.x),E.copy(F.binormals[ie]).multiplyScalar(B.y),z.copy(x[ie]).add(C).add(E),Ie(z.x,z.y,z.z)):Ie(B.x,B.y,u/c*ie)}for(let ie=g-1;ie>=0;ie--){let _e=ie/g,B=p*Math.cos(_e*Math.PI/2),Ae=_*Math.sin(_e*Math.PI/2)+v;for(let me=0,Ne=U.length;me<Ne;me++){let de=L(U[me],K[me],Ae);Ie(de.x,de.y,u+B)}for(let me=0,Ne=O.length;me<Ne;me++){let de=O[me];ve=he[me];for(let Xe=0,be=de.length;Xe<be;Xe++){let De=L(de[Xe],ve[Xe],Ae);S?Ie(De.x,De.y+x[c-1].y,x[c-1].x+B):Ie(De.x,De.y,u+B)}}}re(),ge();function re(){let ie=a.length/3;if(d){let _e=0,B=X*_e;for(let Ae=0;Ae<q;Ae++){let me=A[Ae];Me(me[2]+B,me[1]+B,me[0]+B)}_e=c+g*2,B=X*_e;for(let Ae=0;Ae<q;Ae++){let me=A[Ae];Me(me[0]+B,me[1]+B,me[2]+B)}}else{for(let _e=0;_e<q;_e++){let B=A[_e];Me(B[2],B[1],B[0])}for(let _e=0;_e<q;_e++){let B=A[_e];Me(B[0]+X*c,B[1]+X*c,B[2]+X*c)}}r.addGroup(ie,a.length/3-ie,0)}function ge(){let ie=a.length/3,_e=0;Ue(U,_e),_e+=U.length;for(let B=0,Ae=O.length;B<Ae;B++){let me=O[B];Ue(me,_e),_e+=me.length}r.addGroup(ie,a.length/3-ie,1)}function Ue(ie,_e){let B=ie.length;for(;--B>=0;){let Ae=B,me=B-1;me<0&&(me=ie.length-1);for(let Ne=0,de=c+g*2;Ne<de;Ne++){let Xe=X*Ne,be=X*(Ne+1),De=_e+Ae+Xe,f=_e+me+Xe,y=_e+me+be,P=_e+Ae+be;He(De,f,y,P)}}}function Ie(ie,_e,B){l.push(ie),l.push(_e),l.push(B)}function Me(ie,_e,B){Ze(ie),Ze(_e),Ze(B);let Ae=a.length/3,me=M.generateTopUV(r,a,Ae-3,Ae-2,Ae-1);je(me[0]),je(me[1]),je(me[2])}function He(ie,_e,B,Ae){Ze(ie),Ze(_e),Ze(Ae),Ze(_e),Ze(B),Ze(Ae);let me=a.length/3,Ne=M.generateSideWallUV(r,a,me-6,me-3,me-2,me-1);je(Ne[0]),je(Ne[1]),je(Ne[3]),je(Ne[1]),je(Ne[2]),je(Ne[3])}function Ze(ie){a.push(l[ie*3+0]),a.push(l[ie*3+1]),a.push(l[ie*3+2])}function je(ie){n.push(ie.x),n.push(ie.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return $x(i,r,t)}static fromJSON(t,i){let r=[];for(let n=0,s=t.shapes.length;n<s;n++){let o=i[t.shapes[n]];r.push(o)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new w0[a.type]().fromJSON(a)),new Sf(r,t.options)}},Jx={generateTopUV:function(e,t,i,r,a){let n=t[i*3],s=t[i*3+1],o=t[r*3],l=t[r*3+1],h=t[a*3],c=t[a*3+1];return[new ce(n,s),new ce(o,l),new ce(h,c)]},generateSideWallUV:function(e,t,i,r,a,n){let s=t[i*3],o=t[i*3+1],l=t[i*3+2],h=t[r*3],c=t[r*3+1],u=t[r*3+2],d=t[a*3],p=t[a*3+1],_=t[a*3+2],v=t[n*3],g=t[n*3+1],m=t[n*3+2];return Math.abs(o-c)<Math.abs(s-h)?[new ce(s,1-l),new ce(h,1-u),new ce(d,1-_),new ce(v,1-m)]:[new ce(o,1-l),new ce(c,1-u),new ce(p,1-_),new ce(g,1-m)]}};function $x(e,t,i){if(i.shapes=[],Array.isArray(e))for(let r=0,a=e.length;r<a;r++){let n=e[r];i.shapes.push(n.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},t),t.extrudePath!==void 0&&(i.options.extrudePath=t.extrudePath.toJSON()),i}var T0=class wf extends vn{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,n,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new wf(t.radius,t.detail)}},Xh=class Tf extends vn{constructor(t=1,i=0){let r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,a,t,i),this.type="OctahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Tf(t.radius,t.detail)}},jh=class Ef extends at{constructor(t=.5,i=1,r=32,a=1,n=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:r,phiSegments:a,thetaStart:n,thetaLength:s},r=Math.max(3,r),a=Math.max(1,a);let o=[],l=[],h=[],c=[],u=t,d=(i-t)/a,p=new D,_=new ce;for(let v=0;v<=a;v++){for(let g=0;g<=r;g++){let m=n+g/r*s;p.x=u*Math.cos(m),p.y=u*Math.sin(m),l.push(p.x,p.y,p.z),h.push(0,0,1),_.x=(p.x/i+1)/2,_.y=(p.y/i+1)/2,c.push(_.x,_.y)}u+=d}for(let v=0;v<a;v++){let g=v*(r+1);for(let m=0;m<r;m++){let M=m+g,x=M,S=M+r+1,F=M+r+2,E=M+1;o.push(x,S,E),o.push(S,F,E)}}this.setIndex(o),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ef(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Af=class Cf extends at{constructor(t=new _a([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),i=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:i};let r=[],a=[],n=[],s=[],o=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(r),this.setAttribute("position",new Fe(a,3)),this.setAttribute("normal",new Fe(n,3)),this.setAttribute("uv",new Fe(s,2));function h(c){let u=a.length/3,d=c.extractPoints(i),p=d.shape,_=d.holes;Dr.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,m=_.length;g<m;g++){let M=_[g];Dr.isClockWise(M)===!0&&(_[g]=M.reverse())}let v=Dr.triangulateShape(p,_);for(let g=0,m=_.length;g<m;g++){let M=_[g];p=p.concat(M)}for(let g=0,m=p.length;g<m;g++){let M=p[g];a.push(M.x,M.y,0),n.push(0,0,1),s.push(M.x,M.y)}for(let g=0,m=v.length;g<m;g++){let M=v[g],x=M[0]+u,S=M[1]+u,F=M[2]+u;r.push(x,S,F),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes;return Kx(i,t)}static fromJSON(t,i){let r=[];for(let a=0,n=t.shapes.length;a<n;a++){let s=i[t.shapes[a]];r.push(s)}return new Cf(r,t.curveSegments)}};function Kx(e,t){if(t.shapes=[],Array.isArray(e))for(let i=0,r=e.length;i<r;i++){let a=e[i];t.shapes.push(a.uuid)}else t.shapes.push(e.uuid);return t}var vs=class Rf extends at{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),h=0,c=[],u=new D,d=new D,p=[],_=[],v=[],g=[];for(let m=0;m<=r;m++){let M=[],x=m/r,S=0;m===0&&s===0?S=.5/i:m===r&&l===Math.PI&&(S=-.5/i);for(let F=0;F<=i;F++){let E=F/i;u.x=-t*Math.cos(a+E*n)*Math.sin(s+x*o),u.y=t*Math.cos(s+x*o),u.z=t*Math.sin(a+E*n)*Math.sin(s+x*o),_.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(E+S,1-x),M.push(h++)}c.push(M)}for(let m=0;m<r;m++)for(let M=0;M<i;M++){let x=c[m][M+1],S=c[m][M],F=c[m+1][M],E=c[m+1][M+1];(m!==0||s>0)&&p.push(x,S,E),(m!==r-1||l<Math.PI)&&p.push(S,F,E)}this.setIndex(p),this.setAttribute("position",new Fe(_,3)),this.setAttribute("normal",new Fe(v,3)),this.setAttribute("uv",new Fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rf(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Lf=class If extends vn{constructor(t=1,i=0){let r=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],a=[2,1,0,0,3,2,1,3,0,2,3,1];super(r,a,t,i),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new If(t.radius,t.detail)}},E0=class Pf extends at{constructor(t=1,i=.4,r=12,a=48,n=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:n},r=Math.floor(r),a=Math.floor(a);let s=[],o=[],l=[],h=[],c=new D,u=new D,d=new D;for(let p=0;p<=r;p++)for(let _=0;_<=a;_++){let v=_/a*n,g=p/r*Math.PI*2;u.x=(t+i*Math.cos(g))*Math.cos(v),u.y=(t+i*Math.cos(g))*Math.sin(v),u.z=i*Math.sin(g),o.push(u.x,u.y,u.z),c.x=t*Math.cos(v),c.y=t*Math.sin(v),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),h.push(_/a),h.push(p/r)}for(let p=1;p<=r;p++)for(let _=1;_<=a;_++){let v=(a+1)*p+_-1,g=(a+1)*(p-1)+_-1,m=(a+1)*(p-1)+_,M=(a+1)*p+_;s.push(v,g,M),s.push(g,m,M)}this.setIndex(s),this.setAttribute("position",new Fe(o,3)),this.setAttribute("normal",new Fe(l,3)),this.setAttribute("uv",new Fe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pf(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Uf=class Df extends at{constructor(t=1,i=.4,r=64,a=8,n=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:i,tubularSegments:r,radialSegments:a,p:n,q:s},r=Math.floor(r),a=Math.floor(a);let o=[],l=[],h=[],c=[],u=new D,d=new D,p=new D,_=new D,v=new D,g=new D,m=new D;for(let x=0;x<=r;++x){let S=x/r*n*Math.PI*2;M(S,n,s,t,p),M(S+.01,n,s,t,_),g.subVectors(_,p),m.addVectors(_,p),v.crossVectors(g,m),m.crossVectors(v,g),v.normalize(),m.normalize();for(let F=0;F<=a;++F){let E=F/a*Math.PI*2,C=-i*Math.cos(E),z=i*Math.sin(E);u.x=p.x+(C*m.x+z*v.x),u.y=p.y+(C*m.y+z*v.y),u.z=p.z+(C*m.z+z*v.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),h.push(d.x,d.y,d.z),c.push(x/r),c.push(F/a)}}for(let x=1;x<=r;x++)for(let S=1;S<=a;S++){let F=(a+1)*(x-1)+(S-1),E=(a+1)*x+(S-1),C=(a+1)*x+S,z=(a+1)*(x-1)+S;o.push(F,E,z),o.push(E,C,z)}this.setIndex(o),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(c,2));function M(x,S,F,E,C){let z=Math.cos(x),T=Math.sin(x),w=F/S*x,O=Math.cos(w);C.x=E*(2+O)*.5*z,C.y=E*(2+O)*T*.5,C.z=E*Math.sin(w)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Df(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Nf=class Of extends at{constructor(t=new Vh(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),i=64,r=1,a=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:r,radialSegments:a,closed:n};let s=t.computeFrenetFrames(i,n);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new D,l=new D,h=new ce,c=new D,u=[],d=[],p=[],_=[];v(),this.setIndex(_),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(d,3)),this.setAttribute("uv",new Fe(p,2));function v(){for(let x=0;x<i;x++)g(x);g(n===!1?i:0),M(),m()}function g(x){c=t.getPointAt(x/i,c);let S=s.normals[x],F=s.binormals[x];for(let E=0;E<=a;E++){let C=E/a*Math.PI*2,z=Math.sin(C),T=-Math.cos(C);l.x=T*S.x+z*F.x,l.y=T*S.y+z*F.y,l.z=T*S.z+z*F.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=c.x+r*l.x,o.y=c.y+r*l.y,o.z=c.z+r*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let x=1;x<=i;x++)for(let S=1;S<=a;S++){let F=(a+1)*(x-1)+(S-1),E=(a+1)*x+(S-1),C=(a+1)*x+S,z=(a+1)*(x-1)+S;_.push(F,E,z),_.push(E,C,z)}}function M(){for(let x=0;x<=i;x++)for(let S=0;S<=a;S++)h.x=x/i,h.y=S/a,p.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Of(new w0[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Ff=class extends at{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new D,a=new D;if(e.index!==null){let n=e.attributes.position,s=e.index,o=e.groups;o.length===0&&(o=[{start:0,count:s.count,materialIndex:0}]);for(let l=0,h=o.length;l<h;++l){let c=o[l],u=c.start,d=c.count;for(let p=u,_=u+d;p<_;p+=3)for(let v=0;v<3;v++){let g=s.getX(p+v),m=s.getX(p+(v+1)%3);r.fromBufferAttribute(n,g),a.fromBufferAttribute(n,m),$u(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let n=e.attributes.position;for(let s=0,o=n.count/3;s<o;s++)for(let l=0;l<3;l++){let h=3*s+l,c=3*s+(l+1)%3;r.fromBufferAttribute(n,h),a.fromBufferAttribute(n,c),$u(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Fe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function $u(e,t,i){let r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`,a=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`;return i.has(r)===!0||i.has(a)===!0?!1:(i.add(r),i.add(a),!0)}var Ku=Object.freeze({__proto__:null,BoxGeometry:wa,CapsuleGeometry:lf,CircleGeometry:cf,ConeGeometry:Wh,CylinderGeometry:Rs,DodecahedronGeometry:mf,EdgesGeometry:vf,ExtrudeGeometry:bf,IcosahedronGeometry:T0,LatheGeometry:Hh,OctahedronGeometry:Xh,PlaneGeometry:As,PolyhedronGeometry:vn,RingGeometry:jh,ShapeGeometry:Af,SphereGeometry:vs,TetrahedronGeometry:Lf,TorusGeometry:E0,TorusKnotGeometry:Uf,TubeGeometry:Nf,WireframeGeometry:Ff}),Bf=class extends Kt{static get type(){return"ShadowMaterial"}constructor(e){super(),this.isShadowMaterial=!0,this.color=new Le(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},kf=class extends ki{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},ln=class extends Kt{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fr,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zf=class extends ln{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Vf=class extends Kt{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new Le(16777215),this.specular=new Le(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fr,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=bs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Gf=class extends Kt{static get type(){return"MeshToonMaterial"}constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new Le(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fr,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Hf=class extends Kt{static get type(){return"MeshNormalMaterial"}constructor(e){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fr,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Wf=class extends Kt{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fr,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=bs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xf=class extends Kt{static get type(){return"MeshMatcapMaterial"}constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.color=new Le(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fr,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}},jf=class extends oi{static get type(){return"LineDashedMaterial"}constructor(e){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function fa(e,t,i){return!e||!i&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function qf(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Yf(e){function t(a,n){return e[a]-e[n]}let i=e.length,r=new Array(i);for(let a=0;a!==i;++a)r[a]=a;return r.sort(t),r}function oh(e,t,i){let r=e.length,a=new e.constructor(r);for(let n=0,s=0;s!==r;++n){let o=i[n]*t;for(let l=0;l!==t;++l)a[s++]=e[o+l]}return a}function qh(e,t,i,r){let a=1,n=e[0];for(;n!==void 0&&n[r]===void 0;)n=e[a++];if(n===void 0)return;let s=n[r];if(s!==void 0)if(Array.isArray(s))do s=n[r],s!==void 0&&(t.push(n.time),i.push.apply(i,s)),n=e[a++];while(n!==void 0);else if(s.toArray!==void 0)do s=n[r],s!==void 0&&(t.push(n.time),s.toArray(i,i.length)),n=e[a++];while(n!==void 0);else do s=n[r],s!==void 0&&(t.push(n.time),i.push(s)),n=e[a++];while(n!==void 0)}function ey(e,t,i,r,a=30){let n=e.clone();n.name=t;let s=[];for(let l=0;l<n.tracks.length;++l){let h=n.tracks[l],c=h.getValueSize(),u=[],d=[];for(let p=0;p<h.times.length;++p){let _=h.times[p]*a;if(!(_<i||_>=r)){u.push(h.times[p]);for(let v=0;v<c;++v)d.push(h.values[p*c+v])}}u.length!==0&&(h.times=fa(u,h.times.constructor),h.values=fa(d,h.values.constructor),s.push(h))}n.tracks=s;let o=1/0;for(let l=0;l<n.tracks.length;++l)o>n.tracks[l].times[0]&&(o=n.tracks[l].times[0]);for(let l=0;l<n.tracks.length;++l)n.tracks[l].shift(-1*o);return n.resetDuration(),n}function ty(e,t=0,i=e,r=30){r<=0&&(r=30);let a=i.tracks.length,n=t/r;for(let s=0;s<a;++s){let o=i.tracks[s],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let h=e.tracks.find(function(m){return m.name===o.name&&m.ValueTypeName===l});if(h===void 0)continue;let c=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(c=u/3);let d=0,p=h.getValueSize();h.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=p/3);let _=o.times.length-1,v;if(n<=o.times[0]){let m=c,M=u-c;v=o.values.slice(m,M)}else if(n>=o.times[_]){let m=_*u+c,M=m+u-c;v=o.values.slice(m,M)}else{let m=o.createInterpolant(),M=c,x=u-c;m.evaluate(n),v=m.resultBuffer.slice(M,x)}l==="quaternion"&&new pi().fromArray(v).normalize().conjugate().toArray(v);let g=h.times.length;for(let m=0;m<g;++m){let M=m*p+d;if(l==="quaternion")pi.multiplyQuaternionsFlat(h.values,M,v,0,h.values,M);else{let x=p-d*2;for(let S=0;S<x;++S)h.values[M+S]-=v[S]}}}return e.blendMode=bh,e}var iy={convertArray:fa,isTypedArray:qf,getKeyframeOrder:Yf,sortedArray:oh,flattenJSON:qh,subclip:ey,makeClipAdditive:ty},Ls=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];e:{t:{let n;i:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break t}n=t.length;break i}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break t}n=i,i=0;break i}break e}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zf=class extends Ls{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ca,endingEnd:ca}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case ua:a=e,s=2*t-i;break;case ls:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case ua:n=e,o=2*i-t;break;case ls:n=1,o=i+r[1]-r[0];break;default:n=e-1,o=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=a*h,this._offsetNext=n*h}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this._offsetPrev,c=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-t)/(r-t),_=p*p,v=_*p,g=-u*v+2*u*_-u*p,m=(1+u)*v+(-1.5-2*u)*_+(-.5+u)*p+1,M=(-1-d)*v+(1.5+d)*_+.5*p,x=d*v-d*_;for(let S=0;S!==s;++S)a[S]=g*n[h+S]+m*n[l+S]+M*n[o+S]+x*n[c+S];return a}},Yh=class extends Ls{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=(i-t)/(r-t),c=1-h;for(let u=0;u!==s;++u)a[u]=n[l+u]*c+n[o+u]*h;return a}},Qf=class extends Ls{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Vi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fa(t,this.TimeBufferType),this.values=fa(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:fa(e.times,Array),values:fa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Qf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case os:t=this.InterpolantFactoryMethodDiscrete;break;case M0:t=this.InterpolantFactoryMethodLinear;break;case Oo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return os;case this.InterpolantFactoryMethodLinear:return M0;case this.InterpolantFactoryMethodSmooth:return Oo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(r!==void 0&&qf(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Oo,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],h=e[s+1];if(l!==h&&(s!==1||l!==e[0]))if(r)o=!0;else{let c=s*i,u=c-i,d=c+i;for(let p=0;p!==i;++p){let _=t[c+p];if(_!==t[u+p]||_!==t[d+p]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let c=s*i,u=n*i;for(let d=0;d!==i;++d)t[u+d]=t[c+d]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Vi.prototype.TimeBufferType=Float32Array;Vi.prototype.ValueBufferType=Float32Array;Vi.prototype.DefaultInterpolation=M0;var Ta=class extends Vi{constructor(e,t,i){super(e,t,i)}};Ta.prototype.ValueTypeName="bool";Ta.prototype.ValueBufferType=Array;Ta.prototype.DefaultInterpolation=os;Ta.prototype.InterpolantFactoryMethodLinear=void 0;Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var Zh=class extends Vi{};Zh.prototype.ValueTypeName="color";var _s=class extends Vi{};_s.prototype.ValueTypeName="number";var Jf=class extends Ls{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let h=l+s;l!==h;l+=4)pi.slerpFlat(a,0,n,l-s,n,l,o);return a}},Is=class extends Vi{InterpolantFactoryMethodLinear(e){return new Jf(this.times,this.values,this.getValueSize(),e)}};Is.prototype.ValueTypeName="quaternion";Is.prototype.InterpolantFactoryMethodSmooth=void 0;var Ea=class extends Vi{constructor(e,t,i){super(e,t,i)}};Ea.prototype.ValueTypeName="string";Ea.prototype.ValueBufferType=Array;Ea.prototype.DefaultInterpolation=os;Ea.prototype.InterpolantFactoryMethodLinear=void 0;Ea.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Vi{};xs.prototype.ValueTypeName="vector";var ys=class{constructor(e="",t=-1,i=[],r=O0){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=bi(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,r=1/(e.fps||1);for(let n=0,s=i.length;n!==s;++n)t.push(ay(i[n]).scale(r));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a}static toJSON(e){let t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let a=0,n=i.length;a!==n;++a)t.push(Vi.toJSON(i[a]));return r}static CreateFromMorphTargetSequence(e,t,i,r){let a=t.length,n=[];for(let s=0;s<a;s++){let o=[],l=[];o.push((s+a-1)%a,s,(s+1)%a),l.push(0,1,0);let h=Yf(o);o=oh(o,1,h),l=oh(l,1,h),!r&&o[0]===0&&(o.push(a),l.push(l[0])),n.push(new _s(".morphTargetInfluences["+t[s].name+"]",o,l).scale(1/i))}return new this(e,-1,n)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let r={},a=/^([\w-]*?)([\d]+)$/;for(let s=0,o=e.length;s<o;s++){let l=e[s],h=l.name.match(a);if(h&&h.length>1){let c=h[1],u=r[c];u||(r[c]=u=[]),u.push(l)}}let n=[];for(let s in r)n.push(this.CreateFromMorphTargetSequence(s,r[s],t,i));return n}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(h,c,u,d,p){if(u.length!==0){let _=[],v=[];qh(u,_,v,d),_.length!==0&&p.push(new h(c,_,v))}},r=[],a=e.name||"default",n=e.fps||30,s=e.blendMode,o=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let c=l[h].keys;if(!(!c||c.length===0))if(c[0].morphTargets){let u={},d;for(d=0;d<c.length;d++)if(c[d].morphTargets)for(let p=0;p<c[d].morphTargets.length;p++)u[c[d].morphTargets[p]]=-1;for(let p in u){let _=[],v=[];for(let g=0;g!==c[d].morphTargets.length;++g){let m=c[d];_.push(m.time),v.push(m.morphTarget===p?1:0)}r.push(new _s(".morphTargetInfluence["+p+"]",_,v))}o=u.length*n}else{let u=".bones["+t[h].name+"]";i(xs,u+".position",c,"pos",r),i(Is,u+".quaternion",c,"rot",r),i(xs,u+".scale",c,"scl",r)}}return r.length===0?null:new this(a,o,r,s)}resetDuration(){let e=this.tracks,t=0;for(let i=0,r=e.length;i!==r;++i){let a=this.tracks[i];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function ry(e){switch(e.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return _s;case"vector":case"vector2":case"vector3":case"vector4":return xs;case"color":return Zh;case"quaternion":return Is;case"bool":case"boolean":return Ta;case"string":return Ea}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+e)}function ay(e){if(e.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=ry(e.type);if(e.times===void 0){let i=[],r=[];qh(e.keys,i,r,"value"),e.times=i,e.values=r}return t.parse!==void 0?t.parse(e):new t(e.name,e.times,e.values,e.interpolation)}var cr={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},Qh=class{constructor(e,t,i){let r=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){s++,a===!1&&r.onStart!==void 0&&r.onStart(h,n,s),a=!0},this.itemEnd=function(h){n++,r.onProgress!==void 0&&r.onProgress(h,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);return c!==-1&&l.splice(c,2),this},this.getHandler=function(h){for(let c=0,u=l.length;c<u;c+=2){let d=l[c],p=l[c+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},$f=new Qh,fi=class{constructor(e){this.manager=e!==void 0?e:$f,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};fi.DEFAULT_MATERIAL_NAME="__DEFAULT";var or={},ny=class extends Error{constructor(e,t){super(e),this.response=t}},vr=class extends fi{constructor(e){super(e)}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=cr.get(e);if(a!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0),a;if(or[e]!==void 0){or[e].push({onLoad:t,onProgress:i,onError:r});return}or[e]=[],or[e].push({onLoad:t,onProgress:i,onError:r});let n=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),s=this.mimeType,o=this.responseType;fetch(n).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=or[e],c=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0,_=0,v=new ReadableStream({start(g){m();function m(){c.read().then(({done:M,value:x})=>{if(M)g.close();else{_+=x.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:d});for(let F=0,E=h.length;F<E;F++){let C=h[F];C.onProgress&&C.onProgress(S)}g.enqueue(x),m()}},M=>{g.error(M)})}}});return new Response(v)}else throw new ny(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(o){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,s));case"json":return l.json();default:if(s===void 0)return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(s),c=h&&h[1]?h[1].toLowerCase():void 0,u=new TextDecoder(c);return l.arrayBuffer().then(d=>u.decode(d))}}}).then(l=>{cr.add(e,l);let h=or[e];delete or[e];for(let c=0,u=h.length;c<u;c++){let d=h[c];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=or[e];if(h===void 0)throw this.manager.itemError(e),l;delete or[e];for(let c=0,u=h.length;c<u;c++){let d=h[c];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}},sy=class extends fi{constructor(e){super(e)}load(e,t,i,r){let a=this,n=new vr(this.manager);n.setPath(this.path),n.setRequestHeader(this.requestHeader),n.setWithCredentials(this.withCredentials),n.load(e,function(s){try{t(a.parse(JSON.parse(s)))}catch(o){r?r(o):console.error(o),a.manager.itemError(e)}},i,r)}parse(e){let t=[];for(let i=0;i<e.length;i++){let r=ys.parse(e[i]);t.push(r)}return t}},oy=class extends fi{constructor(e){super(e)}load(e,t,i,r){let a=this,n=[],s=new G0,o=new vr(this.manager);o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(a.withCredentials);let l=0;function h(c){o.load(e[c],function(u){let d=a.parse(u,!0);n[c]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},l+=1,l===6&&(d.mipmapCount===1&&(s.minFilter=Bt),s.image=n,s.format=d.format,s.needsUpdate=!0,t&&t(s))},i,r)}if(Array.isArray(e))for(let c=0,u=e.length;c<u;++c)h(c);else o.load(e,function(c){let u=a.parse(c,!0);if(u.isCubemap){let d=u.mipmaps.length/u.mipmapCount;for(let p=0;p<d;p++){n[p]={mipmaps:[]};for(let _=0;_<u.mipmapCount;_++)n[p].mipmaps.push(u.mipmaps[p*u.mipmapCount+_]),n[p].format=u.format,n[p].width=u.width,n[p].height=u.height}s.image=n}else s.image.width=u.width,s.image.height=u.height,s.mipmaps=u.mipmaps;u.mipmapCount===1&&(s.minFilter=Bt),s.format=u.format,s.needsUpdate=!0,t&&t(s)},i,r);return s}},Ms=class extends fi{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,n=cr.get(e);if(n!==void 0)return a.manager.itemStart(e),setTimeout(function(){t&&t(n),a.manager.itemEnd(e)},0),n;let s=us("img");function o(){h(),cr.add(e,this),t&&t(this),a.manager.itemEnd(e)}function l(c){h(),r&&r(c),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){s.removeEventListener("load",o,!1),s.removeEventListener("error",l,!1)}return s.addEventListener("load",o,!1),s.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),a.manager.itemStart(e),s.src=e,s}},ly=class extends fi{constructor(e){super(e)}load(e,t,i,r){let a=new Ts;a.colorSpace=ui;let n=new Ms(this.manager);n.setCrossOrigin(this.crossOrigin),n.setPath(this.path);let s=0;function o(l){n.load(e[l],function(h){a.images[l]=h,s++,s===6&&(a.needsUpdate=!0,t&&t(a))},void 0,r)}for(let l=0;l<e.length;++l)o(l);return a}},hy=class extends fi{constructor(e){super(e)}load(e,t,i,r){let a=this,n=new Qi,s=new vr(this.manager);return s.setResponseType("arraybuffer"),s.setRequestHeader(this.requestHeader),s.setPath(this.path),s.setWithCredentials(a.withCredentials),s.load(e,function(o){let l;try{l=a.parse(o)}catch(h){if(r!==void 0)r(h);else{console.error(h);return}}l.image!==void 0?n.image=l.image:l.data!==void 0&&(n.image.width=l.width,n.image.height=l.height,n.image.data=l.data),n.wrapS=l.wrapS!==void 0?l.wrapS:Ri,n.wrapT=l.wrapT!==void 0?l.wrapT:Ri,n.magFilter=l.magFilter!==void 0?l.magFilter:Bt,n.minFilter=l.minFilter!==void 0?l.minFilter:Bt,n.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(n.colorSpace=l.colorSpace),l.flipY!==void 0&&(n.flipY=l.flipY),l.format!==void 0&&(n.format=l.format),l.type!==void 0&&(n.type=l.type),l.mipmaps!==void 0&&(n.mipmaps=l.mipmaps,n.minFilter=Yi),l.mipmapCount===1&&(n.minFilter=Bt),l.generateMipmaps!==void 0&&(n.generateMipmaps=l.generateMipmaps),n.needsUpdate=!0,t&&t(n,l)},i,r),n}},cy=class extends fi{constructor(e){super(e)}load(e,t,i,r){let a=new Wt,n=new Ms(this.manager);return n.setCrossOrigin(this.crossOrigin),n.setPath(this.path),n.load(e,function(s){a.image=s,a.needsUpdate=!0,t!==void 0&&t(a)},i,r),a}},Br=class extends dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Jh=class extends Br{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Hl=new Ke,ed=new D,td=new D,$h=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;ed.setFromMatrixPosition(e.matrixWorld),t.position.copy(ed),td.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(td),t.updateMatrixWorld(),Hl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Hl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},uy=class extends $h{constructor(){super(new jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=cn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,a=e.distance||t.far;(i!==t.fov||r!==t.aspect||a!==t.far)&&(t.fov=i,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Kf=class extends Br{constructor(e,t,i=0,r=Math.PI/3,a=0,n=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.distance=i,this.angle=r,this.penumbra=a,this.decay=n,this.map=null,this.shadow=new uy}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},id=new Ke,Hn=new D,Wl=new D,dy=class extends $h{constructor(){super(new jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ce(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),Hn.setFromMatrixPosition(e.matrixWorld),i.position.copy(Hn),Wl.copy(i.position),Wl.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Wl),i.updateMatrixWorld(),r.makeTranslation(-Hn.x,-Hn.y,-Hn.z),id.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(id)}},e1=class extends Br{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new dy}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},py=class extends $h{constructor(){super(new Cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Kh=class extends Br{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.shadow=new py}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},t1=class extends Br{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},i1=class extends Br{constructor(e,t,i=10,r=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=i,this.height=r}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},r1=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new D)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let i=e.x,r=e.y,a=e.z,n=this.coefficients;return t.copy(n[0]).multiplyScalar(.282095),t.addScaledVector(n[1],.488603*r),t.addScaledVector(n[2],.488603*a),t.addScaledVector(n[3],.488603*i),t.addScaledVector(n[4],1.092548*(i*r)),t.addScaledVector(n[5],1.092548*(r*a)),t.addScaledVector(n[6],.315392*(3*a*a-1)),t.addScaledVector(n[7],1.092548*(i*a)),t.addScaledVector(n[8],.546274*(i*i-r*r)),t}getIrradianceAt(e,t){let i=e.x,r=e.y,a=e.z,n=this.coefficients;return t.copy(n[0]).multiplyScalar(.886227),t.addScaledVector(n[1],2*.511664*r),t.addScaledVector(n[2],2*.511664*a),t.addScaledVector(n[3],2*.511664*i),t.addScaledVector(n[4],2*.429043*i*r),t.addScaledVector(n[5],2*.429043*r*a),t.addScaledVector(n[6],.743125*a*a-.247708),t.addScaledVector(n[7],2*.429043*i*a),t.addScaledVector(n[8],.429043*(i*i-r*r)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let i=0;i<9;i++)this.coefficients[i].addScaledVector(e.coefficients[i],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let i=0;i<9;i++)this.coefficients[i].lerp(e.coefficients[i],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let i=this.coefficients;for(let r=0;r<9;r++)i[r].fromArray(e,t+r*3);return this}toArray(e=[],t=0){let i=this.coefficients;for(let r=0;r<9;r++)i[r].toArray(e,t+r*3);return e}static getBasisAt(e,t){let i=e.x,r=e.y,a=e.z;t[0]=.282095,t[1]=.488603*r,t[2]=.488603*a,t[3]=.488603*i,t[4]=1.092548*i*r,t[5]=1.092548*r*a,t[6]=.315392*(3*a*a-1),t[7]=1.092548*i*a,t[8]=.546274*(i*i-r*r)}},a1=class extends Br{constructor(e=new r1,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},n1=class s1 extends fi{constructor(t){super(t),this.textures={}}load(t,i,r,a){let n=this,s=new vr(n.manager);s.setPath(n.path),s.setRequestHeader(n.requestHeader),s.setWithCredentials(n.withCredentials),s.load(t,function(o){try{i(n.parse(JSON.parse(o)))}catch(l){a?a(l):console.error(l),n.manager.itemError(t)}},r,a)}parse(t){let i=this.textures;function r(n){return i[n]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",n),i[n]}let a=this.createMaterialFromType(t.type);if(t.uuid!==void 0&&(a.uuid=t.uuid),t.name!==void 0&&(a.name=t.name),t.color!==void 0&&a.color!==void 0&&a.color.setHex(t.color),t.roughness!==void 0&&(a.roughness=t.roughness),t.metalness!==void 0&&(a.metalness=t.metalness),t.sheen!==void 0&&(a.sheen=t.sheen),t.sheenColor!==void 0&&(a.sheenColor=new Le().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(a.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&a.emissive!==void 0&&a.emissive.setHex(t.emissive),t.specular!==void 0&&a.specular!==void 0&&a.specular.setHex(t.specular),t.specularIntensity!==void 0&&(a.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&a.specularColor!==void 0&&a.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(a.shininess=t.shininess),t.clearcoat!==void 0&&(a.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(a.dispersion=t.dispersion),t.iridescence!==void 0&&(a.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(a.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(a.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(a.transmission=t.transmission),t.thickness!==void 0&&(a.thickness=t.thickness),t.attenuationDistance!==void 0&&(a.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&a.attenuationColor!==void 0&&a.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(a.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(a.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(a.fog=t.fog),t.flatShading!==void 0&&(a.flatShading=t.flatShading),t.blending!==void 0&&(a.blending=t.blending),t.combine!==void 0&&(a.combine=t.combine),t.side!==void 0&&(a.side=t.side),t.shadowSide!==void 0&&(a.shadowSide=t.shadowSide),t.opacity!==void 0&&(a.opacity=t.opacity),t.transparent!==void 0&&(a.transparent=t.transparent),t.alphaTest!==void 0&&(a.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(a.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(a.depthFunc=t.depthFunc),t.depthTest!==void 0&&(a.depthTest=t.depthTest),t.depthWrite!==void 0&&(a.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(a.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(a.blendSrc=t.blendSrc),t.blendDst!==void 0&&(a.blendDst=t.blendDst),t.blendEquation!==void 0&&(a.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(a.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(a.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(a.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&a.blendColor!==void 0&&a.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(a.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(a.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(a.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(a.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(a.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(a.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(a.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(a.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(a.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(a.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(a.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(a.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(a.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(a.rotation=t.rotation),t.linewidth!==void 0&&(a.linewidth=t.linewidth),t.dashSize!==void 0&&(a.dashSize=t.dashSize),t.gapSize!==void 0&&(a.gapSize=t.gapSize),t.scale!==void 0&&(a.scale=t.scale),t.polygonOffset!==void 0&&(a.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(a.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(a.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(a.dithering=t.dithering),t.alphaToCoverage!==void 0&&(a.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(a.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(a.forceSinglePass=t.forceSinglePass),t.visible!==void 0&&(a.visible=t.visible),t.toneMapped!==void 0&&(a.toneMapped=t.toneMapped),t.userData!==void 0&&(a.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?a.vertexColors=t.vertexColors>0:a.vertexColors=t.vertexColors),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(a.uniforms[n]={},s.type){case"t":a.uniforms[n].value=r(s.value);break;case"c":a.uniforms[n].value=new Le().setHex(s.value);break;case"v2":a.uniforms[n].value=new ce().fromArray(s.value);break;case"v3":a.uniforms[n].value=new D().fromArray(s.value);break;case"v4":a.uniforms[n].value=new lt().fromArray(s.value);break;case"m3":a.uniforms[n].value=new rt().fromArray(s.value);break;case"m4":a.uniforms[n].value=new Ke().fromArray(s.value);break;default:a.uniforms[n].value=s.value}}if(t.defines!==void 0&&(a.defines=t.defines),t.vertexShader!==void 0&&(a.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(a.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(a.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)a.extensions[n]=t.extensions[n];if(t.lights!==void 0&&(a.lights=t.lights),t.clipping!==void 0&&(a.clipping=t.clipping),t.size!==void 0&&(a.size=t.size),t.sizeAttenuation!==void 0&&(a.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(a.map=r(t.map)),t.matcap!==void 0&&(a.matcap=r(t.matcap)),t.alphaMap!==void 0&&(a.alphaMap=r(t.alphaMap)),t.bumpMap!==void 0&&(a.bumpMap=r(t.bumpMap)),t.bumpScale!==void 0&&(a.bumpScale=t.bumpScale),t.normalMap!==void 0&&(a.normalMap=r(t.normalMap)),t.normalMapType!==void 0&&(a.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),a.normalScale=new ce().fromArray(n)}return t.displacementMap!==void 0&&(a.displacementMap=r(t.displacementMap)),t.displacementScale!==void 0&&(a.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(a.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(a.roughnessMap=r(t.roughnessMap)),t.metalnessMap!==void 0&&(a.metalnessMap=r(t.metalnessMap)),t.emissiveMap!==void 0&&(a.emissiveMap=r(t.emissiveMap)),t.emissiveIntensity!==void 0&&(a.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(a.specularMap=r(t.specularMap)),t.specularIntensityMap!==void 0&&(a.specularIntensityMap=r(t.specularIntensityMap)),t.specularColorMap!==void 0&&(a.specularColorMap=r(t.specularColorMap)),t.envMap!==void 0&&(a.envMap=r(t.envMap)),t.envMapRotation!==void 0&&a.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(a.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(a.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(a.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(a.lightMap=r(t.lightMap)),t.lightMapIntensity!==void 0&&(a.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(a.aoMap=r(t.aoMap)),t.aoMapIntensity!==void 0&&(a.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(a.gradientMap=r(t.gradientMap)),t.clearcoatMap!==void 0&&(a.clearcoatMap=r(t.clearcoatMap)),t.clearcoatRoughnessMap!==void 0&&(a.clearcoatRoughnessMap=r(t.clearcoatRoughnessMap)),t.clearcoatNormalMap!==void 0&&(a.clearcoatNormalMap=r(t.clearcoatNormalMap)),t.clearcoatNormalScale!==void 0&&(a.clearcoatNormalScale=new ce().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(a.iridescenceMap=r(t.iridescenceMap)),t.iridescenceThicknessMap!==void 0&&(a.iridescenceThicknessMap=r(t.iridescenceThicknessMap)),t.transmissionMap!==void 0&&(a.transmissionMap=r(t.transmissionMap)),t.thicknessMap!==void 0&&(a.thicknessMap=r(t.thicknessMap)),t.anisotropyMap!==void 0&&(a.anisotropyMap=r(t.anisotropyMap)),t.sheenColorMap!==void 0&&(a.sheenColorMap=r(t.sheenColorMap)),t.sheenRoughnessMap!==void 0&&(a.sheenRoughnessMap=r(t.sheenRoughnessMap)),a}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return s1.createMaterialFromType(t)}static createMaterialFromType(t){let i={ShadowMaterial:Bf,SpriteMaterial:Uh,RawShaderMaterial:kf,ShaderMaterial:ki,PointsMaterial:Oh,MeshPhysicalMaterial:zf,MeshStandardMaterial:ln,MeshPhongMaterial:Vf,MeshToonMaterial:Gf,MeshNormalMaterial:Hf,MeshLambertMaterial:Wf,MeshDepthMaterial:Lh,MeshDistanceMaterial:Ih,MeshBasicMaterial:Li,MeshMatcapMaterial:Xf,LineDashedMaterial:jf,LineBasicMaterial:oi,Material:Kt};return new i[t]}},lh=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,r=e.length;i<r;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},o1=class extends at{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},l1=class extends fi{constructor(e){super(e)}load(e,t,i,r){let a=this,n=new vr(a.manager);n.setPath(a.path),n.setRequestHeader(a.requestHeader),n.setWithCredentials(a.withCredentials),n.load(e,function(s){try{t(a.parse(JSON.parse(s)))}catch(o){r?r(o):console.error(o),a.manager.itemError(e)}},i,r)}parse(e){let t={},i={};function r(u,d){if(t[d]!==void 0)return t[d];let p=u.interleavedBuffers[d],_=a(u,p.buffer),v=an(p.type,_),g=new V0(v,p.stride);return g.uuid=p.uuid,t[d]=g,g}function a(u,d){if(i[d]!==void 0)return i[d];let p=u.arrayBuffers[d],_=new Uint32Array(p).buffer;return i[d]=_,_}let n=e.isInstancedBufferGeometry?new o1:new at,s=e.data.index;if(s!==void 0){let u=an(s.type,s.array);n.setIndex(new ft(u,1))}let o=e.data.attributes;for(let u in o){let d=o[u],p;if(d.isInterleavedBufferAttribute){let _=r(e.data,d.data);p=new ds(_,d.itemSize,d.offset,d.normalized)}else{let _=an(d.type,d.array),v=d.isInstancedBufferAttribute?dn:ft;p=new v(_,d.itemSize,d.normalized)}d.name!==void 0&&(p.name=d.name),d.usage!==void 0&&p.setUsage(d.usage),n.setAttribute(u,p)}let l=e.data.morphAttributes;if(l)for(let u in l){let d=l[u],p=[];for(let _=0,v=d.length;_<v;_++){let g=d[_],m;if(g.isInterleavedBufferAttribute){let M=r(e.data,g.data);m=new ds(M,g.itemSize,g.offset,g.normalized)}else{let M=an(g.type,g.array);m=new ft(M,g.itemSize,g.normalized)}g.name!==void 0&&(m.name=g.name),p.push(m)}n.morphAttributes[u]=p}e.data.morphTargetsRelative&&(n.morphTargetsRelative=!0);let h=e.data.groups||e.data.drawcalls||e.data.offsets;if(h!==void 0)for(let u=0,d=h.length;u!==d;++u){let p=h[u];n.addGroup(p.start,p.count,p.materialIndex)}let c=e.data.boundingSphere;if(c!==void 0){let u=new D;c.center!==void 0&&u.fromArray(c.center),n.boundingSphere=new $t(u,c.radius)}return e.name&&(n.name=e.name),e.userData&&(n.userData=e.userData),n}},fy=class extends fi{constructor(e){super(e)}load(e,t,i,r){let a=this,n=this.path===""?lh.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||n;let s=new vr(this.manager);s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(o){let l=null;try{l=JSON.parse(o)}catch(c){r!==void 0&&r(c),console.error("THREE:ObjectLoader: Can't parse "+e+".",c.message);return}let h=l.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){r!==void 0&&r(new Error("THREE.ObjectLoader: Can't load "+e)),console.error("THREE.ObjectLoader: Can't load "+e);return}a.parse(l,t)},i,r)}async loadAsync(e,t){let i=this,r=this.path===""?lh.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||r;let a=new vr(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials);let n=await a.loadAsync(e,t),s=JSON.parse(n),o=s.metadata;if(o===void 0||o.type===void 0||o.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await i.parseAsync(s)}parse(e,t){let i=this.parseAnimations(e.animations),r=this.parseShapes(e.shapes),a=this.parseGeometries(e.geometries,r),n=this.parseImages(e.images,function(){t!==void 0&&t(l)}),s=this.parseTextures(e.textures,n),o=this.parseMaterials(e.materials,s),l=this.parseObject(e.object,a,o,s,i),h=this.parseSkeletons(e.skeletons,l);if(this.bindSkeletons(l,h),this.bindLightTargets(l),t!==void 0){let c=!1;for(let u in n)if(n[u].data instanceof HTMLImageElement){c=!0;break}c===!1&&t(l)}return l}async parseAsync(e){let t=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,i),a=await this.parseImagesAsync(e.images),n=this.parseTextures(e.textures,a),s=this.parseMaterials(e.materials,n),o=this.parseObject(e.object,r,s,n,t),l=this.parseSkeletons(e.skeletons,o);return this.bindSkeletons(o,l),this.bindLightTargets(o),o}parseShapes(e){let t={};if(e!==void 0)for(let i=0,r=e.length;i<r;i++){let a=new _a().fromJSON(e[i]);t[a.uuid]=a}return t}parseSkeletons(e,t){let i={},r={};if(t.traverse(function(a){a.isBone&&(r[a.uuid]=a)}),e!==void 0)for(let a=0,n=e.length;a<n;a++){let s=new Zp().fromJSON(e[a],r);i[s.uuid]=s}return i}parseGeometries(e,t){let i={};if(e!==void 0){let r=new l1;for(let a=0,n=e.length;a<n;a++){let s,o=e[a];switch(o.type){case"BufferGeometry":case"InstancedBufferGeometry":s=r.parse(o);break;default:o.type in Ku?s=Ku[o.type].fromJSON(o,t):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${o.type}"`)}s.uuid=o.uuid,o.name!==void 0&&(s.name=o.name),o.userData!==void 0&&(s.userData=o.userData),i[o.uuid]=s}}return i}parseMaterials(e,t){let i={},r={};if(e!==void 0){let a=new n1;a.setTextures(t);for(let n=0,s=e.length;n<s;n++){let o=e[n];i[o.uuid]===void 0&&(i[o.uuid]=a.parse(o)),r[o.uuid]=i[o.uuid]}}return r}parseAnimations(e){let t={};if(e!==void 0)for(let i=0;i<e.length;i++){let r=e[i],a=ys.parse(r);t[a.uuid]=a}return t}parseImages(e,t){let i=this,r={},a;function n(o){return i.manager.itemStart(o),a.load(o,function(){i.manager.itemEnd(o)},void 0,function(){i.manager.itemError(o),i.manager.itemEnd(o)})}function s(o){if(typeof o=="string"){let l=o,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(l)?l:i.resourcePath+l;return n(h)}else return o.data?{data:an(o.type,o.data),width:o.width,height:o.height}:null}if(e!==void 0&&e.length>0){let o=new Qh(t);a=new Ms(o),a.setCrossOrigin(this.crossOrigin);for(let l=0,h=e.length;l<h;l++){let c=e[l],u=c.url;if(Array.isArray(u)){let d=[];for(let p=0,_=u.length;p<_;p++){let v=u[p],g=s(v);g!==null&&(g instanceof HTMLImageElement?d.push(g):d.push(new Qi(g.data,g.width,g.height)))}r[c.uuid]=new da(d)}else{let d=s(c.url);r[c.uuid]=new da(d)}}}return r}async parseImagesAsync(e){let t=this,i={},r;async function a(n){if(typeof n=="string"){let s=n,o=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(s)?s:t.resourcePath+s;return await r.loadAsync(o)}else return n.data?{data:an(n.type,n.data),width:n.width,height:n.height}:null}if(e!==void 0&&e.length>0){r=new Ms(this.manager),r.setCrossOrigin(this.crossOrigin);for(let n=0,s=e.length;n<s;n++){let o=e[n],l=o.url;if(Array.isArray(l)){let h=[];for(let c=0,u=l.length;c<u;c++){let d=l[c],p=await a(d);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new Qi(p.data,p.width,p.height)))}i[o.uuid]=new da(h)}else{let h=await a(o.url);i[o.uuid]=new da(h)}}}return i}parseTextures(e,t){function i(a,n){return typeof a=="number"?a:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",a),n[a])}let r={};if(e!==void 0)for(let a=0,n=e.length;a<n;a++){let s=e[a];s.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',s.uuid),t[s.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",s.image);let o=t[s.image],l=o.data,h;Array.isArray(l)?(h=new Ts,l.length===6&&(h.needsUpdate=!0)):(l&&l.data?h=new Qi:h=new Wt,l&&(h.needsUpdate=!0)),h.source=o,h.uuid=s.uuid,s.name!==void 0&&(h.name=s.name),s.mapping!==void 0&&(h.mapping=i(s.mapping,my)),s.channel!==void 0&&(h.channel=s.channel),s.offset!==void 0&&h.offset.fromArray(s.offset),s.repeat!==void 0&&h.repeat.fromArray(s.repeat),s.center!==void 0&&h.center.fromArray(s.center),s.rotation!==void 0&&(h.rotation=s.rotation),s.wrap!==void 0&&(h.wrapS=i(s.wrap[0],rd),h.wrapT=i(s.wrap[1],rd)),s.format!==void 0&&(h.format=s.format),s.internalFormat!==void 0&&(h.internalFormat=s.internalFormat),s.type!==void 0&&(h.type=s.type),s.colorSpace!==void 0&&(h.colorSpace=s.colorSpace),s.minFilter!==void 0&&(h.minFilter=i(s.minFilter,ad)),s.magFilter!==void 0&&(h.magFilter=i(s.magFilter,ad)),s.anisotropy!==void 0&&(h.anisotropy=s.anisotropy),s.flipY!==void 0&&(h.flipY=s.flipY),s.generateMipmaps!==void 0&&(h.generateMipmaps=s.generateMipmaps),s.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=s.premultiplyAlpha),s.unpackAlignment!==void 0&&(h.unpackAlignment=s.unpackAlignment),s.compareFunction!==void 0&&(h.compareFunction=s.compareFunction),s.userData!==void 0&&(h.userData=s.userData),r[s.uuid]=h}return r}parseObject(e,t,i,r,a){let n;function s(u){return t[u]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",u),t[u]}function o(u){if(u!==void 0){if(Array.isArray(u)){let d=[];for(let p=0,_=u.length;p<_;p++){let v=u[p];i[v]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",v),d.push(i[v])}return d}return i[u]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",u),i[u]}}function l(u){return r[u]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",u),r[u]}let h,c;switch(e.type){case"Scene":n=new Ph,e.background!==void 0&&(Number.isInteger(e.background)?n.background=new Le(e.background):n.background=l(e.background)),e.environment!==void 0&&(n.environment=l(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?n.fog=new Gp(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(n.fog=new zp(e.fog.color,e.fog.density)),e.fog.name!==""&&(n.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(n.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(n.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&n.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(n.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&n.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":n=new jt(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(n.focus=e.focus),e.zoom!==void 0&&(n.zoom=e.zoom),e.filmGauge!==void 0&&(n.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(n.filmOffset=e.filmOffset),e.view!==void 0&&(n.view=Object.assign({},e.view));break;case"OrthographicCamera":n=new Cs(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(n.zoom=e.zoom),e.view!==void 0&&(n.view=Object.assign({},e.view));break;case"AmbientLight":n=new t1(e.color,e.intensity);break;case"DirectionalLight":n=new Kh(e.color,e.intensity),n.target=e.target||"";break;case"PointLight":n=new e1(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":n=new i1(e.color,e.intensity,e.width,e.height);break;case"SpotLight":n=new Kf(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),n.target=e.target||"";break;case"HemisphereLight":n=new Jh(e.color,e.groundColor,e.intensity);break;case"LightProbe":n=new a1().fromJSON(e);break;case"SkinnedMesh":h=s(e.geometry),c=o(e.material),n=new Yp(h,c),e.bindMode!==void 0&&(n.bindMode=e.bindMode),e.bindMatrix!==void 0&&n.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(n.skeleton=e.skeleton);break;case"Mesh":h=s(e.geometry),c=o(e.material),n=new Pt(h,c);break;case"InstancedMesh":h=s(e.geometry),c=o(e.material);let u=e.count,d=e.instanceMatrix,p=e.instanceColor;n=new Nh(h,c,u),n.instanceMatrix=new dn(new Float32Array(d.array),16),p!==void 0&&(n.instanceColor=new dn(new Float32Array(p.array),p.itemSize));break;case"BatchedMesh":h=s(e.geometry),c=o(e.material),n=new Jp(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,c),n.geometry=h,n.perObjectFrustumCulled=e.perObjectFrustumCulled,n.sortObjects=e.sortObjects,n._drawRanges=e.drawRanges,n._reservedRanges=e.reservedRanges,n._visibility=e.visibility,n._active=e.active,n._bounds=e.bounds.map(_=>{let v=new si;v.min.fromArray(_.boxMin),v.max.fromArray(_.boxMax);let g=new $t;return g.radius=_.sphereRadius,g.center.fromArray(_.sphereCenter),{boxInitialized:_.boxInitialized,box:v,sphereInitialized:_.sphereInitialized,sphere:g}}),n._maxInstanceCount=e.maxInstanceCount,n._maxVertexCount=e.maxVertexCount,n._maxIndexCount=e.maxIndexCount,n._geometryInitialized=e.geometryInitialized,n._geometryCount=e.geometryCount,n._matricesTexture=l(e.matricesTexture.uuid),e.colorsTexture!==void 0&&(n._colorsTexture=l(e.colorsTexture.uuid));break;case"LOD":n=new qp;break;case"Line":n=new Or(s(e.geometry),o(e.material));break;case"LineLoop":n=new $p(s(e.geometry),o(e.material));break;case"LineSegments":n=new Ki(s(e.geometry),o(e.material));break;case"PointCloud":case"Points":n=new Kp(s(e.geometry),o(e.material));break;case"Sprite":n=new jp(o(e.material));break;case"Group":n=new pa;break;case"Bone":n=new Dh;break;default:n=new dt}if(n.uuid=e.uuid,e.name!==void 0&&(n.name=e.name),e.matrix!==void 0?(n.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(n.matrixAutoUpdate=e.matrixAutoUpdate),n.matrixAutoUpdate&&n.matrix.decompose(n.position,n.quaternion,n.scale)):(e.position!==void 0&&n.position.fromArray(e.position),e.rotation!==void 0&&n.rotation.fromArray(e.rotation),e.quaternion!==void 0&&n.quaternion.fromArray(e.quaternion),e.scale!==void 0&&n.scale.fromArray(e.scale)),e.up!==void 0&&n.up.fromArray(e.up),e.castShadow!==void 0&&(n.castShadow=e.castShadow),e.receiveShadow!==void 0&&(n.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(n.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(n.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(n.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(n.shadow.radius=e.shadow.radius),e.shadow.mapSize!==void 0&&n.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.camera!==void 0&&(n.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(n.visible=e.visible),e.frustumCulled!==void 0&&(n.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(n.renderOrder=e.renderOrder),e.userData!==void 0&&(n.userData=e.userData),e.layers!==void 0&&(n.layers.mask=e.layers),e.children!==void 0){let u=e.children;for(let d=0;d<u.length;d++)n.add(this.parseObject(u[d],t,i,r,a))}if(e.animations!==void 0){let u=e.animations;for(let d=0;d<u.length;d++){let p=u[d];n.animations.push(a[p])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(n.autoUpdate=e.autoUpdate);let u=e.levels;for(let d=0;d<u.length;d++){let p=u[d],_=n.getObjectByProperty("uuid",p.object);_!==void 0&&n.addLevel(_,p.distance,p.hysteresis)}}return n}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(i){if(i.isSkinnedMesh===!0&&i.skeleton!==void 0){let r=t[i.skeleton];r===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",i.skeleton):i.bind(r,i.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let i=t.target,r=e.getObjectByProperty("uuid",i);r!==void 0?t.target=r:t.target=new dt}})}},my={UVMapping:R0,CubeReflectionMapping:mr,CubeRefractionMapping:Nr,EquirectangularReflectionMapping:rs,EquirectangularRefractionMapping:as,CubeUVReflectionMapping:pn},rd={RepeatWrapping:ns,ClampToEdgeWrapping:Ri,MirroredRepeatWrapping:ss},ad={NearestFilter:qt,NearestMipmapNearestFilter:dh,NearestMipmapLinearFilter:rn,LinearFilter:Bt,LinearMipmapNearestFilter:Yn,LinearMipmapLinearFilter:Yi},gy=class extends fi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,n=cr.get(e);if(n!==void 0){if(a.manager.itemStart(e),n.then){n.then(l=>{t&&t(l),a.manager.itemEnd(e)}).catch(l=>{r&&r(l)});return}return setTimeout(function(){t&&t(n),a.manager.itemEnd(e)},0),n}let s={};s.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",s.headers=this.requestHeader;let o=fetch(e,s).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(l){return cr.add(e,l),t&&t(l),a.manager.itemEnd(e),l}).catch(function(l){r&&r(l),cr.remove(e),a.manager.itemError(e),a.manager.itemEnd(e)});cr.add(e,o),a.manager.itemStart(e)}},Ro,ec=class{static getContext(){return Ro===void 0&&(Ro=new(window.AudioContext||window.webkitAudioContext)),Ro}static setContext(e){Ro=e}},vy=class extends fi{constructor(e){super(e)}load(e,t,i,r){let a=this,n=new vr(this.manager);n.setResponseType("arraybuffer"),n.setPath(this.path),n.setRequestHeader(this.requestHeader),n.setWithCredentials(this.withCredentials),n.load(e,function(o){try{let l=o.slice(0);ec.getContext().decodeAudioData(l,function(h){t(h)}).catch(s)}catch(l){s(l)}},i,r);function s(o){r?r(o):console.error(o),a.manager.itemError(e)}}},nd=new Ke,sd=new Ke,ta=new Ke,_y=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new jt,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new jt,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,ta.copy(e.projectionMatrix);let i=t.eyeSep/2,r=i*t.near/t.focus,a=t.near*Math.tan(va*t.fov*.5)/t.zoom,n,s;sd.elements[12]=-i,nd.elements[12]=i,n=-a*t.aspect+r,s=a*t.aspect+r,ta.elements[0]=2*t.near/(s-n),ta.elements[8]=(s+n)/(s-n),this.cameraL.projectionMatrix.copy(ta),n=-a*t.aspect-r,s=a*t.aspect-r,ta.elements[0]=2*t.near/(s-n),ta.elements[8]=(s+n)/(s-n),this.cameraR.projectionMatrix.copy(ta)}this.cameraL.matrixWorld.copy(e.matrixWorld).multiply(sd),this.cameraR.matrixWorld.copy(e.matrixWorld).multiply(nd)}},h1=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=od(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=od();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function od(){return performance.now()}var ia=new D,ld=new pi,xy=new D,ra=new D,yy=class extends dt{constructor(){super(),this.type="AudioListener",this.context=ec.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new h1}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e);let t=this.context.listener,i=this.up;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(ia,ld,xy),ra.set(0,0,-1).applyQuaternion(ld),t.positionX){let r=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(ia.x,r),t.positionY.linearRampToValueAtTime(ia.y,r),t.positionZ.linearRampToValueAtTime(ia.z,r),t.forwardX.linearRampToValueAtTime(ra.x,r),t.forwardY.linearRampToValueAtTime(ra.y,r),t.forwardZ.linearRampToValueAtTime(ra.z,r),t.upX.linearRampToValueAtTime(i.x,r),t.upY.linearRampToValueAtTime(i.y,r),t.upZ.linearRampToValueAtTime(i.z,r)}else t.setPosition(ia.x,ia.y,ia.z),t.setOrientation(ra.x,ra.y,ra.z,i.x,i.y,i.z)}},c1=class extends dt{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}},aa=new D,hd=new pi,My=new D,na=new D,by=class extends c1{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){super.connect(),this.panner.connect(this.gain)}disconnect(){super.disconnect(),this.panner.disconnect(this.gain)}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,i){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=i,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(aa,hd,My),na.set(0,0,1).applyQuaternion(hd);let t=this.panner;if(t.positionX){let i=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(aa.x,i),t.positionY.linearRampToValueAtTime(aa.y,i),t.positionZ.linearRampToValueAtTime(aa.z,i),t.orientationX.linearRampToValueAtTime(na.x,i),t.orientationY.linearRampToValueAtTime(na.y,i),t.orientationZ.linearRampToValueAtTime(na.z,i)}else t.setPosition(aa.x,aa.y,aa.z),t.setOrientation(na.x,na.y,na.z)}},Sy=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let i=0;i<t.length;i++)e+=t[i];return e/t.length}},u1=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let r,a,n;switch(t){case"quaternion":r=this._slerp,a=this._slerpAdditive,n=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":r=this._select,a=this._select,n=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:r=this._lerp,a=this._lerpAdditive,n=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=a,this._setIdentity=n,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,r=this.valueSize,a=e*r+r,n=this.cumulativeWeight;if(n===0){for(let s=0;s!==r;++s)i[a+s]=i[s];n=t}else{n+=t;let s=t/n;this._mixBufferRegion(i,a,0,s,r)}this.cumulativeWeight=n}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,r=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,r=e*t+t,a=this.cumulativeWeight,n=this.cumulativeWeightAdditive,s=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,a<1){let o=t*this._origIndex;this._mixBufferRegion(i,r,o,1-a,t)}n>0&&this._mixBufferRegionAdditive(i,r,this._addIndex*t,1,t);for(let o=t,l=t+t;o!==l;++o)if(i[o]!==i[o+t]){s.setValue(i,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,r=i*this._origIndex;e.getValue(t,r);for(let a=i,n=r;a!==n;++a)t[a]=t[r+a%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,r,a){if(r>=.5)for(let n=0;n!==a;++n)e[t+n]=e[i+n]}_slerp(e,t,i,r){pi.slerpFlat(e,t,e,t,e,i,r)}_slerpAdditive(e,t,i,r,a){let n=this._workIndex*a;pi.multiplyQuaternionsFlat(e,n,e,t,e,i),pi.slerpFlat(e,t,e,t,e,n,r)}_lerp(e,t,i,r,a){let n=1-r;for(let s=0;s!==a;++s){let o=t+s;e[o]=e[o]*n+e[i+s]*r}}_lerpAdditive(e,t,i,r,a){for(let n=0;n!==a;++n){let s=t+n;e[s]=e[s]+e[i+n]*r}}},tc="\\[\\]\\.:\\/",wy=new RegExp("["+tc+"]","g"),ic="[^"+tc+"]",Ty="[^"+tc.replace("\\.","")+"]",Ey=/((?:WC+[\/:])*)/.source.replace("WC",ic),Ay=/(WCOD+)?/.source.replace("WCOD",Ty),Cy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ic),Ry=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ic),Ly=new RegExp("^"+Ey+Ay+Cy+Ry+"$"),Iy=["material","materials","bones","map"],Py=class{constructor(e,t,i){let r=i||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},vt=class tn{constructor(t,i,r){this.path=i,this.parsedPath=r||tn.parseTrackName(i),this.node=tn.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new tn.Composite(t,i,r):new tn(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wy,"")}static parseTrackName(t){let i=Ly.exec(t);if(i===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);Iy.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=tn.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let h=i.objectIndex;switch(r){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let s=t[a];if(s===void 0){let h=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=Py;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Uy=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=bi(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let i=0,r=arguments.length;i!==r;++i)e[arguments[i].uuid]=i;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,i=this._paths,r=this._parsedPaths,a=this._bindings,n=a.length,s,o=e.length,l=this.nCachedObjects_;for(let h=0,c=arguments.length;h!==c;++h){let u=arguments[h],d=u.uuid,p=t[d];if(p===void 0){p=o++,t[d]=p,e.push(u);for(let _=0,v=n;_!==v;++_)a[_].push(new vt(u,i[_],r[_]))}else if(p<l){s=e[p];let _=--l,v=e[_];t[v.uuid]=p,e[p]=v,t[d]=_,e[_]=u;for(let g=0,m=n;g!==m;++g){let M=a[g],x=M[_],S=M[p];M[p]=x,S===void 0&&(S=new vt(u,i[g],r[g])),M[_]=S}}else e[p]!==s&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=l}remove(){let e=this._objects,t=this._indicesByUUID,i=this._bindings,r=i.length,a=this.nCachedObjects_;for(let n=0,s=arguments.length;n!==s;++n){let o=arguments[n],l=o.uuid,h=t[l];if(h!==void 0&&h>=a){let c=a++,u=e[c];t[u.uuid]=h,e[h]=u,t[l]=c,e[c]=o;for(let d=0,p=r;d!==p;++d){let _=i[d],v=_[c],g=_[h];_[h]=v,_[c]=g}}}this.nCachedObjects_=a}uncache(){let e=this._objects,t=this._indicesByUUID,i=this._bindings,r=i.length,a=this.nCachedObjects_,n=e.length;for(let s=0,o=arguments.length;s!==o;++s){let l=arguments[s],h=l.uuid,c=t[h];if(c!==void 0)if(delete t[h],c<a){let u=--a,d=e[u],p=--n,_=e[p];t[d.uuid]=c,e[c]=d,t[_.uuid]=u,e[u]=_,e.pop();for(let v=0,g=r;v!==g;++v){let m=i[v],M=m[u],x=m[p];m[c]=M,m[u]=x,m.pop()}}else{let u=--n,d=e[u];u>0&&(t[d.uuid]=c),e[c]=d,e.pop();for(let p=0,_=r;p!==_;++p){let v=i[p];v[c]=v[u],v.pop()}}}this.nCachedObjects_=a}subscribe_(e,t){let i=this._bindingsIndicesByPath,r=i[e],a=this._bindings;if(r!==void 0)return a[r];let n=this._paths,s=this._parsedPaths,o=this._objects,l=o.length,h=this.nCachedObjects_,c=new Array(l);r=a.length,i[e]=r,n.push(e),s.push(t),a.push(c);for(let u=h,d=o.length;u!==d;++u){let p=o[u];c[u]=new vt(p,e,t)}return c}unsubscribe_(e){let t=this._bindingsIndicesByPath,i=t[e];if(i!==void 0){let r=this._paths,a=this._parsedPaths,n=this._bindings,s=n.length-1,o=n[s],l=e[s];t[l]=i,n[i]=o,n.pop(),a[i]=a[s],a.pop(),r[i]=r[s],r.pop()}}},d1=class{constructor(e,t,i=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=r;let a=t.tracks,n=a.length,s=new Array(n),o={endingStart:ca,endingEnd:ca};for(let l=0;l!==n;++l){let h=a[l].createInterpolant(null);s[l]=h,h.settings=o}this._interpolantSettings=o,this._interpolants=s,this._propertyBindings=new Array(n),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=rp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i){if(e.fadeOut(t),this.fadeIn(t),i){let r=this._clip.duration,a=e._clip.duration,n=a/r,s=r/a;e.warp(1,n,t),this.warp(s,1,t)}return this}crossFadeTo(e,t,i){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let r=this._mixer,a=r.time,n=this.timeScale,s=this._timeScaleInterpolant;s===null&&(s=r._lendControlInterpolant(),this._timeScaleInterpolant=s);let o=s.parameterPositions,l=s.sampleValues;return o[0]=a,o[1]=a+i,l[0]=e/n,l[1]=t/n,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,r){if(!this.enabled){this._updateWeight(e);return}let a=this._startTime;if(a!==null){let o=(e-a)*i;o<0||i===0?t=0:(this._startTime=null,t=i*o)}t*=this._updateTimeScale(e);let n=this._updateTime(t),s=this._updateWeight(e);if(s>0){let o=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case bh:for(let h=0,c=o.length;h!==c;++h)o[h].evaluate(n),l[h].accumulateAdditive(s);break;case O0:default:for(let h=0,c=o.length;h!==c;++h)o[h].evaluate(n),l[h].accumulate(r,s)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let r=i.evaluate(e)[0];t*=r,e>i.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let r=i.evaluate(e)[0];t*=r,e>i.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,r=this.time+e,a=this._loopCount,n=i===ap;if(e===0)return a===-1?r:n&&(a&1)===1?t-r:r;if(i===ip){a===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(a===-1&&(e>=0?(a=0,this._setEndings(!0,this.repetitions===0,n)):this._setEndings(this.repetitions===0,!0,n)),r>=t||r<0){let s=Math.floor(r/t);r-=t*s,a+=Math.abs(s);let o=this.repetitions-a;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(o===1){let l=e<0;this._setEndings(l,!l,n)}else this._setEndings(!1,!1,n);this._loopCount=a,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:s})}}else this.time=r;if(n&&(a&1)===1)return t-r}return r}_setEndings(e,t,i){let r=this._interpolantSettings;i?(r.endingStart=ua,r.endingEnd=ua):(e?r.endingStart=this.zeroSlopeAtStart?ua:ca:r.endingStart=ls,t?r.endingEnd=this.zeroSlopeAtEnd?ua:ca:r.endingEnd=ls)}_scheduleFading(e,t,i){let r=this._mixer,a=r.time,n=this._weightInterpolant;n===null&&(n=r._lendControlInterpolant(),this._weightInterpolant=n);let s=n.parameterPositions,o=n.sampleValues;return s[0]=a,o[0]=t,s[1]=a+e,o[1]=i,this}},Dy=new Float32Array(1),Ny=class extends $i{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let i=e._localRoot||this._root,r=e._clip.tracks,a=r.length,n=e._propertyBindings,s=e._interpolants,o=i.uuid,l=this._bindingsByRootAndName,h=l[o];h===void 0&&(h={},l[o]=h);for(let c=0;c!==a;++c){let u=r[c],d=u.name,p=h[d];if(p!==void 0)++p.referenceCount,n[c]=p;else{if(p=n[c],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,o,d));continue}let _=t&&t._propertyBindings[c].binding.parsedPath;p=new u1(vt.create(i,d,_),u.ValueTypeName,u.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,o,d),n[c]=p}s[c].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,r=e._clip.uuid,a=this._actionsByClip[r];this._bindAction(e,a&&a.knownActions[0]),this._addInactiveAction(e,r,i)}let t=e._propertyBindings;for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.useCount++===0&&(this._lendBinding(a),a.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,r=t.length;i!==r;++i){let a=t[i];--a.useCount===0&&(a.restoreOriginalState(),this._takeBackBinding(a))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let r=this._actions,a=this._actionsByClip,n=a[t];if(n===void 0)n={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,a[t]=n;else{let s=n.knownActions;e._byClipCacheIndex=s.length,s.push(e)}e._cacheIndex=r.length,r.push(e),n.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],r=e._cacheIndex;i._cacheIndex=r,t[r]=i,t.pop(),e._cacheIndex=null;let a=e._clip.uuid,n=this._actionsByClip,s=n[a],o=s.knownActions,l=o[o.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,o[h]=l,o.pop(),e._byClipCacheIndex=null;let c=s.actionByRoot,u=(e._localRoot||this._root).uuid;delete c[u],o.length===0&&delete n[a],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,r=t.length;i!==r;++i){let a=t[i];--a.referenceCount===0&&this._removeInactiveBinding(a)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,r=this._nActiveActions++,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=i,t[i]=a}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,r=--this._nActiveActions,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=i,t[i]=a}_addInactiveBinding(e,t,i){let r=this._bindingsByRootAndName,a=this._bindings,n=r[t];n===void 0&&(n={},r[t]=n),n[i]=e,e._cacheIndex=a.length,a.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,r=i.rootNode.uuid,a=i.path,n=this._bindingsByRootAndName,s=n[r],o=t[t.length-1],l=e._cacheIndex;o._cacheIndex=l,t[l]=o,t.pop(),delete s[a],Object.keys(s).length===0&&delete n[r]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,r=this._nActiveBindings++,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=i,t[i]=a}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,r=--this._nActiveBindings,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=i,t[i]=a}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new Yh(new Float32Array(2),new Float32Array(2),1,Dy),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,r=--this._nActiveControlInterpolants,a=t[r];e.__cacheIndex=r,t[r]=e,a.__cacheIndex=i,t[i]=a}clipAction(e,t,i){let r=t||this._root,a=r.uuid,n=typeof e=="string"?ys.findByName(r,e):e,s=n!==null?n.uuid:e,o=this._actionsByClip[s],l=null;if(i===void 0&&(n!==null?i=n.blendMode:i=O0),o!==void 0){let c=o.actionByRoot[a];if(c!==void 0&&c.blendMode===i)return c;l=o.knownActions[0],n===null&&(n=l._clip)}if(n===null)return null;let h=new d1(this,n,t,i);return this._bindAction(h,l),this._addInactiveAction(h,s,a),h}existingAction(e,t){let i=t||this._root,r=i.uuid,a=typeof e=="string"?ys.findByName(i,e):e,n=a?a.uuid:e,s=this._actionsByClip[n];return s!==void 0&&s.actionByRoot[r]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,r=this.time+=e,a=Math.sign(e),n=this._accuIndex^=1;for(let l=0;l!==i;++l)t[l]._update(r,e,a,n);let s=this._bindings,o=this._nActiveBindings;for(let l=0;l!==o;++l)s[l].apply(n);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,r=this._actionsByClip,a=r[i];if(a!==void 0){let n=a.knownActions;for(let s=0,o=n.length;s!==o;++s){let l=n[s];this._deactivateAction(l);let h=l._cacheIndex,c=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,c._cacheIndex=h,t[h]=c,t.pop(),this._removeInactiveBindingsForAction(l)}delete r[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let n in i){let s=i[n].actionByRoot,o=s[t];o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let r=this._bindingsByRootAndName,a=r[t];if(a!==void 0)for(let n in a){let s=a[n];s.restoreOriginalState(),this._removeInactiveBinding(s)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}},Oy=class p1{constructor(t){this.value=t}clone(){return new p1(this.value.clone===void 0?this.value:this.value.clone())}},Fy=0,By=class extends $i{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:Fy++}),this.name="",this.usage=hs,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){return this.dispatchEvent({type:"dispose"}),this}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let i=0,r=t.length;i<r;i++){let a=Array.isArray(t[i])?t[i]:[t[i]];for(let n=0;n<a.length;n++)this.uniforms.push(a[n].clone())}return this}clone(){return new this.constructor().copy(this)}},ky=class extends V0{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},zy=class{constructor(e,t,i,r,a){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=i,this.elementSize=r,this.count=a,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},cd=new Ke,f1=class{constructor(e,t,i=0,r=1/0){this.ray=new mn(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new B0,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return cd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cd),this}intersectObject(e,t=!0,i=[]){return hh(e,this,i,t),i.sort(ud),i}intersectObjects(e,t=!0,i=[]){for(let r=0,a=e.length;r<a;r++)hh(e[r],this,i,t);return i.sort(ud),i}};function ud(e,t){return e.distance-t.distance}function hh(e,t,i,r){let a=!0;if(e.layers.test(t.layers)&&e.raycast(t,i)===!1&&(a=!1),a===!0&&r===!0){let n=e.children;for(let s=0,o=n.length;s<o;s++)hh(n[s],t,i,!0)}}var Vy=class{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Ct(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Gy=class{constructor(e=1,t=0,i=0){return this.radius=e,this.theta=t,this.y=i,this}set(e,t,i){return this.radius=e,this.theta=t,this.y=i,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+i*i),this.theta=Math.atan2(e,i),this.y=t,this}clone(){return new this.constructor().copy(this)}},Hy=class m1{constructor(t,i,r,a){m1.prototype.isMatrix2=!0,this.elements=[1,0,0,1],t!==void 0&&this.set(t,i,r,a)}identity(){return this.set(1,0,0,1),this}fromArray(t,i=0){for(let r=0;r<4;r++)this.elements[r]=t[r+i];return this}set(t,i,r,a){let n=this.elements;return n[0]=t,n[2]=i,n[1]=r,n[3]=a,this}},dd=new ce,Wy=class{constructor(e=new ce(1/0,1/0),t=new ce(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=dd.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dd).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},pd=new D,Lo=new D,Xy=class{constructor(e=new D,t=new D){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){pd.subVectors(e,this.start),Lo.subVectors(this.end,this.start);let i=Lo.dot(Lo),r=Lo.dot(pd)/i;return t&&(r=Ct(r,0,1)),r}closestPointToPoint(e,t,i){let r=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(r).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},fd=new D,jy=class extends dt{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let i=new at,r=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let n=0,s=1,o=32;n<o;n++,s++){let l=n/o*Math.PI*2,h=s/o*Math.PI*2;r.push(Math.cos(l),Math.sin(l),1,Math.cos(h),Math.sin(h),1)}i.setAttribute("position",new Fe(r,3));let a=new oi({fog:!1,toneMapped:!1});this.cone=new Ki(i,a),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),fd.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(fd),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Rr=new D,Io=new Ke,Xl=new Ke,qy=class extends Ki{constructor(e){let t=g1(e),i=new at,r=[],a=[],n=new Le(0,0,1),s=new Le(0,1,0);for(let l=0;l<t.length;l++){let h=t[l];h.parent&&h.parent.isBone&&(r.push(0,0,0),r.push(0,0,0),a.push(n.r,n.g,n.b),a.push(s.r,s.g,s.b))}i.setAttribute("position",new Fe(r,3)),i.setAttribute("color",new Fe(a,3));let o=new oi({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(i,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(e){let t=this.bones,i=this.geometry,r=i.getAttribute("position");Xl.copy(this.root.matrixWorld).invert();for(let a=0,n=0;a<t.length;a++){let s=t[a];s.parent&&s.parent.isBone&&(Io.multiplyMatrices(Xl,s.matrixWorld),Rr.setFromMatrixPosition(Io),r.setXYZ(n,Rr.x,Rr.y,Rr.z),Io.multiplyMatrices(Xl,s.parent.matrixWorld),Rr.setFromMatrixPosition(Io),r.setXYZ(n+1,Rr.x,Rr.y,Rr.z),n+=2)}i.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose()}};function g1(e){let t=[];e.isBone===!0&&t.push(e);for(let i=0;i<e.children.length;i++)t.push.apply(t,g1(e.children[i]));return t}var Yy=class extends Pt{constructor(e,t,i){let r=new vs(t,4,2),a=new Li({wireframe:!0,fog:!1,toneMapped:!1});super(r,a),this.light=e,this.color=i,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},Zy=new D,md=new Le,gd=new Le,Qy=class extends dt{constructor(e,t,i){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=i,this.type="HemisphereLightHelper";let r=new Xh(t);r.rotateY(Math.PI*.5),this.material=new Li({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let a=r.getAttribute("position"),n=new Float32Array(a.count*3);r.setAttribute("color",new ft(n,3)),this.add(new Pt(r,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");md.copy(this.light.color),gd.copy(this.light.groundColor);for(let i=0,r=t.count;i<r;i++){let a=i<r/2?md:gd;t.setXYZ(i,a.r,a.g,a.b)}t.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),e.lookAt(Zy.setFromMatrixPosition(this.light.matrixWorld).negate())}},Jy=class extends Ki{constructor(e=10,t=10,i=4473924,r=8947848){i=new Le(i),r=new Le(r);let a=t/2,n=e/t,s=e/2,o=[],l=[];for(let u=0,d=0,p=-s;u<=t;u++,p+=n){o.push(-s,0,p,s,0,p),o.push(p,0,-s,p,0,s);let _=u===a?i:r;_.toArray(l,d),d+=3,_.toArray(l,d),d+=3,_.toArray(l,d),d+=3,_.toArray(l,d),d+=3}let h=new at;h.setAttribute("position",new Fe(o,3)),h.setAttribute("color",new Fe(l,3));let c=new oi({vertexColors:!0,toneMapped:!1});super(h,c),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},$y=class extends Ki{constructor(e=10,t=16,i=8,r=64,a=4473924,n=8947848){a=new Le(a),n=new Le(n);let s=[],o=[];if(t>1)for(let c=0;c<t;c++){let u=c/t*(Math.PI*2),d=Math.sin(u)*e,p=Math.cos(u)*e;s.push(0,0,0),s.push(d,0,p);let _=c&1?a:n;o.push(_.r,_.g,_.b),o.push(_.r,_.g,_.b)}for(let c=0;c<i;c++){let u=c&1?a:n,d=e-e/i*c;for(let p=0;p<r;p++){let _=p/r*(Math.PI*2),v=Math.sin(_)*d,g=Math.cos(_)*d;s.push(v,0,g),o.push(u.r,u.g,u.b),_=(p+1)/r*(Math.PI*2),v=Math.sin(_)*d,g=Math.cos(_)*d,s.push(v,0,g),o.push(u.r,u.g,u.b)}}let l=new at;l.setAttribute("position",new Fe(s,3)),l.setAttribute("color",new Fe(o,3));let h=new oi({vertexColors:!0,toneMapped:!1});super(l,h),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},vd=new D,Po=new D,_d=new D,Ky=class extends dt{constructor(e,t,i){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=i,this.type="DirectionalLightHelper",t===void 0&&(t=1);let r=new at;r.setAttribute("position",new Fe([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let a=new oi({fog:!1,toneMapped:!1});this.lightPlane=new Or(r,a),this.add(this.lightPlane),r=new at,r.setAttribute("position",new Fe([0,0,0,0,0,1],3)),this.targetLine=new Or(r,a),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),vd.setFromMatrixPosition(this.light.matrixWorld),Po.setFromMatrixPosition(this.light.target.matrixWorld),_d.subVectors(Po,vd),this.lightPlane.lookAt(Po),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Po),this.targetLine.scale.z=_d.length()}},Uo=new D,At=new k0,eM=class extends Ki{constructor(e){let t=new at,i=new oi({color:16777215,vertexColors:!0,toneMapped:!1}),r=[],a=[],n={};s("n1","n2"),s("n2","n4"),s("n4","n3"),s("n3","n1"),s("f1","f2"),s("f2","f4"),s("f4","f3"),s("f3","f1"),s("n1","f1"),s("n2","f2"),s("n3","f3"),s("n4","f4"),s("p","n1"),s("p","n2"),s("p","n3"),s("p","n4"),s("u1","u2"),s("u2","u3"),s("u3","u1"),s("c","t"),s("p","c"),s("cn1","cn2"),s("cn3","cn4"),s("cf1","cf2"),s("cf3","cf4");function s(p,_){o(p),o(_)}function o(p){r.push(0,0,0),a.push(0,0,0),n[p]===void 0&&(n[p]=[]),n[p].push(r.length/3-1)}t.setAttribute("position",new Fe(r,3)),t.setAttribute("color",new Fe(a,3)),super(t,i),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=n,this.update();let l=new Le(16755200),h=new Le(16711680),c=new Le(43775),u=new Le(16777215),d=new Le(3355443);this.setColors(l,h,c,u,d)}setColors(e,t,i,r,a){let n=this.geometry.getAttribute("color");n.setXYZ(0,e.r,e.g,e.b),n.setXYZ(1,e.r,e.g,e.b),n.setXYZ(2,e.r,e.g,e.b),n.setXYZ(3,e.r,e.g,e.b),n.setXYZ(4,e.r,e.g,e.b),n.setXYZ(5,e.r,e.g,e.b),n.setXYZ(6,e.r,e.g,e.b),n.setXYZ(7,e.r,e.g,e.b),n.setXYZ(8,e.r,e.g,e.b),n.setXYZ(9,e.r,e.g,e.b),n.setXYZ(10,e.r,e.g,e.b),n.setXYZ(11,e.r,e.g,e.b),n.setXYZ(12,e.r,e.g,e.b),n.setXYZ(13,e.r,e.g,e.b),n.setXYZ(14,e.r,e.g,e.b),n.setXYZ(15,e.r,e.g,e.b),n.setXYZ(16,e.r,e.g,e.b),n.setXYZ(17,e.r,e.g,e.b),n.setXYZ(18,e.r,e.g,e.b),n.setXYZ(19,e.r,e.g,e.b),n.setXYZ(20,e.r,e.g,e.b),n.setXYZ(21,e.r,e.g,e.b),n.setXYZ(22,e.r,e.g,e.b),n.setXYZ(23,e.r,e.g,e.b),n.setXYZ(24,t.r,t.g,t.b),n.setXYZ(25,t.r,t.g,t.b),n.setXYZ(26,t.r,t.g,t.b),n.setXYZ(27,t.r,t.g,t.b),n.setXYZ(28,t.r,t.g,t.b),n.setXYZ(29,t.r,t.g,t.b),n.setXYZ(30,t.r,t.g,t.b),n.setXYZ(31,t.r,t.g,t.b),n.setXYZ(32,i.r,i.g,i.b),n.setXYZ(33,i.r,i.g,i.b),n.setXYZ(34,i.r,i.g,i.b),n.setXYZ(35,i.r,i.g,i.b),n.setXYZ(36,i.r,i.g,i.b),n.setXYZ(37,i.r,i.g,i.b),n.setXYZ(38,r.r,r.g,r.b),n.setXYZ(39,r.r,r.g,r.b),n.setXYZ(40,a.r,a.g,a.b),n.setXYZ(41,a.r,a.g,a.b),n.setXYZ(42,a.r,a.g,a.b),n.setXYZ(43,a.r,a.g,a.b),n.setXYZ(44,a.r,a.g,a.b),n.setXYZ(45,a.r,a.g,a.b),n.setXYZ(46,a.r,a.g,a.b),n.setXYZ(47,a.r,a.g,a.b),n.setXYZ(48,a.r,a.g,a.b),n.setXYZ(49,a.r,a.g,a.b),n.needsUpdate=!0}update(){let e=this.geometry,t=this.pointMap,i=1,r=1;At.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),It("c",t,e,At,0,0,-1),It("t",t,e,At,0,0,1),It("n1",t,e,At,-i,-r,-1),It("n2",t,e,At,i,-r,-1),It("n3",t,e,At,-i,r,-1),It("n4",t,e,At,i,r,-1),It("f1",t,e,At,-i,-r,1),It("f2",t,e,At,i,-r,1),It("f3",t,e,At,-i,r,1),It("f4",t,e,At,i,r,1),It("u1",t,e,At,i*.7,r*1.1,-1),It("u2",t,e,At,-i*.7,r*1.1,-1),It("u3",t,e,At,0,r*2,-1),It("cf1",t,e,At,-i,0,1),It("cf2",t,e,At,i,0,1),It("cf3",t,e,At,0,-r,1),It("cf4",t,e,At,0,r,1),It("cn1",t,e,At,-i,0,-1),It("cn2",t,e,At,i,0,-1),It("cn3",t,e,At,0,-r,-1),It("cn4",t,e,At,0,r,-1),e.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function It(e,t,i,r,a,n,s){Uo.set(a,n,s).unproject(r);let o=t[e];if(o!==void 0){let l=i.getAttribute("position");for(let h=0,c=o.length;h<c;h++)l.setXYZ(o[h],Uo.x,Uo.y,Uo.z)}}var Do=new si,tM=class extends Ki{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(8*3),a=new at;a.setIndex(new ft(i,1)),a.setAttribute("position",new ft(r,3)),super(a,new oi({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(e){if(e!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&Do.setFromObject(this.object),Do.isEmpty())return;let t=Do.min,i=Do.max,r=this.geometry.attributes.position,a=r.array;a[0]=i.x,a[1]=i.y,a[2]=i.z,a[3]=t.x,a[4]=i.y,a[5]=i.z,a[6]=t.x,a[7]=t.y,a[8]=i.z,a[9]=i.x,a[10]=t.y,a[11]=i.z,a[12]=i.x,a[13]=i.y,a[14]=t.z,a[15]=t.x,a[16]=i.y,a[17]=t.z,a[18]=t.x,a[19]=t.y,a[20]=t.z,a[21]=i.x,a[22]=t.y,a[23]=t.z,r.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},iM=class extends Ki{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],a=new at;a.setIndex(new ft(i,1)),a.setAttribute("position",new Fe(r,3)),super(a,new oi({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}},rM=class extends Or{constructor(e,t=1,i=16776960){let r=i,a=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],n=new at;n.setAttribute("position",new Fe(a,3)),n.computeBoundingSphere(),super(n,new oi({color:r,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let s=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],o=new at;o.setAttribute("position",new Fe(s,3)),o.computeBoundingSphere(),this.add(new Pt(o,new Li({color:r,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},xd=new D,No,jl,aM=class extends dt{constructor(e=new D(0,0,1),t=new D(0,0,0),i=1,r=16776960,a=i*.2,n=a*.2){super(),this.type="ArrowHelper",No===void 0&&(No=new at,No.setAttribute("position",new Fe([0,0,0,0,1,0],3)),jl=new Rs(0,.5,1,5,1),jl.translate(0,-.5,0)),this.position.copy(t),this.line=new Or(No,new oi({color:r,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Pt(jl,new Li({color:r,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(i,a,n)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{xd.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(xd,t)}}setLength(e,t=e*.2,i=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(i,t,i),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},nM=class extends Ki{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],r=new at;r.setAttribute("position",new Fe(t,3)),r.setAttribute("color",new Fe(i,3));let a=new oi({vertexColors:!0,toneMapped:!1});super(r,a),this.type="AxesHelper"}setColors(e,t,i){let r=new Le,a=this.geometry.attributes.color.array;return r.set(e),r.toArray(a,0),r.toArray(a,3),r.set(t),r.toArray(a,6),r.toArray(a,9),r.set(i),r.toArray(a,12),r.toArray(a,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},sM=class{constructor(){this.type="ShapePath",this.color=new Le,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new ps,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,i,r){return this.currentPath.quadraticCurveTo(e,t,i,r),this}bezierCurveTo(e,t,i,r,a,n){return this.currentPath.bezierCurveTo(e,t,i,r,a,n),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(g){let m=[];for(let M=0,x=g.length;M<x;M++){let S=g[M],F=new _a;F.curves=S.curves,m.push(F)}return m}function i(g,m){let M=m.length,x=!1;for(let S=M-1,F=0;F<M;S=F++){let E=m[S],C=m[F],z=C.x-E.x,T=C.y-E.y;if(Math.abs(T)>Number.EPSILON){if(T<0&&(E=m[F],z=-z,C=m[S],T=-T),g.y<E.y||g.y>C.y)continue;if(g.y===E.y){if(g.x===E.x)return!0}else{let w=T*(g.x-E.x)-z*(g.y-E.y);if(w===0)return!0;if(w<0)continue;x=!x}}else{if(g.y!==E.y)continue;if(C.x<=g.x&&g.x<=E.x||E.x<=g.x&&g.x<=C.x)return!0}}return x}let r=Dr.isClockWise,a=this.subPaths;if(a.length===0)return[];let n,s,o,l=[];if(a.length===1)return s=a[0],o=new _a,o.curves=s.curves,l.push(o),l;let h=!r(a[0].getPoints());h=e?!h:h;let c=[],u=[],d=[],p=0,_;u[p]=void 0,d[p]=[];for(let g=0,m=a.length;g<m;g++)s=a[g],_=s.getPoints(),n=r(_),n=e?!n:n,n?(!h&&u[p]&&p++,u[p]={s:new _a,p:_},u[p].s.curves=s.curves,h&&p++,d[p]=[]):d[p].push({h:s,p:_[0]});if(!u[0])return t(a);if(u.length>1){let g=!1,m=0;for(let M=0,x=u.length;M<x;M++)c[M]=[];for(let M=0,x=u.length;M<x;M++){let S=d[M];for(let F=0;F<S.length;F++){let E=S[F],C=!0;for(let z=0;z<u.length;z++)i(E.p,u[z].p)&&(M!==z&&m++,C?(C=!1,c[z].push(E)):g=!0);C&&c[M].push(E)}}m>0&&g===!1&&(d=c)}let v;for(let g=0,m=u.length;g<m;g++){o=u[g].s,l.push(o),v=d[g];for(let M=0,x=v.length;M<x;M++)o.holes.push(v[M].h)}return l}},oM=class extends $i{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}},lM=class extends Fi{constructor(e=1,t=1,i=1,r={}){console.warn('THREE.WebGLMultipleRenderTargets has been deprecated and will be removed in r172. Use THREE.WebGLRenderTarget and set the "count" parameter to enable MRT.'),super(e,t,{...r,count:i}),this.isWebGLMultipleRenderTargets=!0}get texture(){return this.textures}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:C0}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=C0);var Wn=new D;function Ci(e,t,i,r,a,n){let s=2*Math.PI*a/4,o=Math.max(n-2*a,0),l=Math.PI/4;Wn.copy(t),Wn[r]=0,Wn.normalize();let h=.5*s/(s+o),c=1-Wn.angleTo(e)/l;return Math.sign(Wn[i])===1?c*h:o/(s+o)+h+h*(1-c)}var hM=class extends wa{constructor(e=1,t=1,i=1,r=2,a=.1){if(r=r*2+1,a=Math.min(e/2,t/2,i/2,a),super(1,1,1,r,r,r),r===1)return;let n=this.toNonIndexed();this.index=null,this.attributes.position=n.attributes.position,this.attributes.normal=n.attributes.normal,this.attributes.uv=n.attributes.uv;let s=new D,o=new D,l=new D(e,t,i).divideScalar(2).subScalar(a),h=this.attributes.position.array,c=this.attributes.normal.array,u=this.attributes.uv.array,d=h.length/6,p=new D,_=.5/r;for(let v=0,g=0;v<h.length;v+=3,g+=2)switch(s.fromArray(h,v),o.copy(s),o.x-=Math.sign(o.x)*_,o.y-=Math.sign(o.y)*_,o.z-=Math.sign(o.z)*_,o.normalize(),h[v+0]=l.x*Math.sign(s.x)+o.x*a,h[v+1]=l.y*Math.sign(s.y)+o.y*a,h[v+2]=l.z*Math.sign(s.z)+o.z*a,c[v+0]=o.x,c[v+1]=o.y,c[v+2]=o.z,Math.floor(v/d)){case 0:p.set(1,0,0),u[g+0]=Ci(p,o,"z","y",a,i),u[g+1]=1-Ci(p,o,"y","z",a,t);break;case 1:p.set(-1,0,0),u[g+0]=1-Ci(p,o,"z","y",a,i),u[g+1]=1-Ci(p,o,"y","z",a,t);break;case 2:p.set(0,1,0),u[g+0]=1-Ci(p,o,"x","z",a,e),u[g+1]=Ci(p,o,"z","x",a,i);break;case 3:p.set(0,-1,0),u[g+0]=1-Ci(p,o,"x","z",a,e),u[g+1]=1-Ci(p,o,"z","x",a,i);break;case 4:p.set(0,0,1),u[g+0]=1-Ci(p,o,"x","y",a,e),u[g+1]=1-Ci(p,o,"y","x",a,t);break;case 5:p.set(0,0,-1),u[g+0]=Ci(p,o,"x","y",a,e),u[g+1]=1-Ci(p,o,"y","x",a,t);break}}},cM=`# Exported by sculta-core 0.4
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
`;function v1(e){let t=new kp({antialias:!0,alpha:!1,powerPreference:"low-power"});t.setPixelRatio(Math.min(devicePixelRatio,2)),t.shadowMap.enabled=!0,t.shadowMap.type=uh;let i=t.domElement;e.prepend(i);let r=new Ph,a=new Cs(-6,6,10,-10,.1,100);r.background=new Le(9684668);let n=new Kh(16776440,2.39);n.position.set(6,12,5),n.castShadow=!0,n.shadow.mapSize.set(1536,1536),Object.assign(n.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:.2,far:36}),n.shadow.normalBias=.025,n.shadow.bias=-3e-4,r.add(new Jh(15136255,12238550,1.51),n);let s=(R,H=0,V=0,te=0)=>{let b=new pa;return R.add(b),b.position.set(H,V,te),b},o=s(r),l={},h=new wa,c=new vs(1,20,14),u=new T0(1,1),d=new Rs(1,1,1,20),p=new hM(1,1,1,2,.14),_=new Wh(1,1,10),v=10377272,g=14256457,m=5780789,M=5608058,x=16772540,S=3752798,F=12926770,E=3744555,C=16756911,z=51;function T(){return z=z*16807%2147483647,z/2147483647}function w(R,H,V,te,b,I,G,W,k){let le=typeof V=="object"?V:l[V]??=new ln({color:V,roughness:.82}),ye=new Pt(H,le);return ye.position.set(te,b,I),ye.scale.set(G,W,k),ye.castShadow=ye.receiveShadow=!0,R.add(ye),ye}let O=(R,H,V,te,b,I,G,W)=>w(R,h,H,V,te,b,I,G,W),A=(R,H,V,te,b,I,G=I,W=I)=>w(R,c,H,V,te,b,I,G,W),U=(R,H,V,te,b,I,G)=>w(R,d,H,V,te,b,I,G,I),L=(R,H,V,te,b,I,G,W)=>w(R,p,H,V,te,b,I,G,W),X=[];function q(R){R.updateMatrixWorld(!0);let H=new Map;R.traverse(V=>{V.isMesh&&(H.has(V.geometry)||H.set(V.geometry,[]),H.get(V.geometry).push(V))}),R.clear();for(let[V,te]of H){let b=new Nh(V,new ln({roughness:.9}),te.length);te.forEach((I,G)=>{b.setMatrixAt(G,I.matrixWorld),b.setColorAt(G,I.material.color)}),R===o&&(b.userData.zones=te.map(I=>{let{x:G,y:W,z:k}=I.position;return W<.04?-1:k<-2.25&&Math.abs(G)<4.65?1:G>1&&G<4.65&&k>=-2.3&&k<2.1?2:G>-4.5&&G<.05&&k>=1.94&&k<5.35?0:-1}),b.userData.zones.some(I=>I>=0)&&X.push(b)),b.castShadow=b.receiveShadow=!0,R.add(b)}}function ee(R){let H=[],V=[];for(let b of R.split(/\r?\n/)){let[I,...G]=b.split(" "),W=G.map(Number);if(I==="v"&&H.push([W[0],W[2],-W[1]]),I==="f")for(let k=2;k<W.length;k++)V.push(...H[W[0]-1],...H[W[k-1]-1],...H[W[k]-1])}let te=new at;return te.setAttribute("position",new Fe(V,3)),te.computeVertexNormals(),te}let K=ee(cM);function he(R,H,V=1.65){U(o,m,R,V/2,H,.064,V),w(o,K,16742722,R,V-.6,H,1,1,1);for(let te of[0,-.59])U(o,m,R,V+te,H,.17,.08);for(let te of[-.18,-.29,-.41])U(o,16761688,R,V+te,H,.257,.025)}let ve=new vs(1,8,5);function Pe(R,H,V,te){let b=te?[12077414,15168906,16752293,16760257,16766149]:[2117452,3304017,5343063,7973209,10995806];U(o,m,R,V*.3,H,.16,V*.68);let I=Math.abs(R)<6.1&&H>-10;for(let G=0;G<12;G++){let W=G*2.4,k=G<7?.91:.44,le=R+k*Math.sin(W),ye=V*.63+G*.109,oe=H+k*Math.cos(W),Te=Math.floor(G/4);G<7&&U(o,v,R+k*.51*Math.sin(W),ye-.51,H+k*.51*Math.cos(W),.077,1.43).rotation.set(.74*Math.cos(W),0,-.74*Math.sin(W)),w(o,ve,b[Te],le,ye,oe,.84,.67,.82);for(let ke=0;ke<(I?23:5);ke++){let Qe=ke*2.399,We=ke/(I?23:5),nt=.21+.095*Math.sin(G*8+ke),ht=.8*Math.sqrt(1-We*We);if(I&&te&&ke%3===0)for(let ct=0;ct<5;ct++)w(o,ve,16768736,le+ht*Math.sin(Qe)+.09*Math.sin(ct*1.256),ye+.69*We+nt*.8,oe+ht*Math.cos(Qe)+.09*Math.cos(ct*1.256),.063,.062,.081);w(o,ve,b[Te+1+(ke%3===0?1:0)],le+ht*Math.sin(Qe),ye+.69*We,oe+ht*Math.cos(Qe),nt*1.24,nt,nt*1.16)}}}O(o,10008934,0,-.65,0,60,.6,60),O(o,6339516,0,-.23,11,50,.14,8);for(let R=0;R<90;R++){let H=T()*24-12,V=T()*25-14;Math.abs(H)<6&&V>-10.5||V>6||(R%3===0?Pe(H,V,2+T()*3,R%2):w(o,u,7513687,H,0,V,1,.75,1))}Pe(-5.8,-6,3.2,!0),Pe(5.5,-4.9,3.7,!0),Pe(-5.8,5.5,3,!0),Pe(5.4,5,2.5,!1);for(let R=0;R<8;R++)Pe(-10.5+R*3,-11.52,2.5+.6*Math.cos(R),R%3===0);O(o,v,0,-.32,-1,9.6,.46,16.5);for(let R=0;R<38;R++)O(o,[15115877,15643763,15248233][R%3],0,-.06,-9+R*.431,9.58,.13,.419);for(let R of[-2.2,2.25,6.6])O(o,v,0,.012,R,9.6,.022,.1);for(let R=0;R<12;R++)O(o,g,0,-.09,7.35+R*.35,2.65,.18,.33);for(let R of[-1,1]){let H=R*4.76;for(let V=0;V<11;V++)U(o,v,H,.4,V*1.56-8.7,.108,.94);for(let V of[.24,.72])O(o,v,H,V,-1,.11,.11,16.2);for(let V of[7.1,8.7,10.3])U(o,F,R*1.3,.4,V,.11,1);O(o,F,R*1.3,.76,8.7,.12,.13,3.6)}function qe(R,H,V){O(o,x,R,1.17,H,V,2.34,.11);for(let te=0;te<=V*2;te++)O(o,te%4?g:v,R-V/2+te*.5,1.2,H+.08,te%4?.04:.15,2.4,.1);for(let te=0;te<6;te++)O(o,v,R,.06+te*.455,H+.1,V,.06,.1);O(o,m,R,2.37,H,V+.48,.15,.82);for(let te of[-1,1]){O(o,S,R,2.62,H+te*.29,V+.58,.09,.71).rotation.x=te*.36;for(let b=0;b<=(V+.4)*5;b++){let I=R-V/2-.2+b*.2,G=2.65+Math.pow(Math.abs((I-R)/(V/2+.2)),9)*.118;U(o,[4608363,5330797,3622753][b%3],I,G,H+te*.3,.085,.73).rotation.x=te*1.96,te>0&&(U(o,9211286,I,G-.137,H+.645,.053,.029).rotation.x=1.57)}}U(o,S,R,2.874,H,.129,V+.78).rotation.z=1.57;for(let te of[-1,1])A(o,13342289,R+te*(V/2+.29),2.89,H,.145,.168,.14)}qe(0,-8.65,10),qe(3.15,-2.3,3),qe(-2.9,1.95,3);for(let R of[-4,0,4])he(R,-8.18,2.2);for(let R of[-4.25,4.25])for(let H of[-2.55,2.1,6.65])he(R,H);let re=new ln({color:4703938,roughness:.34}),ge=U(r,re,-.65,.16,-5.44,1,.48);ge.scale.set(3.3,.48,2.37);let Ue=new T0(1,3),Ie=Ue.attributes.position;for(let R=0;R<Ie.count;R++){let H=Ie.getX(R),V=Ie.getY(R),te=Ie.getZ(R),b=1+Math.sin(H*5+te*4)*.061+Math.cos(V*7+H*3)*.043;Ie.setXYZ(R,H*b,Math.tanh(1.6*V)*b,te*b)}Ue.computeVertexNormals();for(let R=0;R<31;R++){let H=R*6.283/31,V=.43+T()*.16;if(R%3===0)for(let te=0;te<5;te++){let b=-.65+3.38*Math.sin(H)+.154*Math.cos(te),I=-5.44+2.49*Math.cos(H)+.14*Math.sin(te);w(o,ve,[6721623,9086800,11189858][te%3],b,.675+.06*Math.sin(R+te),I,.16,.074,.136)}w(o,Ue,[8486008,10525581,11841438][R%3],-.65+3.28*Math.sin(H),.29,-5.44+2.35*Math.cos(H),V,.38+T()*.23,V).rotation.y=H}for(let R=0;R<6;R++)U(o,8427083,3.6+.15*(R%3),1,-7.25+R*.29,.12,2.2+T()*2);for(let R=0;R<4;R++)O(o,12373381,2.9,.05,-1.53+R*1.02,3.45,.1,.97);U(o,v,2.88,.34,-.1,.46,.58),U(o,11426354,2.88,.68,-.1,1.07,.18);for(let R of[0,1.57,3.14,4.71])L(o,5347461,2.88+1.44*Math.cos(R),.2,-.1+1.44*Math.sin(R),.8,.2,.8);let Me=[[2.54,.59],[3.31,-.74]].map(([R,H])=>{let V=s(r,R,.93,H);return U(V,x,0,0,0,.14,.236),U(V,8758362,0,.119,0,.116,.02),U(V,M,0,-.065,0,.142,.023),U(o,15183720,R,.79,H,.204,.035),{cup:V,x:R,z:H}});L(o,v,-1.99,.55,4.27,3.82,1.18,1.03);for(let R=0;R<18;R++)O(o,g,-3.71+R*.2,.55,4.79,.156,.96,.04);L(o,16761212,-1.99,1.19,4.27,4.05,.2,1.22),O(o,S,-2,1.3,4.42,1.06,.025,.99),O(o,S,-2,.83,4.92,1.06,.96,.038);for(let R=0;R<3;R++)A(o,x,-2.19+R*.19,.96+R%2*.07,4.96,.066,.085,.03);A(o,x,-2,.75,4.96,.2,.14,.04);for(let R=0;R<3;R++)L(o,x,-3.36,1.39+R*.16,4.25,.72,.15,.52);for(let R of[-3.85,-.1])he(R,2.55,2.55);for(let R=0;R<80;R++){let H=(R%2?1:-1)*(4.99+T()*3.7),V=T()*16-9;if(w(o,u,[4688232,7316566,10009693][R%3],H,.06,V,.54,.38+T()*.41,.65),R%3===0)for(let te=0;te<4;te++)A(o,te%2?16773053:16293268,H+T()*.39,.62,V+T()*.3,.115)}for(let R=0;R<24;R++){let H=(R%2?1:-1)*(2.15+T()*5),V=7.74+T()*4.6;if(U(o,R%2?5742195:7911010,H,-.124,V,.18+T()*.27,.047),R%3===0)for(let te=0;te<6;te++)A(o,te%2?16760508:16751275,H+.11*Math.cos(te),-.044,V+.11*Math.sin(te),.075,.11,.078)}for(let R=0;R<3;R++){let H=-2.3+R*1.6;for(let V=0;V<3;V++)A(o,16755288,H+V*.15,.43,-6.45+.16*V,.095)}let He=J1({T:Td,env:o,world:r,shape:w,box:O,oval:A,cyl:U,soft:L,mesh:ee,water:re,group:s,wood:v,oak:g,ivory:x,navy:S,dark:m,mint:M,red:F});O(o,10078066,0,-.24,21.4,30,.46,20);for(let R of[-1,1]){for(let H=0;H<8;H++)Pe(R*(5.6+T()),12+H*1.8,2.3+T()*1.4,H%3!==1);for(let H=0;H<11;H++){let V=R*(1.55+H*.63);w(o,u,H%2?7706984:10065795,V,.04,11.56,.46,.32,.48)}he(R*1.5,12)}for(let R=0;R<7;R++)Pe(R*1.75-5,23+T(),2.35,R%2);for(let R of[-1,1])for(let H=0;H<7;H++)Pe(R*(5.55+.38*Math.sin(H)),26+H*1.85,2.6+.36*Math.cos(H),H%3===0);for(let R=0;R<8;R++)Pe(-6+R*1.68,39.7,2.2,R%2);q(o);let Ze=document.createElement("canvas");Ze.width=Ze.height=128;let je=Ze.getContext("2d"),ie=je.createRadialGradient(64,64,4,64,64,64);ie.addColorStop(0,"rgba(55,25,39,.50)"),ie.addColorStop(.56,"rgba(65,30,28,.27)"),ie.addColorStop(1,"rgba(55,16,14,0)"),je.fillStyle=ie,je.fillRect(0,0,128,128);let _e=new Li({map:new ef(Ze),transparent:!0,depthWrite:!1}),B=new As;for(let[R,H,V,te,b]of[[-2,.02,4.25,5.9,2.55],[2.9,.11,-.1,3.6,3.6],[-.65,.019,-5.44,9.8,7.45],[-3,.019,-.45,3.5,1.8],[-3,.018,1.9,4.3,1.3],[0,.017,-8.45,14,2.5]]){let I=w(r,B,_e,R,H,V,te,b,1);I.rotation.x=-Math.PI/2,I.castShadow=!1}let Ae=Array.from({length:5},(R,H)=>{let V=s(r);A(V,x,0,0,0,.1,.035,.31),A(V,F,0,.023,.1,.096,.02,.105);for(let te of[-1,1])A(V,16680254,te*.068,0,-.33,.058,.024,.126).rotation.y=-te*.62;return V}),me=s(r);for(let R of[-2.6,1.2])U(me,v,R,.56,-2.68,.095,1.15);O(me,v,-.7,.83,-2.68,3.85,.125,.16);for(let R of[-2,-1.36,-.72,-.08,.56])O(me,S,R,.52,-2.68,.6,.72,.13);let Ne=new Li({color:6306085,transparent:!0,opacity:.21,depthWrite:!1}),de=ee(G1);function Xe(R){let H=[11122117,16775930,16236672,16775405,16774364,4540774,16421938],V=H[R],te=s(r),b=s(te),I=s(b,0,1.22,.055),G=[15182640,15173269,9218891,7568056,11634880,9662627,S][R],W=w(te,B,_e,0,.035,0,1.74,1.44,1);W.rotation.x=-Math.PI/2,W.castShadow=!1,A(b,G,0,.58,0,.52,.56,.45);let k=[],le=[],ye=[];A(I,V,0,0,0,.72,.61,.62),A(I,16774885,0,-.092,.456,.43,.29,.19);for(let oe of[-1,1]){let Te=R===4?6637380:R===3?oe<0?16027714:4407385:V;w(I,de,Te,oe*.425,.44,0,oe,1,1),w(I,de,C,oe*.435,.455,.095,.62*oe,.68,.68),ye.push(A(I,E,oe*.277,.102,.568,.054,.072,.04)),A(I,C,oe*.4,-.018,.526,.104,.055,.032),k.push(A(te,V,oe*.21,.153,.085,.176,.153,.227)),le.push(A(b,V,oe*.463,.63,.185,.154,.248,.158)),O(b,x,oe*.1,.785,.427,.091,.415,.055).rotation.z=-oe*.6}for(let oe of[-1,1]){R===4&&A(I,9069143,oe*.28,.132,.493,.216,.179,.09),R===3&&A(I,oe<0?15238978:4736339,oe*.36,.28,.36,.22,.208,.126);{for(let ke=0;ke<2;ke++)A(I,8341817,oe*.51,-.09+ke*.097,.463,.13,.013,.018).rotation.y=oe*.66;if([0,2,5,6].includes(R))for(let ke=0;ke<2;ke++)A(I,R===6?13133350:7692661,oe*.62,.19+ke*.097,.183,.094,.034,.143).rotation.y=-oe*.52}let Te=ye[oe===1?1:0];A(Te,16777198,-.23,.33,.87,.28,.23,.22),A(b,x,oe*.18,.435,.407,.046)}if(A(b,R===6?12931121:15114346,0,.505,0,.54,.068,.479),R===0&&(A(I,S,0,.56,0,.431,.143,.425),A(I,4610681,0,.493,.37,.363,.049,.23),A(I,16761929,0,.592,.417,.066),O(b,11880754,0,.505,.478,.31,.218,.056)),R===1)for(let oe of[-1,1])A(I,15688589,.36+.1*oe,.48,.35,.14,.1,.089).rotation.z=oe*.5;if(R===3&&(A(I,4553879,0,.595,0,.37,.15,.35),A(I,S,0,.76,0,.05)),R===4)for(let oe=0;oe<5;oe++)A(I,15894701,.34+.11*Math.cos(oe*1.257),.46+.11*Math.sin(oe*1.257),.35,.082);if(R===5){for(let oe of[-1,1])w(I,new E0(.15,.019,6,20),16766852,oe*.263,.097,.625,1,1,1);O(I,16766852,0,.104,.638,.22,.026,.025)}{let oe=s(b,-.19,.37,-.27);for(let Te=0;Te<10;Te++)A(oe,R===6&&Te%4<2?11819049:Te===9?x:V,-Math.sin(Te*.31)*.43,Te*.072,-.17-Te*.06,.152);b.userData.tail=oe}A(I,E,0,.018,.646,.069,.045,.038);for(let oe of[-1,1])w(I,new E0(.058,.014,6,10,Math.PI),E,oe*.057,-.046,.649,1,1,1).rotation.z=Math.PI;if(R===6){for(let oe=-1;oe<=1;oe++)A(I,12409381,oe*.2,.395,.417,.057,.18,.077).rotation.x=-.58;A(I,S,0,.374,0,.61,.11,.535);for(let oe of[-1,1])A(I,S,-.56,.475,oe*.09,.17,.083,.145).rotation.z=oe*.55}return R===2&&(A(I,16757795,0,.69,0,.224),A(I,M,.126,.9,0,.135,.048,.07)),{root:te,head:I,feet:k,arms:le,torso:b,eyes:ye,shadow:W}}let be=Xe(6);be.root.position.set(-2,.47,3.25),be.root.scale.setScalar(1.22);let De=[0,1,2,3,4,5].map(Xe),f=new jh(.96,1,42),y=[],P=[],j=[];for(let R=0;R<7;R++){let H=w(r,f,new Li({color:14942202,transparent:!0}),-2.6+R%4*1.16,.42,-6.2+Math.floor(R/4)*1.5,1,1,1);H.rotation.x=-Math.PI/2,H.castShadow=!1,y.push(H)}for(let R=0;R<16;R++){let H=A(r,new Li({color:16777215,transparent:!0,depthWrite:!1}),0,0,0,.3);H.castShadow=!1,P.push(H)}for(let R=0;R<46;R++){let H=A(r,16756162,0,0,0,.077,.026,.045);H.castShadow=!1,j.push(H)}let Z=[];for(let R=0;R<12;R++){let H=s(r);switch(R){case 0:U(H,v,0,.034,0,.23,.075),A(H,16168242,0,.145,0,.19,.146,.19),U(H,m,0,.278,0,.053,.07);break;case 1:for(let V of[-1,1])for(let te of[-1,1])O(H,m,V*.47,.39,te*.24,.075,.8,.075);for(let V of[.12,.68])O(H,g,0,V,0,1.14,.096,.62);for(let V=0;V<2;V++){L(H,V?11094582:5732469,0,.38+V*.59,0,.87,.37,.46);for(let te of[-1,1])O(H,15117920,te*.277,.38+V*.59,0,.08,.383,.476);L(H,m,0,.62+V*.59,0,.32,.13,.09)}break;case 2:for(let V of[.09,1.29])L(H,m,0,V,0,.6,.15,.6);L(H,16760933,0,.68,0,.47,1.09,.47);for(let V of[-1,1])for(let te of[-1,1])O(H,v,.226*V,.66,.226*te,.048,1.24,.048);for(let V of[.36,1])O(H,v,0,V,0,.505,.044,.505);break;case 3:O(H,g,0,.57,0,2.78,.077,.07);for(let V=-2;V<=2;V++){L(H,S,V*.516,0,0,.484,1.06,.077);for(let te of[-.43,.44])O(H,x,V*.516,te,.042,.476,.027,.02);for(let te=0;te<5;te++)A(H,V%2?C:x,V*.516+.08*Math.sin(te*1.256),.08*Math.cos(te*1.256),.05,.055,.062,.021)}break;case 4:for(let V of[-1,1])U(H,7504705,V*.21,.65,0,.089,1.4);U(H,10005325,0,1.26,.29,.148,1.06).rotation.x=1.78,U(H,4561818,0,.67,.89,.076,1.03);break;case 5:w(H,ee(wd),14917978,0,0,0,1.24,1.24,1.24);for(let V of[.14,.5])U(H,m,0,V,0,.358+V*.15,.04);L(H,x,0,.63,0,.46,.145,.79);break;case 6:w(H,ee(bd),9800312,0,0,0,1,1,1),O(H,16763748,0,1.115,0,.44,.45,.44),w(H,ee(Sd),6446426,0,1.34,0,1,1,1);break;case 7:for(let V=0;V<15;V++)U(H,10396503,V*.183-1.26,.53,0,.092,1.15+.16*Math.cos(V));for(let V of[.25,.82])O(H,v,0,V,.12,2.82,.089,.08);break;case 8:for(let V of[-1,0,1])L(H,V===0?15835244:M,0,.18+V*.097,0,.74,.124,.76).rotation.y=V*.14;break;case 9:for(let V of[.07,.61,1.14])O(H,v,0,V,0,1.31,.088,.55);for(let V of[-.582,.582])O(H,g,V,.58,0,.095,1.18,.52);for(let V of[-.35,0,.35])U(H,V===0?M:x,V,.846,0,.143,.358),U(H,m,V,1.04,0,.15,.053),L(H,13076046,V,.35,0,.33,.405,.5),A(H,16764259,V,.35,.267,.038);break;case 10:w(H,ee(Md),S,0,0,0,1.22,1.8,1.22);for(let V=-2;V<=2;V++){U(H,M,V*.09,.94,0,.025,.85).rotation.z=-V*.24;for(let te=0;te<5;te++)A(H,V%2?x:C,V*.28+Math.sin(1.26*te)*.111,1.26-.046*V*V+.099*Math.cos(1.26*te),V%2*.12,.098)}break;case 11:for(let V=-1;V<=1;V++){let te=s(H,V*.6,0,0);te.rotation.y=V*.38,O(te,v,0,.77,0,.63,1.54,.085),O(te,x,0,.77,.047,.545,1.44,.02);for(let b=0;b<5;b++)A(te,15305083,.11*Math.sin(b*1.257),.87+.115*Math.cos(b*1.257),.064,.071,.083,.023)}}q(H),H.position.set([-.64,-3.32,-4.34,-2.89,.34,3.35,-3.38,2.21,1.58,4.25,4.26,1.16][R],[1.311,.03,.03,1.69,.03,.03,.03,.03,.12,.12,.12,.12][R],[4.29,5.65,4.68,2.19,-7.88,-3.23,-6.88,-7.9,1.48,1.12,-1.55,-1.23][R]),[9,11].includes(R)&&(H.rotation.y=R===9?-1.57:1.57),Z.push(H)}let J=s(r),pe=s(r),$=s(r),fe=ee(Q1),[Re,ne,xe,ze]=Array.from({length:4},()=>s(r));Z.push(Re,ne,xe,ze);for(let R=0;R<16;R++){let H=-4.8+R*.58;w(J,u,R%2?15652270:14925463,.42*Math.sin(R*.5),.034,H,.61,.083,.38).rotation.y=T()*.6}for(let R of[-1,1]){for(let V=0;V<=8;V++){let te=V-4;U(J,v,4.15*R,.38,te,.084,.8),U(J,x,4.15*R,.8,te,.087,.05);for(let b of[.24,.63])O(J,g,4.15*R,b,te,.1,.1,1);for(let b=0;b<4;b++)A(J,6460743,R*(3.99-T()*.42),.16,te+T()*.39,.26,.22,.22)}let H=1.54*R;for(let[V,te,b]of[[.12,.34,.24],[.49,.15,.56],[.81,.34,.13],[1.1,.23,.47]])U(Re,V===1.1?16764773:7500653,H,V,-3,te,b);for(let V of[-1,1])for(let te of[-1,1])O(Re,S,H+.18*V,1.1,-3+.18*te,.055,.46,.055);w(Re,fe,S,H,1.32,-3,.32,.32,.32),A(Re,14330957,H,1.68,-3,.09);for(let V=0;V<4;V++){let te=-1.86+V*.95;L(pe,v,2.35*R,.17,te,2,.32,.98),L(pe,8432969,2.35*R,.33,te,1.9,.17,.9);for(let b=0;b<7;b++){let I=2.35*R+(b%4-1.5)*.43,G=te+(b<4?-.21:.2),W=.48+T()*.2;A(pe,M,I,W-.14,G,.23,.18,.2);for(let k=0;k<5;k++)A(pe,[16743313,16761810,16773099,15964241][(V+(R>0?1:0))%4],I+.11*Math.cos(k*1.257),W,G+.11*Math.sin(k*1.257),.097,.078,.097);A(pe,16764490,I,W+.055,G,.07)}}for(let V of[-2.4,1.6])for(let te of[1.25,3.36])U($,v,R*te,.43,V,.09,.86);for(let V of[-2.4,1.6])L($,g,2.3*R,.57,V,2.43,.24,.09);for(let V of[1.25,3.36])O($,g,R*V,.6,-.4,.1,.08,4);L($,13345908,R*2.33,.03,-.4,2,.08,3.92);for(let V=0;V<6;V++)L($,V%2?v:g,R*2.31,.15+.19*Math.floor(V/3),-.5+V%3*.34,1.54,.18,.31);U(xe,F,1.08*R,1.3,-1.52,.114,2.6),U(xe,S,1.08*R,.21,-1.52,.155,.42),w(xe,K,16737097,.79*R,1.52,-1.52,.73,.8,.73),U(xe,m,.79*R,2.02,-1.52,.04,.25);for(let V of[2.6,3.2])O(ne,v,-2.27+R*.93,.32,V,.15,.6,.17);for(let V of[-.76,.76])U(ze,F,2.23+R*.76,1.45,3+V,.094,2.38)}for(let R=0;R<5;R++)L(ne,g,-2.27,.63,2.48+R*.2,2.44,.15,.19);L(ne,F,-2.7,.75,2.92,.92,.16,.74),U(ne,x,-1.6,.82,3,.14,.23),U(ne,M,-1.6,.94,3,.113,.02);for(let R of[2.14,2.58])L(xe,F,0,R,-1.52,3.1,.19,.25);L(xe,S,0,2.75,-1.52,3.34,.18,.42);for(let R=0;R<24;R++)A(xe,R%3?C:15296650,-1.45+R*.123,2.74+T()*.22,-1.34,.16);U(ze,v,2.23,.2,3,1.31,.38),U(ze,g,2.23,.42,3,1.35,.1),w(ze,fe,F,2.23,2.42,3,1.17,1,1.17),w(ze,fe,S,2.23,2.53,3,1.19,1,1.19);let Oe=[[.1,3.49],[.25,3.37],[.62,3.06],[1.06,2.83],[1.47,2.72],[1.76,2.69]];for(let R=0;R<8;R++){let H=R*Math.PI/4,V=Math.cos(H),te=Math.sin(H);for(let b=1;b<Oe.length;b++){let[I,G]=Oe[b-1],[W,k]=Oe[b];U(ze,5529211,2.23+V*(I+W)/2,(G+k)/2+.015,3+te*(I+W)/2,.044,Math.hypot(W-I,k-G)+.025).quaternion.setFromUnitVectors(new D(0,1,0),new D(V*(W-I),k-G,te*(W-I)).normalize())}A(ze,13212243,2.23+V*1.75,2.7,3+te*1.75,.063),R%2&&(w(ze,K,16744529,2.23+V*1.44,1.91,3+te*1.44,.67,.77,.67),U(ze,m,2.23+V*1.44,2.42,3+te*1.44,.035,.24))}U(ze,14064443,2.23,3.48,3,.2,.11),A(ze,16762198,2.23,3.61,3,.144,.2,.144);for(let R of[J,pe,$,Re,ne,xe,ze])q(R),R.position.z=16.5;let Se=W1({world:r,group:s,batch:q,mesh:ee,shape:w,soft:L,box:O,cyl:U,oval:A,tree:Pe,lantern:K,pet:Xe,pose:Ti,props:Z}),Je=De[4];Je.root.position.set(-.38,.04,16.98);let $e=0,mt=0,Y=-5;r.add(n.target);let ue,ae=.28,se=.28,Ce=1,we=1,tt=0,xt=0,gt=null,ot=0;function wi(){let R=e.clientWidth,H=e.clientHeight;if(!R||!H)return;t.setSize(R,H,!1);let V=Math.max(5.83,9.2*R/H);Object.assign(a,{left:-V,right:V,top:V*H/R,bottom:-V*H/R}),a.updateProjectionMatrix()}new ResizeObserver(wi).observe(e);let _i=new f1,yr=new Map;function Yt(R,H){R.traverse(V=>{V.isMesh&&(V.userData.zone=H,X.push(V))})}Yt(Se.closed,4),Yt(Se.kitchen,4),Yt($,3),Yt(pe,3),Yt(ge,1),Yt(be.root,0),Yt(me,1),Z.forEach((R,H)=>Yt(R,Math.floor(H/4)));let wn=[[-.95,1.45,-6.3],[3.12,2.85,-2.25],[-2.1,3.68,3.6],[2.86,.1,5.2]],Bs=R=>new D(...R).project(a);i.onpointerdown=R=>{gt=[R.clientX,R.clientY,se],i.setPointerCapture(R.pointerId)},i.onpointermove=R=>{gt&&(se=Math.max(-.42,Math.min(.42,gt[2]+(gt[0]-R.clientX)*.005)))},i.onpointercancel=()=>gt=null,i.onpointerup=R=>{if(gt&&Math.hypot(R.clientX-gt[0],R.clientY-gt[1])<9){ot=tt;let H=i.getBoundingClientRect();_i.setFromCamera(new ce(2*(R.clientX-H.left)/H.width-1,1-2*(R.clientY-H.top)/H.height),a);for(let V of _i.intersectObjects(X,!1)){let te=V.object;if(!te.parent.visible||!te.visible)continue;let b=te.userData.zone??te.userData.zones?.[V.instanceId];if(b>=0){e.querySelector('[data-key="upgrade:'+b+'"]')?.click();break}}}gt=null};let ks=Z1();function Ti(R,H,V=0,te=H*6.5,b=0){let I=1-V;R.torso.userData.tail&&(R.torso.userData.tail.visible=b<.5,R.torso.userData.tail.rotation.y=.49*Math.sin(H*1.46)),R.head.rotation.x=-.48+Math.sin(H*1.53)*.045,R.head.rotation.z=.049*Math.sin(H*1.15),R.head.rotation.y=I*.15*Math.sin(H*.75),R.torso.position.y=V*Math.abs(Math.sin(te))*.074+I*Math.sin(H*2)*.021-.135*b,R.eyes.forEach(G=>G.scale.y=H%4.27<.14?.009:.072),R.feet.forEach((G,W)=>{let k=te+W*Math.PI;G.position.y=.16+V*Math.max(0,Math.sin(k))*.135,G.position.z=.085+V*Math.cos(k)*.17+.18*b,R.arms[W].rotation.x=V*Math.sin(k)*.55-.36*b})}function Ra(R,H,{cup:V,x:te,z:b}){let I=H%12.8,G=Ur(I/.84)*Ur((3.6-I)/.83),W=Ur(I/.52)*Ur((3.6-I)/.52),k=R.root.rotation.y;V.position.set(te+(R.root.position.x+.71*Math.sin(k)-te)*W,.93+.25*G+.075*Math.sin(Math.PI*W),b+(R.root.position.z+.71*Math.cos(k)-b)*W),V.rotation.x=.21*G*Math.cos(k),V.rotation.z=-.21*G*Math.sin(k),R.arms.forEach((le,ye)=>{let oe=ye?1:-1;le.position.set(oe*(.463-.22*W),.63+.26*G,.185+.39*W),le.rotation.x-=G*.68}),R.head.rotation.x+=.16*G,G>.94&&R.eyes.forEach(le=>le.scale.y=.012)}function La(R){let[H,V,te,b,I,G]=De,W=ks(R,ue.area);if(H.root.position.set(W.x,W.height,W.z),H.root.rotation.y=W.yaw,Ti(H,R,W.move,W.footfall,W.sit),Ra(H,W.stop==="tea"&&W.rest>2&&W.rest<30?W.rest-2:0,Me[0]),W.stop==="desk"){let k=Math.sin(Math.PI*Math.min(1,W.rest/3.5));H.head.rotation.x+=k*.32,H.arms[1].rotation.x=-k*(1.13+.23*Math.sin(R*5))}W.stop==="bridge"&&(H.head.rotation.x-=.25+.14*Math.sin(R*1.36));for(let[k,le,ye,oe,Te]of[[V,.54,-4.94,-.12,R+1.8],[te,-1.91,-5.42,.66,R+4.1]])k.root.visible=ue.area>=1,k.root.visible&&(k.shadow.visible=!1,k.root.position.set(le,-.57+.038*Math.sin(Te*1.37),ye),k.root.rotation.y=oe+.16*Math.sin(Te*.49),Ti(k,Te),Te%13<3.2&&k.eyes.forEach(ke=>ke.scale.y=.011));b.root.visible=ue.area>=2,b.root.visible||Ra(b,0,Me[1]),b.root.visible&&(b.root.position.set(2.88,.31,-1.51),b.root.rotation.y=.07+.1*Math.sin(R*.44),Ti(b,R+1.18,0,0,1),Ra(b,R+1.24,Me[1])),I.root.visible=ue.area>=3,I.root.visible&&(Ti(I,R+2.8),I.root.rotation.y=-.89+.48*Math.sin(R*.41),I.head.rotation.x-=.27*Math.max(0,Math.sin(R*.74))),G.root.visible=ue.area>=3&&ue.decor[3]>=2,G.root.visible&&(G.root.position.set(-2.7,.84,19.48),G.root.rotation.y=.42+.12*Math.sin(R*.5),Ti(G,R+3,0,0,1),R%16>6&&(G.eyes.forEach(k=>k.scale.y=.01),G.head.rotation.z+=.17))}function zs(R){if(e.hidden||!ue||document.hidden||R-xt<32)return;tt+=Math.min(.08,(R-xt)/1e3),xt=R;let H=tt;He(H);for(let[b,I]of yr){let G=Math.min(1,(H-I)/.55);b.scale.setScalar(1+2.7*Math.pow(G-1,3)+1.7*Math.pow(G-1,2)),G===1&&yr.delete(b)}ae+=(se-ae)*.13,we+=(Ce-we)*.15,a.zoom=we,a.updateProjectionMatrix(),$e+=(mt-$e)*.15,n.position.z=5+$e,n.target.position.z=$e,a.position.set(Math.sin(ae)*16,22,Math.cos(ae)*16+.4+$e),a.lookAt(0,0,.4+$e),a.updateMatrixWorld(),Ti(be,H),be.root.rotation.y=.48+Math.sin(H)*.25,be.arms[1].rotation.x=-.34-Math.max(0,Math.sin(H*.53))**6*(.93+.43*Math.sin(6*H)),be.root.position.y=.55+Math.max(0,1-(H-ot)*2)*.38*Math.abs(Math.sin((H-ot)*8));let V=Math.max(0,1-(H-Y)/1.15),te=V*Math.abs(Math.sin((H-Y)*7));be.root.position.y+=te*.64,be.head.rotation.z+=.12*Math.sin(H*1.6)+te*.3,be.arms[0].rotation.x=-.3-V*1.8,V>.22&&be.eyes.forEach(b=>b.scale.y=.012),Je.root.position.y=.04+te*.52,La(H),Se.frame(H,ue),Ae.forEach((b,I)=>{let G=H*.34+I*1.27;b.position.set(4.5*Math.sin(G),-.117,8.89+Math.cos(G)*1.22),b.rotation.y=Math.atan2(4.5*Math.cos(G),-1.22*Math.sin(G))+Math.sin(9*H+I)*.12}),y.forEach((b,I)=>{let G=(H*.46+I*.38)%1;b.scale.setScalar(.14+.79*G),b.material.opacity=(1-G)*.78}),P.forEach((b,I)=>{let G=(H*.33+I*.38)%1;b.position.set(-3+I%5+.44*Math.sin(I+G*4),.51+G*2,-6.37+I%3),b.scale.set(.23+G*.55,.11+.35*G,.32),b.material.opacity=.073*Math.sin(G*Math.PI)}),j.forEach((b,I)=>{b.position.set(-7+14*((I*.618+H*.017)%1),9-(H*.66+I*2.1)%9,$e-10+I%21+Math.sin(I+H)),b.rotation.set(H+I,H*2+I,I)}),e.querySelectorAll(".pin").forEach((b,I)=>{let G=Bs(wn[I]);b.style.left=Math.round(e.clientWidth*Math.max(.16,Math.min(.84,(1+G.x)*.5)))+"px",b.style.top=Math.round(e.clientHeight*Math.max(.15,(1-G.y)*.5))+"px"}),t.render(r,a)}return t.setAnimationLoop(zs),{cheer(){Y=tt},update(R,H){let V=H===4?30.6:H?16.1:0;mt!==V&&(Ce=1,se=H===4?.12:.28),mt=V,Se.closed.visible=R.area<4,Se.kitchen.visible=!Se.closed.visible,ue?.area===3&&R.area===4&&yr.set(Se.kitchen,tt),$.visible=R.area<3,pe.visible=!$.visible,ue?.area===2&&R.area===3&&yr.set(pe,tt),ue&&ue.done===R.done&&R.coins<ue.coins&&R.decor.forEach((te,b)=>{te===ue.decor[b]+1&&yr.set(Z[b*4+te-1],tt)}),ue=R,me.visible=!R.area,re.color.set([4442563,16752300,16240226][R.soup]),Z.forEach((te,b)=>te.visible=R.decor[Math.floor(b/4)]>b%4),wi()},rotate(){se=se>.1?-.36:se<-.1?0:.36},zoom(){Ce=Ce===1?1.36:1}}}function _1(e){let t=[...Object.values(e.lines),e.garden,...e.kitchen],i=Object.keys(e.guests),r=[0,8,16,24,72,88,96],a=[32,33,34,35,80,84,85],n=[];t.forEach((f,y)=>{n[a[y]]=f.name,f.items.forEach((P,j)=>n[r[y]+j]=P)});let s=f=>r.indexOf(f-f%8),o=f=>a[s(f)],l=f=>a.includes(f),h=(f,y)=>f.ranks?.[y]??1,c=(f,y)=>l(f.cells[y])?f.machineLevels?.[y]??h(f,a.indexOf(f.cells[y])):0,u=(f,y,P=h(f,y))=>Math.round(t[y].bonus*100)+5*(P-1),d=[[0,2,0,"\u96E8\u5929\u7684\u90AE\u8DEF","\u521A\u9001\u5B8C\u5C71\u91CC\u7684\u4FE1\uFF0C\u60F3\u501F\u4E00\u53E0\u5E72\u6BDB\u5DFE\u3002",[2]],[1,4,1,"\u8336\u9999\u8BD5\u5473","\u65B0\u505A\u7684\u70B9\u5FC3\u5C11\u4E00\u5473\u8336\u9999\uFF0C\u80FD\u66FF\u6211\u5907\u597D\u8336\u5417\uFF1F",[18,9]],[2,6,2,"\u679C\u56ED\u5348\u4F11","\u6811\u4E0B\u7684\u5348\u9910\u60F3\u52A0\u4E00\u4EFD\u56E2\u5B50\u548C\u70ED\u8336\u3002",[27,19]],[4,8,3,"\u7A97\u8FB9\u6625\u8272","\u6211\u60F3\u7ED9\u6BCF\u4E2A\u623F\u95F4\u6DFB\u4E00\u675F\u65B0\u5F00\u7684\u6A31\u82B1\u3002",[76,3]],[3,10,4,"\u5199\u751F\u4FBF\u5F53","\u4ECA\u5929\u53BB\u6EAA\u8FB9\u753B\u753B\uFF0C\u60F3\u5E26\u4FBF\u5F53\u548C\u9C9C\u9C7C\u3002",[93,100]],[5,14,4,"\u6708\u4E0B\u8BFB\u4E66\u4F1A","\u5927\u5BB6\u7EA6\u5728\u9732\u53F0\u8BFB\u8BD7\uFF0C\u751C\u54C1\u548C\u8336\u5C31\u62DC\u6258\u4F60\u4E86\u3002",[30,21]]],p=f=>d.map(([y,P,j,Z,J,pe],$)=>{let fe=Pe(f)>=P&&f.area>=j;return{who:y,lv:P,area:j,title:Z,note:J,list:pe,open:fe,claimed:!!(f.letters&1<<$),done:fe&&Ze(f,{list:pe})}}),_=f=>br({chapters:f.letters}),v=(f,y)=>new Set(f.seen.filter(P=>s(P)===y)).size,g=f=>_(f)+r.reduce((y,P,j)=>{let Z=v(f,j);return y+ +(Z>=6)+ +(Z===8)},0),m=f=>g(f)-(f.ticketsUsed??0),M=f=>Math.floor((f.done+5)/15),x=f=>f.done?10+15*M(f):1,S=f=>({first:+(f.done>0),chapters:br(f),orders:M(f),carry:f.packCarry??0}),F=f=>Object.values(S(f)).reduce((y,P)=>y+P,0),E=f=>Math.max(0,F(f)-(f.spentGifts??0));function C(f){if(f.packCarry!==void 0)return;let y=+(f.done>0)+Pe(f)-1+f.area+f.decor.reduce((P,j)=>P+Math.floor(j/2),0)+2*(br(f)+_(f))+Math.max(0,Math.floor((f.xp-e.xp.at(-1))/300));f.packCarry=Math.max(0,Math.max(y,f.spentGifts||0)-F(f)),f.ticketsUsed=g(f)}let z=540,T=(f,y)=>f.cells.reduce((P,j,Z)=>P+(y===j?2**(c(f,Z)-1):0),0),w=(f,y=1)=>a.filter(P=>f.cells.includes(P)&&T(f,P)<=16-y);function O(f,y,P,j=!1){let Z=w(f,y||1),J=f.cells.slice(0,63).indexOf(-1);if(y===0){if(!j&&Pe(f)<6||!Z.includes(a[P]))return"\u6682\u4E0D\u53EF\u8865\u8D27";if(j&&!m(f))return"\u6CA1\u6709\u81EA\u9009\u5238";if(!j&&f.coins<z)return"\u94F6\u5E01\u4E0D\u8DB3"}else if(![1,2].includes(y)||E(f)<y)return"\u793C\u5305\u4E0D\u8DB3";if(J<0)return y?"\u68CB\u76D8\u5DF2\u6EE1\uFF0C\u793C\u5305\u5DF2\u4FDD\u7559":"\u8BF7\u5148\u817E\u51FA\u4E00\u683C\uFF0C\u672A\u6263\u9664\u8D39\u7528";if(!Z.length)return"\u8BF7\u5148\u5408\u6210\u5DF2\u6709\u53D1\u5C04\u5668\u6216\u6269\u5EFA\u65B0\u533A\u57DF";if(!f.spentGifts&&y===2)return"\u8BF7\u5148\u6253\u5F00\u89C1\u9762\u793C";let pe=y===0?a[P]:Z[ie(f,Z.length)],$=a.indexOf(pe),fe=16-T(f,pe),Re;if(!y)Re=1,j?f.ticketsUsed=(f.ticketsUsed||0)+1:f.coins-=z;else if(!f.spentGifts)Re=1;else{let ne=ie(f,100);Re=y===2?ne<40?2:3:ne<70?1:ne<95?2:3,Re=Math.min(Re,1+Math.floor(Math.log2(fe)))}f.machineLevels??=f.cells.slice(0,63).map((ne,xe)=>c(f,xe)),f.cells[J]=pe,f.machineLevels[J]=Re,f.spentGifts=(f.spentGifts??0)+y,f.ranks??=a.map(()=>1),f.ranks[$]=Math.max(h(f,$),Re)}let A=f=>f.area>=4?24:20,U=f=>"ABCD".indexOf(f[0])*8+Number(f[1])-1,L=[[1],[9],[3,8],[2,8],[10,0],[1,9]],X=[...L,[2,9],[1,1],[9,9],[2],[10],[0,2],[8,10],[1,8],[0,9]];function q(f,y,P){let j=new Set(f.orders.map(Ae)),Z=X.filter(J=>Ae({list:J})!==P&&!j.has(Ae({list:J}))&&ge({list:J})>=4);return{who:y,list:[...Z[ie(f,Z.length)]],cd:0}}let ee=[57,59,61,62],K=e.energyCap;function he(){let f=Array(71).fill(-1);ee.forEach((P,j)=>f[P]=j<2?32+j:-2);for(let[P,j]of[[16,4],[17,3],[19,11],[23,3],[25,12],[26,11],[36,0],[38,8],[44,0],[46,8],[50,0],[52,8]])f[P]=j;return{version:1,packCarry:0,ticketsUsed:0,ranks:a.map(()=>1),gold:5,chapters:0,letters:0,rev:0,stamp:Date.now(),energy:K,partial:0,coins:0,xp:0,done:0,area:0,cells:f,orders:L.map((P,j)=>({who:j,list:[...P],cd:0})),decor:[0,0,0],love:Array(6).fill(0),seen:[0,3,4,8,11,12],free:!1,mute:!1,soup:0,left:0,hours:0,bank:0,elapsed:0,undo:null,seed:Math.floor(Math.random()*2**32)}}let ve=f=>Number.isInteger(f)&&f>=0&&s(f)>=0,Pe=f=>e.xp.filter(y=>y<=f.xp).length;function qe(f,y){let P=Pe(f);f.xp+=y,f.gold+=Pe(f)-P}let re=f=>[0,6,14,24,38][f.area]+2*br(f)+f.decor.reduce((y,P)=>y+P,0),ge=f=>f.list.reduce((y,P)=>y+2**(P%8),0),Ue=f=>f.list.some(y=>y%8>=6)?f.list.some(y=>y%8===7)?2:1:0,Ie=f=>ge(f)<=6,Me=f=>e.coinBase+Math.min(ge(f),32)*e.coinPerUnit+Math.max(0,ge(f)-32)*2,He=(f,y)=>f.cells.filter(P=>P===y).length,Ze=(f,y)=>y.list.every((P,j)=>He(f,P)>y.list.slice(0,j).filter(Z=>P===Z).length);function je(f,y=Date.now()){let P=Math.max(0,Math.floor((y-f.stamp)/1e3));if(P){f.stamp+=P*1e3,f.partial+=P,f.energy=Math.min(K,f.energy+Math.floor(f.partial/e.secondsPerEnergy)),f.partial=f.energy===K?0:f.partial%e.secondsPerEnergy,f.left=Math.max(0,f.left-P),f.left||(f.soup=0);for(let j of f.orders)j.cd=Math.max(0,j.cd-P);if(re(f)&&f.hours<8){f.elapsed+=P;let j=Math.min(8-f.hours,Math.floor(f.elapsed/3600));f.bank+=re(f)*j,f.hours+=j,f.elapsed=f.hours===8?0:f.elapsed%3600}}}function ie(f,y){return f.seed=Math.imul(1664525,f.seed)+1013904223>>>0,Math.floor(f.seed/4294967296*y)}let _e=15;function B(f,y,P){let j=i.map((Oe,Se)=>Se),Z=j.map(Oe=>f.orders.filter(Se=>Se.who===Oe).length),J=Math.min(...Z),pe=j.filter(Oe=>Z[Oe]===J),$=P>=0?f.orders[P].who:pe[ie(f,pe.length)],fe=e.maxTier[Pe(f)-1],Re=U(e.guests[i[$]].line+"1"),ne=Re<8*(f.area+2)?Re:8*ie(f,2+f.area);if(y==="quick")return{who:$,list:[ne+ie(f,3),8*ie(f,Math.min(4,2+f.area))+ie(f,2)],cd:0};if(y==="special"){let Oe=a.filter(Je=>f.cells.includes(Je)),Se=r[a.indexOf(Oe[ie(f,Oe.length)])];return{who:$,list:[Se+6+(Pe(f)>=14?ie(f,2):0),8*ie(f,Math.min(4,2+f.area))+ie(f,3)],cd:0}}let xe=ne+fe-1-ie(f,Math.min(3,fe)),ze=f.area>=4&&ie(f,2)===0?r[5+ie(f,2)]+ie(f,Math.min(fe,6)):f.area>=3&&ie(f,3)===0?72+ie(f,Math.min(5,fe)):8*ie(f,2+Math.min(2,f.area))+ie(f,Math.min(3,fe));return{who:$,list:[xe,ze],cd:0}}let Ae=f=>f.list.slice().sort((y,P)=>y-P).join(",");function me(f,y=-1,P){if(!f.area||f.done<5){let $=y>=0?f.orders[y].who:i.findIndex((fe,Re)=>!f.orders.some(ne=>ne.who===Re));return q(f,$<0?ie(f,i.length):$,P)}let j=f.orders.filter(($,fe)=>fe!==y),Z=j.some(Ie)?y<0&&Pe(f)>=10&&!j.some(Ue)&&ie(f,3)===0?"special":"standard":"quick",J=new Set(f.orders.map(Ae));P&&J.add(P);let pe;for(let $=0;$<24;$++)if(pe=B(f,Z,y),!J.has(Ae(pe)))return pe;for(let $ of[0,1,8,9,2,10,3,11])if(pe.list[1]=$,!J.has(Ae(pe)))return pe}function Ne(f){for(;f.orders.length<6;){let y=L.findIndex((P,j)=>!f.done&&!f.orders.some(Z=>Z.who===j||Ae(Z)===Ae({list:P})));f.orders.push(y>=0?{who:y,list:[...L[y]],cd:0}:me(f))}}function de(f,y){f.seen.includes(y)||f.seen.push(y)}let Xe=(f,y)=>Math.abs(f%7-y%7)+Math.abs(Math.floor(f/7)-Math.floor(y/7));function be(f,y,P,j){let Z=f.cells[P],J=f.cells[j],pe=f.orders[P];switch(y){case"takeKey":return Tc(f,P,j);case"chapter":return Ic(f,P);case"letter":{let $=p(f)[P];if(!$?.done||$.claimed)return"\u6765\u4FE1\u6682\u4E0D\u53EF\u4EA4\u4ED8";for(let fe of $.list)f.cells[f.cells.indexOf(fe)]=-1;f.letters=(f.letters||0)|1<<P,f.love[$.who]+=3,f.gold+=2;break}case"redeem":{if(f.area!==4||w(f).length||!E(f))return"\u4ECD\u53EF\u5408\u6210\u53D1\u5C04\u5668\u6216\u6CA1\u6709\u591A\u4F59\u793C\u5305";f.spentGifts=(f.spentGifts||0)+1,f.gold++;break}case"ticket":case"stock":{let $=O(f,0,P,y==="ticket");if($)return $;break}case"spawn":{if(!l(Z))return"\u8BF7\u9009\u62E9\u751F\u4EA7\u5668";let $=f.cells.slice(0,63).map((ze,Oe)=>Oe).filter(ze=>f.cells[ze]===-1).sort((ze,Oe)=>Xe(P,ze)-Xe(P,Oe));if(!$.length)return"\u68CB\u76D8\u5DF2\u6EE1\uFF0C\u5408\u6210\u4E00\u5BF9\u6216\u5B58\u5165\u4ED3\u5E93";if(!f.free&&!f.energy)return"\u4F53\u529B\u4E0D\u8DB3\uFF0C\u53EF\u5728\u8BBE\u7F6E\u5F00\u542F\u60A0\u95F2\u6A21\u5F0F";f.free||f.energy--;let fe=a.indexOf(Z),Re=r[fe],ne=c(f,P),xe=ie(f,100)<u(f,fe,ne)?2:1;for(let ze of $.slice(0,xe)){let Oe=ne>1?ie(f,100):100,Se=Re+(Oe<Math.max(0,ne-3)*4?2:Oe<(ne-1)*10?1:0);f.cells[ze]=Se,de(f,Se)}break}case"parcel":{let $=O(f,P);if($)return $;break}case"move":if(J===-2)return"\u8FD9\u4E2A\u4F4D\u7F6E\u5C1A\u672A\u89E3\u9501";if((l(Z)||l(J))&&(P>=63||j>=63))return"\u53D1\u5C04\u5668\u8BF7\u7559\u5728\u68CB\u76D8\u4E0A";if(!(ve(Z)||l(Z))||P===j||!(J===-1||ve(J)||l(J)))return"\u8BF7\u62D6\u5230\u5DF2\u5F00\u653E\u7684\u683C\u5B50";if(l(Z)||l(J))if(Z===J){let $=c(f,P);if($!==c(f,j))return"\u540C\u6B3E\u540C\u7EA7\u624D\u80FD\u5408\u6210";if($>=5)return"\u53D1\u5C04\u5668\u5DF2\u6EE1\u7EA7";f.cells[P]=-1,f.machineLevels[P]=0,f.machineLevels[j]=$+1;let fe=a.indexOf(Z);f.ranks[fe]=Math.max(h(f,fe),$+1)}else f.machineLevels&&([f.machineLevels[P],f.machineLevels[j]]=[f.machineLevels[j],f.machineLevels[P]]),[f.cells[P],f.cells[j]]=[J,Z];else if(Z===J){if(Z%8===7)return"\u5DF2\u662F\u6700\u9AD8\u9636";f.cells[P]=-1,f.cells[j]++,de(f,Z+1)}else[f.cells[P],f.cells[j]]=[J,Z];break;case"store":{if(l(Z))return"\u53D1\u5C04\u5668\u8BF7\u7559\u5728\u68CB\u76D8\u4E0A";let $=f.cells.findIndex((fe,Re)=>fe===-1&&(P<63?Re>=63:Re<63));return $<0?"\u6CA1\u6709\u7A7A\u4F4D\u4E86":be(f,"move",P,$)}case"sell":if(!ve(Z))return"\u8BF7\u9009\u62E9\u7269\u54C1";if(f.done<5&&f.cells.slice(0,63).includes(-1))return"\u6559\u5B66\u7ED3\u675F\u540E\u5F00\u653E\u51FA\u552E";f.undo={i:P,a:Z,value:f.done<5?0:1},f.coins+=f.undo.value,f.cells[P]=-1;return;case"undo":{let $=f.undo;if(!$||f.coins<$.value||f.cells[$.i]!==-1)return"\u65E0\u6CD5\u64A4\u9500";f.cells[$.i]=$.a,f.coins-=$.value;break}case"deliver":if(!pe||!Ze(f,pe))return"\u6750\u6599\u5C1A\u672A\u96C6\u9F50";for(let $ of pe.list)f.cells[f.cells.indexOf($)]=-1;f.love[pe.who]+=e.baths[f.soup].favorite===i[pe.who]?2:1,qe(f,e.xpBase+ge(pe)),f.coins+=Me(pe),f.done++,f.gold+=Ue(pe),f.orders.splice(P,1),f.orders.splice(P,0,me(f,-1,Ae(pe))),Ne(f);break;case"swap":case"paidSwap":{if(!pe||y==="swap"&&pe.cd)return"\u6682\u65F6\u4E0D\u80FD\u6362\u5355";let $=y==="paidSwap"&&pe.cd?_e:0;if(f.coins<$)return"\u8FD8\u5DEE "+($-f.coins)+" \u94F6\u5E01";f.orders[P]={...me(f,P),cd:$?pe.cd:300},f.coins-=$;return}case"energy":if(f.energy>=K||f.free)return"\u5F53\u524D\u4E0D\u9700\u8981\u8865\u5145\u4F53\u529B";if(f.gold<3)return"\u91D1\u5E01\u4E0D\u8DB3";f.gold-=3,f.energy=Math.min(K,f.energy+30),f.energy===K&&(f.partial=0);return;case"space":if(f.cells.length>=63+A(f))return"\u4ED3\u5E93\u5DF2\u6EE1\u7EA7";if(f.gold<6)return"\u91D1\u5E01\u4E0D\u8DB3";f.gold-=6,f.cells.push(-1,-1,-1,-1);return;case"build":{let $=e.areas[P];if(!$||f.area+1!==P||f.done<$.orders)return"\u8BF7\u5148\u5B8C\u6210\u524D\u7F6E\u59D4\u6258";if(!Wr(f,P))return"\u5148\u548C\u5BA2\u4EBA\u4EA4\u8C08\uFF0C\u53D6\u5F97"+Wi[P].item;if(f.coins<$.price)return"\u94F6\u5E01\u4E0D\u8DB3";if(P>=3){let fe=f.cells.slice(0,63).map((ne,xe)=>ne===-1?xe:-1).filter(ne=>ne>=0).reverse(),Re=P===3?[80]:[84,85];if(fe.length<Re.length)return P===3?"\u8BF7\u5148\u5728\u68CB\u76D8\u817E\u51FA\u4E00\u683C\u653E\u82B1\u6D12":"\u8BF7\u5148\u817E\u51FA\u4E24\u683C\u653E\u6599\u7406\u53F0\u548C\u6D77\u9C9C\u7BB1";Re.forEach((ne,xe)=>{f.cells[fe[xe]]=ne,f.machineLevels&&(f.machineLevels[fe[xe]]=1)}),P===4&&f.cells.push(-1,-1,-1,-1),f.decor.push(0)}else f.cells[ee[P+1]]=33+P,f.machineLevels&&(f.machineLevels[ee[P+1]]=1);f.area=P,f.coins-=$.price,qe(f,15*P),Ne(f);break}case"buy":{if(P>f.area||f.decor[P]>=4||f.done<5)return"\u8BF7\u5148\u5B8C\u6210\u6559\u5B66\u5E76\u89E3\u9501\u533A\u57DF";let $=40<<f.decor[P];if(f.coins<$)return"\u94F6\u5E01\u4E0D\u8DB3";f.coins-=$,f.decor[P]++,qe(f,5*f.decor[P]);break}case"bath":{if(!f.area)return"\u8BF7\u5148\u4FEE\u590D\u6E29\u6CC9";if(P){let $=f.cells.indexOf(U(e.baths[P].item));if($<0)return"\u7F3A\u5C11\u5165\u6D74\u6750\u6599";f.cells[$]=-1}f.soup=P,f.left=P?1800:0;break}case"claim":if(!f.bank)return"\u6BCF\u6EE1\u4E00\u5C0F\u65F6\u7ED3\u7B97\u4E00\u6B21";f.coins+=f.bank,f.bank=f.hours=0;return;case"free":case"mute":f[y]=!f[y];return;default:return"\u64CD\u4F5C\u65E0\u6548"}f.undo=null}function De(f){let y=(j,Z=Number.MAX_SAFE_INTEGER,J=0)=>Number.isSafeInteger(j)&&j>=J&&j<=Z,P=(j,Z,J)=>Array.isArray(j)&&j.length===Z&&j.every(pe=>y(pe,J));return!!f&&Pc(f)&&Ec(f)&&f.version===1&&f.stamp<=Date.now()+864e5&&y(f.rev,1e12)&&y(f.seed,4294967295)&&y(f.done,1e8)&&y(f.coins,1e12)&&y(f.xp,1e12)&&y(f.bank,560)&&y(f.gold??f.gems??5,1e9)&&["stamp","rev","coins","xp","done","bank","seed"].every(j=>y(f[j]))&&y(f.energy,K)&&y(f.area,4)&&f.done>=e.areas[f.area].orders&&y(f.partial,119)&&y(f.elapsed,3599)&&y(f.soup,2)&&y(f.left,1800)&&y(f.hours,8)&&P(f.love,6)&&P(f.decor,Math.max(3,f.area+1),4)&&Array.isArray(f.seen)&&f.seen.every(ve)&&y(f.packCarry??0,1e10)&&y(f.ticketsUsed??0,g(f))&&(f.ranks===void 0||P(f.ranks,7,5)&&f.ranks.every(j=>j>=1))&&Array.isArray(f.cells)&&[71,75,79,83].includes(f.cells.length-(f.area>=4?4:0))&&(f.machineLevels===void 0?f.spentGifts===void 0&&a.every((j,Z)=>He(f,j)===+(f.area>=[0,0,1,2,3,4,4][Z])):P(f.machineLevels,63,5)&&f.ranks!==void 0&&y(f.spentGifts,f.packCarry===void 0?1e10:F(f))&&f.machineLevels.every((j,Z)=>l(f.cells[Z])?j>=1:j===0)&&a.every((j,Z)=>f.area<[0,0,1,2,3,4,4][Z]?!He(f,j):T(f,j)<=16&&h(f,Z)===Math.max(...f.machineLevels.map((J,pe)=>f.cells[pe]===j?J:0))))&&f.cells.every((j,Z)=>Z===61&&f.area<1||Z===62&&f.area<2?j===-2:j===-1||y(j,31)||f.area>=3&&y(j,79,72)||f.area>=4&&y(j,103,88)||Z<63&&l(j))&&Array.isArray(f.orders)&&([1,3,6].includes(f.orders.length)||f.done===3&&!f.area&&!f.orders.length)&&f.orders.every(j=>j&&y(j.who,5)&&y(j.cd,300)&&Array.isArray(j.list)&&[1,2].includes(j.list.length)&&j.list.every(Z=>y(Z,Math.min(31,15+8*f.area))||f.area>=3&&y(Z,79,72)||f.area>=4&&y(Z,103,88)))&&(f.undo===null||y(f.undo.i,f.cells.length-1)&&ve(f.undo.a)&&y(f.undo.value,1)&&f.cells[f.undo.i]===-1)&&typeof f.free=="boolean"&&typeof f.mute=="boolean"}return{letters:p,sources:S,migrateSupply:C,tickets:m,seriesCount:v,nextGift:x,stockPrice:z,premium:Ue,quick:Ie,swapPrice:_e,fill:Ne,starts:r,machines:a,rank:h,chance:u,levelAt:c,gifts:E,pool:w,family:s,capacity:A,lines:t,items:n,id:U,people:i,fresh:he,level:Pe,rate:re,reward:Me,count:He,ready:Ze,tick:je,action:be,valid:De,isItem:ve,base:ee,producer:l,source:o}}var rc,ac,x1=e=>new Promise((t,i)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>i(e.error)});async function y1(e){ac=a=>{try{return e(a)}catch{return!1}};let t=indexedDB.open("chubby-inn-pwa",1);t.onupgradeneeded=()=>t.result.createObjectStore("slot"),rc=await x1(t);let i=await x1(rc.transaction("slot").objectStore("slot").getAll()),r=i.filter(ac).sort((a,n)=>n.rev-a.rev);if(i.length&&!r.length)throw Error("\u5B58\u6863\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u539F\u59CB\u6570\u636E\u5DF2\u4FDD\u7559");return r[0]}function nc(e){return new Promise((t,i)=>{let r=rc.transaction("slot","readwrite"),a=r.objectStore("slot"),n=a.getAll();n.onsuccess=()=>{if(n.result.some(s=>ac(s)&&s.rev>=e.rev))return r.abort();a.put(e,e.rev%2)},r.oncomplete=t,r.onabort=()=>i(Error("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u5173\u95ED\u5176\u4ED6\u6E38\u620F\u7A97\u53E3\u540E\u5237\u65B0"))})}var Gt=e=>document.querySelector(e),pt=e=>document.getElementById(e),Sn=pt("game"),Rt=pt("board"),_r=[],N,Q,Tt,Et=!1,Ye="",Lt=-1,_t=0,yt=0,gi=null,Aa=!1,oc=!1,j0,vi="",M1,Os=e=>'<svg viewBox="0 0 24 24"><path d="'+e+'"/></svg>',A1=Os("M7 10V7a5 5 0 0 1 10 0v3 M5 10h14v11H5z M12 14v3"),uM=Os("M10 2h4l1 3 3 1 3 0 2 4-3 2v2l2 3-3 3-3-1-2 1-1 2H9l-1-3-2-1-3 0-2-4 2-2V9L2 7l3-3 3 1z M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0"),Ps=e=>Math.floor(e/60)+":"+String(e%60).padStart(2,"0"),Ge=(e,t="")=>'<img draggable="false" class="'+t+'" alt="" src="'+_r[e]+'">',Be=(e,t,i="",r=!1)=>'<button data-key="'+e+'" class="'+i+'" '+(r?"disabled":"")+">"+t+"</button>",Vt=(e,t,i="")=>Be(e,t,"btn wide "+i),Ii=(...e)=>'<div class="line">'+e.join("")+"</div>",C1="",sc="",Us=[],mi=e=>(C1=e,""),_n=0,Ds=-1,xn=(e,t=Q.rank(N,e))=>Ge(Rn(e,t),"machineIcon");async function b1(e,t,i){let r=await(await fetch("./"+e+".pack")).blob(),a=new DataView(await r.slice(0,t*4).arrayBuffer()),n=t*4;for(let s=0;s<t;s++){let o=n+a.getUint32(s*4,!0);if(o>r.size||o===n)throw Error("Incomplete icon pack");_r[i+s]=URL.createObjectURL(r.slice(n,o,"image/webp")),n=o}}var bn=1,Ca=0,Ns=!1,Nt=0,xr="story",Si=0,R1=()=>[...Da(N),...Q.letters(N)].some(e=>e.done&&!e.claimed);function L1(){if(Sn.classList.toggle("in-room",Et),!Et){pt("head").innerHTML=Be("toggle",Os("M12 5 5 12l7 7 M5 12h15"),"goHome")+Be("wallet",Ge(37)+(N.free?"\u60A0\u95F2":N.energy+"/100"),"counter")+Be("bag",Ge(33)+"\u4ED3\u5E93","stash"),Gt(".goHome").setAttribute("aria-label","\u8FD4\u56DE\u65C5\u9986");return}pt("head").innerHTML=Be("stats",mc+'<i style="--progress:'+(Q.level(N)===Tt.xp.length?100:(N.xp-Tt.xp[Q.level(N)-1])/((Tt.xp[Q.level(N)]??N.xp+1)-Tt.xp[Q.level(N)-1])*100)+'%"></i><span>'+Q.level(N)+"</span>","avatar")+Be("wallet",Ge(36)+N.coins,"counter")+Be("wallet",Ge(81)+N.gold,"counter gold")+Be("wallet",Ge(37)+(N.free?"\u60A0\u95F2":N.energy+"/100"),"counter")+Be("settings",uM,"pill gear"),Gt(".avatar").classList.toggle("gift",R1()),Gt("#head .counter").setAttribute("aria-label","\u732B\u722A\u94F6\u5E01 "+N.coins),Gt("#head .gold").setAttribute("aria-label","\u732B\u722A\u91D1\u5E01 "+N.gold),Gt(".avatar").setAttribute("aria-label","\u5E97\u957F\u624B\u8D26"),Gt(".gear").setAttribute("aria-label","\u8BBE\u7F6E")}var wt=pt("orders"),Gi=document.createElement("div");Gi.id="orderArrows";Gi.innerHTML=Be("backOrders","\u2039")+Be("moreOrders","\u203A");Gi.children[0].setAttribute("aria-label","\u4E0A\u4E00\u7EC4\u59D4\u6258");Gi.children[1].setAttribute("aria-label","\u4E0B\u4E00\u7EC4\u59D4\u6258");wt.after(Gi);function cc(){if(!wt.clientWidth)return;let e=wt.scrollWidth-wt.clientWidth;Gi.hidden=e<4||!wt.classList.contains("queue"),Gi.children[0].hidden=wt.scrollLeft<3,Gi.children[1].hidden=wt.scrollLeft>e-3,Gi.style.height=wt.clientHeight+"px";let t=wt.getBoundingClientRect(),i=Array.from(wt.querySelectorAll(".deliver.ok"),r=>r.getBoundingClientRect());Gi.children[0].classList.toggle("hasReady",i.some(r=>r.left<t.left-2)),Gi.children[1].classList.toggle("hasReady",i.some(r=>r.right>t.right+2))}wt.onscroll=cc;new ResizeObserver(cc).observe(wt);function dM(){let e=wt.scrollLeft;wt.classList.add("queue"),wt.setAttribute("aria-label","\u732B\u54AA\u8BA2\u5355\uFF0C\u5DE6\u53F3\u6ED1\u52A8\u67E5\u770B\u66F4\u591A"),wt.innerHTML=N.orders.map((t,i)=>{let r=Q.ready(N,t),a=t.list.map((s,o)=>'<div class="need">'+Ge(s)+(Q.count(N,s)>t.list.slice(0,o).filter(l=>l===s).length?"<b>\u2713</b>":"")+"</div>").join(""),n=Q.premium(t)?'<i class="quality deluxe">'+Ge(81)+"+"+Q.premium(t)+"</i>":"";return'<div class="card'+(r?" readyOrder":"")+'" role="group" aria-label="'+Q.people[t.who]+'\u7684\u59D4\u6258">'+Be("details:"+i,Ge(40+t.who)+"<span>"+Q.people[t.who].slice(2)+"</span>","guest")+n+Be("details:"+i,"\u21BB","refreshOrder")+Be("details:"+i,a,"needs")+Be((r?"deliver:":"details:")+i,(r?"\u4EA4\u4ED8 ":"")+Ge(36)+"+"+Q.reward(t),"deliver "+(r?"ok":""))+"</div>"}).join(""),wt.scrollLeft=e,wt.querySelectorAll(".needs").forEach((t,i)=>t.setAttribute("aria-label",N.orders[i].list.map(r=>Q.items[r]).join("\u3001"))),wt.querySelectorAll(".refreshOrder").forEach((t,i)=>t.setAttribute("aria-label","\u67E5\u770B\u5E76\u66F4\u6362\u7B2C"+(i+1)+"\u5355")),cc()}function uc(e=[]){for(let t=0;t<63;t++){let i=N.cells[t],r=Rt.children[t];if(r||(r=document.createElement("button"),r.dataset.cell=t,r.style.setProperty("--phase",-(t*37%97)/13+"s"),Rt.append(r)),r.className="cell"+(i===-1?" blank":"")+(Q.producer(i)?" gen":i===-2?" lock":"")+(Lt===t?" sel":Lt>=0&&N.cells[Lt]===i&&i%8!==7?" match":""),N.done<5&&N.orders.length&&!N.orders.some(a=>Q.ready(N,a))){let a=N.orders[0].list.find((n,s,o)=>Q.count(N,n)<=o.slice(0,s).filter(l=>l===n).length);i===32+Math.floor(a/8)&&!N.cells.slice(0,63).some(n=>n>=0&&n<a&&Math.floor(n/8)===i-32&&Q.count(N,n)>=2)&&r.classList.add("guide")}if(e[t]!==i||Q.producer(i)){if(Q.producer(i)){let a=Q.machines.indexOf(i),n=Q.levelAt(N,t);r.setAttribute("aria-description",Ua(a,n)+" \xB7 "+n+" \u7EA7\uFF0C\u62D6\u52A8\u6362\u4F4D\uFF0C\u540C\u6B3E\u540C\u7EA7\u5408\u6210\uFF0C\u957F\u6309\u67E5\u770B\u8BE6\u60C5")}else r.removeAttribute("aria-description");r.setAttribute("aria-label",i===-2?"\u5F85\u89E3\u9501":i===-1?"\u7A7A\u683C":(Q.producer(i)?"\u53D1\u5C04\u5668 \xB7 ":"")+Q.items[i]),r.innerHTML=i===-2?A1+(t===61?"\u6E29\u6CC9":"\u5927\u5385"):i<0?"":(Q.producer(i)?xn(Q.machines.indexOf(i),Q.levelAt(N,t)):Ge(i))+(Q.producer(i)?Ge(37,"bolt")+(Q.levelAt(N,t)>=1?'<b class="rank">'+Q.levelAt(N,t)+"</b>":""):i%8?"<small>"+(i%8+1)+"</small>":""),i>=0&&e.length&&e[t]!==i&&r.classList.add("pop")}}}function Fs(){let e="";if(Lt>=0){let t=N.cells[Lt];e=Ge(t)+'<div class="desc"><strong>'+Q.items[t]+"\u3000"+(t%8+1)+"\u7EA7</strong><span>"+(t%8===7?"\u5DF2\u7ECF\u662F\u6700\u9AD8\u7B49\u7EA7":"\u5408\u6210\u540E\u83B7\u5F97"+Q.items[t+1])+"</span></div>"+Be("store:"+Lt,"\u5165\u5E93")+(N.done>=5||!N.cells.slice(0,63).includes(-1)?Be("sell:"+Lt,N.done<5?"\u6E05\u7406":"\u5356 1 \u94F6"):"")}else if(N.undo)e="\u5DF2\u79FB\u51FA\u68CB\u76D8 "+Be("undo","\u64A4\u9500");else if(N.area<4&&N.done>=Tt.areas[N.area+1].orders&&Wr(N,N.area+1)&&N.coins>=Tt.areas[N.area+1].price){let t=N.area+1;e=Be("construct:"+t,Ge(Wi[t].icon)+"\u6269\u5EFA"+Tt.areas[t].name+" \xB7 "+Tt.areas[t].price+" \u94F6\u5E01")}else if(N.orders.some(t=>Q.ready(N,t)))e="\u5DE6\u53F3\u6ED1\u52A8\u9009\u8BA2\u5355 \xB7 \u70B9\u7EFF\u8272\u6309\u94AE\u4EA4\u4ED8";else if(!N.cells.slice(0,63).includes(-1))e="\u68CB\u76D8\u5DF2\u6EE1 "+Be("pairs","\u627E\u4E00\u5BF9")+Be("bag","\u6253\u5F00\u4ED3\u5E93");else if(N.done<5){let t=N.orders[0].list.find((r,a,n)=>Q.count(N,r)<=n.slice(0,a).filter(s=>s===r).length),i=Math.floor(t/8);e=xn(i)+"\u70B9"+Q.items[32+i]+"\uFF0C\u5236\u4F5C"+Q.items[t];for(let r=t-1;r>=i*8;r--)if(Q.count(N,r)>=2){e=Ge(r)+(N.cells.slice(0,63).filter(a=>a===r).length<2?"\u4ECE\u4ED3\u5E93\u53D6\u56DE"+Q.items[r]:"\u62D6\u52A8\u4E24\u4EF6"+Q.items[r]+"\u5408\u6210"+Q.items[r+1]);break}}else e="\u70B9\u6309\u751F\u4EA7 \xB7 \u540C\u6B3E\u540C\u7EA7\u53D1\u5C04\u5668\u62D6\u52A8\u5408\u6210";pt("info").innerHTML=vi||e}for(let e of["pointerdown","touchend","keydown"])document.addEventListener(e,()=>{N&&rl(N.mute)},{passive:!0});function pM(){pt("nav").hidden=!Et;let e=Q.gifts(N),t=Q.tickets(N),i=e?"<b>"+e+"</b>":t?'<b class="hasTicket">\u5238</b>':"";pt("nav").innerHTML=Et?Be("gifts",Ge(87)+"<span>\u793C\u5305</span>"+i,"supply")+Be("book",Ge(38)+"<span>\u56FE\u9274</span>","side")+Be("bath",Ge(65)+"<span>\u6362\u6C64</span>","side")+Be("toggle",vc,"startPlay"):"",Et&&Gt(".supply").setAttribute("aria-label","\u793C\u5305 "+e+" \u5305\uFF0C\u81EA\u9009\u5238 "+t+" \u5F20")}var yn,X0=!1,Ot=!1;function q0(){Gt(".startPlay").setAttribute("aria-label","\u5F00\u59CB\u5408\u6210");let e=pt("outside");if(!yn&&!X0)try{yn=v1(e)}catch(d){console.error(d),X0=!0}let t=pt("mapUI");t||(t=document.createElement("div"),t.id="mapUI",e.append(t));let i=Ot||3,r=Tt.areas[i],a=N.area>=i,n=i===4?"\u5B8C\u6210 25 \u5355 \xB7 500 \u94F6\u5E01 \xB7 \u8D60 4 \u683C\u4ED3\u5E93":"\u4FEE\u597D\u5927\u5385 \xB7 \u5B8C\u6210 15 \u5355 \xB7 320 \u94F6\u5E01\u89E3\u9501\u82B1\u6D12",s=d=>{let p=Tt.areas[d],_=N.area>=d,v=N.decor[d]||0,g=_?40<<v:p.price,m=_?N.done>=5:N.done>=p.orders&&N.area+1===d,M=_?"\u5B8C\u6210 5 \u5355":N.done>=p.orders?"\u5148\u4FEE\u590D"+(N.area?"\u5927\u5385":"\u6E29\u6CC9"):N.done+" / "+p.orders+" \u5355",x=[[60,61,62,63],[64,65,66,67],[68,69,70,71],[66,68,70,82],[62,92,68,86]][d][Math.min(v,3)],S=m?v===4?"\u2713":"":A1,F=v===4?"\u6EE1\u7EA7":m?Ge(36)+g+(_?'<i class="levels">'+[1,2,3,4].map(C=>C<=v?"<u></u>":"<s></s>").join("")+"</i>":""):M,E=v===4?"complete":m?N.coins>=g?"ready":"saving":"locked";return Be("upgrade:"+d,'<span class="innCloud"><i class="sample">'+(!_&&d===3?xn(4):Ge(_?x:[60,65,68,80,86][d]))+(S?"<em>"+S+"</em>":"")+'</i><span class="tag"><b>'+(!_||!m||v===4?p.name:p.decor[v+1])+"</b><span>"+F+"</span></span></span>",(d>=3?"plot":"pin")+" sticker "+E)},o=N.area>=3?"\u82B1\u827A\u5DF2\u5F00\u653E \xB7 "+N.decor[3]+"/4":N.area<2?"\u5148\u4FEE\u590D"+Tt.areas[N.area+1].name:N.done<r.orders?"\u59D4\u6258 "+N.done+" / "+r.orders:"\u6269\u5EFA\u9700 "+r.price+" \u94F6\u5E01",l=Ot?'<div class="route">'+r.decor.map((d,p)=>'<span class="'+(a&&N.decor[i]>=p?"finished":p===(a?N.decor[i]+1:0)?"current":"")+'"><i>'+(a&&N.decor[i]>=p?"\u2713":p+1)+"</i>"+d+"</span>").join("")+"</div>":"",h=Be("travel",Z0+Ge(Ot?63:82)+"<span>"+(Ot?"\u8FD4\u56DE\u65C5\u9986":"\u6A31\u82B1\u5EAD\u9662")+"<small>"+(Ot?"\u56DE\u5230\u524D\u53F0":o)+"</small></span><b>\u203A</b>","trip"),c=!Ot&&N.area>=3?Be("kitchen",Ge(86)+"<span>\u6599\u7406\u5E97<small>"+(N.area===4?"\u8425\u4E1A\u4E2D":N.done<25?N.done+"/25 \u5355":"500 \u94F6\u5E01")+"</small></span>","dinerLink"):"",u=[...t.querySelectorAll(".pin")].map(d=>[d.style.left,d.style.top]);if(t.innerHTML=(Ot?s(i):s(1)+s(2)+s(0)+Be("claim",'<span class="innCloud">'+gc+"<b>"+N.bank+"</b><small>+"+Q.rate(N)+"/\u65F6</small></span>","pin bank"+(N.bank?" loaded":"")))+h+l+c+(X0?"":Be("angle",Os("M3 13a9 6 0 1 1 3 4m-3-8v5h5"),"angle")+Be("zoom",Os("M5 10V5h5m4 0h5v5m0 4v5h-5m-4 0H5v-5"),"zoom"))+(vi||Ot&&!a?'<div id="goal">'+(vi||n)+"</div>":""),t.querySelectorAll(".pin").forEach((d,p)=>{u[p]&&([d.style.left,d.style.top]=u[p])}),t.querySelectorAll(".sticker").forEach(d=>{let p=+d.dataset.key.split(":")[1],_=Tt.areas[p];d.setAttribute("aria-label",_.name+" "+(N.area>=p?"\u5DF2\u5347\u7EA7 "+N.decor[p]+" \u6B21 ":"")+d.textContent)}),X0){e.classList.add("flat");return}yn.update(N,Ot),Gt(".angle").setAttribute("aria-label","\u8F6C\u52A8\u89C6\u89D2"),Gt(".zoom").setAttribute("aria-label","\u7F29\u653E\u573A\u666F")}function Mn(e){L1(),pM(),pt("outside").hidden=!Et,pt("work").hidden=Et,Et?q0():(dM(),uc(e),Fs()),er()}function S1(){let e=Q.letters(N),t=e.findIndex(i=>i.done&&!i.claimed);return t>=0?t:Math.max(0,e.findIndex(i=>!i.claimed))}function fM(){let e=Da(N),t=e[Nt],i=Q.letters(N),r=Q.level(N),a=Tt.xp,n=r===a.length?100:100*(N.xp-a[r-1])/(a[r]-a[r-1]),s=x=>[x.silver&&Ge(36)+x.silver,x.gold&&Ge(81)+x.gold].filter(Boolean).join(""),o=`<div class="profile"><div class="portrait"></div><section>
 <b>\u5E97\u957F Lv.${r}</b><small>\u5DF2\u4EA4\u4ED8 ${N.done} \u5355</small>
 <div class="xp"><i style="width:${n}%"></i></div>
 ${r===a.length?"\u5DF2\u6EE1\u7EA7":"\u8FD8\u5DEE "+(a[r]-N.xp)+" \u7ECF\u9A8C "+Ge(81)+" +1"}</section></div>`,l='<div class="seals">'+e.map((x,S)=>Be("stamp:"+S,Ge(x.icon)+'<span aria-label="'+x.name+'">'+(x.claimed?"\u2713":S+1)+"</span>",(x.claimed?"sealed ":"")+(Nt===S&&xr==="story"?"chosen":"")+(x.done&&!x.claimed?" ready":""))).join("")+"<small>\u5370\u7AE0 "+br(N)+"/6<br>+"+2*br(N)+" \u94F6/\u65F6</small></div>",h=(x,S,F,E)=>Be(x,Ge(S)+F,(xr===x?"active ":"")+(E.some(C=>C.done&&!C.claimed)?"ready":"")),c='<div class="journalTabs">'+h("story",38,"\u65C5\u9986\u7BC7\u7AE0",e)+h("today",61,"\u732B\u54AA\u6765\u4FE1",i)+"</div>",u=xr==="story",d=[[42,64,18],[68,21,32],[79,76,66],[86,93,97],[41,35,71],[61,38,78]][Nt],p=(x,S,F)=>Be(x,'<span aria-label="'+S+'"></span>',"turn",F),_=p("previousPage","\u4E0A\u4E00\u7AE0",Nt===0)+Ge(t.icon)+"<div><small>\u7B2C "+(Nt+1)+" / "+e.length+" \u7AE0</small>"+t.name+"</div>"+p("nextPage","\u4E0B\u4E00\u7AE0",Nt===e.length-1),v=t.tasks.map((x,S)=>'<div class="mission">'+Ge(d[S])+x.name+"<small>"+x.value+"/"+x.target+"</small>"+(x.done?"<strong>\u2713 \u5B8C\u6210</strong>":Be("goto:"+x.go,"\u524D\u5F80","candy"))+"</div>").join(""),g=Be("chapter:"+Nt,Ge(87)+(t.claimed?"\u5DF2\u76D6\u7AE0 \xB7 \u6BCF\u5C0F\u65F6\u6536\u76CA +2 \u94F6\u5E01":(t.done?"\u9886\u53D6":"\u76D6\u7AE0")+" \xD71 "+s(t)),"prize",!t.done||t.claimed),m=i[Si],M=`<div class="pages">${p("letterPrev","\u4E0A\u4E00\u5C01",!Si)}${Ge(40+m.who)}<div><small>${Q.people[m.who]} \xB7 ${Si+1}/6</small>${m.title}</div>${p("letterNext","\u4E0B\u4E00\u5C01",Si===i.length-1)}</div>
 <div class="noteBody">${m.open?m.note:"\u5E97\u957F\u8FBE\u5230 "+m.lv+" \u7EA7\u5E76\u5F00\u653E"+Tt.areas[m.area].name+"\u540E\u6536\u5230\u8FD9\u5C01\u4FE1\u3002"}</div>
 <div class="requests">${m.list.map(x=>"<div>"+Ge(x)+Q.items[x]+(Q.count(N,x)?" \u2713":"")+"</div>").join("")}</div>
 <div class="letterPay"><span class="slip">\u81EA\u9009\u5238 \xD71</span> ${Ge(81)} \xD72\u3000\u597D\u611F +3</div>
 ${Be(m.claimed?"close":m.done?"letter:"+Si:"goto:work",m.claimed?"\u5DF2\u56DE\u4FE1":m.open?m.done?"\u4EA4\u4ED8\u5E76\u56DE\u4FE1":"\u53BB\u5408\u6210":"\u5C1A\u672A\u89E3\u9501","prize",m.claimed||!m.open)}
 <small class="letterTip">\u6C38\u4E45\u4FDD\u7559\uFF0C\u4EA4\u4ED8\u4F1A\u6D88\u8017\u4E0A\u65B9\u7269\u54C1\u3002</small>`;return mi("\u5E97\u957F\u624B\u8D26")+`<div class="journal">
 ${o}${l}${c}<div class="paper">${u?'<div class="pages">'+_+"</div>"+v+g:M}</div>
 <div class="earn">${Ge(34)}\u6BCF\u5C0F\u65F6 ${Q.rate(N)} \u94F6\u5E01${Be("claim","\u9886\u53D6 "+N.bank+" \u94F6\u5E01","candy",!N.bank)}</div>
 ${Be("archive",Ge(38)+"\u6625\u591C\u5BB4 \xB7 \u6545\u4E8B\u4E0E\u4FE1\u7269"+(Cn(N,N.area+1)?" \u25CF":""),"returnInn")}
 ${Be("map","\u524D\u5F80\u65C5\u9986","storyBack")}
 <details><summary>\u5370\u7AE0\u4E0E\u5347\u7EA7\u8BF4\u660E</summary>\u6BCF\u679A\u5370\u7AE0\u6BCF\u5C0F\u65F6\u591A\u8D5A 2 \u94F6\u5E01\u3002\u4EA4\u4ED8\u3001\u6269\u5EFA\u548C\u88C5\u4FEE\u53EF\u5F97\u7ECF\u9A8C\u300210 \u7EA7\u5F00\u653E\u4E03\u9636\u59D4\u6258\uFF0C14 \u7EA7\u5F00\u653E\u516B\u9636\u59D4\u6258\u3002</details></div>`}function er(){!Ye&&Cn(N,N.area+1)&&(bn=N.area+1,Ca=0,Ns=!1,Ye="tale"),pt("layer").classList.toggle("cutscene",Ye==="tale");for(let l of["head","outside","work","nav"])pt(l).inert=!!Ye;if(pt("layer").hidden=!Ye,!Ye){Us.length=0,sc="",Gt("article").replaceChildren();return}let e="",t=N.orders[yt];switch(Ye){case"archive":e=mi("\u6625\u591C\u5BB4 \xB7 \u6545\u4E8B\u518C")+'<div class="memories"><p>\u5916\u5A46\u7684\u65C5\u9986\u5DF2\u7ECF\u5B89\u9759\u4E86\u5341\u5E74\u3002\u548C\u8001\u670B\u53CB\u4EEC\u4E00\u8D77\uFF0C\u91CD\u65B0\u6446\u8D77\u90A3\u684C\u6625\u591C\u5BB4\u5427\u3002</p>'+Ac(N,Tt,Ge,Be)+(N.area===4?"<p>\u706F\u4EAE\u4E86\uFF0C\u5927\u5BB6\u6324\u5728\u957F\u684C\u65C1\u3002\u80D6\u6A58\u521A\u7AEF\u4E0A\u300C"+(N.replies?.[3]===2?"\u591A\u4E00\u53CC\u7B77\u5B50":"\u56DE\u5BB6\u7684\u8DEF")+"\u300D\uFF0C\u516D\u53CC\u722A\u5B50\u5C31\u628A\u4ED6\u62C9\u5230\u7A7A\u5EA7\u4E0A\u3002\u539F\u6765\uFF0C\u8FD9\u662F\u7559\u7ED9\u4ED6\u7684\u4F4D\u5B50\u3002</p>":"")+"</div>"+Vt(Us.length?"menuBack":"stats","\u56DE\u5230\u624B\u8D26");break;case"tale":e=Cc(N,Tt,bn,Ca,Ge,Be,Q.people);break;case"wallet":{let l=N.cells.length-63,h=Math.min(30,100-N.energy);e=mi("\u732B\u722A\u94B1\u5305")+'<div class="balances"><b>'+Ge(36)+N.coins+" \u94F6\u5E01</b><b>"+Ge(81)+N.gold+" \u91D1\u5E01</b></div>"+Ii(Ge(37)+"<div>\u8865\u5145\u4F53\u529B<small>"+(N.free?"\u60A0\u95F2\u6A21\u5F0F":N.energy+" / 100")+"</small></div>",Be("energy",h&&!N.free?"+"+h+" \u4F53\u529B \xB7 3 \u91D1\u5E01":"\u65E0\u9700\u8865\u5145","btn ok",!h||N.free))+Ii(Ge(33)+"<div>\u4ED3\u5E93\u6269\u5BB9<small>\u5DF2\u5F00 "+l+"/"+Q.capacity(N)+" \u683C</small></div>",Be("space",l<Q.capacity(N)?"+4 \u683C \xB7 6 \u91D1\u5E01":"\u5DF2\u6EE1\u7EA7","btn ok",l>=Q.capacity(N)))+Vt("restock",Q.tickets(N)?"\u81EA\u9009\u53D1\u5C04\u5668 \xB7 \u4F59 "+Q.tickets(N)+" \u5238":Ge(36)+"\u5B9A\u5411\u8865\u8D27 \xB7 "+Q.stockPrice+" \u94F6\u5E01")+"<p>\u4EA4\u4ED8\u8BA2\u5355\u548C\u65C5\u9986\u8425\u4E1A\u8D5A\u94F6\u5E01\uFF0C\u53EF\u88C5\u4FEE\u3001\u6269\u5EFA\u3001\u6362\u5355\u548C\u8865\u8D27\u3002\u5347\u7EA7\u3001\u76D6\u7AE0\u3001\u56DE\u4FE1\u53CA\u9AD8\u9636\u8BA2\u5355\u8D5A\u91D1\u5E01\uFF0C\u7528\u4E8E\u6269\u4ED3\u548C\u8865\u5145\u4F53\u529B\u3002</p>";break}case"settings":e=mi("\u65C5\u9986\u8BBE\u7F6E")+Ii("\u60A0\u95F2\u6A21\u5F0F",Be("free",N.free?"\u65E0\u9650\u4F53\u529B":"\u6B63\u5E38\u6D88\u8017","btn"))+Ii("<div>\u80CC\u666F\u97F3\u4E50<small>\u6C64\u6CC9\u5C0F\u8DF3\u6B65</small></div>",Be("music",Ei?"\u5DF2\u5F00\u542F":"\u5DF2\u5173\u95ED","btn"))+Ii('<input aria-label="\u97F3\u4E50\u97F3\u91CF" id="musicVol" type="range" min="0" max="100" value="'+Xi+'" '+(Ei?"":"disabled")+">",'<output id="musicValue">'+Xi+"%</output>")+Ii("\u64CD\u4F5C\u97F3\u6548",Be("mute",N.mute?"\u5DF2\u5173\u95ED":"\u5DF2\u5F00\u542F","btn"))+Ii('<input aria-label="\u97F3\u6548\u97F3\u91CF" id="vol" type="range" min="0" max="100" value="'+jr+'" '+(N.mute?"disabled":"")+">",Be("listen","\u5408\u6210\u8BD5\u542C","btn",N.mute),Be("ding","\u4EA4\u5355\u8BD5\u542C","btn",N.mute))+"<p>\u6BCF 2 \u5206\u949F\u6062\u590D 1 \u4F53\u529B\u3002"+(N.energy<100?'\u4E0B\u6B21\u6062\u590D <span id="timer">'+Ps(120-N.partial)+"</span>":"\u4F53\u529B\u5DF2\u6EE1")+"</p>"+Vt("export","\u5BFC\u51FA\u5B58\u6863")+Vt("import","\u4ECE\u6587\u4EF6\u6062\u590D\u8FDB\u5EA6")+'<p>\u8FDB\u5EA6\u53EA\u4FDD\u5B58\u5728\u8FD9\u4E2A\u6D4F\u89C8\u5668\u6216\u4E3B\u5C4F\u5E55\u5E94\u7528\u4E2D\uFF0C\u6E05\u7406\u6570\u636E\u524D\u8BF7\u5148\u5BFC\u51FA\u3002<br><span id="cache">'+(oc?"\u79BB\u7EBF\u8D44\u6E90\u5DF2\u5C31\u7EEA":"\u5C1A\u672A\u786E\u8BA4\u79BB\u7EBF\u7F13\u5B58")+"</span></p><p>iPhone \u4E0A\u7528 Safari \u5206\u4EAB \u2192 \u6DFB\u52A0\u5230\u4E3B\u5C4F\u5E55 \u2192 \u4F5C\u4E3A\u7F51\u9875 App \u6253\u5F00\u3002\u8BF7\u4ECE\u684C\u9762\u56FE\u6807\u8FDB\u5165\u540E\u518D\u5F00\u59CB\u957F\u671F\u6E38\u73A9\u3002</p>";break;case"stats":e=fM();break;case"details":e=mi(Q.people[t.who]+"\u7684\u59D4\u6258")+'<div class="commission">'+Ge(40+t.who)+"<span>\u4EA4\u4ED8\u53EF\u5F97 "+Ge(36)+Q.reward(t)+" \u94F6\u5E01</span></div>"+t.list.map(l=>Ii(Ge(l),Q.items[l]+" \xB7 "+(l%8?Q.items[l-1]+" \xD7 2":Q.items[Q.source(l)]+"\u4EA7\u51FA"))).join("")+"<p>\u53E6\u5F97 "+(Tt.xpBase+t.list.reduce((l,h)=>l+2**(h%8),0))+" \u7ECF\u9A8C"+(Q.premium(t)?" \xB7 "+Q.premium(t)+" \u91D1\u5E01":"")+"</p>"+(Q.ready(N,t)?Vt("deliver:"+yt,"\u4EA4\u4ED8 \xB7 +"+Q.reward(t)+" \u94F6\u5E01","ok"):Vt("close","\u7EE7\u7EED\u5236\u4F5C","ok"))+(t.cd?Vt("paidSwap:"+yt,"\u7ACB\u5373\u6362\u5355 \xB7 "+Q.swapPrice+" \u94F6\u5E01")+'<p>\u8DDD\u4E0B\u6B21\u514D\u8D39\u6362\u5355 <b id="swapTimer">'+Ps(t.cd)+"</b> \xB7 \u5F53\u524D\u6709 "+N.coins+" \u94F6\u5E01</p>":Vt("swap:"+yt,"\u514D\u8D39\u6362\u5355")+"<p>\u6BCF\u5F20\u59D4\u6258\u6BCF 5 \u5206\u949F\u53EF\u514D\u8D39\u6362\u4E00\u6B21\u3002\u7B49\u5F85\u671F\u95F4\u53EF\u7528 "+Q.swapPrice+" \u94F6\u5E01\u6362\u5355\u3002</p>");break;case"bath":e=mi("\u6E29\u6CC9\u914D\u65B9")+"<p>\u5F53\u524D\u4E3A"+Tt.baths[N.soup].name+" "+(N.left?Ps(N.left):"")+"\u3002\u7279\u6B8A\u6C64\u6301\u7EED 30 \u5206\u949F\uFF0C\u504F\u597D\u5BA2\u4EBA\u7684\u597D\u611F\u7FFB\u500D\u3002\u5207\u6362\u4F1A\u66FF\u6362\u65E7\u6C64\u5E76\u6D88\u8017\u4E00\u4EFD\u6750\u6599\u3002</p>"+Tt.baths.map((l,h)=>Ii(Ge(l.item?Q.id(l.item):65),l.name,Be("bath:"+h,l.item?"\u4F7F\u7528"+Q.items[Q.id(l.item)]+" \xB7 "+l.favorite:"\u514D\u8D39\u5207\u6362","btn"))).join("");break;case"bag":e=mi("\u968F\u8EAB\u4ED3\u5E93 \xB7 "+(N.cells.length-63)+" \u683C")+'<div class="grid">'+N.cells.slice(63).map((l,h)=>Be("store:"+(63+h),l<0?"\u7A7A\u4F4D":Ge(l)+Q.items[l],"",l<0)).join("")+"</div><p>\u70B9\u51FB\u53D6\u56DE\uFF0C\u59D4\u6258\u53EF\u76F4\u63A5\u4F7F\u7528\u4ED3\u5E93\u91CC\u7684\u7269\u54C1\u3002</p>"+Vt("wallet","\u6269\u5145\u4ED3\u5E93");break;case"restock":{let l=Q.pool(N),h=Q.tickets(N),c=!h;e=mi("\u53D1\u5C04\u5668\u81EA\u9009")+'<section class="ticketWallet"><b>\u81EA\u9009\u5238 \xD7 '+h+"</b><b>"+Ge(36)+N.coins+" \u94F6\u5E01</b></section><p>"+(h?"\u9009\u4E00\u6B3E\uFF0C\u82B1 1 \u5F20\u5238\u9886\u4E00\u53F0 1 \u7EA7\u53D1\u5C04\u5668\u3002":"\u56DE\u4FE1\u6216\u6536\u96C6\u56FE\u9274\u53EF\u83B7\u5F97\u81EA\u9009\u5238\u3002\u5E97\u957F 6 \u7EA7\u8D77\uFF0C\u4E5F\u80FD\u7528 "+Q.stockPrice+" \u94F6\u5E01\u8D2D\u4E70\u4E00\u53F0 1 \u7EA7\u53D1\u5C04\u5668\u3002")+"</p>"+(l.length?c&&Q.level(N)<6?"":'<div class="grid stock">'+l.map(u=>{let d=Q.machines.indexOf(u),p=N.cells.some((_,v)=>_===u&&Q.levelAt(N,v)===1);return Be((c?"stock:":"ticket:")+d,xn(d,1)+Q.items[u]+"<small>"+(c?Q.stockPrice+" \u94F6\u5E01":"1 \u5238")+(p?" \xB7 \u53EF\u5408\u6210":"")+"</small>",p?"pairable":"",c&&N.coins<Q.stockPrice)}).join("")+"</div>":"<p>\u5F53\u524D\u533A\u57DF\u7684\u53D1\u5C04\u5668\u5DF2\u5907\u9F50\u3002</p>")+"<p>\u6BCF\u6B21\u56DE\u4FE1\u9001 1 \u5F20\u5238\u3002\u6BCF\u6761\u7269\u54C1\u94FE\u9996\u6B21\u96C6\u9F50 6 \u79CD\u30018 \u79CD\u65F6\uFF0C\u5404\u9001 1 \u5F20\u3002</p>";break}case"gifts":{let l=Q.gifts(N),h=!N.spentGifts,c=Q.pool(N),u=Q.sources(N),d=Q.nextGift(N),p=Q.tickets(N),_=d===1?0:d===10?1:d-15,v=d-N.done,g=Math.round(100*(N.done-_)/(d-_));e=mi("\u732B\u54AA\u8865\u7ED9\u793C")+'<div class="parcels"><section class="giftScene">'+wc+Ge(87,"cloth")+"<b>\u5F85\u5F00 \xD7 "+l+'</b></section><section class="trail"><span>'+(N.done?"\u518D\u4EA4\u4ED8 <b>"+v+"</b> \u5355\u5F97\u4E00\u5305":"\u4EA4\u4ED8\u9996\u5355\uFF0C\u6536\u4E0B\u89C1\u9762\u793C")+"</span><small>"+N.done+" / "+d+' \u5355</small><i><u style="width:'+g+'%">'+Gs+"</u></i></section>"+(c.length?'<section class="loot"><small>\u968F\u673A\u83B7\u5F97\u4E00\u6B3E</small>'+c.map(m=>xn(Q.machines.indexOf(m),1)).join("")+"</section>":"")+(c.length?l?h?Vt("parcel:1","\u6253\u5F00\u89C1\u9762\u793C \xB7 \u9886\u53D6 1 \u7EA7\u53D1\u5C04\u5668","ok"):'<section class="unpack">'+Be("parcel:1","\u6253\u5F00\u4E00\u5305<small>1 \u7EA7 70% \xB7 2 \u7EA7 25%<br>3 \u7EA7 5%</small>","btn ok")+Be("parcel:2","\u5408\u5F00\u4E24\u5305<small>2 \u7EA7 40%<br>3 \u7EA7 60%</small>","btn hot",l<2||!Q.pool(N,2).length)+"</section>":Vt("goto:work","\u53BB\u5408\u6210\u4EA4\u5355","ok"):N.area===4?Vt("redeem","\u591A\u4F59\u793C\u5305\u6362 1 \u91D1\u5E01 \xB7 \u6301\u6709 "+N.gold,"ok",!l):"<p>\u672C\u533A\u5DF2\u5907\u9F50\uFF0C\u793C\u5305\u53EF\u7559\u5230\u4E0B\u6B21\u6269\u5EFA\u3002</p>")+Be("restock","<i>\u5238</i><span>\u81EA\u9009\u53D1\u5C04\u5668<small>\u56DE\u4FE1\u3001\u6536\u96C6\u56FE\u9274\u53EF\u5F97\u5238</small></span><b>\xD7 "+p+"\u3000\u203A</b>","redeemSlip")+'<section class="giftLinks">'+Be("letters",Ge(40)+"\u732B\u54AA\u6765\u4FE1","btn")+Be("stats",Ge(38)+"\u7BC7\u7AE0\u76D6\u7AE0","btn")+"</section><details><summary>\u793C\u5305\u6765\u6E90 \xB7 \u7D2F\u8BA1 "+Object.values(u).reduce((m,M)=>m+M,0)+" \u5305</summary><p>\u9996\u5355 1 \u5305\u3002\u7B2C 10 \u5355\u8D77\uFF0C\u6BCF 15 \u5355\u518D\u5F97 1 \u5305\uFF0810\u300125\u300140\u2026\uFF09\u3002\u6BCF\u7AE0\u9996\u6B21\u76D6\u7AE0\u9001 1 \u5305\uFF0C\u5DF2\u76D6 "+u.chapters+"/6 \u7AE0\u3002"+(u.carry?"\u542B\u65E7\u7248\u4FDD\u7559 "+u.carry+" \u5305\u3002":"")+"</p><p>\u540C\u4E00\u6863\u5185\u5404\u6B3E\u7B49\u6982\u7387\u3002\u5408\u5305\u53EA\u62BD\u8FD8\u80FD\u5BB9\u7EB3 2 \u7EA7\u7684\u6B3E\u5F0F\u3002\u63A5\u8FD1\u6EE1\u7EA7\u65F6\u81EA\u52A8\u4E0B\u8C03\uFF0C\u591F\u5408\u6210 5 \u7EA7\u540E\u4E0D\u518D\u6389\u843D\u3002</p></details></div>";break}case"machine":e=Lc({G:Q,s:N,focus:yt,slot:Ds,preview:_n,pic:Ge,btn:Be,title:mi,wide:Vt});break;case"book":e=mi(_t===7?"\u5BA2\u4EBA\u624B\u8BB0":"\u65C5\u884C\u56FE\u9274")+Ii(Be("prev","\u2039","btn turn"),_t===7?"\u65C5\u9986\u5BA2\u4EBA":Q.lines[_t].name+" \xB7 "+Q.chance(N,_t)+"% \u53CC\u4EFD",Be("next","\u203A","btn turn"))+'<div class="grid">'+Array.from({length:_t===7?6:8},(l,h)=>{let c=Q.starts[_t]+h;return _t===7?Be("guest:"+h,Ge(40+h)+Q.people[h]+" "+N.love[h],N.love[h]?"":"unknown"):Be("item:"+c,Ge(c)+Q.items[c],N.seen.includes(c)?"":"unknown")}).join("")+"</div>"+(_t<7?Vt("machine:"+_t,xn(_t)+Q.lines[_t].name+" \xB7 "+Ua(_t,Q.rank(N,_t))+(N.cells.includes(Q.machines[_t])?" Lv."+Q.rank(N,_t):" \xB7 \u672A\u89E3\u9501"),"ok catalogMachine"):"")+Vt(_t===7?"book":"people",_t===7?"\u7269\u54C1\u56FE\u9274":"\u5BA2\u4EBA\u624B\u8BB0")+(_t===7?"":"<p>\u672C\u7CFB\u5217 "+Q.seriesCount(N,_t)+"/8 \xB7 "+(Q.seriesCount(N,_t)===8?"\u7CFB\u5217\u5DF2\u96C6\u9F50":"\u96C6\u9F50 "+(Q.seriesCount(N,_t)<6?6:8)+" \u79CD\u9001\u81EA\u9009\u5238")+"</p>")+"<p>\u5DF2\u6536\u96C6 "+N.seen.length+" / 56 \u4EF6\u7269\u54C1</p>";break;case"guest":{let l=N.love[yt];e=mi(Q.people[yt]+" \xB7 \u597D\u611F "+l)+Ii(Ge(40+yt,(l>=8?"wave":"")+(l>=15?" framed":"")),l>=15?"\u7EAA\u5FF5\u7167\u5DF2\u6536\u85CF":"15 \u597D\u611F\u89E3\u9501\u7EAA\u5FF5\u7167")+"<p>"+(l>=3?["\u5C71\u8DEF\u5F88\u957F\uFF0C\u7EC8\u4E8E\u80FD\u6B47\u811A\u5566\u3002","\u70E4\u597D\u7684\u732B\u722A\u997C\u5E72\uFF0C\u8BB0\u5F97\u8D81\u70ED\u5403\u3002","\u8FD9\u9897\u67DA\u5B50\u5C31\u9001\u7ED9\u4F60\u5427\uFF01","\u60F3\u628A\u4ECA\u5929\u7684\u665A\u971E\u753B\u4E0B\u6765\u3002","\u95E8\u53E3\u7684\u82B1\uFF0C\u660E\u65E9\u5C31\u4F1A\u5F00\u5566\u3002","\u4E66\u8BFB\u5230\u4E00\u534A\uFF0C\u5E03\u4E01\u521A\u521A\u597D\u3002"][yt]:"3 \u597D\u611F\u89E3\u9501\u7559\u8A00")+"</p>"+Vt("menuBack","\u56DE\u5230\u624B\u8BB0");break}case"item":e=mi(Q.items[yt])+Ii(Ge(yt),Q.producer(yt)?"\u53CC\u4EFD\u6982\u7387 "+Q.chance(N,Q.machines.indexOf(yt))+"%":Q.items[Q.source(yt)]+" \xB7 "+(yt%8+1)+"\u9636")+"<p>"+(Q.isItem(yt)&&yt%8?"\u7531\u4E24\u4EF6"+Q.items[yt-1]+"\u5408\u6210\u3002":"\u70B9\u51FB\u5E26\u95EA\u7535\u7684\u751F\u4EA7\u5668\u83B7\u5F97\u7269\u54C1\u3002")+"</p>"+Vt("menuBack","\u56DE\u5230\u56FE\u9274");break;case"restore":e=mi("\u6062\u590D\u5B58\u6863")+"<p>\u6587\u4EF6\u4E2D\u7684\u8FDB\u5EA6\u4E3A "+j0.done+" \u5355\u3001"+j0.coins+" \u94F6\u5E01\u3002\u6062\u590D\u5C06\u66FF\u6362\u5F53\u524D\u8FDB\u5EA6\u3002</p>"+Vt("confirm","\u786E\u8BA4\u6062\u590D","hot")+Vt("close","\u53D6\u6D88");break}let i=Gt("article"),r=i.querySelector(".leaves"),a=sc===Ye&&r?r.scrollTop:0,n=Ye==="restore"?"settings":Us.length?"menuBack":"",s=e+'<p id="notice" role="status">'+vi+"</p>";if(i.dataset.page=Ye,i.innerHTML=Ye==="tale"?s:bc(C1,n)+'<div class="leaves">'+s+"</div>",sc=Ye,Ye==="tale")return;let o=i.querySelector(".leaves");for(let l of o.querySelectorAll(".wide,.returnInn,.prize"))l.querySelector("img")||l.insertAdjacentHTML("afterbegin",Gs);if(Ye==="settings"){for(let l of o.querySelectorAll("input"))l.style.setProperty("--level",l.value+"%");for(let[l,h]of[["free",N.free],["music",Ei],["mute",!N.mute]]){let c=o.querySelector('[data-key="'+l+'"]');c.setAttribute("aria-pressed",h),c.insertAdjacentHTML("beforeend",Gs)}}o.scrollTop=a}function Xt(e){clearTimeout(M1),vi=e;function t(){if(Ye)(Ye!=="tale"||vi.startsWith("\u4FDD\u5B58\u5931\u8D25"))&&(pt("notice").textContent=vi);else if(Et){let i=pt("goal");i||(i=document.createElement("div"),i.id="goal",pt("mapUI").append(i)),i.textContent=vi||(Ot&&N.area<Ot?Ot===4?"\u5B8C\u6210 25 \u5355 \xB7 500 \u94F6\u5E01 \xB7 \u8D60 4 \u683C\u4ED3\u5E93":"\u4FEE\u597D\u5927\u5385 \xB7 \u5B8C\u6210 15 \u5355 \xB7 320 \u94F6\u5E01\u89E3\u9501\u82B1\u6D12":""),i.textContent||i.remove()}else Fs()}t(),M1=setTimeout(()=>{vi="",t()},2300)}async function zr(e,t,i,r){if(Aa)return;let a=JSON.parse(JSON.stringify(N));if(Q.tick(a),e==="confirm")a={...j0,rev:N.rev},I1(a),Q.fill(a),wt.scrollLeft=0,Ot=!1,Q.tick(a);else{let v=Q.action(a,e,t,i);if(v){Xt(v);return}}let n=e==="move"&&N.cells[t]===N.cells[i];a.rev++,Aa=!0;try{await nc(a)}catch{Xt("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u5173\u95ED\u5176\u4ED6\u7A97\u53E3\u5E76\u5237\u65B0");return}finally{Aa=!1}let s=Q.letters(a).find((v,g)=>v.open&&!Q.letters(N)[g].open),o=Q.gifts(a)-Q.gifts(N),l=Q.tickets(a)-Q.tickets(N),h=a.coins-N.coins,c=Q.level(a)>Q.level(N),u=a.gold-N.gold,d=N.cells;N=a,vi="",Lt=-1;let p=n&&Q.producer(d[t]),_=e==="takeKey"||e==="chapter"||e==="letter"||e==="redeem"?"claim":p||e==="parcel"||e==="stock"||e==="ticket"?"upgrade":n?"merge":e==="buy"||e==="build"?"upgrade":e;if(e==="mute"?N.mute?In("stop"):kr(2):!N.mute&&["deliver","spawn","move","merge","claim","upgrade","bath"].includes(_)&&In(_,n?N.cells[i]%8+1:1,n?Q.family(N.cells[i]):0),["confirm","deliver","swap","paidSwap","build","bath","claim"].includes(e)&&(Ye=""),e==="takeKey"&&(Ca=Hs(bn,1).length),e==="build"&&(Et=!0,Ot=t>=3?t:!1,t===4&&(Ye="archive")),e==="confirm"&&(Et=!1),(e==="parcel"||e==="stock"||e==="ticket")&&(Ye="",Et=!1,Ot=!1),Mn(d),Et&&e==="claim"&&Gt(".bank")&&Q0(Gt(".bank"),Sn,!0),e==="swap"||e==="paidSwap"||e==="deliver"){let v=wt.children[t];matchMedia("(prefers-reduced-motion: reduce)").matches||v.animate([{opacity:.35,transform:"translateY(22%)"},{opacity:1,transform:"none"}],{duration:320}),e==="deliver"&&!u&&N.done!==3&&Xt("\u5DF2\u4EA4\u4ED8 \xB7 +"+h+" \u94F6\u5E01")}if(e==="parcel"||e==="stock"||e==="ticket"){let v=N.cells.findIndex((M,x)=>M!==d[x]),g=Q.levelAt(N,v),m=N.cells.findIndex((M,x)=>x!==v&&M===N.cells[v]&&Q.levelAt(N,x)===g);if(Xt("\u83B7\u5F97 "+Ua(Q.machines.indexOf(N.cells[v]),g)+" \xB7 "+g+" \u7EA7"+(m<0?"":"\uFF0C\u62D6\u5230\u4EAE\u6846\u5904\u5408\u6210")),m>=0)for(let M of[v,m]){let x=Rt.children[M];x.classList.add("canFuse"),setTimeout(()=>x.classList.remove("canFuse"),4500)}matchMedia("(prefers-reduced-motion: reduce)").matches||Rt.children[v].animate([{scale:".3"},{scale:"1.12"},{scale:"1"}],{duration:460})}if(l>0&&(e==="move"||e==="spawn")&&Xt("\u56FE\u9274\u6536\u96C6\u5956\u52B1 \xB7 \u81EA\u9009\u5238 +1"),p&&Xt("\u5408\u6210\u6210\u529F \xB7 "+Ua(Q.machines.indexOf(N.cells[i]),Q.levelAt(N,i))+" \xB7 "+Q.levelAt(N,i)+" \u7EA7"),e==="letter"||e==="chapter"){pt("notice").textContent="\u5DF2\u9886\u53D6 "+[h?h+" \u94F6\u5E01":"",u?u+" \u91D1\u5E01":"",o>0?o+" \u5305":"",l>0?"\u81EA\u9009\u5238 +1":""].filter(Boolean).join(" \xB7 "),Gt(".prize")?.scrollIntoView({block:"nearest"});let v=Gt(".journalTabs .active");matchMedia("(prefers-reduced-motion: reduce)").matches||v.animate([{scale:".86"},{scale:"1.07"},{scale:"1"}],{duration:330})}if((u>0||o>0)&&e==="deliver"&&Xt([c?"\u5E97\u957F "+Q.level(N)+" \u7EA7":"",u?"+"+u+" \u91D1\u5E01":"",o?"+"+o+" \u793C\u5305":"",s?"\u624B\u8D26\u6709\u65B0\u4FE1":""].filter(Boolean).join(" \xB7 ")),!Et&&!matchMedia("(prefers-reduced-motion: reduce)").matches){let v=(g,m)=>{let M=Rt.children[g].getBoundingClientRect(),x=Rt.children[m].getBoundingClientRect(),S=M.x-x.x,F=M.y-x.y,E=Rt.children[m],C=Math.min(M.height*.64,Math.min(M.y,x.y)-Rt.getBoundingClientRect().y+M.height*.12);E.animate([{zIndex:4},{zIndex:4}],{duration:355}),E.querySelector("img")?.animate([{transform:"translate("+S+"px,"+F+"px) scale(.5)"},{transform:"translate("+S*.48+"px,"+(F*.48-C)+"px) scale(.95) rotate(9deg)",offset:.45},{transform:"scale(1.11,.89)",offset:.77},{transform:"scale(.96,1.05)",offset:.9},{transform:"none"}],{duration:350,easing:"ease-out"})};e==="spawn"&&(Rt.children[t].querySelector("img").animate([{transform:"scale(1.09,.77) translateY(10%)"},{transform:"translateY(-11%) scale(.91,1.14) rotate(-5deg)",offset:.32},{transform:"scale(1.06,.96) rotate(3deg)",offset:.68},{transform:"none"}],{duration:335,easing:"ease-out"}),N.cells.slice(0,63).forEach((g,m)=>{d[m]!==g&&v(t,m)})),e==="move"&&!n&&d[i]>=0&&(Q.producer(d[t])||Q.producer(d[i]))&&v(i,t),n&&kc(Rt.children[i],p?Q.levelAt(N,i):N.cells[i]%8+1,_r[p?Rn(Q.machines.indexOf(d[t]),Q.levelAt(N,i)-1):d[t]],r||Rt.children[t].getBoundingClientRect())}}function kr(e=0){N.mute||!jr||(Ln(),In("tap",e))}var lc=0,mM=0,hc=[];function gM(){lc=performance.now()+6200;for(let e of hc)e.cancel();hc=[]}Sn.addEventListener("pointerdown",gM,{passive:!0});function vM(){if(Et||Ye||Aa||gi||Lt>=0||document.hidden||performance.now()<lc||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=new Map,t=[];N.cells.slice(0,63).forEach((i,r)=>{if(Q.producer(i)){if(Q.levelAt(N,r)===5)return;i=200+i*10+Q.levelAt(N,r)}else if(!Q.isItem(i)||i%8===7)return;e.has(i)?(t.push([e.get(i),r]),e.delete(i)):e.set(i,r)}),lc=performance.now()+8500,t.length&&(hc=t[mM++%t.length].map((i,r)=>Rt.children[i].querySelector("img").animate([{transform:"none"},{transform:"scale(1.06,.91)",offset:.17},{transform:"translateY(-10%) scale(1.05) rotate("+(r?5:-5)+"deg)",offset:.45},{transform:"scale(1.06,.94)",offset:.74},{transform:"none"}],{delay:r*125,duration:510,iterations:2,easing:"ease-in-out"})))}function _M(e){let t=N.cells[e];if(t===-2){kr(1),Et=!0,Lt=-1,Mn();return}if(Q.producer(t))return zr("spawn",e);if(Lt>=0&&Lt!==e&&(t<0||N.cells[Lt]===t))return zr("move",Lt,e);(t>=0||Lt>=0)&&kr(Lt===e||t<0?1:2),Lt=Lt===e||t<0?-1:e,vi="",uc(N.cells),Fs()}function dc(){gi&&(Rt.querySelectorAll(".fuseTarget").forEach(e=>e.classList.remove("fuseTarget")),clearTimeout(gi.timer),gi.node.classList.remove("source"),gi.ghost?.remove(),gi.target?.classList.remove("target"),gi=null)}Rt.onpointerdown=e=>{if(gi||Ye||Aa||!e.isPrimary||e.button!==0)return;let t=e.target.closest("[data-cell]");if(!t)return;e.preventDefault(),Rt.setPointerCapture(e.pointerId);let i=+t.dataset.cell;gi={i,node:t,x:e.clientX,y:e.clientY,ptr:e.pointerId,timer:setTimeout(()=>{let r=N.cells[i];r>=0&&(gi.held=!0,kr(1),Q.producer(r)?(Ds=i,_n=0,yt=Q.machines.indexOf(r),Ye="machine",er()):Xt(Q.items[r]+" \xB7 "+Q.items[Q.source(r)]+"\u4EA7\u51FA"))},550)}};Rt.onpointermove=e=>{let t=gi;!t||t.ptr!==e.pointerId||!t.ghost&&Math.hypot(e.clientX-t.x,e.clientY-t.y)<7||(clearTimeout(t.timer),t.moved=!0,!(t.held||Ye||!(Q.isItem(N.cells[t.i])||Q.producer(N.cells[t.i])))&&(t.ghost||(Q.producer(N.cells[t.i])&&N.cells.slice(0,63).forEach((i,r)=>{r!==t.i&&i===N.cells[t.i]&&Q.levelAt(N,r)===Q.levelAt(N,t.i)&&Rt.children[r].classList.add("fuseTarget")}),vi="",Fs(),t.ghost=new Image,t.ghost.src=t.node.querySelector("img").src,t.ghost.id="ghost",document.body.append(t.ghost),t.node.classList.add("source")),t.ghost.style.left=e.clientX+"px",t.ghost.style.top=e.clientY+"px",t.target?.classList.remove("target"),t.target=document.elementFromPoint(e.clientX,e.clientY)?.closest("[data-cell]"),t.target?.classList.add("target")))};Rt.onpointerup=e=>{let t=gi;if(!t||t.ptr!==e.pointerId)return;!gi.moved&&Math.hypot(e.clientX-t.x,e.clientY-t.y)>=7&&Rt.onpointermove(e);let i=document.elementFromPoint(e.clientX,e.clientY);if(dc(),!t.moved)return t.held?void 0:_M(t.i);let r=i?.closest("[data-cell]")?.dataset.cell;t.ghost&&r!==void 0&&+r!==t.i?zr("move",t.i,+r,{left:e.clientX-25,top:e.clientY-39,width:50,height:50}):t.ghost&&i?.closest('[data-key="bag"]')&&zr("store",t.i)};Rt.onlostpointercapture=Rt.onpointercancel=dc;Rt.oncontextmenu=e=>e.preventDefault();function xM(){let e=Hs(bn,1).length;if(!Ns&&Ca===e-1)return zr("takeKey",bn,1);Ca===(Ns?e-1:e)?Ye=Ns?"archive":"":Ca++,er()}var w1=0;async function T1(e){if(performance.now()<w1)return;let t=Tt.areas[e],i=N.area>=e,r=N.decor[e];if(i&&r===4)return Xt(t.name+" \u5DF2\u6EE1\u7EA7");if(i&&N.done<5)return Xt("\u518D\u5B8C\u6210 "+(5-N.done)+" \u5355\u5373\u53EF\u5347\u7EA7");if(!i&&N.area+1!==e)return Xt("\u5148\u4FEE\u590D"+Tt.areas[N.area+1].name);if(!i&&N.done<t.orders)return Xt("\u8FD8\u9700\u5B8C\u6210 "+(t.orders-N.done)+" \u5355");let a=i?40<<r:t.price;if(N.coins<a)return Xt("\u8FD8\u5DEE "+(a-N.coins)+" \u94F6\u5E01\uFF0C\u53BB\u5408\u6210\u63A5\u5355\u5427");w1=performance.now()+850;let n=N.coins,s=Q.level(N);if(await zr(i?"buy":"build",e),N.coins!==n){let o=Gt('[data-key="upgrade:'+e+'"]');matchMedia("(prefers-reduced-motion: reduce)").matches||o?.animate([{scale:".65"},{scale:"1.14"},{scale:"1"}],{duration:420}),Q0(o,Sn),yn?.cheer();let l=i?t.decor[r+1]+" \u5DF2\u6446\u597D \xB7 \u6BCF\u5C0F\u65F6 +1 \u94F6\u5E01":e===4?"\u6599\u7406\u5E97\u5F00\u4E1A \xB7 \u8D60\u4E24\u53F0\u53D1\u5C04\u5668\u548C 4 \u683C\u4ED3\u5E93":e===3?"\u82B1\u6D12\u5DF2\u653E\u5165\u68CB\u76D8 \xB7 \u6BCF\u5C0F\u65F6 +10 \u94F6\u5E01":t.name+" \u5DF2\u5F00\u4E1A";Xt(l+(Q.level(N)>s?" \xB7 \u5347\u7EA7\u5956\u52B1\u5DF2\u5230\u8D26":""))}}Sn.oninput=e=>{e.target.type==="range"&&e.target.style.setProperty("--level",e.target.value+"%"),e.target.id==="vol"&&Uc(+e.target.value),e.target.id==="musicVol"&&(al(Ei,+e.target.value),pt("musicValue").textContent=Xi+"%")};Sn.onclick=e=>{if(Aa||gi)return;if(Ye==="tale")return pt("layer").contains(e.target)?(kr(2),vi="",xM()):void 0;if(e.target===pt("layer")){kr(1),Ye="",er();return}if(e.target.closest("summary")){kr();return}let t=e.target.closest("[data-key]:not(:disabled)")?.dataset.key;if(!t)return;let[i,r]=t.split(":"),a=Number(r);switch(vi="",(Ye&&["stats","archive","item","guest","machine","restock","gifts","letters","wallet"].includes(i)||Ye&&i==="goto"&&["book","people"].includes(r))&&Us.push({panel:Ye,view:_t,focus:yt,preview:_n,machineSlot:Ds,tab:xr,page:Nt,letterIndex:Si,scroll:Gt(".leaves").scrollTop}),["deliver","listen","ding","mute"].includes(i)||kr(i==="close"||i==="map"||i==="toggle"&&!Et?1:["stamp","story","today","nextPage","previousPage","look","prev","next"].includes(i)?2:0),i){case"backOrders":case"moreOrders":wt.scrollTo({left:i==="moreOrders"?wt.scrollWidth:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});return;case"close":Ye="";break;case"music":al(!Ei);break;case"ding":case"listen":N.mute||(Ln(),In(i==="ding"?"deliver":"merge",3));return;case"menuBack":{let n=Us.pop();if(!n)return;({panel:Ye,view:_t,focus:yt,preview:_n,machineSlot:Ds,tab:xr,page:Nt,letterIndex:Si}=n),er(),Gt(".leaves").scrollTop=n.scroll;return}case"archive":Ye="archive";break;case"tale":bn=a,Ca=0,Ns=!0,Ye="tale";break;case"construct":return a===N.area+1&&Wr(N,a)?T1(a):void 0;case"upgrade":return T1(a);case"map":Ot=!1,Et=!0,Ye="",Lt=-1,Mn();return;case"angle":yn?.rotate();return;case"zoom":yn?.zoom();return;case"toggle":Ye="",Et=!Et,Lt=-1,Mn();return;case"prev":case"next":_t=(_t+(i==="next"?1:7))%8;break;case"book":case"people":_t=i==="people"?7:0,Ye="book";break;case"travel":Ot=Ot?!1:3,q0();return;case"kitchen":Ot=4,q0();return;case"pairs":{let n=N.cells.slice(0,63),s=n.findIndex((o,l)=>Q.isItem(o)&&o%8!==7&&n.indexOf(o,l+1)!==-1);if(s<0&&n.some((o,l)=>Q.producer(o)&&n.some((h,c)=>c!==l&&o===h&&Q.levelAt(N,l)===Q.levelAt(N,c))))return Xt("\u540C\u6B3E\u540C\u7EA7\u53D1\u5C04\u5668\u53EF\u62D6\u52A8\u5408\u6210");if(s<0)return Xt("\u6CA1\u6709\u53EF\u914D\u5BF9\u7269\u54C1\uFF0C\u9009\u4E00\u4EF6\u5165\u5E93\u6216\u51FA\u552E");Lt=s,uc(N.cells),Fs();return}case"stats":{let n=Da(N);Nt=n.findIndex(s=>s.done&&!s.claimed),Si=S1(),xr=Nt<0&&R1()?"today":"story",Nt<0&&(Nt=n.findIndex(s=>!s.claimed)),Nt<0&&(Nt=n.length-1),Ye="stats";break}case"stamp":Nt=a,xr="story";break;case"letterPrev":Si=Math.max(0,Si-1);break;case"letterNext":Si=Math.min(5,Si+1);break;case"letters":case"today":Ye="stats",xr="today",Si=S1();break;case"story":xr=i;break;case"previousPage":Nt=Math.max(0,Nt-1);break;case"nextPage":Nt=Math.min(Da(N).length-1,Nt+1);break;case"goto":if(r==="book"||r==="people"){_t=r==="book"?0:7,Ye="book";break}Et=r!=="work",Ot=r==="garden"?3:r==="diner"?4:!1,Ye="",Lt=-1,Mn();return;case"restock":case"gifts":case"wallet":case"settings":case"bag":case"bathMenu":Ye=i;break;case"look":_n=a;break;case"machine":Ds=-1,_n=0,yt=a,Ye=i;break;case"details":case"guest":case"item":yt=a,Ye=i;break;case"bath":if(!N.area)return Xt("\u5B8C\u6210\u7B2C\u4E09\u5355\u540E\u70B9\u6E29\u6CC9\u4FEE\u590D");if(r===void 0){Ye="bath";break}return zr("bath",a);case"import":pt("restore").click();return;case"export":{let n=document.createElement("a");n.href=URL.createObjectURL(new Blob([JSON.stringify(N)],{type:"application/json"})),n.download="\u80D6\u6A58\u65C5\u9986-"+N.rev+".json",n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),3e4);return}default:return zr(i,a)}er()};pt("restore").onchange=async e=>{let t=e.target.files[0];if(e.target.value="",!!t)try{if(t.size>65536)throw Error();let i=JSON.parse(await t.text());if(!Q.valid(i))throw Error();j0=i,Ye="restore",er()}catch{Xt("\u65E0\u6CD5\u8BC6\u522B\u5B58\u6863\uFF0C\u539F\u8FDB\u5EA6\u672A\u6539\u53D8")}};function E1(){if(Aa||!N)return;let e=N.energy,t=N.bank,i=N.soup;if(Q.tick(N),e!==N.energy&&L1(),Et&&(t!==N.bank||i!==N.soup)&&q0(),pt("timer")&&(pt("timer").textContent=N.energy===100?"\u5DF2\u6EE1":Ps(120-N.partial)),(Ye==="wallet"&&N.energy!==e||Ye==="bath"&&i!==N.soup)&&er(),Ye==="details"&&N.orders[yt]?.cd>=0){let r=pt("swapTimer");r&&(N.orders[yt].cd?r.textContent=Ps(N.orders[yt].cd):er())}}function I1(e){Q.migrateSupply(e),e.gold??=e.gems??5,delete e.gems,delete e.daily}async function yM(){Tt=await(await fetch("./data.json")).json(),Q=_1(Tt);let[e]=await Promise.all([y1(Q.valid),b1("inn",104,0),b1("machines",35,104)]);_r[87]=Sc,_r[36]=K0(!1),_r[81]=K0(!0);for(let t=0;t<6;t++)_r[40+t]=el(t,!0),_r[48+t]=_r[54+t]=el(t,!1);if(N=e||Q.fresh(),I1(N),Q.fill(N),Q.tick(N),e||(N.rev++,await nc(N)),Et=!0,Mn(),pt("loading").remove(),setInterval(E1,1e3),setInterval(vM,1e3),document.addEventListener("visibilitychange",()=>{dc(),E1()}),location.protocol==="file:")oc=!0;else if("serviceWorker"in navigator)try{await navigator.serviceWorker.register("./sw.js"),await navigator.serviceWorker.ready,oc=!0,Ye==="settings"&&er()}catch{}}yM().catch(e=>{console.error(e),pt("loading").textContent="\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u5B58\u50A8\u548C\u7F51\u7EDC\u540E\u5237\u65B0\u3002\u539F\u5B58\u6863\u5DF2\u4FDD\u7559\u3002"});})();
