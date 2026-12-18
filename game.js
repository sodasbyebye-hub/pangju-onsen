"use strict";(()=>{var li=(e,t,i)=>'<svg aria-hidden="true" class="'+i+'" viewBox="'+e+'" fill="none" stroke="#63382e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+t+"</svg>",q0=li("0 0 120 86",`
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
</g>`,"boss"),Pa=li("0 0 34 29",'<path fill="#fff0cd" d="M2 15C2-2 32-3 32 15Q32 27 17 27T2 15Z"/><path d="M11 24v-6m11 6v-6" stroke-width="2"/>',"paw"),Gr=li("-14 -14 28 28",'<path fill="#ffacc0" stroke="#983f43" stroke-width="1.4" d="M0-7C6-19 13-7 7-4C19-3 12 9 6 5C9 16-6 16-5 5C-15 11-18-5-7-4C-13-10-2-17 0-7Z"/><circle r="3.8" fill="#ffe38c" stroke="none"/>',"blossom"),mc=q0,xM=q0+"<strong>\u5408 \u6210</strong>"+Pa+Pa+Gr,Y0=Gr;var gc=li("0 0 80 76",`
<path fill="#e8564b" d="M26 22L18 9Q26 2 39 10Q50-1 62 8L54 22Z"/>
<path fill="#ff8271" d="M28 18C5 35-13 70 41 70S74 32 52 18Z"/>
<path stroke="#c84944" stroke-width="6" d="M14 55Q28 74 64 56"/>
<rect fill="#ffdc68" x="23" y="15" width="34" height="8" rx="4"/>
<g stroke="#8c462b" fill="#ffcf51"><circle cx="40" cy="46" r="16"/><path stroke="#fff6a9" d="M29 44Q32 33 43 35"/></g>
<path fill="#e99841" stroke="#ad592b" d="M36 42h8v8h-8z"/>
<path stroke="#ffe3ac" d="M19 39l5-6"/>
`,"purse");function Z0(e,t,i=!1){if(!e||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let r=e.getBoundingClientRect(),a=t.getBoundingClientRect(),n=t.querySelector(".counter").getBoundingClientRect(),s=r.x+r.width/2-a.x,o=r.y+r.height/2-a.y;for(let l=0;l<11;l++){let h=document.createElement("i"),c=l*2.4,u=(.09+.12*(l%4)/3)*a.width;h.className="confetti",h.innerHTML=i?t.querySelector(".counter img").outerHTML:l%3===0?Y0:l%3===1?"<b>\u2665</b>":"<em>\u2726</em>",h.style.left=s+"px",h.style.top=o+"px",t.append(h);let d=Math.sin(c)*u,p=Math.cos(c)*u;h.animate([{transform:"scale(.1)"},{transform:"translate("+d+"px,"+(p-18)+"px) scale(1.1)",offset:.4},{opacity:0,transform:"translate("+(i?n.x-a.x-s:d*1.4)+"px,"+(i?n.y-a.y-o:p-55)+"px) scale(.55) rotate(40deg)"}],{duration:680+l*29,delay:l*14,fill:"both",easing:"ease-out"}).onfinish=()=>h.remove()}}var L1=li("0 0 128 104",`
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
<path stroke="#ffe2a4" stroke-width="4" d="M64 44L64 36L74 41"/></g>`,"rice"),vc=q0+L1+Pa+Pa+Gr+li("0 0 40 45",'<path fill="#ffe36e" stroke-width="2" d="M13 2Q14 15 24 16Q15 17 12 31Q11 19 2 17Q12 14 13 2ZM30 23Q31 31 38 32Q31 33 29 42Q28 34 22 33Q29 30 30 23Z"/>',"glints"),Vs="M20 14Q36 9 53 12L91 9L109 11Q161 7 203 12L259 10L271 13L318 10L353 14Q376 16 374 35L377 64L374 82L376 125L373 139L375 162Q374 185 351 184L300 187L276 185Q223 190 175 185L132 187L85 184L41 188L24 184Q4 183 6 162L4 131L7 112L4 72L7 56L6 33Q5 18 20 14Z",I1=li("0 0 380 196",`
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
`,"stationery").replace("<svg ",'<svg preserveAspectRatio="none" '),_c=li("0 0 96 34",'<path fill="#85c6b9" opacity=".82" stroke="none" d="M1 5L94 2L91 7L95 12L91 16L94 23L91 28L3 32L5 27L1 21L4 15L1 11L4 8Z"/><path stroke="#f5f4cd" opacity=".8" stroke-width="4" d="M11 24L20 10M26 23L35 9M41 22L50 8M56 21L65 7M71 20L80 6"/>',"tape"),xc=li("0 0 144 52",'<path fill="#ae5538" d="M20 23L2 26L10 35L4 47L29 43L117 41L141 45L134 32L141 23L121 20Z"/><path fill="currentColor" d="M15 10Q66 1 127 7L131 40Q77 35 16 45Z"/><path stroke="#ffe6b2" stroke-width="1.4" stroke-dasharray="3 4" d="M20 14Q69 6 123 11M22 40Q77 31 126 36"/>',"nameBand"),yc=li("0 0 36 32",'<path fill="currentColor" stroke="none" d="M8 21C15 8 21 10 28 21Q33 32 21 29Q18 27 14 29Q2 32 8 21ZM2 12C0 5 7 6 9 13S3 21 2 12ZM10 7C9-2 17-1 17 7S10 13 10 7ZM20 6C22-2 29 1 26 8S18 13 20 6ZM28 13C30 6 37 8 34 15S26 20 28 13Z"/>',"print"),J0=I1+_c+Gr+Gr,Mc=(e,t)=>"<b>"+xc+"<i>"+e+"</i>"+(t?Pa+Pa:"")+"</b>",Q0="<em>\u8F7B\u89E6\u7EE7\u7EED"+yc+"</em>",P1=li("0 0 360 490",`
<defs>
 <pattern id="fleck" width="47" height="39" patternUnits="userSpaceOnUse"><path d="M6 12l3 1m26 19 2-1M28 4l1 1M4 25l1 1" stroke="#b7884b" stroke-width=".85" opacity=".18"/></pattern>
 <linearGradient id="linen" x2=".1" y2="1"><stop stop-color="#ffe7be"/><stop offset=".23" stop-color="#fffaf0"/><stop offset=".74" stop-color="#fff9e9"/><stop offset="1" stop-color="#ffeac7"/></linearGradient>
 <path id="pageEdge" d="M27 13Q41 8 77 12L121 9Q209 14 259 10L324 12Q353 8 351 41L353 130L351 178L354 275L352 340L353 453Q352 481 329 477L265 480L182 477Q130 481 105 478L36 480Q5 481 8 452L6 361L8 308L6 231L9 174L7 103L9 36Q8 17 27 13Z"/>
</defs>
<use href="#pageEdge" transform="translate(0 4)" stroke="#66372c" fill="#cb875a" stroke-width="4"/>
<use href="#pageEdge" fill="url(#linen)" stroke="#724531" stroke-width="2.4"/>
<use href="#pageEdge" fill="url(#fleck)"/>
<use href="#pageEdge" transform="translate(6 7) scale(.967 .971)" stroke="#cb9161" stroke-width="1.2" stroke-dasharray="4 5 6 4"/>
`,"folio").replace("<svg ",'<svg preserveAspectRatio="none" '),U1=li("0 0 85 58",`<path d="M3 51Q26 20 79 16M32 29L39 7M53 22L72 38" stroke="#8d533d" stroke-width="3"/>
<path d="M16 36Q2 27 14 8Q29 23 16 36M49 20Q58 3 72 5Q69 16 49 20M36 28Q40 46 56 46Q52 31 36 28" fill="#90b67a" stroke="#597057" stroke-width="1.7"/>
<path d="M15 16l1 15M64 10l-11 8M49 41l-10-9" stroke="#fff2be" stroke-width="1.6"/>`,"twig"),D1=li("0 0 50 52",`<path fill="#c44f43" d="M9 16Q5 6 11 5Q17 5 22 11Q27 9 32 11Q44-2 42 16Q49 25 45 36Q42 46 24 46Q3 46 4 31Q4 21 9 16Z"/>
<path fill="#ee7c62" stroke="none" d="M10 20Q18 11 34 14Q44 16 43 29Q39 40 25 40Q-1 38 10 20"/>
<path d="M18 21l14 14m0-14L18 35" stroke="#fffdeb" stroke-width="4.6"/><path d="M11 15l2-5 4 4m18 0 4-4v6" fill="#ffc297" stroke="none"/>`,"knot"),N1=xc.replace("<svg ",'<svg preserveAspectRatio="none" '),fc=U1+Gr+Gr,O1=li("0 0 46 40",'<path d="M18 7 4 21l15 12-1-7q17-4 23 8Q39 15 18 15Z" fill="#f9b660"/>',"backArrow");function bc(e,t){return P1+"<h2>"+(t?'<button aria-label="\u8FD4\u56DE\u4E0A\u4E00\u7EA7" data-key="'+t+'">'+O1+"</button>":"<i>"+fc+"</i>")+'<strong class="'+(e.length>=8?"longTitle":e.length>5?"midTitle":"")+'">'+N1+"<span>"+e+'</span></strong><button aria-label="\u5173\u95ED" data-key="close">'+D1+'</button></h2><i class="footSprig">'+fc+"</i>"+_c}var $0=yc;var Wi=[null,{title:"\u7AF9\u7B52\u91CC\u7684\u56DE\u4FE1",at:1,guest:0,icon:64,item:"\u5F15\u6CC9\u7AF9\u7B52",scene:"\u77F3\u6C60\u8FB9",intro:"\u80D6\u6A58\uFF0C\u8FD9\u5C01\u4FE1\u5728\u90AE\u5C40\u8EBA\u4E86\u5341\u5E74\u3002\u6536\u4EF6\u4EBA\u5199\u7684\u662F\u300C\u7B2C\u4E00\u4E2A\u56DE\u6765\u64E6\u4EAE\u62DB\u724C\u7684\u732B\u300D\u3002",question:"\u4FE1\u91CC\u753B\u4E86\u534A\u622A\u7AF9\u7B52\uFF0C\u548C\u4F60\u722A\u5B50\u5E95\u4E0B\u90A3\u622A\u4E00\u6A21\u4E00\u6837\u3002",replies:[["\u54A6\uFF0C\u91CC\u9762\u597D\u50CF\u6709\u58F0\u97F3","\u5618\u2026\u2026\u6709\u6C34\u58F0\uFF01\u628A\u7AF9\u7B52\u63A5\u56DE\u77F3\u6C60\uFF0C\u5C71\u6CC9\u5C31\u80FD\u81EA\u5DF1\u627E\u5230\u8DEF\u3002"],["\u7FFB\u8FC7\u6765\u770B\u770B\u80CC\u9762","\u80CC\u9762\u523B\u7740\u7BAD\u5934\uFF0C\u6307\u5411\u5C71\u6CC9\u3002\u539F\u6765\u8FD9\u622A\u7AF9\u7B52\u662F\u9732\u5929\u6C60\u7684\u8FDB\u6C34\u53E3\uFF01"]],end:"\u4FE1\u672B\u8FD8\u6709\u4E00\u53E5\uFF0C\u6CC9\u6C34\u518D\u54CD\u7684\u65F6\u5019\uFF0C\u8BB0\u5F97\u70B9\u4EAE\u7B49\u5BA2\u4EBA\u7684\u706F\u3002"},{title:"\u4E3A\u665A\u5F52\u7684\u4EBA\u7559\u706F",at:5,guest:1,icon:62,item:"\u67AB\u53F6\u8FCE\u5BA2\u706F",scene:"\u65E7\u5927\u5385",intro:"\u6211\u5C0F\u65F6\u5019\uFF0C\u70E4\u574F\u4E86\u7B2C\u4E00\u76D8\u5C0F\u997C\u5E72\u3002\u90A3\u665A\u6211\u8EB2\u5728\u95E8\u5916\uFF0C\u76F4\u5230\u4F60\u5916\u5A46\u70B9\u4EAE\u4E86\u8FD9\u76CF\u706F\u3002",question:"\u6211\u8BB0\u5F97\u90A3\u76CF\u706F\u3002\u53EF\u5B83\u7684\u706F\u7F69\u600E\u4E48\u5C11\u4E86\u4E00\u89D2\uFF1F",replies:[["\u662F\u88AB\u4F60\u54AC\u6389\u7684\u5417\uFF1F","\u624D\u6CA1\u6709\uFF01\u90A3\u662F\u7ED9\u706F\u5149\u7559\u7684\u5C0F\u7A97\u3002\u7167\u5728\u5730\u4E0A\uFF0C\u4F1A\u6709\u4E00\u7247\u67AB\u53F6\u3002"],["\u8BA9\u5149\u4ECE\u7F3A\u53E3\u900F\u51FA\u53BB\u5427","\u5BF9\u5566\uFF01\u8BA9\u665A\u5F52\u7684\u5BA2\u4EBA\u8DDF\u7740\u90A3\u7247\u5C0F\u5C0F\u7684\u5149\uFF0C\u627E\u5230\u5927\u5385\u91CC\u7684\u70ED\u8336\u3002"]],end:"\u628A\u706F\u6302\u56DE\u5927\u5385\u5427\u3002\u90A3\u5929\u5916\u5A46\u8FD8\u628A\u4E00\u9897\u6A31\u6843\u6838\uFF0C\u57CB\u5728\u4E86\u7A97\u5916\u3002"},{title:"\u7A97\u5916\u7684\u7B2C\u5341\u4E2A\u6625\u5929",at:12,guest:4,icon:79,item:"\u8001\u6A31\u6811\u82D7",scene:"\u957F\u6EE1\u9752\u82D4\u7684\u540E\u9662",intro:"\u679C\u519C\u6258\u6211\u628A\u8FD9\u76C6\u6811\u9001\u6765\u3002\u5341\u5E74\u524D\u7A97\u5916\u90A3\u9897\u6A31\u6843\u6838\uFF0C\u5DF2\u7ECF\u957F\u5F97\u5FEB\u628A\u82B1\u76C6\u6491\u7834\u5566\u3002",question:"\u5B83\u7684\u679D\u5934\u7CFB\u7740\u5C0F\u7EB8\u6761\uFF0C\u5199\u7740\u300C\u82B1\u5F00\u7684\u65F6\u5019\uFF0C\u5927\u5BB6\u4E00\u8D77\u5403\u996D\u300D\u3002",replies:[["\u6211\u4EEC\u628A\u5B83\u79CD\u5728\u5C0F\u6865\u8FB9\u5427","\u90A3\u513F\u671D\u5357\uFF0C\u9C7C\u6E38\u8FC7\u6765\u65F6\uFF0C\u8FD8\u80FD\u8EB2\u5728\u82B1\u5F71\u91CC\u4E58\u51C9\u3002"],["\u7ED9\u6811\u4E0B\u7559\u4E00\u5F20\u957F\u684C","\u6211\u6765\u91CF\u5730\u65B9\u3002\u684C\u8FB9\u8981\u591A\u7559\u4E00\u4E2A\u4F4D\u7F6E\uFF0C\u7ED9\u6700\u540E\u4E0A\u83DC\u7684\u90A3\u53EA\u732B\u3002"]],end:"\u6811\u4EA4\u7ED9\u4F60\u4E86\u3002\u7B49\u9662\u5B50\u6536\u62FE\u597D\uFF0C\u8BB0\u5F97\u8BF7\u753B\u5BB6\u6765\u753B\u4E00\u5E45\u5F00\u82B1\u7684\u6837\u5B50\u3002"},{title:"\u8FDF\u5230\u5341\u5E74\u7684\u6625\u591C\u5BB4",at:20,guest:3,icon:63,item:"\u6625\u5BB4\u6696\u5E18",scene:"\u6599\u7406\u5E97\u95E8\u524D",intro:"\u6211\u7167\u7740\u5EAD\u9662\u7684\u82B1\u753B\u4E86\u8FD9\u5E45\u6696\u5E18\u3002\u9ED1\u732B\u6559\u6388\u5728\u65E7\u8D26\u672C\u91CC\u627E\u5230\u4E86\u5F53\u5E74\u7684\u83DC\u5355\uFF0C\u6700\u540E\u4E00\u9053\u83DC\u8FD8\u7A7A\u7740\u3002",question:"\u5916\u5A46\u6BCF\u5E74\u90FD\u628A\u6700\u540E\u4E00\u9053\u83DC\u7559\u7ED9\u5BA2\u4EBA\u8D77\u540D\u5B57\u3002\u8FD9\u6B21\uFF0C\u8F6E\u5230\u6211\u4EEC\u5566\u3002",replies:[["\u53EB\u5B83\u300C\u56DE\u5BB6\u7684\u8DEF\u300D","\u597D\uFF0C\u6211\u5C31\u628A\u7AF9\u7B52\u3001\u706F\u548C\u5C0F\u6865\u90FD\u7EE3\u4E0A\u53BB\u3002\u987A\u7740\u8FD9\u6761\u8DEF\uFF0C\u8C01\u90FD\u627E\u5F97\u5230\u5BB6\u3002"],["\u53EB\u5B83\u300C\u591A\u4E00\u53CC\u7B77\u5B50\u300D","\u597D\uFF0C\u6211\u5728\u5E18\u89D2\u6DFB\u4E86\u4E00\u53CC\u5C0F\u7B77\u5B50\u3002\u4EE5\u540E\u4E34\u65F6\u8D76\u6765\u7684\u670B\u53CB\uFF0C\u4E5F\u80FD\u5750\u4E0B\u6765\u5403\u996D\u3002"]],end:"\u6302\u4E0A\u6696\u5E18\uFF0C\u5F00\u95E8\u5427\u3002\u7B2C\u4E00\u684C\u5BA2\u4EBA\uFF0C\u5DF2\u7ECF\u7B49\u5728\u6A31\u82B1\u6811\u4E0B\u4E86\u3002"}],Hr=(e,t)=>t>e.area&&!!e.replies?.[t-1],Cn=(e,t)=>!!Wi[t]&&t===e.area+1&&e.done>=Wi[t].at&&!Hr(e,t);function Sc(e,t,i){if(!Cn(e,t)||![1,2].includes(i))return"\u8FD9\u6BB5\u6545\u4E8B\u5C1A\u672A\u5F00\u542F\u6216\u5DF2\u7ECF\u5B8C\u6210";e.replies??=[0,0,0,0],e.replies[t-1]=i}function wc(e){let t=e.replies;return t===void 0||Array.isArray(t)&&t.length===4&&t.every((i,r)=>[0,1,2].includes(i)&&(!i||r<=e.area&&(r===0||e.done>=Wi[r+1].at)))}function Tc(e,t,i,r){return Wi.slice(1).map((a,n)=>{let s=n+1,o=s<=e.area,l=Hr(e,s),h=Cn(e,s),c=o?"\u5DF2\u7528\u4E8E"+t.areas[s].name:l?"\u5DF2\u6536\u597D \xB7 "+t.areas[s].name:h?"\u6709\u65B0\u7684\u5BF9\u8BDD":s>e.area+1?"\u5148\u5F00\u653E"+t.areas[s-1].name:"\u4EA4\u4ED8 "+a.at+" \u5355\u5F00\u542F";return r("tale:"+s,i(a.icon)+"<span>"+a.title+"<small>"+a.item+" \xB7 "+c+"</small></span><b>"+(o||l?"\u56DE\u770B":"\u672A\u5F00\u542F")+"</b>","memory",!o&&!l&&!h)}).join("")}function Gs(e,t){let i=Wi[e],r=i.replies[t-1];return[[i.guest,i.intro],[6,i.question+r[0]+(r[0].endsWith("\uFF1F")?"":"\u3002")],[i.guest,r[1]],[i.guest,i.end]]}function Ec(e,t,i,r,a,n,s){let o=Wi[i],l=t.areas[i],h=Gs(i,e.replies?.[i-1]||1);if(r===h.length)return n("advance",'<span class="souvenir">'+J0+"<small>\u6625\u591C\u5BB4 \xB7 \u7B2C "+i+" \u5E55</small>"+a(o.icon)+"<b>\u83B7\u5F97"+o.item+"</b><span>\u5DF2\u5B58\u5165\u624B\u8D26<br>\u6269\u5EFA"+l.name+"\u65F6\u4F7F\u7528</span>"+Q0+"</span>","sceneTap");let[c,u]=h[r],d=c===6;return n("advance",a(d?46:48+c,r===3?"actor stay":"actor")+'<span class="speech">'+J0+Mc(d?"\u80D6\u6A58":s[c],d)+"<small>"+o.title+"</small><span>"+u+"</span>"+Q0+"</span>","sceneTap "+(d?"fromRight":"fromLeft"))}function K0(e){let[t,i,r,a,n]=e?["#874008","#cf740c","#ffbd28","#fff6a3","#bb5a06"]:["#354f6d","#6883a7","#d0e2f6","#ffffff","#59779c"],s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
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
 <path d="M42 58q4 7 8-1q4 8 8 1M48 54h4l-2 2Z" fill="none"/><path stroke-width="2" d="M14 56l-11-2m12 7L5 64m81-8 11-2m-12 7 10 3"/>${l}</g></svg>`;return"data:image/svg+xml;charset=UTF-8,"+encodeURIComponent(h)}var Ac=[["\u6850\u6728\u5C0F\u67DC","\u53CC\u5C42\u5E03\u67DC","\u5377\u5DFE\u6597\u67DC","\u84DD\u5E18\u8863\u67DC","\u91D1\u6885\u5927\u8863\u6A71"],["\u7682\u9999\u85E4\u7BEE","\u63D0\u6881\u6D74\u7BEE","\u82B1\u9999\u6D74\u7BEE","\u53CC\u5C42\u6C64\u6D74\u67B6","\u6A31\u82B1\u6D74\u5177\u8F66"],["\u9752\u53F6\u8336\u76D2","\u539F\u53F6\u8336\u7BB1","\u53CC\u7F50\u8336\u5323","\u56DB\u5B63\u8336\u67DC","\u7389\u58F6\u8336\u9601"],["\u5E03\u4E01\u63A8\u8F66","\u53CC\u62FC\u70B9\u5FC3\u8F66","\u6761\u7EB9\u7BF7\u8F66","\u53CC\u5C42\u86CB\u7CD5\u8F66","\u8349\u8393\u751C\u54C1\u94FA"],["\u7D20\u84DD\u82B1\u6D12","\u94DC\u5634\u82B1\u6D12","\u96CF\u83CA\u82B1\u6D12","\u6A31\u82B1\u82B1\u6D12","\u938F\u91D1\u5FA1\u82B1\u6D12"],["\u5C0F\u996D\u53F0","\u5907\u6599\u53F0","\u5BFF\u53F8\u6848\u53F0","\u6696\u5E18\u98DF\u644A","\u9752\u74E6\u6599\u7406\u5C4B"],["\u9C9C\u9C7C\u6728\u7BB1","\u51B0\u9C9C\u9C7C\u7BB1","\u9C7C\u867E\u9C9C\u6876","\u53CC\u5C42\u6D77\u9C9C\u67B6","\u6D6A\u82B1\u6D77\u9C9C\u94FA"]],Ua=(e,t)=>Ac[e][t-1],Rn=(e,t)=>104+e*5+t-1;function Cc({G:e,s:t,focus:i,slot:r,preview:a,pic:n,btn:s,title:o,wide:l}){let h=e.machines[i],c=t.cells[r]===h?e.levelAt(t,r):e.rank(t,i),u=t.cells.includes(h),d=a||Math.min(5,c+1),p=u&&c<5,v=(O,E)=>"<figure><small>"+E+"</small>"+n(Rn(i,O))+"<figcaption>"+Ua(i,O)+"</figcaption></figure>",g=v(c,u?"\u5F53\u524D \xB7 "+c+" \u7EA7":"\u521D\u59CB \xB7 1 \u7EA7"),m=c===d?g:g+"<b>\u279C</b>"+v(d,d+" \u7EA7"+(c+1===d?" \xB7 \u4E0B\u4E00\u7EA7":" \xB7 \u9884\u89C8")),f=Ac[i].map((O,E)=>{let C=E+1;return s("look:"+C,n(Rn(i,C))+"<span>"+C+" \u7EA7</span>",(u&&C===c?"owned ":"")+(C===d?"picked":""))}).join(""),y=(O,E)=>"<div>"+O+"<strong>"+E(c)+"%</strong>"+(d!==c?"<span>\u2192</span><strong>"+E(d)+"%</strong>":"")+"</div>",_=y("\u53CC\u4EFD\u6982\u7387",O=>e.chance(t,i,O))+y("\u76F4\u63A5\u4EA7\u51FA\u4E8C\u9636\u53CA\u4EE5\u4E0A",O=>(O-1)*10)+y("\u5176\u4E2D\u76F4\u63A5\u4EA7\u51FA\u4E09\u9636",O=>Math.max(0,O-3)*4),b=p?l("gifts","\u67E5\u770B\u8865\u7ED9\u793C \xB7 "+e.gifts(t)+" \u5305","ok"):l("close",u?"\u5DF2\u6EE1\u7EA7":"\u5C1A\u672A\u89E3\u9501");return o(e.items[h]+" \xB7 \u53D1\u5C04\u5668")+'<div class="workshop"><div class="compare">'+m+'</div><div class="variants">'+f+'</div><div class="rates">'+_+"</div><p>\u628A\u4E24\u53F0\u540C\u6B3E\u540C\u7EA7\u53D1\u5C04\u5668\u62D6\u5230\u4E00\u8D77\uFF0C\u5408\u6210\u66F4\u9AD8\u4E00\u7EA7\u3002\u6BCF\u53F0\u90FD\u80FD\u72EC\u7ACB\u751F\u4EA7\u3002</p>"+b+"</div>"}var Wr=e=>(e.chapters||0).toString(2).split("1").length-1;function Da(e){let t=new Set(e.seen),i=(o,l,h,c="work")=>({name:o,value:Math.min(l,h),target:h,go:c,done:l>=h}),r=(o,l)=>i(o,+(e.area>=l),1,l===3?"garden":l===4?"diner":"home"),a=(o,l,h)=>i(o,[...t].filter(c=>c>=l&&c<l+8).length,h),n=e.decor.reduce((o,l)=>o+l,0);return[["\u5C71\u95E8\u8FCE\u5BA2",60,[i("\u63A5\u5F85\u9996\u6279\u5BA2\u4EBA",e.done,3),r("\u4FEE\u597D\u9732\u5929\u6E29\u6CC9",1),i("\u7D2F\u8BA1\u4EA4\u4ED8\u4E94\u4EFD\u59D4\u6258",e.done,5)],30,1],["\u5348\u540E\u8336\u9999",19,[r("\u5F00\u653E\u4F11\u606F\u5927\u5385",2),a("\u53D1\u73B0\u8336\u996E\u56FE\u9274",16,4),i("\u6DFB\u7F6E\u5BB6\u5177",n,2,"home")],60,2],["\u6A31\u6811\u521D\u5F00",75,[r("\u5F00\u8F9F\u6A31\u82B1\u5EAD\u9662",3),a("\u53D1\u73B0\u82B1\u827A\u56FE\u9274",72,4),i("\u5EAD\u9662\u6DFB\u7F6E\u77F3\u706F",e.decor[3]||0,1,"garden")],90,2],["\u6696\u5E18\u5F00\u5F20",86,[r("\u65E5\u5F0F\u6599\u7406\u5E97\u5F00\u4E1A",4),a("\u53D1\u73B0\u6599\u7406\u56FE\u9274",88,4),a("\u53D1\u73B0\u6D77\u9C9C\u56FE\u9274",96,4)],120,3],["\u719F\u5BA2\u6EE1\u5802",48,[i("\u89E3\u9501\u5BA2\u4EBA\u7559\u8A00",e.love.filter(o=>o>=3).length,6,"people"),i("\u53D1\u5C04\u5668\u5347\u5230 3 \u7EA7",(e.ranks||[]).filter(o=>o>=3).length,3,"book"),i("\u6DFB\u7F6E\u5BB6\u5177",n,12,"home")],160,4],["\u5C71\u95F4\u540D\u5BBF",95,[i("\u6536\u96C6\u5BA2\u4EBA\u7EAA\u5FF5\u7167",e.love.filter(o=>o>=15).length,6,"people"),i("\u70B9\u4EAE\u7269\u54C1\u56FE\u9274",t.size,56,"book"),i("\u6DFB\u7F6E\u5168\u90E8\u5BB6\u5177",n,20,"home")],300,8]].map(([o,l,h,c,u],d)=>({name:o,icon:l,tasks:h,silver:c,gold:u,done:h.every(p=>p.done),claimed:!!(e.chapters&1<<d)}))}function Rc(e,t){let i=Da(e)[t];if(!i?.done||i.claimed)return"\u5956\u52B1\u672A\u8FBE\u6210\u6216\u5DF2\u7ECF\u9886\u53D6";e.chapters=(e.chapters||0)|1<<t,e.coins+=i.silver,e.gold+=i.gold}function Lc(e){return["chapters","letters"].every(t=>e[t]===void 0||Number.isInteger(e[t])&&e[t]>=0&&e[t]<=63)}function F1(e,t=e.destination){let i=e.createGain(),r=e.createBiquadFilter(),a=e.createDynamicsCompressor();i.gain.value=.71,r.frequency.value=3900,r.Q.value=.45,a.threshold.value=-14,a.knee.value=10,a.ratio.value=4,i.connect(r).connect(a).connect(t);let n=e.createGain();n.gain.value=.71,n.connect(a);let s=e.createBuffer(1,Math.ceil(.014*e.sampleRate),e.sampleRate),o=s.getChannelData(0),l=41,h=0;for(let E=0;E<o.length;E++){l=Math.imul(l,1664525)+1013904223>>>0;let C=l/2147483648-1;o[E]=(C-h)*.145*Math.exp(-E/(e.sampleRate*.0023)),h=C}let c=e.createDelay(),u=e.createGain();c.delayTime.value=.137,u.gain.value=.105,i.connect(c).connect(u).connect(r);let d=[293.665,329.628,369.994,440,493.883,587.33,659.255,739.99,880,987.77,1174.66,1318.51],p=-100,v=0,g=0,m=-100,f=0,y=0,_=0;function b(E,C,V,T,S=.007,D=1,A=0,U=i){let I=e.createOscillator(),j=e.createGain(),q=e.createStereoPanner();q.pan.value=A,I.frequency.setValueAtTime(C*D,E),I.frequency.exponentialRampToValueAtTime(C,E+Math.min(.067,V*.32)),j.gain.setValueAtTime(1e-5,E),j.gain.linearRampToValueAtTime(T,E+S),j.gain.exponentialRampToValueAtTime(1e-5,E+V),I.connect(j).connect(q).connect(U),I.start(E),I.stop(E+V+.01)}function O(E,C,V,T){b(E,C,1.27,V,.013,1.006,T),b(E,C*2.006,.74,.19*V,.009,1,-T),b(E,C*3.01,.31,.064*V,.004,1,T)}return(E,C=1,V=e.currentTime,T=0)=>{let S=V+.005;if(E==="stop"){for(let A of[i,n])A.gain.setTargetAtTime(1e-4,S,.012);return}if(i.gain.setTargetAtTime(.71,S,.015),E==="tap"){g=S-p<.18?Math.min(4,g+1):0,p=S;let U=([659.26,493.88,783.99][C]||659.26)*[1,1.045,.976,1.022,.99][v++%5],I=.166/(1+g*.26);b(S,U,.143,I,.009,.48),b(S+.003,U*.5,.092,I*.58,.004,.71),b(S+.012,U*2.01,.088,I*.21,.005,.53);return}if(E==="deliver"){n.gain.setTargetAtTime(.71,S,.001);let A=e.createBufferSource();A.buffer=s,A.connect(n),A.start(S),b(S,928,.105,.1,45e-5,1.09,0,n),b(S,1864.66,2.36,.237,8e-4,1,-.08,n),b(S,1871.1,1.8,.104,.001,1,.1,n),b(S,3653,.93,.124,5e-4,1,.14,n),b(S,3665,.68,.063,7e-4,1,-.16,n),b(S,4981,.62,.112,45e-5,1,-.07,n),b(S,6714,.37,.082,36e-5,1,.09,n),b(S,8977,.19,.055,3e-4,1,-.03,n);return}if(E==="spawn"){let A=d[[0,2,1,3,2,0][_++%6]];b(S,A,.29,.124,.006,.66),b(S+.025,A*1.998,.18,.046,.01,.87);return}if(E==="move"){b(S,268,.136,.066,.006,1.26);return}if(E==="merge"){f=S-m<1.45?(f+1)%6:0;let A=S-m<.29?.62:1;m=S;let U=Math.min(7,[0,2,1,3,2,4][y++%6]+Math.floor((C-1)/2)+Math.min(2,f)),I=d[U],j=.146*A;if(b(S,[185,247,164,220,293,196,233][T],.24,j,.006,1.38),T===0)b(S+.025,I,.55,j,.02,.89,-.13),b(S+.074,I*.5,.64,j*.55,.026,1,.11);else if(T===1)for(let q=0;q<3;q++)b(S+.028+q*.051,d[U+q],.28,j*(1-q*.23),.007,.47,q*.2-.2);else if(T===2)b(S+.019,I*.5,.52,j,.004,1.06),b(S+.023,I*2.77,.132,j*.42,.003,1),b(S+.088,I,.42,j*.77,.005,1.01);else if(T===3)O(S+.023,I,j,-.22),b(S+.105,I*1.5,.64,j*.52,.014,1,.24);else if(T===5)b(S+.02,I,.32,j,.004,1.15),b(S+.085,I*1.5,.26,j*.7,.006,1.05);else if(T===6)b(S+.025,I,.43,j,.013,.42),b(S+.095,I*2,.37,j*.59,.012,.69);else{for(let q=0;q<3;q++)O(S+.039+q*.09,d[U+2*q],j*(.81-q*.19),q*.25-.25);return}O(S+.125,d[U+2],.117*A,.18),(f||C>=3)&&O(S+.215,d[U+4],.058*A,-.22);return}(E==="upgrade"?[0,2,4,7]:[1,3,6]).forEach((A,U)=>O(S+U*.087,d[A],.119-U*.012,U%2?.22:-.22))}}var Bt,il,Na,jr=70;try{let e=Number(localStorage.getItem("onsen-volume")??70);e>=0&&e<=100&&(jr=e)}catch{}function Ic(e){jr=e,Na&&Na.gain.setTargetAtTime(e/70,Bt.currentTime,.015);try{localStorage.setItem("onsen-volume",String(e))}catch{}}function Ln(){try{Bt||(Bt=new(window.AudioContext||window.webkitAudioContext),Na=Bt.createGain(),Na.gain.value=jr/70,Na.connect(Bt.destination),il=F1(Bt,Na)),Bt.state!=="running"&&Bt.resume().catch(()=>{})}catch{}}function In(e,t,i){if(il){if(e==="deliver"&&tr&&Ei&&jr>0){let r=Bt.currentTime,a=tr.gain,n=Xi/115;a.cancelScheduledValues(r),a.setTargetAtTime(n*.57,r,.012),a.setTargetAtTime(n,r+.13,.105)}il(e,t,void 0,i)}}var tr,Xr,tl,Pc=!1,Ei=!0,Xi=36;try{Ei=localStorage.getItem("onsen-music")!=="off";let e=Number(localStorage.getItem("onsen-music-volume")??36);e>=0&&e<=100&&(Xi=e)}catch{}function Uc(){tr&&(tr.gain.cancelScheduledValues(Bt.currentTime),tr.gain.setTargetAtTime(Ei?Xi/115:0,Bt.currentTime,.055))}async function Dc(){if(!(!Bt||!Ei||tl||Xr||document.hidden)){tl=!0;try{let e=await fetch("./afternoon.mp3");if(!e.ok)throw Error("Music unavailable");let t=await Bt.decodeAudioData(await e.arrayBuffer());tr=Bt.createGain(),tr.gain.value=0,tr.connect(Bt.destination),Xr=Bt.createBufferSource(),Xr.buffer=t,Xr.loop=!0,Xr.connect(tr),Xr.start(),Uc()}catch(e){Xr=null,console.warn("\u80CC\u666F\u97F3\u4E50\u6682\u65F6\u65E0\u6CD5\u64AD\u653E",e)}finally{tl=!1}}}function rl(e){Pc=!0,(!e||Ei)&&(Ln(),Dc())}function al(e,t=Xi){Ei=e,Xi=Math.max(0,Math.min(100,t));try{localStorage.setItem("onsen-music",e?"on":"off"),localStorage.setItem("onsen-music-volume",String(Xi))}catch{}e&&rl(!1),Uc()}function Nc(){Bt?.state==="running"&&Bt.suspend().catch(()=>{})}function Oc(){Pc&&Bt&&!document.hidden&&(Ln(),Dc())}document.addEventListener("visibilitychange",()=>document.hidden?Nc():Oc());window.addEventListener("pagehide",Nc);window.addEventListener("pageshow",Oc);function Fc(e,t,i,r){let a=e.querySelector("img");if(!a)return;let n=e.getBoundingClientRect(),s=r.left+r.width/2-n.left-n.width/2,o=r.top+r.height/2-n.top-n.height/2;for(let c of[1,-1]){let u=new Image;u.src=i,u.className="echo",e.append(u);let d=Math.hypot(s,o),p=d<22?c*n.width*.32:c>0?s:0,v=d<22?0:c>0?o:0;u.animate([{transform:"translate("+p+"px,"+v+"px) scale(.91)"},{transform:"scale(.56)",opacity:.82}],{duration:102,easing:"ease-in",fill:"both"}).onfinish=()=>u.remove()}a.animate([{transform:"scale(.52,.36)",filter:"brightness(1.65)"},{transform:"translateY(-14%) scale(1.11,1.26)",offset:.32},{transform:"translateY(4%) scale(1.08,.9)",offset:.57},{transform:"translateY(-3%) scale(.98,1.055)",offset:.78},{transform:"none"}],{delay:94,fill:"backwards",duration:390,easing:"ease-out"});let l=document.createElement("i");l.className="ripple",e.append(l),l.animate([{transform:"scale(.24)",opacity:1},{transform:"scale(1.6)",opacity:0}],{delay:98,fill:"both",duration:420,easing:"ease-out"}).onfinish=()=>l.remove();let h=6+Math.min(t,5);for(let c=0;c<h;c++){let u=2*Math.PI*c/h+.17*t,d=e.clientWidth*(.57+.17*(c%3)),p=document.createElement("i");p.className="mote "+(c%3===1?"glint":"dew"),e.append(p);let v=(g,m)=>"translate("+Math.cos(u)*d*g+"px,"+(Math.sin(u)*d*g+m)+"px) scale("+(1.45-.93*g)+")";p.animate([{transform:v(.18,0),opacity:0},{transform:v(.69,-7),opacity:1,offset:.37},{transform:v(1,5),opacity:0}],{duration:430+c%4*55,delay:115+c*5,easing:"ease-out",fill:"both"}).onfinish=()=>p.remove()}}var B1=Object.defineProperty,k1=(e,t)=>{for(var i in t)B1(e,i,{get:t[i],enumerable:!0})},z1=`# Exported by sculta-core 0.4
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
`,V1=`# Exported by sculta-core 0.4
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
`;function G1({world:e,group:t,batch:i,mesh:r,shape:a,soft:n,box:s,cyl:o,oval:l,tree:h,lantern:c,pet:u,pose:d,props:p}){let v=r(V1),g=()=>t(e),m=g(),f=g(),y=g(),_=g(),b=g(),O=g(),E=g();p.push(_,b,O,E);let C=(A,U,I,j,q,K,ee,de)=>n(A,de,U,ee,I,j,K,q),V=(A,U,I,j)=>{a(A,v,3489884,U,I,j,1,1,1),l(A,16774620,U,I+.29,j,.25,.093,.25);for(let q=0;q<6;q++)l(A,9548365,U+.12*Math.sin(q),I+.38,j+.08*Math.cos(q),.029,.021,.037)},T=(A,U,I,j,q)=>{if(n(A,16772028,U,I+.08,j,.34,.16,.44),n(A,[16742229,16237639,15490138][q%3],U,I+.18,j,.38,.09,.51),q%3===1)s(A,3158067,U,I+.15,j,.39,.18,.12);else for(let K of[-.11,.06])s(A,16767152,U,I+.229,j+K,.345,.011,.029).rotation.y=-.33};s(m,9419107,0,-.2,3.5,34,.36,24),s(m,9916209,0,.09,0,8.7,.3,10);for(let A=0;A<28;A++)s(m,A%2?15115366:15576944,0,.24,A*.355-4.8,8.62,.06,.34);for(let A of[-1,1]){for(let U=-4.8;U<5;U+=1.2)s(m,9916209,A*4.21,.75,U,.14,1,.14),s(m,16772028,A*4.21,1.26,U,.15,.055,.15);for(let U of[.5,1.11])s(m,9916209,A*4.21,U,0,.12,.1,9.8);for(let U=0;U<4;U++){let I=A*(1.55+.7*U);l(m,5802091,I,.38,4.69,.49,.39,.51);for(let j=0;j<6;j++)l(m,j%2?16759492:16745577,I+.27*Math.sin(j),.69,4.65+.24*Math.cos(j),.12)}for(let U=0;U<3;U++)s(f,13204807,A*2.08,.51+U*.23,-1.54,2.25,.19,.56);for(let U of[-2.5,.44])o(f,9916209,A*3,.83,U,.09,1.1)}for(let A=0;A<8;A++)a(m,v,12629145,.31*Math.sin(A),-.13,5.34+A*.62,1.83,.56,1.36);for(let A=0;A<3;A++)C(m,0,5.25+A*.29,2.5,.32,.16,.18-A*.075,15179096);for(let A=0;A<12;A++)s(f,A%2?16772028:12862007,-2.75+A*.5,1.04,.42,.51,.22,.09);C(y,0,-4.68,8.4,.21,2.52,1.49,16772028);for(let A=-8;A<=8;A++)s(y,9916209,A*.5,1.52,-4.54,.061,2.53,.12);for(let A of[.4,1.45,2.67])s(y,9916209,0,A,-4.47,8.35,.105,.13);for(let A of[-3.46,3.46]){s(y,6501932,A,1.89,-2.8,.23,3.36,.23);for(let U=0;U<4;U++)s(y,12862007,A,.83+U*.18,-2.8,.25,.067,.25);a(_,c,16737341,A,1.94,-2.28,1.58,1.58,1.58);for(let U of[1.94,2.83])o(_,6501932,A,U,-2.28,.27,.11);for(let U of[2.19,2.42,2.59])o(_,16757842,A,U,-2.28,.405,.038);o(_,6501932,A,3.04,-2.28,.045,.44),C(y,A,-3.81,1.03,.82,1.02,.78,9916209);for(let U=0;U<4;U++)a(y,v,U%2?16772028:3489884,A,1.29+U*.11,-3.81,1,1,1)}C(y,0,-1.95,6.68,1,1.01,.78,9916209);for(let A=0;A<31;A++)s(y,13204807,-3.13+A*.208,.79,-1.43,.151,1.02,.072);C(y,0,-1.91,6.95,1.28,.19,1.35,15179096);for(let A of[-1,1]){C(y,A*2.19,-1.94,1.9,.83,.058,1.47,6501932);for(let U=0;U<3;U++)V(y,A*(1.62+U*.58),1.51,-1.96)}C(y,0,-1.88,1.99,.7,.066,1.49,16772028);for(let A=0;A<4;A++)T(y,-.69+A*.46,1.53,-1.88,A);for(let A of[-2.48,0,2.48]){o(b,6501932,A,.65,-.57,.17,.77),o(b,12862007,A,1,-.57,.43,.16),C(b,A,-1.36,1.38,.47,.1,1.49,3489884);for(let U=-1;U<2;U++)T(b,A+U*.44,1.55,-1.36,U+1)}for(let A of[-1,1]){let U=A*2.08;C(O,U,2.54,2.84,3.46,.09,.32,10926449);for(let I of[1.39,3.65])C(O,U,I,1.17,.88,.19,.46,12862007);o(O,9916209,U,.65,2.54,.32,.68),o(O,6501932,U,.99,2.54,.95,.14),o(O,13204807,U,1.07,2.54,.88,.049),V(O,U-.37,1.1,2.53);for(let I=0;I<2;I++)T(O,U+.26,1.1,2.21+I*.59,I)}for(let A of[-1,1]){s(E,3489884,0,3.51,-3.61+A*.59,8.73,.17,1.41).rotation.x=A*.39;for(let U=-18;U<=18;U++)o(E,U%2?4544378:5465219,U*.236,3.61,-3.61+A*.59,.108,1.46).rotation.x=1.57+A*.39}o(E,3489884,0,4,-3.61,.18,8.99).rotation.z=1.57;for(let A=-3;A<=3;A++){C(E,A*.68,-2.74,.651,.059,.57,3.05,12862007);for(let U=0;U<5;U++)l(E,16772028,A*.68+.102*Math.sin(U*1.257),3.01+.105*Math.cos(U*1.257),-2.69,.065,.076,.028)}for(let A of[m,f,y,_,b,O,E])i(A),A.position.z=31;let S=u(6),D=u(1);return S.root.position.set(-.27,.4,31-2.93),D.root.position.set(2.08,.55,31+1.39),{closed:f,kitchen:y,frame(A,U){S.root.visible=U.area>=4,D.root.visible=U.decor[4]>=3,S.root.visible&&(d(S,A),S.head.rotation.x-=.17*Math.sin(A*2),S.arms[1].rotation.x=-1+.6*Math.sin(A*3)),D.root.visible&&(d(D,A+1,0,0,1),D.head.rotation.y=.22*Math.sin(A))}}}var ha={desk:{x:-1.56,z:5.86,yaw:-2.82,wait:17},bridge:{x:.29,z:9.13,yaw:1.26,wait:21},tea:{x:2.88,z:1.55,yaw:-2.93,wait:31}},_d=e=>Math.min(1,Math.max(0,e)),Ir=e=>{let t=_d(e);return t*t*(3-2*t)};function E0(e,t,i){let r=[ha[e]];for(let[n,s,o,l,h=ha[t].x,c=ha[t].z]of i){let u=r.at(-1);for(let d=1;d<=40;d++){let p=d/40,v=1-p,g=(_,b,O,E)=>v*v*v*_+3*v*v*p*b+3*v*p*p*O+p*p*p*E,m=r.at(-1),f=g(u.x,n,o,h),y=g(u.z,s,l,c);r.push({x:f,z:y,d:(m.d||0)+Math.hypot(f-m.x,y-m.z)})}}let a=r.at(-1).d;return{to:t,length:a,sample(n){let s=r.findIndex(c=>c.d>=n),o=r[s<0?r.length-1:s],l=r[s<0?r.length-2:s-1],h=_d((n-(l.d||0))/(o.d-(l.d||0)));return{x:l.x+(o.x-l.x)*h,z:l.z+(o.z-l.z)*h,yaw:Math.atan2(o.x-l.x,o.z-l.z)}}}}var H1=E0("desk","bridge",[[-.2,5.9,0,6.74,.03,7.53],[.04,8,.26,8.58]]),W1=E0("bridge","desk",[[.26,8.58,.04,8,.03,7.53],[0,6.74,-.2,5.9]]),X1=E0("bridge","tea",[[.2,8.43,0,7.34,.42,6.41],[.89,5.34,2.86,5.06,2.88,3.22],[2.89,2.61,2.88,2.02]]),j1=E0("tea","desk",[[2.88,2.41,2.84,3.67,1.94,4.56],[.98,5.52,-.14,5.86]]);function q1(){let e="desk",t=-10,i=null,r=0,a=0,n=0,s=ha.desk.yaw,o=0;return(l,h)=>{let c=Math.max(0,l-o);o=l,!i&&l-t>=ha[e].wait+a*7%9&&(i=e==="desk"?H1:e==="tea"?j1:h>=2?X1:W1,r=l);let u=0,d=ha[e],p=e==="tea"?1:0;if(i){let m=l-r,f=i.length/1.12+.48,y=Math.max(0,m-.85),_=Math.max(0,f-y);u=Math.min(1,y/.48,_/.48);let b=1.12*(y<.48?y*y/.96:_<.48?f-.48-_*_/.96:y-.24);d=i.sample(b),n+=c*6.5*u,p=e==="tea"?1-Ir(m/.7):i.to==="tea"?Ir(1-_/.58):0,y>=f&&(e=i.to,i=null,t=l,a++,d=ha[e])}let v=d.yaw+(i?0:.19*Math.sin(l*.52));s+=Math.atan2(Math.sin(v-s),Math.cos(v-s))*(1-Math.exp(-5*c));let g=.026+.09*Ir((2.28-d.z)/.52)+.194*Ir((1.91-d.z)/.36);return{...d,yaw:s,move:u,sit:p,height:g,footfall:n,stop:i?"walking":e,rest:l-t}}}var Y1=`# Exported by sculta-core 0.4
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
`,xd=`# Exported by sculta-core 0.4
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
`,yd=`# Exported by sculta-core 0.4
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
`,Md=`# Exported by sculta-core 0.4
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
`,bd=`# Exported by sculta-core 0.4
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
`;function Z1({T:e,env:t,world:i,shape:r,box:a,oval:n,cyl:s,soft:o,mesh:l,water:h,group:c,wood:u,oak:d,ivory:p,navy:v,dark:g,mint:m,red:f}){let y=500,_=()=>(y=y*16807%2147483647)/2147483647,b=new e.SphereGeometry(1,8,5),O=new e.IcosahedronGeometry(1,1),E=(I,j,q,K,ee,de=ee,Me=ee)=>r(t,b,I,j,q,K,ee,de,Me),C=(I,j,q,K)=>{let ee=new e.Vector3(...q).sub(new e.Vector3(...j));s(t,I,...j.map((de,Me)=>(de+q[Me])/2),K,ee.length).quaternion.setFromUnitVectors(new e.Vector3(0,1,0),ee.normalize())},V=(I,j,q,K,ee)=>{for(let de=0;de<5;de++){let Me=de*1.25664;E(ee,I+Math.sin(Me)*K,j,q+Math.cos(Me)*K,.7*K,.44*K,1.03*K).rotation.y=Me}E(16764514,I,j+.32*K,q,.5*K)},T=l(yd),S=l(Md),D=l(bd);function A(I,j){r(t,T,9077620,I,0,j,1,1,1),o(t,16767361,I,1.14,j,.4,.45,.4);for(let q of[-1,1])for(let K of[-1,1])a(t,7694679,I+q*.18,1.14,j+K*.18,.06,.48,.06);r(t,S,7564642,I,1.36,j,1,1,1);for(let q=0;q<4;q++)E(7574615,I+.22*Math.sin(q),.12,j+.24*Math.cos(q),.17,.105,.15)}A(-4.14,-2.68),A(4.1,-2.87),A(-3.86,6.31),A(3.86,6.31);for(let[I,j]of[[2.97,-3.87],[3.68,-4.25],[-3.17,-2.56]]){r(t,D,15907702,I,.01,j,1,1,1);for(let q of[.11,.375])s(t,6768695,I,q,j,.283+q*.15,.038);s(t,8771534,I,.428,j,.293,.014),o(t,16774617,I+.16,.53,j,.31,.08,.58)}for(let I of[-1,1])s(t,9345092,2.96,.67,-5.75+I*.24,.095,1.45);C(10792019,[3.65,1.49,-5.75],[1.78,1.27,-5.75],.18);for(let I=0;I<4;I++)C(5527079,[2.8+I*.077,1.387+I*.009,-5.75],[2.85+I*.077,1.393+I*.009,-5.75],.203);C(4739899,[1.78,1.27,-5.75],[1.75,1.265,-5.75],.13),C(10676968,[1.77,1.24,-5.75],[1.54,.39,-5.75],.083);for(let I=0;I<12;I++)E(14942202,1.54+_()*.32-.16,.417,-5.75+_()*.34-.17,.065,.035,.055);for(let I=0;I<140;I++){let j=_()*6.28,q=-.65+Math.sin(j)*3.67,K=-5.44+Math.cos(j)*2.75,ee=.065+_()*.17;if(r(t,O,[9670782,12235420,7573337][I%3],q,.09,K,ee,ee*.72,ee*.86),I%4===0){for(let de=-2;de<=2;de++)E(5407835,q+de*.055,.26,K,.06,.24,.054).rotation.z=-de*.46;I%8===0&&V(q,.45,K,.09,16757933)}}for(let I=0;I<64;I++){let j=3.52+_()*.7,q=-7.35+_()*2.1,K=.7+_()*1.94;E(6390608,j,K,q,.058,.046,.34).rotation.set(_()-.45,_()*5,0)}for(let I of[-1,1]){o(t,9122856,-2+I*.29,1.345,4.29,.61,.067,.74),o(t,16773572,-2+I*.28,1.395,4.29,.537,.055,.675).rotation.z=-I*.065;for(let j=0;j<5;j++)a(t,11504485,-2+I*.28,1.43,4.05+j*.101,.21+_()*.21,.007,.018)}C(6435362,[-1.31,1.34,4.64],[-1.16,1.34,4.05],.036);for(let I=0;I<3;I++)a(t,11243178,-3.51,1.39+I*.16,4.512,.044,.13,.015);r(t,l(xd),4353138,2.74,.78,-.22,1,1,1),s(t,p,2.74,1.17,-.22,.18,.05),n(t,12085814,2.74,1.23,-.22,.056),r(t,new e.TorusGeometry(.27,.034,8,22,Math.PI),g,2.74,1.02,-.22,1,1.13,1),C(4353138,[2.91,.9,-.22],[3.2,1.11,-.22],.085),s(t,p,2.17,.8,-.36,.26,.045);for(let I=0;I<3;I++)E([15764625,16765593,9090383][I],2.17+.126*Math.sin(2*I),.883,-.36+.125*Math.cos(I*2),.099);for(let I of[0,1.57,3.14,4.71]){let j=2.88+1.44*Math.cos(I),q=-.1+1.44*Math.sin(I);o(t,16043651,j,.205,q,.83,.034,.83);for(let K of[-1,1])for(let ee of[-1,1])E(16768125,j+K*.4,.19,q+ee*.4,.053)}for(let I=0;I<38;I++){let j=-9+I*.431,q=(I%3-1)*2.97;a(t,12879441,q,.006,j,.024,.005,.407);for(let K=0;K<9;K++)a(t,K%3?14588256:15907712,_()*8-4,.007,j+(_()-.5)*.35,.25+_()*1.14,.003,.009+_()*.01);for(let K of[-1,1])s(t,11036481,q+K*.1,.011,j,.023,.007)}for(let I of[-1,1]){for(let j=0;j<12;j++){let q=7.3+j*.29;a(t,10041132,I*1.3,.46,q,.063,.5,.06)}a(t,9450280,I*1.3,.22,8.7,.124,.095,3.66);for(let j of[7.1,8.7,10.3])s(t,g,I*1.3,.93,j,.14,.08),E(15115595,I*1.3,1.054,j,.105,.15,.105)}o(t,u,-3,.36,-.45,2.54,.64,.91);for(let I=0;I<12;I++)a(t,d,-4.15+I*.21,.37,.015,.177,.52,.05);for(let I=0;I<96;I++){let j=-4.16+_()*2.31,q=-.77+_()*.66,K=.69+_()*.38;E(I%2?4818781:8628817,j,K,q,.105,.21,.09).rotation.z=_()*1.4-.7,I%3===0&&V(j,K+.19,q,.084,[16742787,16771018,16760001,15178673][I%4])}let U={value:0};return h.onBeforeCompile=I=>{I.uniforms.uClock=U,I.vertexShader=`varying vec3 poolPoint;
`+I.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 poolPoint=position;`),I.fragmentShader=`varying vec3 poolPoint;uniform float uClock;
`+I.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec2 p=poolPoint.xz*vec2(15.,11.);
   float t=uClock*.8;
   float wave=sin(p.x+t+sin(p.y*.65+t))+cos(p.y-t*.65+sin(p.x*.61))+sin(dot(p,vec2(.76,.68))+t);
   float edge=smoothstep(.46,1.,length(poolPoint.xz));
   diffuseColor.rgb*=.87+.085*wave+.14*edge;
   diffuseColor.rgb+=vec3(.4,.96,.94)*(.135*pow(max(0.,1.-abs(wave)*.99),7.)+.11*edge);
  `)},I=>U.value=I}var Sd={};k1(Sd,{ACESFilmicToneMapping:()=>Zd,AddEquation:()=>Rr,AddOperation:()=>Xd,AdditiveAnimationBlendMode:()=>bh,AdditiveBlending:()=>Yl,AgXToneMapping:()=>Qd,AlphaFormat:()=>gh,AlwaysCompare:()=>dp,AlwaysDepth:()=>Go,AlwaysStencilFunc:()=>$l,AmbientLight:()=>Kf,AnimationAction:()=>c1,AnimationClip:()=>ys,AnimationLoader:()=>ay,AnimationMixer:()=>Uy,AnimationObjectGroup:()=>Iy,AnimationUtils:()=>ey,ArcCurve:()=>Kp,ArrayCamera:()=>Op,ArrowHelper:()=>iM,AttachedBindMode:()=>Ql,Audio:()=>l1,AudioAnalyser:()=>My,AudioContext:()=>ec,AudioListener:()=>_y,AudioLoader:()=>my,AxesHelper:()=>rM,BackSide:()=>ai,BasicDepthPacking:()=>rp,BasicShadowMap:()=>K1,BatchedMesh:()=>Zp,Bone:()=>Dh,BooleanKeyframeTrack:()=>Ta,Box2:()=>Gy,Box3:()=>ni,Box3Helper:()=>eM,BoxGeometry:()=>wa,BoxHelper:()=>Ky,BufferAttribute:()=>ft,BufferGeometry:()=>at,BufferGeometryLoader:()=>s1,ByteType:()=>ph,Cache:()=>cr,Camera:()=>B0,CameraHelper:()=>$y,CanvasTexture:()=>$p,CapsuleGeometry:()=>sf,CatmullRomCurve3:()=>ef,CineonToneMapping:()=>Yd,CircleGeometry:()=>lf,ClampToEdgeWrapping:()=>Ri,Clock:()=>o1,Color:()=>Pe,ColorKeyframeTrack:()=>Zh,ColorManagement:()=>st,CompressedArrayTexture:()=>Sx,CompressedCubeTexture:()=>wx,CompressedTexture:()=>V0,CompressedTextureLoader:()=>ny,ConeGeometry:()=>Wh,ConstantAlphaFactor:()=>Gd,ConstantColorFactor:()=>zd,Controls:()=>nM,CubeCamera:()=>Ap,CubeReflectionMapping:()=>mr,CubeRefractionMapping:()=>Ur,CubeTexture:()=>Ts,CubeTextureLoader:()=>sy,CubeUVReflectionMapping:()=>pn,CubicBezierCurve:()=>Bh,CubicBezierCurve3:()=>tf,CubicInterpolant:()=>qf,CullFaceBack:()=>ql,CullFaceFront:()=>Td,CullFaceFrontBack:()=>$1,CullFaceNone:()=>wd,Curve:()=>zi,CurvePath:()=>af,CustomBlending:()=>Ed,CustomToneMapping:()=>Jd,CylinderGeometry:()=>Rs,Cylindrical:()=>zy,Data3DTexture:()=>Th,DataArrayTexture:()=>O0,DataTexture:()=>Ji,DataTextureLoader:()=>oy,DataUtils:()=>pg,DecrementStencilOp:()=>pm,DecrementWrapStencilOp:()=>mm,DefaultLoadingManager:()=>Jf,DepthFormat:()=>ga,DepthStencilFormat:()=>Ma,DepthTexture:()=>Rh,DetachedBindMode:()=>Kd,DirectionalLight:()=>Kh,DirectionalLightHelper:()=>Qy,DiscreteInterpolant:()=>Yf,DodecahedronGeometry:()=>pf,DoubleSide:()=>qi,DstAlphaFactor:()=>Nd,DstColorFactor:()=>Fd,DynamicCopyUsage:()=>Lm,DynamicDrawUsage:()=>wm,DynamicReadUsage:()=>Am,EdgesGeometry:()=>mf,EllipseCurve:()=>G0,EqualCompare:()=>lp,EqualDepth:()=>Wo,EqualStencilFunc:()=>xm,EquirectangularReflectionMapping:()=>rs,EquirectangularRefractionMapping:()=>as,Euler:()=>Bi,EventDispatcher:()=>$i,ExtrudeGeometry:()=>yf,FileLoader:()=>vr,Float16BufferAttribute:()=>xg,Float32BufferAttribute:()=>Oe,FloatType:()=>di,Fog:()=>zp,FogExp2:()=>Bp,FramebufferTexture:()=>bx,FrontSide:()=>fr,Frustum:()=>Es,GLBufferAttribute:()=>By,GLSL1:()=>Pm,GLSL3:()=>Kl,GreaterCompare:()=>hp,GreaterDepth:()=>jo,GreaterEqualCompare:()=>up,GreaterEqualDepth:()=>Xo,GreaterEqualStencilFunc:()=>Sm,GreaterStencilFunc:()=>Mm,GridHelper:()=>Zy,Group:()=>pa,HalfFloatType:()=>fn,HemisphereLight:()=>Qh,HemisphereLightHelper:()=>Yy,IcosahedronGeometry:()=>w0,ImageBitmapLoader:()=>fy,ImageLoader:()=>Ms,ImageUtils:()=>vp,IncrementStencilOp:()=>dm,IncrementWrapStencilOp:()=>fm,InstancedBufferAttribute:()=>dn,InstancedBufferGeometry:()=>n1,InstancedInterleavedBuffer:()=>Fy,InstancedMesh:()=>Nh,Int16BufferAttribute:()=>vg,Int32BufferAttribute:()=>_g,Int8BufferAttribute:()=>fg,IntType:()=>R0,InterleavedBuffer:()=>z0,InterleavedBufferAttribute:()=>ds,Interpolant:()=>Ls,InterpolateDiscrete:()=>os,InterpolateLinear:()=>y0,InterpolateSmooth:()=>No,InvertStencilOp:()=>gm,KeepStencilOp:()=>sa,KeyframeTrack:()=>Vi,LOD:()=>Xp,LatheGeometry:()=>Hh,Layers:()=>F0,LessCompare:()=>op,LessDepth:()=>Ho,LessEqualCompare:()=>Sh,LessEqualDepth:()=>xa,LessEqualStencilFunc:()=>ym,LessStencilFunc:()=>_m,Light:()=>Or,LightProbe:()=>i1,Line:()=>Dr,Line3:()=>Hy,LineBasicMaterial:()=>si,LineCurve:()=>kh,LineCurve3:()=>rf,LineDashedMaterial:()=>Wf,LineLoop:()=>Jp,LineSegments:()=>Ki,LinearFilter:()=>kt,LinearInterpolant:()=>Yh,LinearMipMapLinearFilter:()=>rm,LinearMipMapNearestFilter:()=>im,LinearMipmapLinearFilter:()=>Yi,LinearMipmapNearestFilter:()=>Yn,LinearSRGBColorSpace:()=>Sa,LinearToneMapping:()=>jd,LinearTransfer:()=>ws,Loader:()=>fi,LoaderUtils:()=>lh,LoadingManager:()=>Jh,LoopOnce:()=>ep,LoopPingPong:()=>ip,LoopRepeat:()=>tp,LuminanceAlphaFormat:()=>xh,LuminanceFormat:()=>_h,MOUSE:()=>J1,Material:()=>Kt,MaterialLoader:()=>r1,MathUtils:()=>Zm,Matrix2:()=>Vy,Matrix3:()=>rt,Matrix4:()=>$e,MaxEquation:()=>Ld,Mesh:()=>Pt,MeshBasicMaterial:()=>Li,MeshDepthMaterial:()=>Lh,MeshDistanceMaterial:()=>Ih,MeshLambertMaterial:()=>Gf,MeshMatcapMaterial:()=>Hf,MeshNormalMaterial:()=>Vf,MeshPhongMaterial:()=>kf,MeshPhysicalMaterial:()=>Bf,MeshStandardMaterial:()=>ln,MeshToonMaterial:()=>zf,MinEquation:()=>Rd,MirroredRepeatWrapping:()=>ss,MixOperation:()=>Wd,MultiplyBlending:()=>Jl,MultiplyOperation:()=>bs,NearestFilter:()=>jt,NearestMipMapLinearFilter:()=>tm,NearestMipMapNearestFilter:()=>em,NearestMipmapLinearFilter:()=>rn,NearestMipmapNearestFilter:()=>dh,NeutralToneMapping:()=>$d,NeverCompare:()=>sp,NeverDepth:()=>Vo,NeverStencilFunc:()=>vm,NoBlending:()=>ur,NoColorSpace:()=>lr,NoToneMapping:()=>dr,NormalAnimationBlendMode:()=>N0,NormalBlending:()=>ma,NotEqualCompare:()=>cp,NotEqualDepth:()=>qo,NotEqualStencilFunc:()=>bm,NumberKeyframeTrack:()=>_s,Object3D:()=>dt,ObjectLoader:()=>dy,ObjectSpaceNormalMap:()=>np,OctahedronGeometry:()=>Xh,OneFactor:()=>Pd,OneMinusConstantAlphaFactor:()=>Hd,OneMinusConstantColorFactor:()=>Vd,OneMinusDstAlphaFactor:()=>Od,OneMinusDstColorFactor:()=>Bd,OneMinusSrcAlphaFactor:()=>zo,OneMinusSrcColorFactor:()=>Dd,OrthographicCamera:()=>Cs,PCFShadowMap:()=>ch,PCFSoftShadowMap:()=>uh,PMREMGenerator:()=>th,Path:()=>ps,PerspectiveCamera:()=>Xt,Plane:()=>Cr,PlaneGeometry:()=>As,PlaneHelper:()=>tM,PointLight:()=>$f,PointLightHelper:()=>jy,Points:()=>Qp,PointsMaterial:()=>Oh,PolarGridHelper:()=>Jy,PolyhedronGeometry:()=>vn,PositionalAudio:()=>yy,PropertyBinding:()=>vt,PropertyMixer:()=>h1,QuadraticBezierCurve:()=>zh,QuadraticBezierCurve3:()=>Vh,Quaternion:()=>pi,QuaternionKeyframeTrack:()=>Is,QuaternionLinearInterpolant:()=>Zf,RED_GREEN_RGTC2_Format:()=>_0,RED_RGTC1_Format:()=>Mh,REVISION:()=>A0,RGBADepthPacking:()=>ap,RGBAFormat:()=>ri,RGBAIntegerFormat:()=>D0,RGBA_ASTC_10x10_Format:()=>d0,RGBA_ASTC_10x5_Format:()=>h0,RGBA_ASTC_10x6_Format:()=>c0,RGBA_ASTC_10x8_Format:()=>u0,RGBA_ASTC_12x10_Format:()=>p0,RGBA_ASTC_12x12_Format:()=>f0,RGBA_ASTC_4x4_Format:()=>t0,RGBA_ASTC_5x4_Format:()=>i0,RGBA_ASTC_5x5_Format:()=>r0,RGBA_ASTC_6x5_Format:()=>a0,RGBA_ASTC_6x6_Format:()=>n0,RGBA_ASTC_8x5_Format:()=>s0,RGBA_ASTC_8x6_Format:()=>o0,RGBA_ASTC_8x8_Format:()=>l0,RGBA_BPTC_Format:()=>Kn,RGBA_ETC2_EAC_Format:()=>e0,RGBA_PVRTC_2BPPV1_Format:()=>Qo,RGBA_PVRTC_4BPPV1_Format:()=>Jo,RGBA_S3TC_DXT1_Format:()=>Jn,RGBA_S3TC_DXT3_Format:()=>Qn,RGBA_S3TC_DXT5_Format:()=>$n,RGBDepthPacking:()=>lm,RGBFormat:()=>vh,RGBIntegerFormat:()=>am,RGB_BPTC_SIGNED_Format:()=>m0,RGB_BPTC_UNSIGNED_Format:()=>g0,RGB_ETC1_Format:()=>$o,RGB_ETC2_Format:()=>Ko,RGB_PVRTC_2BPPV1_Format:()=>Zo,RGB_PVRTC_4BPPV1_Format:()=>Yo,RGB_S3TC_DXT1_Format:()=>Zn,RGDepthPacking:()=>hm,RGFormat:()=>yh,RGIntegerFormat:()=>U0,RawShaderMaterial:()=>Ff,Ray:()=>mn,Raycaster:()=>d1,RectAreaLight:()=>e1,RedFormat:()=>P0,RedIntegerFormat:()=>Ss,ReinhardToneMapping:()=>qd,RenderTarget:()=>xp,RepeatWrapping:()=>ns,ReplaceStencilOp:()=>um,ReverseSubtractEquation:()=>Cd,RingGeometry:()=>jh,SIGNED_RED_GREEN_RGTC2_Format:()=>x0,SIGNED_RED_RGTC1_Format:()=>v0,SRGBColorSpace:()=>ui,SRGBTransfer:()=>ut,Scene:()=>Ph,ShaderChunk:()=>it,ShaderLib:()=>Oi,ShaderMaterial:()=>ki,ShadowMaterial:()=>Of,Shape:()=>_a,ShapeGeometry:()=>Tf,ShapePath:()=>aM,ShapeUtils:()=>Pr,ShortType:()=>fh,Skeleton:()=>qp,SkeletonHelper:()=>Xy,SkinnedMesh:()=>jp,Source:()=>da,Sphere:()=>$t,SphereGeometry:()=>vs,Spherical:()=>ky,SphericalHarmonics3:()=>t1,SplineCurve:()=>Gh,SpotLight:()=>Qf,SpotLightHelper:()=>Wy,Sprite:()=>Wp,SpriteMaterial:()=>Uh,SrcAlphaFactor:()=>ko,SrcAlphaSaturateFactor:()=>kd,SrcColorFactor:()=>Ud,StaticCopyUsage:()=>Rm,StaticDrawUsage:()=>hs,StaticReadUsage:()=>Em,StereoCamera:()=>gy,StreamCopyUsage:()=>Im,StreamDrawUsage:()=>Tm,StreamReadUsage:()=>Cm,StringKeyframeTrack:()=>Ea,SubtractEquation:()=>Ad,SubtractiveBlending:()=>Zl,TOUCH:()=>Q1,TangentSpaceNormalMap:()=>Nr,TetrahedronGeometry:()=>Cf,Texture:()=>Wt,TextureLoader:()=>ly,TextureUtils:()=>ix,TorusGeometry:()=>T0,TorusKnotGeometry:()=>If,Triangle:()=>Lr,TriangleFanDrawMode:()=>om,TriangleStripDrawMode:()=>sm,TrianglesDrawMode:()=>nm,TubeGeometry:()=>Uf,UVMapping:()=>C0,Uint16BufferAttribute:()=>Eh,Uint32BufferAttribute:()=>Ah,Uint8BufferAttribute:()=>mg,Uint8ClampedBufferAttribute:()=>gg,Uniform:()=>Dy,UniformsGroup:()=>Oy,UniformsLib:()=>Ae,UniformsUtils:()=>Ep,UnsignedByteType:()=>Qi,UnsignedInt248Type:()=>ya,UnsignedInt5999Type:()=>mh,UnsignedIntType:()=>gr,UnsignedShort4444Type:()=>L0,UnsignedShort5551Type:()=>I0,UnsignedShortType:()=>hn,VSMShadowMap:()=>ji,Vector2:()=>me,Vector3:()=>N,Vector4:()=>lt,VectorKeyframeTrack:()=>xs,VideoTexture:()=>Mx,WebGL3DRenderTarget:()=>rg,WebGLArrayRenderTarget:()=>ig,WebGLCoordinateSystem:()=>Zi,WebGLCubeRenderTarget:()=>Cp,WebGLMultipleRenderTargets:()=>sM,WebGLRenderTarget:()=>Fi,WebGLRenderer:()=>Fp,WebGLUtils:()=>Np,WebGPUCoordinateSystem:()=>cs,WireframeGeometry:()=>Nf,WrapAroundEnding:()=>ls,ZeroCurvatureEnding:()=>ca,ZeroFactor:()=>Id,ZeroSlopeEnding:()=>ua,ZeroStencilOp:()=>cm,createCanvasElement:()=>gp});var A0="170",J1={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Q1={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},wd=0,ql=1,Td=2,$1=3,K1=0,ch=1,uh=2,ji=3,fr=0,ai=1,qi=2,ur=0,ma=1,Yl=2,Zl=3,Jl=4,Ed=5,Rr=100,Ad=101,Cd=102,Rd=103,Ld=104,Id=200,Pd=201,Ud=202,Dd=203,ko=204,zo=205,Nd=206,Od=207,Fd=208,Bd=209,kd=210,zd=211,Vd=212,Gd=213,Hd=214,Vo=0,Go=1,Ho=2,xa=3,Wo=4,Xo=5,jo=6,qo=7,bs=0,Wd=1,Xd=2,dr=0,jd=1,qd=2,Yd=3,Zd=4,Jd=5,Qd=6,$d=7,Ql="attached",Kd="detached",C0=300,mr=301,Ur=302,rs=303,as=304,pn=306,ns=1e3,Ri=1001,ss=1002,jt=1003,dh=1004,em=1004,rn=1005,tm=1005,kt=1006,Yn=1007,im=1007,Yi=1008,rm=1008,Qi=1009,ph=1010,fh=1011,hn=1012,R0=1013,gr=1014,di=1015,fn=1016,L0=1017,I0=1018,ya=1020,mh=35902,gh=1021,vh=1022,ri=1023,_h=1024,xh=1025,ga=1026,Ma=1027,P0=1028,Ss=1029,yh=1030,U0=1031,am=1032,D0=1033,Zn=33776,Jn=33777,Qn=33778,$n=33779,Yo=35840,Zo=35841,Jo=35842,Qo=35843,$o=36196,Ko=37492,e0=37496,t0=37808,i0=37809,r0=37810,a0=37811,n0=37812,s0=37813,o0=37814,l0=37815,h0=37816,c0=37817,u0=37818,d0=37819,p0=37820,f0=37821,Kn=36492,m0=36494,g0=36495,Mh=36283,v0=36284,_0=36285,x0=36286,ep=2200,tp=2201,ip=2202,os=2300,y0=2301,No=2302,ca=2400,ua=2401,ls=2402,N0=2500,bh=2501,nm=0,sm=1,om=2,rp=3200,ap=3201,lm=3202,hm=3203,Nr=0,np=1,lr="",ui="srgb",Sa="srgb-linear",ws="linear",ut="srgb",cm=0,sa=7680,um=7681,dm=7682,pm=7683,fm=34055,mm=34056,gm=5386,vm=512,_m=513,xm=514,ym=515,Mm=516,bm=517,Sm=518,$l=519,sp=512,op=513,lp=514,Sh=515,hp=516,cp=517,up=518,dp=519,hs=35044,wm=35048,Tm=35040,Em=35045,Am=35049,Cm=35041,Rm=35046,Lm=35050,Im=35042,Pm="100",Kl="300 es",Zi=2e3,cs=2001,$i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bc=1234567,va=Math.PI/180,cn=180/Math.PI;function bi(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Zt[e&255]+Zt[e>>8&255]+Zt[e>>16&255]+Zt[e>>24&255]+"-"+Zt[t&255]+Zt[t>>8&255]+"-"+Zt[t>>16&15|64]+Zt[t>>24&255]+"-"+Zt[i&63|128]+Zt[i>>8&255]+"-"+Zt[i>>16&255]+Zt[i>>24&255]+Zt[r&255]+Zt[r>>8&255]+Zt[r>>16&255]+Zt[r>>24&255]).toLowerCase()}function At(e,t,i){return Math.max(t,Math.min(i,e))}function wh(e,t){return(e%t+t)%t}function Um(e,t,i,r,a){return r+(e-t)*(a-r)/(i-t)}function Dm(e,t,i){return e!==t?(i-e)/(t-e):0}function es(e,t,i){return(1-i)*e+i*t}function Nm(e,t,i,r){return es(e,t,1-Math.exp(-i*r))}function Om(e,t=1){return t-Math.abs(wh(e,t*2)-t)}function Fm(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*(3-2*e))}function Bm(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*e*(e*(e*6-15)+10))}function km(e,t){return e+Math.floor(Math.random()*(t-e+1))}function zm(e,t){return e+Math.random()*(t-e)}function Vm(e){return e*(.5-Math.random())}function Gm(e){e!==void 0&&(Bc=e);let t=Bc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Hm(e){return e*va}function Wm(e){return e*cn}function Xm(e){return(e&e-1)===0&&e!==0}function jm(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function qm(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Ym(e,t,i,r,a){let n=Math.cos,s=Math.sin,o=n(i/2),l=s(i/2),h=n((t+r)/2),c=s((t+r)/2),u=n((t-r)/2),d=s((t-r)/2),p=n((r-t)/2),v=s((r-t)/2);switch(a){case"XYX":e.set(o*c,l*u,l*d,o*h);break;case"YZY":e.set(l*d,o*c,l*u,o*h);break;case"ZXZ":e.set(l*u,l*d,o*c,o*h);break;case"XZX":e.set(o*c,l*v,l*p,o*h);break;case"YXY":e.set(l*p,o*c,l*v,o*h);break;case"ZYZ":e.set(l*v,l*p,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function ii(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function et(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var Zm={DEG2RAD:va,RAD2DEG:cn,generateUUID:bi,clamp:At,euclideanModulo:wh,mapLinear:Um,inverseLerp:Dm,lerp:es,damp:Nm,pingpong:Om,smoothstep:Fm,smootherstep:Bm,randInt:km,randFloat:zm,randFloatSpread:Vm,seededRandom:Gm,degToRad:Hm,radToDeg:Wm,isPowerOfTwo:Xm,ceilPowerOfTwo:jm,floorPowerOfTwo:qm,setQuaternionFromProperEuler:Ym,normalize:et,denormalize:ii},me=class pp{constructor(t=0,i=0){pp.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(At(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),a=Math.sin(i),n=this.x-t.x,s=this.y-t.y;return this.x=n*r-s*a+t.x,this.y=n*a+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rt=class fp{constructor(t,i,r,a,n,s,o,l,h){fp.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h)}set(t,i,r,a,n,s,o,l,h){let c=this.elements;return c[0]=t,c[1]=a,c[2]=o,c[3]=i,c[4]=n,c[5]=l,c[6]=r,c[7]=s,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[3],l=r[6],h=r[1],c=r[4],u=r[7],d=r[2],p=r[5],v=r[8],g=a[0],m=a[3],f=a[6],y=a[1],_=a[4],b=a[7],O=a[2],E=a[5],C=a[8];return n[0]=s*g+o*y+l*O,n[3]=s*m+o*_+l*E,n[6]=s*f+o*b+l*C,n[1]=h*g+c*y+u*O,n[4]=h*m+c*_+u*E,n[7]=h*f+c*b+u*C,n[2]=d*g+p*y+v*O,n[5]=d*m+p*_+v*E,n[8]=d*f+p*b+v*C,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return i*s*c-i*o*h-r*n*c+r*o*l+a*n*h-a*s*l}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*s-o*h,d=o*l-c*n,p=h*n-s*l,v=i*u+r*d+a*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/v;return t[0]=u*g,t[1]=(a*h-c*r)*g,t[2]=(o*r-a*s)*g,t[3]=d*g,t[4]=(c*i-a*l)*g,t[5]=(a*n-o*i)*g,t[6]=p*g,t[7]=(r*l-h*i)*g,t[8]=(s*i-r*n)*g,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,n,s,o){let l=Math.cos(n),h=Math.sin(n);return this.set(r*l,r*h,-r*(l*s+h*o)+s+t,-a*h,a*l,-a*(-h*s+l*o)+o+i,0,0,1),this}scale(t,i){return this.premultiply(nl.makeScale(t,i)),this}rotate(t){return this.premultiply(nl.makeRotation(-t)),this}translate(t,i){return this.premultiply(nl.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},nl=new rt;function mp(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var Jm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function an(e,t){return new Jm[e](t)}function us(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function gp(){let e=us("canvas");return e.style.display="block",e}var kc={};function Xn(e){e in kc||(kc[e]=!0,console.warn(e))}function Qm(e,t,i){return new Promise(function(r,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}function $m(e){let t=e.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Km(e){let t=e.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var st={enabled:!0,workingColorSpace:Sa,spaces:{},convert:function(e,t,i){return this.enabled===!1||t===i||!t||!i||(this.spaces[t].transfer===ut&&(e.r=pr(e.r),e.g=pr(e.g),e.b=pr(e.b)),this.spaces[t].primaries!==this.spaces[i].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===ut&&(e.r=on(e.r),e.g=on(e.g),e.b=on(e.b))),e},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===lr?ws:this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,i){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}};function pr(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function on(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var zc=[.64,.33,.3,.6,.15,.06],Vc=[.2126,.7152,.0722],Gc=[.3127,.329],Hc=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wc=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);st.define({[Sa]:{primaries:zc,whitePoint:Gc,transfer:ws,toXYZ:Hc,fromXYZ:Wc,luminanceCoefficients:Vc,workingColorSpaceConfig:{unpackColorSpace:ui},outputColorSpaceConfig:{drawingBufferColorSpace:ui}},[ui]:{primaries:zc,whitePoint:Gc,transfer:ut,toXYZ:Hc,fromXYZ:Wc,luminanceCoefficients:Vc,outputColorSpaceConfig:{drawingBufferColorSpace:ui}}});var Oa,vp=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Oa===void 0&&(Oa=us("canvas")),Oa.width=e.width,Oa.height=e.height;let i=Oa.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Oa}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/webp")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=us("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=pr(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(pr(t[i]/255)*255):t[i]=pr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},eg=0,da=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=bi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(sl(r[n].image)):a.push(sl(r[n]))}else a=sl(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function sl(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?vp.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var tg=0,Wt=class Oo extends $i{constructor(t=Oo.DEFAULT_IMAGE,i=Oo.DEFAULT_MAPPING,r=Ri,a=Ri,n=kt,s=Yi,o=ri,l=Qi,h=Oo.DEFAULT_ANISOTROPY,c=lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=bi(),this.name="",this.source=new da(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==C0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ns:t.x=t.x-Math.floor(t.x);break;case Ri:t.x=t.x<0?0:1;break;case ss:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ns:t.y=t.y-Math.floor(t.y);break;case Ri:t.y=t.y<0?0:1;break;case ss:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=C0;Wt.DEFAULT_ANISOTROPY=1;var lt=class _p{constructor(t=0,i=0,r=0,a=1){_p.prototype.isVector4=!0,this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=this.w,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*a+s[12]*n,this.y=s[1]*i+s[5]*r+s[9]*a+s[13]*n,this.z=s[2]*i+s[6]*r+s[10]*a+s[14]*n,this.w=s[3]*i+s[7]*r+s[11]*a+s[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,a,n,s=t.elements,o=s[0],l=s[4],h=s[8],c=s[1],u=s[5],d=s[9],p=s[2],v=s[6],g=s[10];if(Math.abs(l-c)<.01&&Math.abs(h-p)<.01&&Math.abs(d-v)<.01){if(Math.abs(l+c)<.1&&Math.abs(h+p)<.1&&Math.abs(d+v)<.1&&Math.abs(o+u+g-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let f=(o+1)/2,y=(u+1)/2,_=(g+1)/2,b=(l+c)/4,O=(h+p)/4,E=(d+v)/4;return f>y&&f>_?f<.01?(r=0,a=.707106781,n=.707106781):(r=Math.sqrt(f),a=b/r,n=O/r):y>_?y<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(y),r=b/a,n=E/a):_<.01?(r=.707106781,a=.707106781,n=0):(n=Math.sqrt(_),r=O/n,a=E/n),this.set(r,a,n,i),this}let m=Math.sqrt((v-d)*(v-d)+(h-p)*(h-p)+(c-l)*(c-l));return Math.abs(m)<.001&&(m=1),this.x=(v-d)/m,this.y=(h-p)/m,this.z=(c-l)/m,this.w=Math.acos((o+u+g-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xp=class extends $i{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new Wt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=a.clone(),this.textures[s].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new da(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fi=class extends xp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},O0=class extends Wt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=jt,this.minFilter=jt,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ig=class extends Fi{constructor(e=1,t=1,i=1,r={}){super(e,t,r),this.isWebGLArrayRenderTarget=!0,this.depth=i,this.texture=new O0(null,e,t,i),this.texture.isRenderTargetTexture=!0}},Th=class extends Wt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=jt,this.minFilter=jt,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rg=class extends Fi{constructor(e=1,t=1,i=1,r={}){super(e,t,r),this.isWebGL3DRenderTarget=!0,this.depth=i,this.texture=new Th(null,e,t,i),this.texture.isRenderTargetTexture=!0}},pi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let o=i[r+0],l=i[r+1],h=i[r+2],c=i[r+3],u=a[n+0],d=a[n+1],p=a[n+2],v=a[n+3];if(s===0){e[t+0]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c;return}if(s===1){e[t+0]=u,e[t+1]=d,e[t+2]=p,e[t+3]=v;return}if(c!==v||o!==u||l!==d||h!==p){let g=1-s,m=o*u+l*d+h*p+c*v,f=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let b=Math.sqrt(y),O=Math.atan2(b,m*f);g=Math.sin(g*O)/b,s=Math.sin(s*O)/b}let _=s*f;if(o=o*g+u*_,l=l*g+d*_,h=h*g+p*_,c=c*g+v*_,g===1-s){let b=1/Math.sqrt(o*o+l*l+h*h+c*c);o*=b,l*=b,h*=b,c*=b}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],h=i[r+3],c=a[n],u=a[n+1],d=a[n+2],p=a[n+3];return e[t]=s*p+h*c+o*d-l*u,e[t+1]=o*p+h*u+l*c-s*d,e[t+2]=l*p+h*d+s*u-o*c,e[t+3]=h*p-s*c-o*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(i/2),h=s(r/2),c=s(a/2),u=o(i/2),d=o(r/2),p=o(a/2);switch(n){case"XYZ":this._x=u*h*c+l*d*p,this._y=l*d*c-u*h*p,this._z=l*h*p+u*d*c,this._w=l*h*c-u*d*p;break;case"YXZ":this._x=u*h*c+l*d*p,this._y=l*d*c-u*h*p,this._z=l*h*p-u*d*c,this._w=l*h*c+u*d*p;break;case"ZXY":this._x=u*h*c-l*d*p,this._y=l*d*c+u*h*p,this._z=l*h*p+u*d*c,this._w=l*h*c-u*d*p;break;case"ZYX":this._x=u*h*c-l*d*p,this._y=l*d*c+u*h*p,this._z=l*h*p-u*d*c,this._w=l*h*c+u*d*p;break;case"YZX":this._x=u*h*c+l*d*p,this._y=l*d*c+u*h*p,this._z=l*h*p-u*d*c,this._w=l*h*c-u*d*p;break;case"XZY":this._x=u*h*c-l*d*p,this._y=l*d*c-u*h*p,this._z=l*h*p+u*d*c,this._w=l*h*c+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],c=t[10],u=i+s+c;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-o)*d,this._y=(a-l)*d,this._z=(n-r)*d}else if(i>s&&i>c){let d=2*Math.sqrt(1+i-s-c);this._w=(h-o)/d,this._x=.25*d,this._y=(r+n)/d,this._z=(a+l)/d}else if(s>c){let d=2*Math.sqrt(1+s-i-c);this._w=(a-l)/d,this._x=(r+n)/d,this._y=.25*d,this._z=(o+h)/d}else{let d=2*Math.sqrt(1+c-i-s);this._w=(n-r)/d,this._x=(a+l)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,h=t._w;return this._x=i*h+n*s+r*l-a*o,this._y=r*h+n*o+a*s-i*l,this._z=a*h+n*l+i*o-r*s,this._w=n*h-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,n=this._w,s=n*e._w+i*e._x+r*e._y+a*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=n,this._x=i,this._y=r,this._z=a,this;let o=1-s*s;if(o<=Number.EPSILON){let d=1-t;return this._w=d*n+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*a+t*this._z,this.normalize(),this}let l=Math.sqrt(o),h=Math.atan2(l,s),c=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=n*c+this._w*u,this._x=i*c+this._x*u,this._y=r*c+this._y*u,this._z=a*c+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class yp{constructor(t=0,i=0,r=0){yp.prototype.isVector3=!0,this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Xc.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Xc.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[3]*r+n[6]*a,this.y=n[1]*i+n[4]*r+n[7]*a,this.z=n[2]*i+n[5]*r+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=t.elements,s=1/(n[3]*i+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*i+n[4]*r+n[8]*a+n[12])*s,this.y=(n[1]*i+n[5]*r+n[9]*a+n[13])*s,this.z=(n[2]*i+n[6]*r+n[10]*a+n[14])*s,this}applyQuaternion(t){let i=this.x,r=this.y,a=this.z,n=t.x,s=t.y,o=t.z,l=t.w,h=2*(s*a-o*r),c=2*(o*i-n*a),u=2*(n*r-s*i);return this.x=i+l*h+s*u-o*c,this.y=r+l*c+o*h-n*u,this.z=a+l*u+n*c-s*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[4]*r+n[8]*a,this.y=n[1]*i+n[5]*r+n[9]*a,this.z=n[2]*i+n[6]*r+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,a=t.y,n=t.z,s=i.x,o=i.y,l=i.z;return this.x=a*l-n*o,this.y=n*s-r*l,this.z=r*o-a*s,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return ol.copy(this).projectOnVector(t),this.sub(ol)}reflect(t){return this.sub(ol.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(At(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ol=new N,Xc=new pi,ni=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,Ui):Ui.fromBufferAttribute(a,n),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Hs.copy(i.boundingBox)),Hs.applyMatrix4(e.matrixWorld),this.union(Hs)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Pn),Ws.subVectors(this.max,Pn),Fa.subVectors(e.a,Pn),Ba.subVectors(e.b,Pn),ka.subVectors(e.c,Pn),Mr.subVectors(Ba,Fa),br.subVectors(ka,Ba),qr.subVectors(Fa,ka);let t=[0,-Mr.z,Mr.y,0,-br.z,br.y,0,-qr.z,qr.y,Mr.z,0,-Mr.x,br.z,0,-br.x,qr.z,0,-qr.x,-Mr.y,Mr.x,0,-br.y,br.x,0,-qr.y,qr.x,0];return!ll(t,Fa,Ba,ka,Ws)||(t=[1,0,0,0,1,0,0,0,1],!ll(t,Fa,Ba,ka,Ws))?!1:(Xs.crossVectors(Mr,br),t=[Xs.x,Xs.y,Xs.z],ll(t,Fa,Ba,ka,Ws))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ir[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ir[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ir[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ir[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ir[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ir[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ir[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ir[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ir),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ir=[new N,new N,new N,new N,new N,new N,new N,new N],Ui=new N,Hs=new ni,Fa=new N,Ba=new N,ka=new N,Mr=new N,br=new N,qr=new N,Pn=new N,Ws=new N,Xs=new N,Yr=new N;function ll(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){Yr.fromArray(e,n);let o=a.x*Math.abs(Yr.x)+a.y*Math.abs(Yr.y)+a.z*Math.abs(Yr.z),l=t.dot(Yr),h=i.dot(Yr),c=r.dot(Yr);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var ag=new ni,Un=new N,hl=new N,$t=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ag.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Un.subVectors(e,this.center);let t=Un.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Un,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Un.copy(e.center).add(hl)),this.expandByPoint(Un.copy(e.center).sub(hl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},rr=new N,cl=new N,js=new N,Sr=new N,ul=new N,qs=new N,dl=new N,mn=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rr.copy(this.origin).addScaledVector(this.direction,t),rr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){cl.copy(e).add(t).multiplyScalar(.5),js.copy(t).sub(e).normalize(),Sr.copy(this.origin).sub(cl);let a=e.distanceTo(t)*.5,n=-this.direction.dot(js),s=Sr.dot(this.direction),o=-Sr.dot(js),l=Sr.lengthSq(),h=Math.abs(1-n*n),c,u,d,p;if(h>0)if(c=n*o-s,u=n*s-o,p=a*h,c>=0)if(u>=-p)if(u<=p){let v=1/h;c*=v,u*=v,d=c*(c+n*u+2*s)+u*(n*c+u+2*o)+l}else u=a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;else u=-a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;else u<=-p?(c=Math.max(0,-(-n*a+s)),u=c>0?-a:Math.min(Math.max(-a,-o),a),d=-c*c+u*(u+2*o)+l):u<=p?(c=0,u=Math.min(Math.max(-a,-o),a),d=u*(u+2*o)+l):(c=Math.max(0,-(n*a+s)),u=c>0?a:Math.min(Math.max(-a,-o),a),d=-c*c+u*(u+2*o)+l);else u=n>0?-a:a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(cl).addScaledVector(js,u),d}intersectSphere(e,t){rr.subVectors(e.center,this.origin);let i=rr.dot(this.direction),r=rr.dot(rr)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,o,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),h>=0?(a=(e.min.y-u.y)*h,n=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,n=(e.min.y-u.y)*h),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),c>=0?(s=(e.min.z-u.z)*c,o=(e.max.z-u.z)*c):(s=(e.max.z-u.z)*c,o=(e.min.z-u.z)*c),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,rr)!==null}intersectTriangle(e,t,i,r,a){ul.subVectors(t,e),qs.subVectors(i,e),dl.crossVectors(ul,qs);let n=this.direction.dot(dl),s;if(n>0){if(r)return null;s=1}else if(n<0)s=-1,n=-n;else return null;Sr.subVectors(this.origin,e);let o=s*this.direction.dot(qs.crossVectors(Sr,qs));if(o<0)return null;let l=s*this.direction.dot(ul.cross(Sr));if(l<0||o+l>n)return null;let h=-s*Sr.dot(dl);return h<0?null:this.at(h/n,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$e=class eh{constructor(t,i,r,a,n,s,o,l,h,c,u,d,p,v,g,m){eh.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h,c,u,d,p,v,g,m)}set(t,i,r,a,n,s,o,l,h,c,u,d,p,v,g,m){let f=this.elements;return f[0]=t,f[4]=i,f[8]=r,f[12]=a,f[1]=n,f[5]=s,f[9]=o,f[13]=l,f[2]=h,f[6]=c,f[10]=u,f[14]=d,f[3]=p,f[7]=v,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new eh().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){let i=this.elements,r=t.elements,a=1/za.setFromMatrixColumn(t,0).length(),n=1/za.setFromMatrixColumn(t,1).length(),s=1/za.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),h=Math.sin(a),c=Math.cos(n),u=Math.sin(n);if(t.order==="XYZ"){let d=s*c,p=s*u,v=o*c,g=o*u;i[0]=l*c,i[4]=-l*u,i[8]=h,i[1]=p+v*h,i[5]=d-g*h,i[9]=-o*l,i[2]=g-d*h,i[6]=v+p*h,i[10]=s*l}else if(t.order==="YXZ"){let d=l*c,p=l*u,v=h*c,g=h*u;i[0]=d+g*o,i[4]=v*o-p,i[8]=s*h,i[1]=s*u,i[5]=s*c,i[9]=-o,i[2]=p*o-v,i[6]=g+d*o,i[10]=s*l}else if(t.order==="ZXY"){let d=l*c,p=l*u,v=h*c,g=h*u;i[0]=d-g*o,i[4]=-s*u,i[8]=v+p*o,i[1]=p+v*o,i[5]=s*c,i[9]=g-d*o,i[2]=-s*h,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let d=s*c,p=s*u,v=o*c,g=o*u;i[0]=l*c,i[4]=v*h-p,i[8]=d*h+g,i[1]=l*u,i[5]=g*h+d,i[9]=p*h-v,i[2]=-h,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let d=s*l,p=s*h,v=o*l,g=o*h;i[0]=l*c,i[4]=g-d*u,i[8]=v*u+p,i[1]=u,i[5]=s*c,i[9]=-o*c,i[2]=-h*c,i[6]=p*u+v,i[10]=d-g*u}else if(t.order==="XZY"){let d=s*l,p=s*h,v=o*l,g=o*h;i[0]=l*c,i[4]=-u,i[8]=h*c,i[1]=d*u+g,i[5]=s*c,i[9]=p*u-v,i[2]=v*u-p,i[6]=o*c,i[10]=g*u+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ng,t,sg)}lookAt(t,i,r){let a=this.elements;return yi.subVectors(t,i),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),wr.crossVectors(r,yi),wr.lengthSq()===0&&(Math.abs(r.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),wr.crossVectors(r,yi)),wr.normalize(),Ys.crossVectors(yi,wr),a[0]=wr.x,a[4]=Ys.x,a[8]=yi.x,a[1]=wr.y,a[5]=Ys.y,a[9]=yi.y,a[2]=wr.z,a[6]=Ys.z,a[10]=yi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],h=r[12],c=r[1],u=r[5],d=r[9],p=r[13],v=r[2],g=r[6],m=r[10],f=r[14],y=r[3],_=r[7],b=r[11],O=r[15],E=a[0],C=a[4],V=a[8],T=a[12],S=a[1],D=a[5],A=a[9],U=a[13],I=a[2],j=a[6],q=a[10],K=a[14],ee=a[3],de=a[7],Me=a[11],Ne=a[15];return n[0]=s*E+o*S+l*I+h*ee,n[4]=s*C+o*D+l*j+h*de,n[8]=s*V+o*A+l*q+h*Me,n[12]=s*T+o*U+l*K+h*Ne,n[1]=c*E+u*S+d*I+p*ee,n[5]=c*C+u*D+d*j+p*de,n[9]=c*V+u*A+d*q+p*Me,n[13]=c*T+u*U+d*K+p*Ne,n[2]=v*E+g*S+m*I+f*ee,n[6]=v*C+g*D+m*j+f*de,n[10]=v*V+g*A+m*q+f*Me,n[14]=v*T+g*U+m*K+f*Ne,n[3]=y*E+_*S+b*I+O*ee,n[7]=y*C+_*D+b*j+O*de,n[11]=y*V+_*A+b*q+O*Me,n[15]=y*T+_*U+b*K+O*Ne,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],p=t[14],v=t[3],g=t[7],m=t[11],f=t[15];return v*(+n*l*u-a*h*u-n*o*d+r*h*d+a*o*p-r*l*p)+g*(+i*l*p-i*h*d+n*s*d-a*s*p+a*h*c-n*l*c)+m*(+i*h*u-i*o*p-n*s*u+r*s*p+n*o*c-r*h*c)+f*(-a*o*c-i*l*u+i*o*d+a*s*u-r*s*d+r*l*c)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],p=t[11],v=t[12],g=t[13],m=t[14],f=t[15],y=u*m*h-g*d*h+g*l*p-o*m*p-u*l*f+o*d*f,_=v*d*h-c*m*h-v*l*p+s*m*p+c*l*f-s*d*f,b=c*g*h-v*u*h+v*o*p-s*g*p-c*o*f+s*u*f,O=v*u*l-c*g*l-v*o*d+s*g*d+c*o*m-s*u*m,E=i*y+r*_+a*b+n*O;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/E;return t[0]=y*C,t[1]=(g*d*n-u*m*n-g*a*p+r*m*p+u*a*f-r*d*f)*C,t[2]=(o*m*n-g*l*n+g*a*h-r*m*h-o*a*f+r*l*f)*C,t[3]=(u*l*n-o*d*n-u*a*h+r*d*h+o*a*p-r*l*p)*C,t[4]=_*C,t[5]=(c*m*n-v*d*n+v*a*p-i*m*p-c*a*f+i*d*f)*C,t[6]=(v*l*n-s*m*n-v*a*h+i*m*h+s*a*f-i*l*f)*C,t[7]=(s*d*n-c*l*n+c*a*h-i*d*h-s*a*p+i*l*p)*C,t[8]=b*C,t[9]=(v*u*n-c*g*n-v*r*p+i*g*p+c*r*f-i*u*f)*C,t[10]=(s*g*n-v*o*n+v*r*h-i*g*h-s*r*f+i*o*f)*C,t[11]=(c*o*n-s*u*n-c*r*h+i*u*h+s*r*p-i*o*p)*C,t[12]=O*C,t[13]=(c*g*a-v*u*a+v*r*d-i*g*d-c*r*m+i*u*m)*C,t[14]=(v*o*a-s*g*a-v*r*l+i*g*l+s*r*m-i*o*m)*C,t[15]=(s*u*a-c*o*a+c*r*l-i*u*l-s*r*d+i*o*d)*C,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,o=t.y,l=t.z,h=n*s,c=n*o;return this.set(h*s+r,h*o-a*l,h*l+a*o,0,h*o+a*l,c*o+r,c*l-a*s,0,h*l-a*o,c*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,h=n+n,c=s+s,u=o+o,d=n*h,p=n*c,v=n*u,g=s*c,m=s*u,f=o*u,y=l*h,_=l*c,b=l*u,O=r.x,E=r.y,C=r.z;return a[0]=(1-(g+f))*O,a[1]=(p+b)*O,a[2]=(v-_)*O,a[3]=0,a[4]=(p-b)*E,a[5]=(1-(d+f))*E,a[6]=(m+y)*E,a[7]=0,a[8]=(v+_)*C,a[9]=(m-y)*C,a[10]=(1-(d+g))*C,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements,n=za.set(a[0],a[1],a[2]).length(),s=za.set(a[4],a[5],a[6]).length(),o=za.set(a[8],a[9],a[10]).length();this.determinant()<0&&(n=-n),t.x=a[12],t.y=a[13],t.z=a[14],Di.copy(this);let l=1/n,h=1/s,c=1/o;return Di.elements[0]*=l,Di.elements[1]*=l,Di.elements[2]*=l,Di.elements[4]*=h,Di.elements[5]*=h,Di.elements[6]*=h,Di.elements[8]*=c,Di.elements[9]*=c,Di.elements[10]*=c,i.setFromRotationMatrix(Di),r.x=n,r.y=s,r.z=o,this}makePerspective(t,i,r,a,n,s,o=Zi){let l=this.elements,h=2*n/(i-t),c=2*n/(r-a),u=(i+t)/(i-t),d=(r+a)/(r-a),p,v;if(o===Zi)p=-(s+n)/(s-n),v=-2*s*n/(s-n);else if(o===cs)p=-s/(s-n),v=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,i,r,a,n,s,o=Zi){let l=this.elements,h=1/(i-t),c=1/(r-a),u=1/(s-n),d=(i+t)*h,p=(r+a)*c,v,g;if(o===Zi)v=(s+n)*u,g=-2*u;else if(o===cs)v=n*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},za=new N,Di=new $e,ng=new N(0,0,0),sg=new N(1,1,1),wr=new N,Ys=new N,yi=new N,jc=new $e,qc=new pi,Bi=class Mp{constructor(t=0,i=0,r=0,a=Mp.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],h=a[5],c=a[9],u=a[2],d=a[6],p=a[10];switch(i){case"XYZ":this._y=Math.asin(At(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-At(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,n),this._z=0);break;case"ZXY":this._x=Math.asin(At(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-At(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(At(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,n)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-At(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return jc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jc,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return qc.setFromEuler(this),this.setFromQuaternion(qc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bi.DEFAULT_ORDER="XYZ";var F0=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},og=0,Yc=new N,Va=new pi,ar=new $e,Zs=new N,Dn=new N,lg=new N,hg=new pi,Zc=new N(1,0,0),Jc=new N(0,1,0),Qc=new N(0,0,1),$c={type:"added"},cg={type:"removed"},Ga={type:"childadded",child:null},pl={type:"childremoved",child:null},dt=class Fo extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Fo.DEFAULT_UP.clone();let t=new N,i=new Bi,r=new pi,a=new N(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new $e},normalMatrix:{value:new rt}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=Fo.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Fo.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new F0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Va.setFromAxisAngle(t,i),this.quaternion.multiply(Va),this}rotateOnWorldAxis(t,i){return Va.setFromAxisAngle(t,i),this.quaternion.premultiply(Va),this}rotateX(t){return this.rotateOnAxis(Zc,t)}rotateY(t){return this.rotateOnAxis(Jc,t)}rotateZ(t){return this.rotateOnAxis(Qc,t)}translateOnAxis(t,i){return Yc.copy(t).applyQuaternion(this.quaternion),this.position.add(Yc.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Zc,t)}translateY(t){return this.translateOnAxis(Jc,t)}translateZ(t){return this.translateOnAxis(Qc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ar.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?Zs.copy(t):Zs.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),Dn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ar.lookAt(Dn,Zs,this.up):ar.lookAt(Zs,Dn,this.up),this.quaternion.setFromRotationMatrix(ar),a&&(ar.extractRotation(a.matrixWorld),Va.setFromRotationMatrix(ar),this.quaternion.premultiply(Va.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($c),Ga.child=t,this.dispatchEvent(Ga),Ga.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(cg),pl.child=t,this.dispatchEvent(pl),pl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ar.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ar.multiply(t.parent.matrixWorld)),t.applyMatrix4(ar),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($c),Ga.child=t,this.dispatchEvent(Ga),Ga.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dn,t,lg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dn,hg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].updateWorldMatrix(!1,!0)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];n(t.shapes,u)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),h=s(t.textures),c=s(t.images),u=s(t.shapes),d=s(t.skeletons),p=s(t.animations),v=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),h.length>0&&(r.textures=h),c.length>0&&(r.images=c),u.length>0&&(r.shapes=u),d.length>0&&(r.skeletons=d),p.length>0&&(r.animations=p),v.length>0&&(r.nodes=v)}return r.object=a,r;function s(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}};dt.DEFAULT_UP=new N(0,1,0);dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ni=new N,nr=new N,fl=new N,sr=new N,Ha=new N,Wa=new N,Kc=new N,ml=new N,gl=new N,vl=new N,_l=new lt,xl=new lt,yl=new lt,Lr=class en{constructor(t=new N,i=new N,r=new N){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),Ni.subVectors(t,i),a.cross(Ni);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){Ni.subVectors(a,i),nr.subVectors(r,i),fl.subVectors(t,i);let s=Ni.dot(Ni),o=Ni.dot(nr),l=Ni.dot(fl),h=nr.dot(nr),c=nr.dot(fl),u=s*h-o*o;if(u===0)return n.set(0,0,0),null;let d=1/u,p=(h*l-o*c)*d,v=(s*c-o*l)*d;return n.set(1-p-v,v,p)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,sr)===null?!1:sr.x>=0&&sr.y>=0&&sr.x+sr.y<=1}static getInterpolation(t,i,r,a,n,s,o,l){return this.getBarycoord(t,i,r,a,sr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,sr.x),l.addScaledVector(s,sr.y),l.addScaledVector(o,sr.z),l)}static getInterpolatedAttribute(t,i,r,a,n,s){return _l.setScalar(0),xl.setScalar(0),yl.setScalar(0),_l.fromBufferAttribute(t,i),xl.fromBufferAttribute(t,r),yl.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(_l,n.x),s.addScaledVector(xl,n.y),s.addScaledVector(yl,n.z),s}static isFrontFacing(t,i,r,a){return Ni.subVectors(r,i),nr.subVectors(t,i),Ni.cross(nr).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ni.subVectors(this.c,this.b),nr.subVectors(this.a,this.b),Ni.cross(nr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return en.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return en.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return en.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return en.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return en.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,o;Ha.subVectors(a,r),Wa.subVectors(n,r),ml.subVectors(t,r);let l=Ha.dot(ml),h=Wa.dot(ml);if(l<=0&&h<=0)return i.copy(r);gl.subVectors(t,a);let c=Ha.dot(gl),u=Wa.dot(gl);if(c>=0&&u<=c)return i.copy(a);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return s=l/(l-c),i.copy(r).addScaledVector(Ha,s);vl.subVectors(t,n);let p=Ha.dot(vl),v=Wa.dot(vl);if(v>=0&&p<=v)return i.copy(n);let g=p*h-l*v;if(g<=0&&h>=0&&v<=0)return o=h/(h-v),i.copy(r).addScaledVector(Wa,o);let m=c*v-p*u;if(m<=0&&u-c>=0&&p-v>=0)return Kc.subVectors(n,a),o=(u-c)/(u-c+(p-v)),i.copy(a).addScaledVector(Kc,o);let f=1/(m+g+d);return s=g*f,o=d*f,i.copy(r).addScaledVector(Ha,s).addScaledVector(Wa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tr={h:0,s:0,l:0},Js={h:0,s:0,l:0};function Ml(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var Pe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ui){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=st.workingColorSpace){if(e=wh(e,1),t=At(t,0,1),i=At(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=Ml(n,a,e+1/3),this.g=Ml(n,a,e),this.b=Ml(n,a,e-1/3)}return st.toWorkingColorSpace(this,r),this}setStyle(e,t=ui){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ui){let i=bp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}copyLinearToSRGB(e){return this.r=on(e.r),this.g=on(e.g),this.b=on(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ui){return st.fromWorkingColorSpace(Jt.copy(this),e),Math.round(At(Jt.r*255,0,255))*65536+Math.round(At(Jt.g*255,0,255))*256+Math.round(At(Jt.b*255,0,255))}getHexString(e=ui){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace(Jt.copy(this),t);let i=Jt.r,r=Jt.g,a=Jt.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,h=(s+n)/2;if(s===n)o=0,l=0;else{let c=n-s;switch(l=h<=.5?c/(n+s):c/(2-n-s),n){case i:o=(r-a)/c+(r<a?6:0);break;case r:o=(a-i)/c+2;break;case a:o=(i-r)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=ui){st.fromWorkingColorSpace(Jt.copy(this),e);let t=Jt.r,i=Jt.g,r=Jt.b;return e!==ui?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Tr),this.setHSL(Tr.h+e,Tr.s+t,Tr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Tr),e.getHSL(Js);let i=es(Tr.h,Js.h,t),r=es(Tr.s,Js.s,t),a=es(Tr.l,Js.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jt=new Pe;Pe.NAMES=bp;var ug=0,Kt=class extends $i{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=bi(),this.name="",this.blending=ma,this.side=fr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ko,this.blendDst=zo,this.blendEquation=Rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=xa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$l,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sa,this.stencilZFail=sa,this.stencilZPass=sa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ma&&(i.blending=this.blending),this.side!==fr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ko&&(i.blendSrc=this.blendSrc),this.blendDst!==zo&&(i.blendDst=this.blendDst),this.blendEquation!==Rr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==xa&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$l&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==sa&&(i.stencilFail=this.stencilFail),this.stencilZFail!==sa&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==sa&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Li=class extends Kt{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=bs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hr=dg();function dg(){let e=new ArrayBuffer(4),t=new Float32Array(e),i=new Uint32Array(e),r=new Uint32Array(512),a=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(r[l]=0,r[l|256]=32768,a[l]=24,a[l|256]=24):h<-14?(r[l]=1024>>-h-14,r[l|256]=1024>>-h-14|32768,a[l]=-h-1,a[l|256]=-h-1):h<=15?(r[l]=h+15<<10,r[l|256]=h+15<<10|32768,a[l]=13,a[l|256]=13):h<128?(r[l]=31744,r[l|256]=64512,a[l]=24,a[l|256]=24):(r[l]=31744,r[l|256]=64512,a[l]=13,a[l|256]=13)}let n=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,c=0;for(;(h&8388608)===0;)h<<=1,c-=8388608;h&=-8388609,c+=947912704,n[l]=h|c}for(let l=1024;l<2048;++l)n[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:i,baseTable:r,shiftTable:a,mantissaTable:n,exponentTable:s,offsetTable:o}}function ci(e){Math.abs(e)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),e=At(e,-65504,65504),hr.floatView[0]=e;let t=hr.uint32View[0],i=t>>23&511;return hr.baseTable[i]+((t&8388607)>>hr.shiftTable[i])}function jn(e){let t=e>>10;return hr.uint32View[0]=hr.mantissaTable[hr.offsetTable[t]+(e&1023)]+hr.exponentTable[t],hr.floatView[0]}var pg={toHalfFloat:ci,fromHalfFloat:jn},Dt=new N,Qs=new me,ft=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=hs,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Qs.fromBufferAttribute(this,t),Qs.applyMatrix3(e),this.setXY(t,Qs.x,Qs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ii(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=et(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ii(t,this.array)),t}setX(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ii(t,this.array)),t}setY(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ii(t,this.array)),t}setZ(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ii(t,this.array)),t}setW(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),i=et(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),i=et(i,this.array),r=et(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),i=et(i,this.array),r=et(r,this.array),a=et(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==hs&&(e.usage=this.usage),e}},fg=class extends ft{constructor(e,t,i){super(new Int8Array(e),t,i)}},mg=class extends ft{constructor(e,t,i){super(new Uint8Array(e),t,i)}},gg=class extends ft{constructor(e,t,i){super(new Uint8ClampedArray(e),t,i)}},vg=class extends ft{constructor(e,t,i){super(new Int16Array(e),t,i)}},Eh=class extends ft{constructor(e,t,i){super(new Uint16Array(e),t,i)}},_g=class extends ft{constructor(e,t,i){super(new Int32Array(e),t,i)}},Ah=class extends ft{constructor(e,t,i){super(new Uint32Array(e),t,i)}},xg=class extends ft{constructor(e,t,i){super(new Uint16Array(e),t,i),this.isFloat16BufferAttribute=!0}getX(e){let t=jn(this.array[e*this.itemSize]);return this.normalized&&(t=ii(t,this.array)),t}setX(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize]=ci(t),this}getY(e){let t=jn(this.array[e*this.itemSize+1]);return this.normalized&&(t=ii(t,this.array)),t}setY(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+1]=ci(t),this}getZ(e){let t=jn(this.array[e*this.itemSize+2]);return this.normalized&&(t=ii(t,this.array)),t}setZ(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+2]=ci(t),this}getW(e){let t=jn(this.array[e*this.itemSize+3]);return this.normalized&&(t=ii(t,this.array)),t}setW(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+3]=ci(t),this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),i=et(i,this.array)),this.array[e+0]=ci(t),this.array[e+1]=ci(i),this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),i=et(i,this.array),r=et(r,this.array)),this.array[e+0]=ci(t),this.array[e+1]=ci(i),this.array[e+2]=ci(r),this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),i=et(i,this.array),r=et(r,this.array),a=et(a,this.array)),this.array[e+0]=ci(t),this.array[e+1]=ci(i),this.array[e+2]=ci(r),this.array[e+3]=ci(a),this}},Oe=class extends ft{constructor(e,t,i){super(new Float32Array(e),t,i)}},yg=0,Ai=new $e,bl=new dt,Xa=new N,Mi=new ni,Nn=new ni,Ht=new N,at=class Sp extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mp(t)?Ah:Eh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new rt().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ai.makeRotationFromQuaternion(t),this.applyMatrix4(Ai),this}rotateX(t){return Ai.makeRotationX(t),this.applyMatrix4(Ai),this}rotateY(t){return Ai.makeRotationY(t),this.applyMatrix4(Ai),this}rotateZ(t){return Ai.makeRotationZ(t),this.applyMatrix4(Ai),this}translate(t,i,r){return Ai.makeTranslation(t,i,r),this.applyMatrix4(Ai),this}scale(t,i,r){return Ai.makeScale(t,i,r),this.applyMatrix4(Ai),this}lookAt(t){return bl.lookAt(t),bl.updateMatrix(),this.applyMatrix4(bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xa).negate(),this.translate(Xa.x,Xa.y,Xa.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Oe(r,3))}else{for(let r=0,a=i.count;r<a;r++){let n=t[r];i.setXYZ(r,n.x,n.y,n.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];Mi.setFromBufferAttribute(n),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,Mi.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,Mi.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(Mi.min),this.boundingBox.expandByPoint(Mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $t);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let r=this.boundingSphere.center;if(Mi.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];Nn.setFromBufferAttribute(o),this.morphTargetsRelative?(Ht.addVectors(Mi.min,Nn.min),Mi.expandByPoint(Ht),Ht.addVectors(Mi.max,Nn.max),Mi.expandByPoint(Ht)):(Mi.expandByPoint(Nn.min),Mi.expandByPoint(Nn.max))}Mi.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)Ht.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(Ht));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Ht.fromBufferAttribute(o,h),l&&(Xa.fromBufferAttribute(t,h),Ht.add(Xa)),a=Math.max(a,r.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ft(new Float32Array(4*r.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let V=0;V<r.count;V++)o[V]=new N,l[V]=new N;let h=new N,c=new N,u=new N,d=new me,p=new me,v=new me,g=new N,m=new N;function f(V,T,S){h.fromBufferAttribute(r,V),c.fromBufferAttribute(r,T),u.fromBufferAttribute(r,S),d.fromBufferAttribute(n,V),p.fromBufferAttribute(n,T),v.fromBufferAttribute(n,S),c.sub(h),u.sub(h),p.sub(d),v.sub(d);let D=1/(p.x*v.y-v.x*p.y);isFinite(D)&&(g.copy(c).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(D),m.copy(u).multiplyScalar(p.x).addScaledVector(c,-v.x).multiplyScalar(D),o[V].add(g),o[T].add(g),o[S].add(g),l[V].add(m),l[T].add(m),l[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let V=0,T=y.length;V<T;++V){let S=y[V],D=S.start,A=S.count;for(let U=D,I=D+A;U<I;U+=3)f(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let _=new N,b=new N,O=new N,E=new N;function C(V){O.fromBufferAttribute(a,V),E.copy(O);let T=o[V];_.copy(T),_.sub(O.multiplyScalar(O.dot(T))).normalize(),b.crossVectors(E,T);let S=b.dot(l[V])<0?-1:1;s.setXYZW(V,_.x,_.y,_.z,S)}for(let V=0,T=y.length;V<T;++V){let S=y[V],D=S.start,A=S.count;for(let U=D,I=D+A;U<I;U+=3)C(t.getX(U+0)),C(t.getX(U+1)),C(t.getX(U+2))}}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new ft(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let d=0,p=r.count;d<p;d++)r.setXYZ(d,0,0,0);let a=new N,n=new N,s=new N,o=new N,l=new N,h=new N,c=new N,u=new N;if(t)for(let d=0,p=t.count;d<p;d+=3){let v=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);a.fromBufferAttribute(i,v),n.fromBufferAttribute(i,g),s.fromBufferAttribute(i,m),c.subVectors(s,n),u.subVectors(a,n),c.cross(u),o.fromBufferAttribute(r,v),l.fromBufferAttribute(r,g),h.fromBufferAttribute(r,m),o.add(c),l.add(c),h.add(c),r.setXYZ(v,o.x,o.y,o.z),r.setXYZ(g,l.x,l.y,l.z),r.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,p=i.count;d<p;d+=3)a.fromBufferAttribute(i,d+0),n.fromBufferAttribute(i,d+1),s.fromBufferAttribute(i,d+2),c.subVectors(s,n),u.subVectors(a,n),c.cross(u),r.setXYZ(d+0,c.x,c.y,c.z),r.setXYZ(d+1,c.x,c.y,c.z),r.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)Ht.fromBufferAttribute(t,i),Ht.normalize(),t.setXYZ(i,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c),p=0,v=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?p=l[g]*o.data.stride+o.offset:p=l[g]*c;for(let f=0;f<c;f++)d[v++]=h[p++]}return new ft(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new Sp,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],h=t(l,r);i.setAttribute(o,h)}let n=this.morphAttributes;for(let o in n){let l=[],h=n[o];for(let c=0,u=h.length;c<u;c++){let d=h[c],p=t(d,r);l.push(p)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let h=s[o];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let h=r[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let p=h[u];c.push(p.toJSON(t.data))}c.length>0&&(a[l]=c,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone(i));let a=t.attributes;for(let h in a){let c=a[h];this.setAttribute(h,c.clone(i))}let n=t.morphAttributes;for(let h in n){let c=[],u=n[h];for(let d=0,p=u.length;d<p;d++)c.push(u[d].clone(i));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,c=s.length;h<c;h++){let u=s[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},eu=new $e,Zr=new mn,$s=new $t,tu=new N,Ks=new N,eo=new N,to=new N,Sl=new N,io=new N,iu=new N,ro=new N,Pt=class extends dt{constructor(e=new at,t=new Li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,n=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let s=this.morphTargetInfluences;if(a&&s){io.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let h=s[o],c=a[o];h!==0&&(Sl.fromBufferAttribute(c,e),n?io.addScaledVector(Sl,h):io.addScaledVector(Sl.sub(t),h))}t.add(io)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$s.copy(i.boundingSphere),$s.applyMatrix4(a),Zr.copy(e.ray).recast(e.near),!($s.containsPoint(Zr.origin)===!1&&(Zr.intersectSphere($s,tu)===null||Zr.origin.distanceToSquared(tu)>(e.far-e.near)**2))&&(eu.copy(a).invert(),Zr.copy(e.ray).applyMatrix4(eu),!(i.boundingBox!==null&&Zr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Zr)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,c=a.attributes.normal,u=a.groups,d=a.drawRange;if(s!==null)if(Array.isArray(n))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=n[g.materialIndex],f=Math.max(g.start,d.start),y=Math.min(s.count,Math.min(g.start+g.count,d.start+d.count));for(let _=f,b=y;_<b;_+=3){let O=s.getX(_),E=s.getX(_+1),C=s.getX(_+2);r=ao(this,m,e,i,l,h,c,O,E,C),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),v=Math.min(s.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let f=s.getX(g),y=s.getX(g+1),_=s.getX(g+2);r=ao(this,n,e,i,l,h,c,f,y,_),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=n[g.materialIndex],f=Math.max(g.start,d.start),y=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let _=f,b=y;_<b;_+=3){let O=_,E=_+1,C=_+2;r=ao(this,m,e,i,l,h,c,O,E,C),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let f=g,y=g+1,_=g+2;r=ao(this,n,e,i,l,h,c,f,y,_),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function Mg(e,t,i,r,a,n,s,o){let l;if(t.side===ai?l=r.intersectTriangle(s,n,a,!0,o):l=r.intersectTriangle(a,n,s,t.side===fr,o),l===null)return null;ro.copy(o),ro.applyMatrix4(e.matrixWorld);let h=i.ray.origin.distanceTo(ro);return h<i.near||h>i.far?null:{distance:h,point:ro.clone(),object:e}}function ao(e,t,i,r,a,n,s,o,l,h){e.getVertexPosition(o,Ks),e.getVertexPosition(l,eo),e.getVertexPosition(h,to);let c=Mg(e,t,i,r,Ks,eo,to,iu);if(c){let u=new N;Lr.getBarycoord(iu,Ks,eo,to,u),a&&(c.uv=Lr.getInterpolatedAttribute(a,o,l,h,u,new me)),n&&(c.uv1=Lr.getInterpolatedAttribute(n,o,l,h,u,new me)),s&&(c.normal=Lr.getInterpolatedAttribute(s,o,l,h,u,new N),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new N,materialIndex:0};Lr.getNormal(Ks,eo,to,d.normal),c.face=d,c.barycoord=u}return c}var wa=class wp extends at{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],h=[],c=[],u=[],d=0,p=0;v("z","y","x",-1,-1,r,i,t,s,n,0),v("z","y","x",1,-1,r,i,-t,s,n,1),v("x","z","y",1,1,t,r,i,a,s,2),v("x","z","y",1,-1,t,r,-i,a,s,3),v("x","y","z",1,-1,t,i,r,a,n,4),v("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new Oe(h,3)),this.setAttribute("normal",new Oe(c,3)),this.setAttribute("uv",new Oe(u,2));function v(g,m,f,y,_,b,O,E,C,V,T){let S=b/C,D=O/V,A=b/2,U=O/2,I=E/2,j=C+1,q=V+1,K=0,ee=0,de=new N;for(let Me=0;Me<q;Me++){let Ne=Me*D-U;for(let je=0;je<j;je++){let ae=je*S-A;de[g]=ae*y,de[m]=Ne*_,de[f]=I,h.push(de.x,de.y,de.z),de[g]=0,de[m]=0,de[f]=E>0?1:-1,c.push(de.x,de.y,de.z),u.push(je/C),u.push(1-Me/V),K+=1}}for(let Me=0;Me<V;Me++)for(let Ne=0;Ne<C;Ne++){let je=d+Ne+j*Me,ae=d+Ne+j*(Me+1),oe=d+(Ne+1)+j*(Me+1),De=d+(Ne+1)+j*Me;l.push(je,ae,De),l.push(ae,oe,De),ee+=6}o.addGroup(p,ee,T),p+=ee,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wp(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function un(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone():Array.isArray(a)?t[i][r]=a.slice():t[i][r]=a}}return t}function ti(e){let t={};for(let i=0;i<e.length;i++){let r=un(e[i]);for(let a in r)t[a]=r[a]}return t}function bg(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function Tp(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:st.workingColorSpace}var Ep={clone:un,merge:ti},Sg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ki=class extends Kt{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sg,this.fragmentShader=wg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=un(e.uniforms),this.uniformsGroups=bg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},B0=class extends dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=Zi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Er=new N,ru=new me,au=new me,Xt=class extends B0{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(va*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cn*2*Math.atan(Math.tan(va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Er.x,Er.y).multiplyScalar(-e/Er.z),Er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Er.x,Er.y).multiplyScalar(-e/Er.z)}getViewSize(e,t){return this.getViewBounds(e,ru,au),t.subVectors(au,ru)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(va*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,t-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ja=-90,qa=1,Ap=class extends dt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Xt(ja,qa,e,t);r.layers=this.layers,this.add(r);let a=new Xt(ja,qa,e,t);a.layers=this.layers,this.add(a);let n=new Xt(ja,qa,e,t);n.layers=this.layers,this.add(n);let s=new Xt(ja,qa,e,t);s.layers=this.layers,this.add(s);let o=new Xt(ja,qa,e,t);o.layers=this.layers,this.add(o);let l=new Xt(ja,qa,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===Zi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===cs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,h]=this.children,c=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,n),e.setRenderTarget(i,2,r),e.render(t,s),e.setRenderTarget(i,3,r),e.render(t,o),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(c,u,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Ts=class extends Wt{constructor(e,t,i,r,a,n,s,o,l,h){e=e!==void 0?e:[],t=t!==void 0?t:mr,super(e,t,i,r,a,n,s,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cp=class extends Fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ts(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:kt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new wa(5,5,5),a=new ki({name:"CubemapFromEquirect",uniforms:un(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ai,blending:ur});a.uniforms.tEquirect.value=t;let n=new Pt(r,a),s=t.minFilter;return t.minFilter===Yi&&(t.minFilter=kt),new Ap(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},wl=new N,Tg=new N,Eg=new rt,Cr=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=wl.subVectors(i,t).cross(Tg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(wl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Eg.getNormalMatrix(e),r=this.coplanarPoint(wl).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Jr=new $t,no=new N,Es=class{constructor(e=new Cr,t=new Cr,i=new Cr,r=new Cr,a=new Cr,n=new Cr){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Zi){let i=this.planes,r=e.elements,a=r[0],n=r[1],s=r[2],o=r[3],l=r[4],h=r[5],c=r[6],u=r[7],d=r[8],p=r[9],v=r[10],g=r[11],m=r[12],f=r[13],y=r[14],_=r[15];if(i[0].setComponents(o-a,u-l,g-d,_-m).normalize(),i[1].setComponents(o+a,u+l,g+d,_+m).normalize(),i[2].setComponents(o+n,u+h,g+p,_+f).normalize(),i[3].setComponents(o-n,u-h,g-p,_-f).normalize(),i[4].setComponents(o-s,u-c,g-v,_-y).normalize(),t===Zi)i[5].setComponents(o+s,u+c,g+v,_+y).normalize();else if(t===cs)i[5].setComponents(s,c,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Jr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Jr)}intersectsSprite(e){return Jr.center.set(0,0,0),Jr.radius=.7071067811865476,Jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Jr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(no.x=r.normal.x>0?e.max.x:e.min.x,no.y=r.normal.y>0?e.max.y:e.min.y,no.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(no)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Rp(){let e=null,t=!1,i=null,r=null;function a(n,s){i(n,s),r=e.requestAnimationFrame(a)}return{start:function(){t!==!0&&i!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function Ag(e){let t=new WeakMap;function i(o,l){let h=o.array,c=o.usage,u=h.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,h,c),o.onUploadCallback();let p;if(h instanceof Float32Array)p=e.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=e.SHORT;else if(h instanceof Uint32Array)p=e.UNSIGNED_INT;else if(h instanceof Int32Array)p=e.INT;else if(h instanceof Int8Array)p=e.BYTE;else if(h instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function r(o,l,h){let c=l.array,u=l.updateRanges;if(e.bindBuffer(h,o),u.length===0)e.bufferSubData(h,0,c);else{u.sort((p,v)=>p.start-v.start);let d=0;for(let p=1;p<u.length;p++){let v=u[d],g=u[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,v=u.length;p<v;p++){let g=u[p];e.bufferSubData(h,g.start*c.BYTES_PER_ELEMENT,c,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,i(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,o,l),h.version=o.version}}return{get:a,remove:n,update:s}}var As=class Lp extends at{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,o=Math.floor(r),l=Math.floor(a),h=o+1,c=l+1,u=t/o,d=i/l,p=[],v=[],g=[],m=[];for(let f=0;f<c;f++){let y=f*d-s;for(let _=0;_<h;_++){let b=_*u-n;v.push(b,-y,0),g.push(0,0,1),m.push(_/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<o;y++){let _=y+h*f,b=y+h*(f+1),O=y+1+h*(f+1),E=y+1+h*f;p.push(_,b,E),p.push(b,O,E)}this.setIndex(p),this.setAttribute("position",new Oe(v,3)),this.setAttribute("normal",new Oe(g,3)),this.setAttribute("uv",new Oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lp(t.width,t.height,t.widthSegments,t.heightSegments)}},Cg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rg=`#ifdef USE_ALPHAHASH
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
#endif`,Lg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ig=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ug=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dg=`#ifdef USE_AOMAP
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
#endif`,Ng=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Og=`#ifdef USE_BATCHING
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
#endif`,Fg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vg=`#ifdef USE_IRIDESCENCE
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
#endif`,Gg=`#ifdef USE_BUMPMAP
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
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Jg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qg=`#define PI 3.141592653589793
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
} // validated`,$g=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Kg=`vec3 transformedNormal = objectNormal;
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
#endif`,ev=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,iv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,av="gl_FragColor = linearToOutputTexel( gl_FragColor );",nv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sv=`#ifdef USE_ENVMAP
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
#endif`,ov=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lv=`#ifdef USE_ENVMAP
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
#endif`,hv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cv=`#ifdef USE_ENVMAP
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
#endif`,uv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mv=`#ifdef USE_GRADIENTMAP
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
}`,gv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_v=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xv=`uniform bool receiveShadow;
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
#endif`,yv=`#ifdef USE_ENVMAP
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
#endif`,Mv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tv=`PhysicalMaterial material;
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
#endif`,Ev=`struct PhysicalMaterial {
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
}`,Av=`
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
#endif`,Cv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Iv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ov=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fv=`#if defined( USE_POINTS_UV )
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
#endif`,Bv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hv=`#ifdef USE_MORPHTARGETS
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
#endif`,Wv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jv=`#ifdef USE_NORMALMAP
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
#endif`,Qv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$v=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,e2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,t2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,o2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,l2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,d2=`float getShadowMask() {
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
}`,p2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f2=`#ifdef USE_SKINNING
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
#endif`,m2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,g2=`#ifdef USE_SKINNING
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
#endif`,v2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,x2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,M2=`#ifdef USE_TRANSMISSION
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
#endif`,b2=`#ifdef USE_TRANSMISSION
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
#endif`,S2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,A2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,C2=`uniform sampler2D t2D;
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
}`,R2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,I2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U2=`#include <common>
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
}`,D2=`#if DEPTH_PACKING == 3200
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
}`,N2=`#define DISTANCE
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
}`,O2=`#define DISTANCE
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
}`,F2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,B2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k2=`uniform float scale;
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
}`,z2=`uniform vec3 diffuse;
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
}`,V2=`#include <common>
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
}`,G2=`uniform vec3 diffuse;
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
}`,H2=`#define LAMBERT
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
}`,W2=`#define LAMBERT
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
}`,X2=`#define MATCAP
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
}`,j2=`#define MATCAP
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
}`,q2=`#define NORMAL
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
}`,Y2=`#define NORMAL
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
}`,Z2=`#define PHONG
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
}`,J2=`#define PHONG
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
}`,Q2=`#define STANDARD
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
}`,$2=`#define STANDARD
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
}`,K2=`#define TOON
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
}`,e_=`#define TOON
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
}`,t_=`uniform float size;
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
}`,i_=`uniform vec3 diffuse;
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
}`,r_=`#include <common>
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
}`,a_=`uniform vec3 color;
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
}`,n_=`uniform float rotation;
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
}`,s_=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:Cg,alphahash_pars_fragment:Rg,alphamap_fragment:Lg,alphamap_pars_fragment:Ig,alphatest_fragment:Pg,alphatest_pars_fragment:Ug,aomap_fragment:Dg,aomap_pars_fragment:Ng,batching_pars_vertex:Og,batching_vertex:Fg,begin_vertex:Bg,beginnormal_vertex:kg,bsdfs:zg,iridescence_fragment:Vg,bumpmap_pars_fragment:Gg,clipping_planes_fragment:Hg,clipping_planes_pars_fragment:Wg,clipping_planes_pars_vertex:Xg,clipping_planes_vertex:jg,color_fragment:qg,color_pars_fragment:Yg,color_pars_vertex:Zg,color_vertex:Jg,common:Qg,cube_uv_reflection_fragment:$g,defaultnormal_vertex:Kg,displacementmap_pars_vertex:ev,displacementmap_vertex:tv,emissivemap_fragment:iv,emissivemap_pars_fragment:rv,colorspace_fragment:av,colorspace_pars_fragment:nv,envmap_fragment:sv,envmap_common_pars_fragment:ov,envmap_pars_fragment:lv,envmap_pars_vertex:hv,envmap_physical_pars_fragment:yv,envmap_vertex:cv,fog_vertex:uv,fog_pars_vertex:dv,fog_fragment:pv,fog_pars_fragment:fv,gradientmap_pars_fragment:mv,lightmap_pars_fragment:gv,lights_lambert_fragment:vv,lights_lambert_pars_fragment:_v,lights_pars_begin:xv,lights_toon_fragment:Mv,lights_toon_pars_fragment:bv,lights_phong_fragment:Sv,lights_phong_pars_fragment:wv,lights_physical_fragment:Tv,lights_physical_pars_fragment:Ev,lights_fragment_begin:Av,lights_fragment_maps:Cv,lights_fragment_end:Rv,logdepthbuf_fragment:Lv,logdepthbuf_pars_fragment:Iv,logdepthbuf_pars_vertex:Pv,logdepthbuf_vertex:Uv,map_fragment:Dv,map_pars_fragment:Nv,map_particle_fragment:Ov,map_particle_pars_fragment:Fv,metalnessmap_fragment:Bv,metalnessmap_pars_fragment:kv,morphinstance_vertex:zv,morphcolor_vertex:Vv,morphnormal_vertex:Gv,morphtarget_pars_vertex:Hv,morphtarget_vertex:Wv,normal_fragment_begin:Xv,normal_fragment_maps:jv,normal_pars_fragment:qv,normal_pars_vertex:Yv,normal_vertex:Zv,normalmap_pars_fragment:Jv,clearcoat_normal_fragment_begin:Qv,clearcoat_normal_fragment_maps:$v,clearcoat_pars_fragment:Kv,iridescence_pars_fragment:e2,opaque_fragment:t2,packing:i2,premultiplied_alpha_fragment:r2,project_vertex:a2,dithering_fragment:n2,dithering_pars_fragment:s2,roughnessmap_fragment:o2,roughnessmap_pars_fragment:l2,shadowmap_pars_fragment:h2,shadowmap_pars_vertex:c2,shadowmap_vertex:u2,shadowmask_pars_fragment:d2,skinbase_vertex:p2,skinning_pars_vertex:f2,skinning_vertex:m2,skinnormal_vertex:g2,specularmap_fragment:v2,specularmap_pars_fragment:_2,tonemapping_fragment:x2,tonemapping_pars_fragment:y2,transmission_fragment:M2,transmission_pars_fragment:b2,uv_pars_fragment:S2,uv_pars_vertex:w2,uv_vertex:T2,worldpos_vertex:E2,background_vert:A2,background_frag:C2,backgroundCube_vert:R2,backgroundCube_frag:L2,cube_vert:I2,cube_frag:P2,depth_vert:U2,depth_frag:D2,distanceRGBA_vert:N2,distanceRGBA_frag:O2,equirect_vert:F2,equirect_frag:B2,linedashed_vert:k2,linedashed_frag:z2,meshbasic_vert:V2,meshbasic_frag:G2,meshlambert_vert:H2,meshlambert_frag:W2,meshmatcap_vert:X2,meshmatcap_frag:j2,meshnormal_vert:q2,meshnormal_frag:Y2,meshphong_vert:Z2,meshphong_frag:J2,meshphysical_vert:Q2,meshphysical_frag:$2,meshtoon_vert:K2,meshtoon_frag:e_,points_vert:t_,points_frag:i_,shadow_vert:r_,shadow_frag:a_,sprite_vert:n_,sprite_frag:s_},Ae={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Oi={basic:{uniforms:ti([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:ti([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Pe(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:ti([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:ti([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:ti([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Pe(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:ti([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:ti([Ae.points,Ae.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:ti([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:ti([Ae.common,Ae.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:ti([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:ti([Ae.sprite,Ae.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:ti([Ae.common,Ae.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:ti([Ae.lights,Ae.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Oi.physical={uniforms:ti([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var so={r:0,b:0,g:0},Qr=new Bi,o_=new $e;function l_(e,t,i,r,a,n,s){let o=new Pe(0),l=n===!0?0:1,h,c,u=null,d=0,p=null;function v(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?i:t).get(_)),_}function g(y){let _=!1,b=v(y);b===null?f(o,l):b&&b.isColor&&(f(b,1),_=!0);let O=e.xr.getEnvironmentBlendMode();O==="additive"?r.buffers.color.setClear(0,0,0,1,s):O==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,s),(e.autoClear||_)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(y,_){let b=v(_);b&&(b.isCubeTexture||b.mapping===pn)?(c===void 0&&(c=new Pt(new wa(1,1,1),new ki({name:"BackgroundCubeMaterial",uniforms:un(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(O,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(c)),Qr.copy(_.backgroundRotation),Qr.x*=-1,Qr.y*=-1,Qr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Qr.y*=-1,Qr.z*=-1),c.material.uniforms.envMap.value=b,c.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(o_.makeRotationFromEuler(Qr)),c.material.toneMapped=st.getTransfer(b.colorSpace)!==ut,(u!==b||d!==b.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,p=e.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(h===void 0&&(h=new Pt(new As(2,2),new ki({name:"BackgroundMaterial",uniforms:un(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:fr,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(h)),h.material.uniforms.t2D.value=b,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.toneMapped=st.getTransfer(b.colorSpace)!==ut,b.matrixAutoUpdate===!0&&b.updateMatrix(),h.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||p!==e.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,p=e.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null))}function f(y,_){y.getRGB(so,Tp(e)),r.buffers.color.setClear(so.r,so.g,so.b,_,s)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),l=_,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,f(o,l)},render:g,addToRenderList:m}}function h_(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=d(null),n=a,s=!1;function o(S,D,A,U,I){let j=!1,q=u(U,A,D);n!==q&&(n=q,h(n.object)),j=p(S,U,A,I),j&&v(S,U,A,I),I!==null&&t.update(I,e.ELEMENT_ARRAY_BUFFER),(j||s)&&(s=!1,b(S,D,A,U),I!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return e.createVertexArray()}function h(S){return e.bindVertexArray(S)}function c(S){return e.deleteVertexArray(S)}function u(S,D,A){let U=A.wireframe===!0,I=r[S.id];I===void 0&&(I={},r[S.id]=I);let j=I[D.id];j===void 0&&(j={},I[D.id]=j);let q=j[U];return q===void 0&&(q=d(l()),j[U]=q),q}function d(S){let D=[],A=[],U=[];for(let I=0;I<i;I++)D[I]=0,A[I]=0,U[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:A,attributeDivisors:U,object:S,attributes:{},index:null}}function p(S,D,A,U){let I=n.attributes,j=D.attributes,q=0,K=A.getAttributes();for(let ee in K)if(K[ee].location>=0){let de=I[ee],Me=j[ee];if(Me===void 0&&(ee==="instanceMatrix"&&S.instanceMatrix&&(Me=S.instanceMatrix),ee==="instanceColor"&&S.instanceColor&&(Me=S.instanceColor)),de===void 0||de.attribute!==Me||Me&&de.data!==Me.data)return!0;q++}return n.attributesNum!==q||n.index!==U}function v(S,D,A,U){let I={},j=D.attributes,q=0,K=A.getAttributes();for(let ee in K)if(K[ee].location>=0){let de=j[ee];de===void 0&&(ee==="instanceMatrix"&&S.instanceMatrix&&(de=S.instanceMatrix),ee==="instanceColor"&&S.instanceColor&&(de=S.instanceColor));let Me={};Me.attribute=de,de&&de.data&&(Me.data=de.data),I[ee]=Me,q++}n.attributes=I,n.attributesNum=q,n.index=U}function g(){let S=n.newAttributes;for(let D=0,A=S.length;D<A;D++)S[D]=0}function m(S){f(S,0)}function f(S,D){let A=n.newAttributes,U=n.enabledAttributes,I=n.attributeDivisors;A[S]=1,U[S]===0&&(e.enableVertexAttribArray(S),U[S]=1),I[S]!==D&&(e.vertexAttribDivisor(S,D),I[S]=D)}function y(){let S=n.newAttributes,D=n.enabledAttributes;for(let A=0,U=D.length;A<U;A++)D[A]!==S[A]&&(e.disableVertexAttribArray(A),D[A]=0)}function _(S,D,A,U,I,j,q){q===!0?e.vertexAttribIPointer(S,D,A,I,j):e.vertexAttribPointer(S,D,A,U,I,j)}function b(S,D,A,U){g();let I=U.attributes,j=A.getAttributes(),q=D.defaultAttributeValues;for(let K in j){let ee=j[K];if(ee.location>=0){let de=I[K];if(de===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(de=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(de=S.instanceColor)),de!==void 0){let Me=de.normalized,Ne=de.itemSize,je=t.get(de);if(je===void 0)continue;let ae=je.buffer,oe=je.type,De=je.bytesPerElement,Ue=oe===e.INT||oe===e.UNSIGNED_INT||de.gpuType===R0;if(de.isInterleavedBufferAttribute){let ye=de.data,Ge=ye.stride,Ze=de.offset;if(ye.isInstancedInterleavedBuffer){for(let He=0;He<ee.locationSize;He++)f(ee.location+He,ye.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let He=0;He<ee.locationSize;He++)m(ee.location+He);e.bindBuffer(e.ARRAY_BUFFER,ae);for(let He=0;He<ee.locationSize;He++)_(ee.location+He,Ne/ee.locationSize,oe,Me,Ge*De,(Ze+Ne/ee.locationSize*He)*De,Ue)}else{if(de.isInstancedBufferAttribute){for(let ye=0;ye<ee.locationSize;ye++)f(ee.location+ye,de.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let ye=0;ye<ee.locationSize;ye++)m(ee.location+ye);e.bindBuffer(e.ARRAY_BUFFER,ae);for(let ye=0;ye<ee.locationSize;ye++)_(ee.location+ye,Ne/ee.locationSize,oe,Me,Ne*De,Ne/ee.locationSize*ye*De,Ue)}}else if(q!==void 0){let Me=q[K];if(Me!==void 0)switch(Me.length){case 2:e.vertexAttrib2fv(ee.location,Me);break;case 3:e.vertexAttrib3fv(ee.location,Me);break;case 4:e.vertexAttrib4fv(ee.location,Me);break;default:e.vertexAttrib1fv(ee.location,Me)}}}}y()}function O(){V();for(let S in r){let D=r[S];for(let A in D){let U=D[A];for(let I in U)c(U[I].object),delete U[I];delete D[A]}delete r[S]}}function E(S){if(r[S.id]===void 0)return;let D=r[S.id];for(let A in D){let U=D[A];for(let I in U)c(U[I].object),delete U[I];delete D[A]}delete r[S.id]}function C(S){for(let D in r){let A=r[D];if(A[S.id]===void 0)continue;let U=A[S.id];for(let I in U)c(U[I].object),delete U[I];delete A[S.id]}}function V(){T(),s=!0,n!==a&&(n=a,h(n.object))}function T(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:V,resetDefaultState:T,dispose:O,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function c_(e,t,i){let r;function a(h){r=h}function n(h,c){e.drawArrays(r,h,c),i.update(c,r,1)}function s(h,c,u){u!==0&&(e.drawArraysInstanced(r,h,c,u),i.update(c,r,u))}function o(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,h,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];i.update(d,r,1)}function l(h,c,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<h.length;v++)s(h[v],c[v],d[v]);else{p.multiDrawArraysInstancedWEBGL(r,h,0,c,0,d,0,u);let v=0;for(let g=0;g<u;g++)v+=c[g]*d[g];i.update(v,r,1)}}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function u_(e,t,i,r){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(C){return!(C!==ri&&r.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let V=C===fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Qi&&r.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==di&&!V)}function l(C){if(C==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=i.logarithmicDepthBuffer===!0,d=i.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),O=v>0,E=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:b,vertexTextures:O,maxSamples:E}}function d_(e){let t=this,i=null,r=0,a=!1,n=!1,s=new Cr,o=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||r!==0||a;return a=d,r=u.length,p},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(u,d){i=c(u,d,0)},this.setState=function(u,d,p){let v=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,f=e.get(u);if(!a||v===null||v.length===0||n&&!m)n?c(null):h();else{let y=n?0:r,_=y*4,b=f.clippingState||null;l.value=b,b=c(v,d,_,p);for(let O=0;O!==_;++O)b[O]=i[O];f.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function c(u,d,p,v){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,v!==!0||m===null){let f=p+g*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let _=0,b=p;_!==g;++_,b+=4)s.copy(u[_]).applyMatrix4(y,o),s.normal.toArray(m,b),m[b+3]=s.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function p_(e){let t=new WeakMap;function i(s,o){return o===rs?s.mapping=mr:o===as&&(s.mapping=Ur),s}function r(s){if(s&&s.isTexture){let o=s.mapping;if(o===rs||o===as)if(t.has(s)){let l=t.get(s).texture;return i(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let h=new Cp(l.height);return h.fromEquirectangularTexture(e,s),t.set(s,h),s.addEventListener("dispose",a),i(h.texture,s.mapping)}else return null}}return s}function a(s){let o=s.target;o.removeEventListener("dispose",a);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function n(){t=new WeakMap}return{get:r,dispose:n}}var Cs=class extends B0{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=h*this.view.offsetY,o=s-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nn=4,nu=[.125,.215,.35,.446,.526,.582],la=20,Tl=new Cs,su=new Pe,El=null,Al=0,Cl=0,Rl=!1,oa=(1+Math.sqrt(5))/2,Ya=1/oa,ou=[new N(-oa,Ya,0),new N(oa,Ya,0),new N(-Ya,0,oa),new N(Ya,0,oa),new N(0,oa,-Ya),new N(0,oa,Ya),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],th=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){El=this._renderer.getRenderTarget(),Al=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),Rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(El,Al,Cl),this._renderer.xr.enabled=Rl,e.scissorTest=!1,oo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===mr||e.mapping===Ur?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),El=this._renderer.getRenderTarget(),Al=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),Rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:kt,minFilter:kt,generateMipmaps:!1,type:fn,format:ri,colorSpace:Sa,depthBuffer:!1},r=lu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lu(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=f_(a)),this._blurMaterial=m_(a,e,t)}return r}_compileMaterial(e){let t=new Pt(this._lodPlanes[0],e);this._renderer.compile(t,Tl)}_sceneToCubeUV(e,t,i,r){let a=new Xt(90,1,t,i),n=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],o=this._renderer,l=o.autoClear,h=o.toneMapping;o.getClearColor(su),o.toneMapping=dr,o.autoClear=!1;let c=new Li({name:"PMREM.Background",side:ai,depthWrite:!1,depthTest:!1}),u=new Pt(new wa,c),d=!1,p=e.background;p?p.isColor&&(c.color.copy(p),e.background=null,d=!0):(c.color.copy(su),d=!0);for(let v=0;v<6;v++){let g=v%3;g===0?(a.up.set(0,n[v],0),a.lookAt(s[v],0,0)):g===1?(a.up.set(0,0,n[v]),a.lookAt(0,s[v],0)):(a.up.set(0,n[v],0),a.lookAt(0,0,s[v]));let m=this._cubeSize;oo(r,g*m,v>2?m:0,m,m),o.setRenderTarget(r),d&&o.render(u,a),o.render(e,a)}u.geometry.dispose(),u.material.dispose(),o.toneMapping=h,o.autoClear=l,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===mr||e.mapping===Ur;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=cu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hu());let a=r?this._cubemapMaterial:this._equirectMaterial,n=new Pt(this._lodPlanes[0],a),s=a.uniforms;s.envMap.value=e;let o=this._cubeSize;oo(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(n,Tl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let n=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),s=ou[(r-a-1)%ou.length];this._blur(e,a-1,a,n,s)}t.autoClear=i}_blur(e,t,i,r,a){let n=this._pingPongRenderTarget;this._halfBlur(e,n,t,i,r,"latitudinal",a),this._halfBlur(n,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,n,s){let o=this._renderer,l=this._blurMaterial;n!=="latitudinal"&&n!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,c=new Pt(this._lodPlanes[r],l),u=l.uniforms,d=this._sizeLods[i]-1,p=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*la-1),v=a/p,g=isFinite(a)?1+Math.floor(h*v):la;g>la&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${la}`);let m=[],f=0;for(let E=0;E<la;++E){let C=E/v,V=Math.exp(-C*C/2);m.push(V),E===0?f+=V:E<g&&(f+=2*V)}for(let E=0;E<m.length;E++)m[E]=m[E]/f;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=n==="latitudinal",s&&(u.poleAxis.value=s);let{_lodMax:y}=this;u.dTheta.value=p,u.mipInt.value=y-i;let _=this._sizeLods[r],b=3*_*(r>y-nn?r-y+nn:0),O=4*(this._cubeSize-_);oo(t,b,O,3*_,2*_),o.setRenderTarget(t),o.render(c,Tl)}};function f_(e){let t=[],i=[],r=[],a=e,n=e-nn+1+nu.length;for(let s=0;s<n;s++){let o=Math.pow(2,a);i.push(o);let l=1/o;s>e-nn?l=nu[s-e+nn-1]:s===0&&(l=0),r.push(l);let h=1/(o-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],p=6,v=6,g=3,m=2,f=1,y=new Float32Array(g*v*p),_=new Float32Array(m*v*p),b=new Float32Array(f*v*p);for(let E=0;E<p;E++){let C=E%3*2/3-1,V=E>2?0:-1,T=[C,V,0,C+2/3,V,0,C+2/3,V+1,0,C,V,0,C+2/3,V+1,0,C,V+1,0];y.set(T,g*v*E),_.set(d,m*v*E);let S=[E,E,E,E,E,E];b.set(S,f*v*E)}let O=new at;O.setAttribute("position",new ft(y,g)),O.setAttribute("uv",new ft(_,m)),O.setAttribute("faceIndex",new ft(b,f)),t.push(O),a>nn&&a--}return{lodPlanes:t,sizeLods:i,sigmas:r}}function lu(e,t,i){let r=new Fi(e,t,i);return r.texture.mapping=pn,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function oo(e,t,i,r,a){e.viewport.set(t,i,r,a),e.scissor.set(t,i,r,a)}function m_(e,t,i){let r=new Float32Array(la),a=new N(0,1,0);return new ki({name:"SphericalGaussianBlur",defines:{n:la,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Ch(),fragmentShader:`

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
		`,blending:ur,depthTest:!1,depthWrite:!1})}function hu(){return new ki({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ch(),fragmentShader:`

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
		`,blending:ur,depthTest:!1,depthWrite:!1})}function cu(){return new ki({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ch(),fragmentShader:`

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
	`}function g_(e){let t=new WeakMap,i=null;function r(o){if(o&&o.isTexture){let l=o.mapping,h=l===rs||l===as,c=l===mr||l===Ur;if(h||c){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return i===null&&(i=new th(e)),u=h?i.fromEquirectangular(o,u):i.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return h&&p&&p.height>0||c&&p&&a(p)?(i===null&&(i=new th(e)),u=h?i.fromEquirectangular(o):i.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",n),u.texture):null}}}return o}function a(o){let l=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function n(o){let l=o.target;l.removeEventListener("dispose",n);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function s(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:s}}function v_(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a;switch(r){case"WEBGL_depth_texture":a=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=e.getExtension(r)}return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&Xn("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function __(e,t,i,r){let a={},n=new WeakMap;function s(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let v in d.attributes)t.remove(d.attributes[v]);for(let v in d.morphAttributes){let g=d.morphAttributes[v];for(let m=0,f=g.length;m<f;m++)t.remove(g[m])}d.removeEventListener("dispose",s),delete a[d.id];let p=n.get(d);p&&(t.remove(p),n.delete(d)),r.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,i.memory.geometries--}function o(u,d){return a[d.id]===!0||(d.addEventListener("dispose",s),a[d.id]=!0,i.memory.geometries++),d}function l(u){let d=u.attributes;for(let v in d)t.update(d[v],e.ARRAY_BUFFER);let p=u.morphAttributes;for(let v in p){let g=p[v];for(let m=0,f=g.length;m<f;m++)t.update(g[m],e.ARRAY_BUFFER)}}function h(u){let d=[],p=u.index,v=u.attributes.position,g=0;if(p!==null){let y=p.array;g=p.version;for(let _=0,b=y.length;_<b;_+=3){let O=y[_+0],E=y[_+1],C=y[_+2];d.push(O,E,E,C,C,O)}}else if(v!==void 0){let y=v.array;g=v.version;for(let _=0,b=y.length/3-1;_<b;_+=3){let O=_+0,E=_+1,C=_+2;d.push(O,E,E,C,C,O)}}else return;let m=new(mp(d)?Ah:Eh)(d,1);m.version=g;let f=n.get(u);f&&t.remove(f),n.set(u,m)}function c(u){let d=n.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&h(u)}else h(u);return n.get(u)}return{get:o,update:l,getWireframeAttribute:c}}function x_(e,t,i){let r;function a(d){r=d}let n,s;function o(d){n=d.type,s=d.bytesPerElement}function l(d,p){e.drawElements(r,p,n,d*s),i.update(p,r,1)}function h(d,p,v){v!==0&&(e.drawElementsInstanced(r,p,n,d*s,v),i.update(p,r,v))}function c(d,p,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,p,0,n,d,0,v);let g=0;for(let m=0;m<v;m++)g+=p[m];i.update(g,r,1)}function u(d,p,v,g){if(v===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)h(d[f]/s,p[f],g[f]);else{m.multiDrawElementsInstancedWEBGL(r,p,0,n,d,0,g,0,v);let f=0;for(let y=0;y<v;y++)f+=p[y]*g[y];i.update(f,r,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function y_(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(n/3);break;case e.LINES:i.lines+=o*(n/2);break;case e.LINE_STRIP:i.lines+=o*(n-1);break;case e.LINE_LOOP:i.lines+=o*n;break;case e.POINTS:i.points+=o*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function M_(e,t,i){let r=new WeakMap,a=new lt;function n(s,o,l){let h=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,d=r.get(o);if(d===void 0||d.count!==u){let p=function(){V.dispose(),r.delete(o),o.removeEventListener("dispose",p)};d!==void 0&&d.texture.dispose();let v=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;v===!0&&(b=1),g===!0&&(b=2),m===!0&&(b=3);let O=o.attributes.position.count*b,E=1;O>t.maxTextureSize&&(E=Math.ceil(O/t.maxTextureSize),O=t.maxTextureSize);let C=new Float32Array(O*E*4*u),V=new O0(C,O,E,u);V.type=di,V.needsUpdate=!0;let T=b*4;for(let S=0;S<u;S++){let D=f[S],A=y[S],U=_[S],I=O*E*4*S;for(let j=0;j<D.count;j++){let q=j*T;v===!0&&(a.fromBufferAttribute(D,j),C[I+q+0]=a.x,C[I+q+1]=a.y,C[I+q+2]=a.z,C[I+q+3]=0),g===!0&&(a.fromBufferAttribute(A,j),C[I+q+4]=a.x,C[I+q+5]=a.y,C[I+q+6]=a.z,C[I+q+7]=0),m===!0&&(a.fromBufferAttribute(U,j),C[I+q+8]=a.x,C[I+q+9]=a.y,C[I+q+10]=a.z,C[I+q+11]=U.itemSize===4?a.w:1)}}d={count:u,texture:V,size:new me(O,E)},r.set(o,d),o.addEventListener("dispose",p)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let p=0;for(let g=0;g<h.length;g++)p+=h[g];let v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:n}}function b_(e,t,i,r){let a=new WeakMap;function n(l){let h=r.render.frame,c=l.geometry,u=t.get(l,c);if(a.get(u)!==h&&(t.update(u),a.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==h&&(i.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&i.update(l.instanceColor,e.ARRAY_BUFFER),a.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;a.get(d)!==h&&(d.update(),a.set(d,h))}return u}function s(){a=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),i.remove(h.instanceMatrix),h.instanceColor!==null&&i.remove(h.instanceColor)}return{update:n,dispose:s}}var Rh=class extends Wt{constructor(e,t,i,r,a,n,s,o,l,h=ga){if(h!==ga&&h!==Ma)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ga&&(i=gr),i===void 0&&h===Ma&&(i=ya),super(null,r,a,n,s,o,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=s!==void 0?s:jt,this.minFilter=o!==void 0?o:jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ip=new Wt,uu=new Rh(1,1),Pp=new O0,Up=new Th,Dp=new Ts,du=[],pu=[],fu=new Float32Array(16),mu=new Float32Array(9),gu=new Float32Array(4);function gn(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=du[a];if(n===void 0&&(n=new Float32Array(a),du[a]=n),t!==0){r.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function zt(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function Vt(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function k0(e,t){let i=pu[t];i===void 0&&(i=new Int32Array(t),pu[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function S_(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function w_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(zt(i,t))return;e.uniform2fv(this.addr,t),Vt(i,t)}}function T_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(zt(i,t))return;e.uniform3fv(this.addr,t),Vt(i,t)}}function E_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(zt(i,t))return;e.uniform4fv(this.addr,t),Vt(i,t)}}function A_(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(zt(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),Vt(i,t)}else{if(zt(i,r))return;gu.set(r),e.uniformMatrix2fv(this.addr,!1,gu),Vt(i,r)}}function C_(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(zt(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),Vt(i,t)}else{if(zt(i,r))return;mu.set(r),e.uniformMatrix3fv(this.addr,!1,mu),Vt(i,r)}}function R_(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(zt(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),Vt(i,t)}else{if(zt(i,r))return;fu.set(r),e.uniformMatrix4fv(this.addr,!1,fu),Vt(i,r)}}function L_(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function I_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(zt(i,t))return;e.uniform2iv(this.addr,t),Vt(i,t)}}function P_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(zt(i,t))return;e.uniform3iv(this.addr,t),Vt(i,t)}}function U_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(zt(i,t))return;e.uniform4iv(this.addr,t),Vt(i,t)}}function D_(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function N_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(zt(i,t))return;e.uniform2uiv(this.addr,t),Vt(i,t)}}function O_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(zt(i,t))return;e.uniform3uiv(this.addr,t),Vt(i,t)}}function F_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(zt(i,t))return;e.uniform4uiv(this.addr,t),Vt(i,t)}}function B_(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?(uu.compareFunction=Sh,n=uu):n=Ip,i.setTexture2D(t||n,a)}function k_(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||Up,a)}function z_(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTextureCube(t||Dp,a)}function V_(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||Pp,a)}function G_(e){switch(e){case 5126:return S_;case 35664:return w_;case 35665:return T_;case 35666:return E_;case 35674:return A_;case 35675:return C_;case 35676:return R_;case 5124:case 35670:return L_;case 35667:case 35671:return I_;case 35668:case 35672:return P_;case 35669:case 35673:return U_;case 5125:return D_;case 36294:return N_;case 36295:return O_;case 36296:return F_;case 35678:case 36198:case 36298:case 36306:case 35682:return B_;case 35679:case 36299:case 36307:return k_;case 35680:case 36300:case 36308:case 36293:return z_;case 36289:case 36303:case 36311:case 36292:return V_}}function H_(e,t){e.uniform1fv(this.addr,t)}function W_(e,t){let i=gn(t,this.size,2);e.uniform2fv(this.addr,i)}function X_(e,t){let i=gn(t,this.size,3);e.uniform3fv(this.addr,i)}function j_(e,t){let i=gn(t,this.size,4);e.uniform4fv(this.addr,i)}function q_(e,t){let i=gn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function Y_(e,t){let i=gn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function Z_(e,t){let i=gn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function J_(e,t){e.uniform1iv(this.addr,t)}function Q_(e,t){e.uniform2iv(this.addr,t)}function $_(e,t){e.uniform3iv(this.addr,t)}function K_(e,t){e.uniform4iv(this.addr,t)}function e3(e,t){e.uniform1uiv(this.addr,t)}function t3(e,t){e.uniform2uiv(this.addr,t)}function i3(e,t){e.uniform3uiv(this.addr,t)}function r3(e,t){e.uniform4uiv(this.addr,t)}function a3(e,t,i){let r=this.cache,a=t.length,n=k0(i,a);zt(r,n)||(e.uniform1iv(this.addr,n),Vt(r,n));for(let s=0;s!==a;++s)i.setTexture2D(t[s]||Ip,n[s])}function n3(e,t,i){let r=this.cache,a=t.length,n=k0(i,a);zt(r,n)||(e.uniform1iv(this.addr,n),Vt(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||Up,n[s])}function s3(e,t,i){let r=this.cache,a=t.length,n=k0(i,a);zt(r,n)||(e.uniform1iv(this.addr,n),Vt(r,n));for(let s=0;s!==a;++s)i.setTextureCube(t[s]||Dp,n[s])}function o3(e,t,i){let r=this.cache,a=t.length,n=k0(i,a);zt(r,n)||(e.uniform1iv(this.addr,n),Vt(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||Pp,n[s])}function l3(e){switch(e){case 5126:return H_;case 35664:return W_;case 35665:return X_;case 35666:return j_;case 35674:return q_;case 35675:return Y_;case 35676:return Z_;case 5124:case 35670:return J_;case 35667:case 35671:return Q_;case 35668:case 35672:return $_;case 35669:case 35673:return K_;case 5125:return e3;case 36294:return t3;case 36295:return i3;case 36296:return r3;case 35678:case 36198:case 36298:case 36306:case 35682:return a3;case 35679:case 36299:case 36307:return n3;case 35680:case 36300:case 36308:case 36293:return s3;case 36289:case 36303:case 36311:case 36292:return o3}}var h3=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=G_(t.type)}},c3=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=l3(t.type)}},u3=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},Ll=/(\w+)(\])?(\[|\.)?/g;function vu(e,t){e.seq.push(t),e.map[t.id]=t}function d3(e,t,i){let r=e.name,a=r.length;for(Ll.lastIndex=0;;){let n=Ll.exec(r),s=Ll.lastIndex,o=n[1],l=n[2]==="]",h=n[3];if(l&&(o=o|0),h===void 0||h==="["&&s+2===a){vu(i,h===void 0?new h3(o,e,t):new c3(o,e,t));break}else{let c=i.map[o];c===void 0&&(c=new u3(o),vu(i,c)),i=c}}}var Bo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r),n=e.getUniformLocation(t,a.name);d3(a,n,this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};function _u(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var p3=37297,f3=0;function m3(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=a;s<n;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}var xu=new rt;function g3(e){st._getMatrix(xu,st.workingColorSpace,e);let t=`mat3( ${xu.elements.map(i=>i.toFixed(4))} )`;switch(st.getTransfer(e)){case ws:return[t,"LinearTransferOETF"];case ut:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function yu(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=e.getShaderInfoLog(t).trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+m3(e.getShaderSource(t),s)}else return a}function v3(e,t){let i=g3(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function _3(e,t){let i;switch(t){case jd:i="Linear";break;case qd:i="Reinhard";break;case Yd:i="Cineon";break;case Zd:i="ACESFilmic";break;case Qd:i="AgX";break;case $d:i="Neutral";break;case Jd:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var lo=new N;function x3(){st.getLuminanceCoefficients(lo);let e=lo.x.toFixed(4),t=lo.y.toFixed(4),i=lo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y3(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qn).join(`
`)}function M3(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function b3(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function qn(e){return e!==""}function Mu(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function bu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var S3=/^[ \t]*#include +<([\w\d./]+)>/gm;function ih(e){return e.replace(S3,T3)}var w3=new Map;function T3(e,t){let i=it[t];if(i===void 0){let r=w3.get(t);if(r!==void 0)i=it[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return ih(i)}var E3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Su(e){return e.replace(E3,A3)}function A3(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function wu(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function C3(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===ch?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===uh?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===ji&&(t="SHADOWMAP_TYPE_VSM"),t}function R3(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case mr:case Ur:t="ENVMAP_TYPE_CUBE";break;case pn:t="ENVMAP_TYPE_CUBE_UV";break}return t}function L3(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case Ur:t="ENVMAP_MODE_REFRACTION";break}return t}function I3(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case bs:t="ENVMAP_BLENDING_MULTIPLY";break;case Wd:t="ENVMAP_BLENDING_MIX";break;case Xd:t="ENVMAP_BLENDING_ADD";break}return t}function P3(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),7*16)),texelHeight:r,maxMip:i}}function U3(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=C3(i),h=R3(i),c=L3(i),u=I3(i),d=P3(i),p=y3(i),v=M3(n),g=a.createProgram(),m,f,y=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(m=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v].filter(qn).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v].filter(qn).join(`
`),f.length>0&&(f+=`
`)):(m=[wu(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qn).join(`
`),f=[wu(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+c:"",i.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==dr?"#define TONE_MAPPING":"",i.toneMapping!==dr?it.tonemapping_pars_fragment:"",i.toneMapping!==dr?_3("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,v3("linearToOutputTexel",i.outputColorSpace),x3(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(qn).join(`
`)),s=ih(s),s=Mu(s,i),s=bu(s,i),o=ih(o),o=Mu(o,i),o=bu(o,i),s=Su(s),o=Su(o),i.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",i.glslVersion===Kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=y+m+s,b=y+f+o,O=_u(a,a.VERTEX_SHADER,_),E=_u(a,a.FRAGMENT_SHADER,b);a.attachShader(g,O),a.attachShader(g,E),i.index0AttributeName!==void 0?a.bindAttribLocation(g,0,i.index0AttributeName):i.morphTargets===!0&&a.bindAttribLocation(g,0,"position"),a.linkProgram(g);function C(D){if(e.debug.checkShaderErrors){let A=a.getProgramInfoLog(g).trim(),U=a.getShaderInfoLog(O).trim(),I=a.getShaderInfoLog(E).trim(),j=!0,q=!0;if(a.getProgramParameter(g,a.LINK_STATUS)===!1)if(j=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,g,O,E);else{let K=yu(a,O,"vertex"),ee=yu(a,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(g,a.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+A+`
`+K+`
`+ee)}else A!==""?console.warn("THREE.WebGLProgram: Program Info Log:",A):(U===""||I==="")&&(q=!1);q&&(D.diagnostics={runnable:j,programLog:A,vertexShader:{log:U,prefix:m},fragmentShader:{log:I,prefix:f}})}a.deleteShader(O),a.deleteShader(E),V=new Bo(a,g),T=b3(a,g)}let V;this.getUniforms=function(){return V===void 0&&C(this),V};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let S=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=a.getProgramParameter(g,p3)),S},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(g),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=f3++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=O,this.fragmentShader=E,this}var D3=0,N3=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),n=this._getShaderCacheForMaterial(e);return n.has(r)===!1&&(n.add(r),r.usedTimes++),n.has(a)===!1&&(n.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new O3(e),t.set(e,i)),i}},O3=class{constructor(e){this.id=D3++,this.code=e,this.usedTimes=0}};function F3(e,t,i,r,a,n,s){let o=new F0,l=new N3,h=new Set,c=[],u=a.logarithmicDepthBuffer,d=a.vertexTextures,p=a.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(T){return h.add(T),T===0?"uv":`uv${T}`}function m(T,S,D,A,U){let I=A.fog,j=U.geometry,q=T.isMeshStandardMaterial?A.environment:null,K=(T.isMeshStandardMaterial?i:t).get(T.envMap||q),ee=K&&K.mapping===pn?K.image.height:null,de=v[T.type];T.precision!==null&&(p=a.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));let Me=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ne=Me!==void 0?Me.length:0,je=0;j.morphAttributes.position!==void 0&&(je=1),j.morphAttributes.normal!==void 0&&(je=2),j.morphAttributes.color!==void 0&&(je=3);let ae,oe,De,Ue;if(de){let ot=Oi[de];ae=ot.vertexShader,oe=ot.fragmentShader}else ae=T.vertexShader,oe=T.fragmentShader,l.update(T),De=l.getVertexShaderID(T),Ue=l.getFragmentShaderID(T);let ye=e.getRenderTarget(),Ge=e.state.buffers.depth.getReversed(),Ze=U.isInstancedMesh===!0,He=U.isBatchedMesh===!0,le=!!T.map,be=!!T.matcap,B=!!K,x=!!T.aoMap,X=!!T.lightMap,Q=!!T.bumpMap,J=!!T.normalMap,fe=!!T.displacementMap,he=!!T.emissiveMap,ve=!!T.metalnessMap,L=!!T.roughnessMap,w=T.anisotropy>0,Z=T.clearcoat>0,re=T.dispersion>0,se=T.iridescence>0,ie=T.sheen>0,Te=T.transmission>0,_e=w&&!!T.anisotropyMap,Le=Z&&!!T.clearcoatMap,We=Z&&!!T.clearcoatNormalMap,xe=Z&&!!T.clearcoatRoughnessMap,Ce=se&&!!T.iridescenceMap,Xe=se&&!!T.iridescenceThicknessMap,qe=ie&&!!T.sheenColorMap,Ie=ie&&!!T.sheenRoughnessMap,Ke=!!T.specularMap,Qe=!!T.specularColorMap,mt=!!T.specularIntensityMap,Y=Te&&!!T.transmissionMap,ge=Te&&!!T.thicknessMap,ne=!!T.gradientMap,ce=!!T.alphaMap,Re=T.alphaTest>0,we=!!T.alphaHash,tt=!!T.extensions,_t=dr;T.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(_t=e.toneMapping);let gt={shaderID:de,shaderType:T.type,shaderName:T.name,vertexShader:ae,fragmentShader:oe,defines:T.defines,customVertexShaderID:De,customFragmentShaderID:Ue,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:He,batchingColor:He&&U._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&U.instanceColor!==null,instancingMorph:Ze&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ye===null?e.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:Sa,alphaToCoverage:!!T.alphaToCoverage,map:le,matcap:be,envMap:B,envMapMode:B&&K.mapping,envMapCubeUVHeight:ee,aoMap:x,lightMap:X,bumpMap:Q,normalMap:J,displacementMap:d&&fe,emissiveMap:he,normalMapObjectSpace:J&&T.normalMapType===np,normalMapTangentSpace:J&&T.normalMapType===Nr,metalnessMap:ve,roughnessMap:L,anisotropy:w,anisotropyMap:_e,clearcoat:Z,clearcoatMap:Le,clearcoatNormalMap:We,clearcoatRoughnessMap:xe,dispersion:re,iridescence:se,iridescenceMap:Ce,iridescenceThicknessMap:Xe,sheen:ie,sheenColorMap:qe,sheenRoughnessMap:Ie,specularMap:Ke,specularColorMap:Qe,specularIntensityMap:mt,transmission:Te,transmissionMap:Y,thicknessMap:ge,gradientMap:ne,opaque:T.transparent===!1&&T.blending===ma&&T.alphaToCoverage===!1,alphaMap:ce,alphaTest:Re,alphaHash:we,combine:T.combine,mapUv:le&&g(T.map.channel),aoMapUv:x&&g(T.aoMap.channel),lightMapUv:X&&g(T.lightMap.channel),bumpMapUv:Q&&g(T.bumpMap.channel),normalMapUv:J&&g(T.normalMap.channel),displacementMapUv:fe&&g(T.displacementMap.channel),emissiveMapUv:he&&g(T.emissiveMap.channel),metalnessMapUv:ve&&g(T.metalnessMap.channel),roughnessMapUv:L&&g(T.roughnessMap.channel),anisotropyMapUv:_e&&g(T.anisotropyMap.channel),clearcoatMapUv:Le&&g(T.clearcoatMap.channel),clearcoatNormalMapUv:We&&g(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&g(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&g(T.iridescenceMap.channel),iridescenceThicknessMapUv:Xe&&g(T.iridescenceThicknessMap.channel),sheenColorMapUv:qe&&g(T.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&g(T.sheenRoughnessMap.channel),specularMapUv:Ke&&g(T.specularMap.channel),specularColorMapUv:Qe&&g(T.specularColorMap.channel),specularIntensityMapUv:mt&&g(T.specularIntensityMap.channel),transmissionMapUv:Y&&g(T.transmissionMap.channel),thicknessMapUv:ge&&g(T.thicknessMap.channel),alphaMapUv:ce&&g(T.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(J||w),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!j.attributes.uv&&(le||ce),fog:!!I,useFog:T.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ge,skinning:U.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Ne,morphTextureStride:je,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:T.dithering,shadowMapEnabled:e.shadowMap.enabled&&D.length>0,shadowMapType:e.shadowMap.type,toneMapping:_t,decodeVideoTexture:le&&T.map.isVideoTexture===!0&&st.getTransfer(T.map.colorSpace)===ut,decodeVideoTextureEmissive:he&&T.emissiveMap.isVideoTexture===!0&&st.getTransfer(T.emissiveMap.colorSpace)===ut,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===qi,flipSided:T.side===ai,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:tt&&T.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&T.extensions.multiDraw===!0||He)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return gt.vertexUv1s=h.has(1),gt.vertexUv2s=h.has(2),gt.vertexUv3s=h.has(3),h.clear(),gt}function f(T){let S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(let D in T.defines)S.push(D),S.push(T.defines[D]);return T.isRawShaderMaterial===!1&&(y(S,T),_(S,T),S.push(e.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function y(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function _(T,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),T.push(o.mask)}function b(T){let S=v[T.type],D;if(S){let A=Oi[S];D=Ep.clone(A.uniforms)}else D=T.uniforms;return D}function O(T,S){let D;for(let A=0,U=c.length;A<U;A++){let I=c[A];if(I.cacheKey===S){D=I,++D.usedTimes;break}}return D===void 0&&(D=new U3(e,S,T,n),c.push(D)),D}function E(T){if(--T.usedTimes===0){let S=c.indexOf(T);c[S]=c[c.length-1],c.pop(),T.destroy()}}function C(T){l.remove(T)}function V(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:b,acquireProgram:O,releaseProgram:E,releaseShaderCache:C,programs:c,dispose:V}}function B3(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function r(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:n}}function k3(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Tu(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Eu(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function s(u,d,p,v,g,m){let f=e[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},e[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=v,f.renderOrder=u.renderOrder,f.z=g,f.group=m),t++,f}function o(u,d,p,v,g,m){let f=s(u,d,p,v,g,m);p.transmission>0?r.push(f):p.transparent===!0?a.push(f):i.push(f)}function l(u,d,p,v,g,m){let f=s(u,d,p,v,g,m);p.transmission>0?r.unshift(f):p.transparent===!0?a.unshift(f):i.unshift(f)}function h(u,d){i.length>1&&i.sort(u||k3),r.length>1&&r.sort(d||Tu),a.length>1&&a.sort(d||Tu)}function c(){for(let u=t,d=e.length;u<d;u++){let p=e[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:o,unshift:l,finish:c,sort:h}}function z3(){let e=new WeakMap;function t(r,a){let n=e.get(r),s;return n===void 0?(s=new Eu,e.set(r,[s])):a>=n.length?(s=new Eu,n.push(s)):s=n[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function V3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new N,color:new Pe};break;case"SpotLight":i={position:new N,direction:new N,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new N,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":i={direction:new N,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":i={color:new Pe,position:new N,halfWidth:new N,halfHeight:new N};break}return e[t.id]=i,i}}}function G3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var H3=0;function W3(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function X3(e){let t=new V3,i=G3(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new N);let a=new N,n=new $e,s=new $e;function o(h){let c=0,u=0,d=0;for(let T=0;T<9;T++)r.probe[T].set(0,0,0);let p=0,v=0,g=0,m=0,f=0,y=0,_=0,b=0,O=0,E=0,C=0;h.sort(W3);for(let T=0,S=h.length;T<S;T++){let D=h[T],A=D.color,U=D.intensity,I=D.distance,j=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)c+=A.r*U,u+=A.g*U,d+=A.b*U;else if(D.isLightProbe){for(let q=0;q<9;q++)r.probe[q].addScaledVector(D.sh.coefficients[q],U);C++}else if(D.isDirectionalLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let K=D.shadow,ee=i.get(D);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize=K.mapSize,r.directionalShadow[p]=ee,r.directionalShadowMap[p]=j,r.directionalShadowMatrix[p]=D.shadow.matrix,y++}r.directional[p]=q,p++}else if(D.isSpotLight){let q=t.get(D);q.position.setFromMatrixPosition(D.matrixWorld),q.color.copy(A).multiplyScalar(U),q.distance=I,q.coneCos=Math.cos(D.angle),q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),q.decay=D.decay,r.spot[g]=q;let K=D.shadow;if(D.map&&(r.spotLightMap[O]=D.map,O++,K.updateMatrices(D),D.castShadow&&E++),r.spotLightMatrix[g]=K.matrix,D.castShadow){let ee=i.get(D);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize=K.mapSize,r.spotShadow[g]=ee,r.spotShadowMap[g]=j,b++}g++}else if(D.isRectAreaLight){let q=t.get(D);q.color.copy(A).multiplyScalar(U),q.halfWidth.set(D.width*.5,0,0),q.halfHeight.set(0,D.height*.5,0),r.rectArea[m]=q,m++}else if(D.isPointLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),q.distance=D.distance,q.decay=D.decay,D.castShadow){let K=D.shadow,ee=i.get(D);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize=K.mapSize,ee.shadowCameraNear=K.camera.near,ee.shadowCameraFar=K.camera.far,r.pointShadow[v]=ee,r.pointShadowMap[v]=j,r.pointShadowMatrix[v]=D.shadow.matrix,_++}r.point[v]=q,v++}else if(D.isHemisphereLight){let q=t.get(D);q.skyColor.copy(D.color).multiplyScalar(U),q.groundColor.copy(D.groundColor).multiplyScalar(U),r.hemi[f]=q,f++}}m>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ae.LTC_FLOAT_1,r.rectAreaLTC2=Ae.LTC_FLOAT_2):(r.rectAreaLTC1=Ae.LTC_HALF_1,r.rectAreaLTC2=Ae.LTC_HALF_2)),r.ambient[0]=c,r.ambient[1]=u,r.ambient[2]=d;let V=r.hash;(V.directionalLength!==p||V.pointLength!==v||V.spotLength!==g||V.rectAreaLength!==m||V.hemiLength!==f||V.numDirectionalShadows!==y||V.numPointShadows!==_||V.numSpotShadows!==b||V.numSpotMaps!==O||V.numLightProbes!==C)&&(r.directional.length=p,r.spot.length=g,r.rectArea.length=m,r.point.length=v,r.hemi.length=f,r.directionalShadow.length=y,r.directionalShadowMap.length=y,r.pointShadow.length=_,r.pointShadowMap.length=_,r.spotShadow.length=b,r.spotShadowMap.length=b,r.directionalShadowMatrix.length=y,r.pointShadowMatrix.length=_,r.spotLightMatrix.length=b+O-E,r.spotLightMap.length=O,r.numSpotLightShadowsWithMaps=E,r.numLightProbes=C,V.directionalLength=p,V.pointLength=v,V.spotLength=g,V.rectAreaLength=m,V.hemiLength=f,V.numDirectionalShadows=y,V.numPointShadows=_,V.numSpotShadows=b,V.numSpotMaps=O,V.numLightProbes=C,r.version=H3++)}function l(h,c){let u=0,d=0,p=0,v=0,g=0,m=c.matrixWorldInverse;for(let f=0,y=h.length;f<y;f++){let _=h[f];if(_.isDirectionalLight){let b=r.directional[u];b.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(m),u++}else if(_.isSpotLight){let b=r.spot[p];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let b=r.rectArea[v];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),s.identity(),n.copy(_.matrixWorld),n.premultiply(m),s.extractRotation(n),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(s),b.halfHeight.applyMatrix4(s),v++}else if(_.isPointLight){let b=r.point[d];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let b=r.hemi[g];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:r}}function Au(e){let t=new X3(e),i=[],r=[];function a(c){h.camera=c,i.length=0,r.length=0}function n(c){i.push(c)}function s(c){r.push(c)}function o(){t.setup(i)}function l(c){t.setupView(i,c)}let h={lightsArray:i,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:a,state:h,setupLights:o,setupLightsView:l,pushLight:n,pushShadow:s}}function j3(e){let t=new WeakMap;function i(a,n=0){let s=t.get(a),o;return s===void 0?(o=new Au(e),t.set(a,[o])):n>=s.length?(o=new Au(e),s.push(o)):o=s[n],o}function r(){t=new WeakMap}return{get:i,dispose:r}}var Lh=class extends Kt{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=rp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ih=class extends Kt{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},q3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y3=`uniform sampler2D shadow_pass;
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
}`;function Z3(e,t,i){let r=new Es,a=new me,n=new me,s=new lt,o=new Lh({depthPacking:ap}),l=new Ih,h={},c=i.maxTextureSize,u={[fr]:ai,[ai]:fr,[qi]:qi},d=new ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:q3,fragmentShader:Y3}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let v=new at;v.setAttribute("position",new ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Pt(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ch;let f=this.type;this.render=function(E,C,V){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let T=e.getRenderTarget(),S=e.getActiveCubeFace(),D=e.getActiveMipmapLevel(),A=e.state;A.setBlending(ur),A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let U=f!==ji&&this.type===ji,I=f===ji&&this.type!==ji;for(let j=0,q=E.length;j<q;j++){let K=E[j],ee=K.shadow;if(ee===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(ee.autoUpdate===!1&&ee.needsUpdate===!1)continue;a.copy(ee.mapSize);let de=ee.getFrameExtents();if(a.multiply(de),n.copy(ee.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(n.x=Math.floor(c/de.x),a.x=n.x*de.x,ee.mapSize.x=n.x),a.y>c&&(n.y=Math.floor(c/de.y),a.y=n.y*de.y,ee.mapSize.y=n.y)),ee.map===null||U===!0||I===!0){let Ne=this.type!==ji?{minFilter:jt,magFilter:jt}:{};ee.map!==null&&ee.map.dispose(),ee.map=new Fi(a.x,a.y,Ne),ee.map.texture.name=K.name+".shadowMap",ee.camera.updateProjectionMatrix()}e.setRenderTarget(ee.map),e.clear();let Me=ee.getViewportCount();for(let Ne=0;Ne<Me;Ne++){let je=ee.getViewport(Ne);s.set(n.x*je.x,n.y*je.y,n.x*je.z,n.y*je.w),A.viewport(s),ee.updateMatrices(K,Ne),r=ee.getFrustum(),b(C,V,ee.camera,K,this.type)}ee.isPointLightShadow!==!0&&this.type===ji&&y(ee,V),ee.needsUpdate=!1}f=this.type,m.needsUpdate=!1,e.setRenderTarget(T,S,D)};function y(E,C){let V=t.update(g);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Fi(a.x,a.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(C,null,V,d,g,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(C,null,V,p,g,null)}function _(E,C,V,T){let S=null,D=V.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)S=D;else if(S=V.isPointLight===!0?l:o,e.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let A=S.uuid,U=C.uuid,I=h[A];I===void 0&&(I={},h[A]=I);let j=I[U];j===void 0&&(j=S.clone(),I[U]=j,C.addEventListener("dispose",O)),S=j}if(S.visible=C.visible,S.wireframe=C.wireframe,T===ji?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:u[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,V.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let A=e.properties.get(S);A.light=V}return S}function b(E,C,V,T,S){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===ji)&&(!E.frustumCulled||r.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,E.matrixWorld);let A=t.update(E),U=E.material;if(Array.isArray(U)){let I=A.groups;for(let j=0,q=I.length;j<q;j++){let K=I[j],ee=U[K.materialIndex];if(ee&&ee.visible){let de=_(E,ee,T,S);E.onBeforeShadow(e,E,C,V,A,de,K),e.renderBufferDirect(V,null,A,de,E,K),E.onAfterShadow(e,E,C,V,A,de,K)}}}else if(U.visible){let I=_(E,U,T,S);E.onBeforeShadow(e,E,C,V,A,I,null),e.renderBufferDirect(V,null,A,I,E,null),E.onAfterShadow(e,E,C,V,A,I,null)}}let D=E.children;for(let A=0,U=D.length;A<U;A++)b(D[A],C,V,T,S)}function O(E){E.target.removeEventListener("dispose",O);for(let C in h){let V=h[C],T=E.target.uuid;T in V&&(V[T].dispose(),delete V[T])}}}var J3={[Vo]:Go,[Ho]:jo,[Wo]:qo,[xa]:Xo,[Go]:Vo,[jo]:Ho,[qo]:Wo,[Xo]:xa};function Q3(e,t){function i(){let Y=!1,ge=new lt,ne=null,ce=new lt(0,0,0,0);return{setMask:function(Re){ne!==Re&&!Y&&(e.colorMask(Re,Re,Re,Re),ne=Re)},setLocked:function(Re){Y=Re},setClear:function(Re,we,tt,_t,gt){gt===!0&&(Re*=_t,we*=_t,tt*=_t),ge.set(Re,we,tt,_t),ce.equals(ge)===!1&&(e.clearColor(Re,we,tt,_t),ce.copy(ge))},reset:function(){Y=!1,ne=null,ce.set(-1,0,0,0)}}}function r(){let Y=!1,ge=!1,ne=null,ce=null,Re=null;return{setReversed:function(we){if(ge!==we){let tt=t.get("EXT_clip_control");ge?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT);let _t=Re;Re=null,this.setClear(_t)}ge=we},getReversed:function(){return ge},setTest:function(we){we?ye(e.DEPTH_TEST):Ge(e.DEPTH_TEST)},setMask:function(we){ne!==we&&!Y&&(e.depthMask(we),ne=we)},setFunc:function(we){if(ge&&(we=J3[we]),ce!==we){switch(we){case Vo:e.depthFunc(e.NEVER);break;case Go:e.depthFunc(e.ALWAYS);break;case Ho:e.depthFunc(e.LESS);break;case xa:e.depthFunc(e.LEQUAL);break;case Wo:e.depthFunc(e.EQUAL);break;case Xo:e.depthFunc(e.GEQUAL);break;case jo:e.depthFunc(e.GREATER);break;case qo:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ce=we}},setLocked:function(we){Y=we},setClear:function(we){Re!==we&&(ge&&(we=1-we),e.clearDepth(we),Re=we)},reset:function(){Y=!1,ne=null,ce=null,Re=null,ge=!1}}}function a(){let Y=!1,ge=null,ne=null,ce=null,Re=null,we=null,tt=null,_t=null,gt=null;return{setTest:function(ot){Y||(ot?ye(e.STENCIL_TEST):Ge(e.STENCIL_TEST))},setMask:function(ot){ge!==ot&&!Y&&(e.stencilMask(ot),ge=ot)},setFunc:function(ot,wi,_i){(ne!==ot||ce!==wi||Re!==_i)&&(e.stencilFunc(ot,wi,_i),ne=ot,ce=wi,Re=_i)},setOp:function(ot,wi,_i){(we!==ot||tt!==wi||_t!==_i)&&(e.stencilOp(ot,wi,_i),we=ot,tt=wi,_t=_i)},setLocked:function(ot){Y=ot},setClear:function(ot){gt!==ot&&(e.clearStencil(ot),gt=ot)},reset:function(){Y=!1,ge=null,ne=null,ce=null,Re=null,we=null,tt=null,_t=null,gt=null}}}let n=new i,s=new r,o=new a,l=new WeakMap,h=new WeakMap,c={},u={},d=new WeakMap,p=[],v=null,g=!1,m=null,f=null,y=null,_=null,b=null,O=null,E=null,C=new Pe(0,0,0),V=0,T=!1,S=null,D=null,A=null,U=null,I=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,K=0,ee=e.getParameter(e.VERSION);ee.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(ee)[1]),q=K>=1):ee.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),q=K>=2);let de=null,Me={},Ne=e.getParameter(e.SCISSOR_BOX),je=e.getParameter(e.VIEWPORT),ae=new lt().fromArray(Ne),oe=new lt().fromArray(je);function De(Y,ge,ne,ce){let Re=new Uint8Array(4),we=e.createTexture();e.bindTexture(Y,we),e.texParameteri(Y,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(Y,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let tt=0;tt<ne;tt++)Y===e.TEXTURE_3D||Y===e.TEXTURE_2D_ARRAY?e.texImage3D(ge,0,e.RGBA,1,1,ce,0,e.RGBA,e.UNSIGNED_BYTE,Re):e.texImage2D(ge+tt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Re);return we}let Ue={};Ue[e.TEXTURE_2D]=De(e.TEXTURE_2D,e.TEXTURE_2D,1),Ue[e.TEXTURE_CUBE_MAP]=De(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[e.TEXTURE_2D_ARRAY]=De(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ue[e.TEXTURE_3D]=De(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ye(e.DEPTH_TEST),s.setFunc(xa),Q(!1),J(ql),ye(e.CULL_FACE),x(ur);function ye(Y){c[Y]!==!0&&(e.enable(Y),c[Y]=!0)}function Ge(Y){c[Y]!==!1&&(e.disable(Y),c[Y]=!1)}function Ze(Y,ge){return u[Y]!==ge?(e.bindFramebuffer(Y,ge),u[Y]=ge,Y===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=ge),Y===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=ge),!0):!1}function He(Y,ge){let ne=p,ce=!1;if(Y){ne=d.get(ge),ne===void 0&&(ne=[],d.set(ge,ne));let Re=Y.textures;if(ne.length!==Re.length||ne[0]!==e.COLOR_ATTACHMENT0){for(let we=0,tt=Re.length;we<tt;we++)ne[we]=e.COLOR_ATTACHMENT0+we;ne.length=Re.length,ce=!0}}else ne[0]!==e.BACK&&(ne[0]=e.BACK,ce=!0);ce&&e.drawBuffers(ne)}function le(Y){return v!==Y?(e.useProgram(Y),v=Y,!0):!1}let be={[Rr]:e.FUNC_ADD,[Ad]:e.FUNC_SUBTRACT,[Cd]:e.FUNC_REVERSE_SUBTRACT};be[Rd]=e.MIN,be[Ld]=e.MAX;let B={[Id]:e.ZERO,[Pd]:e.ONE,[Ud]:e.SRC_COLOR,[ko]:e.SRC_ALPHA,[kd]:e.SRC_ALPHA_SATURATE,[Fd]:e.DST_COLOR,[Nd]:e.DST_ALPHA,[Dd]:e.ONE_MINUS_SRC_COLOR,[zo]:e.ONE_MINUS_SRC_ALPHA,[Bd]:e.ONE_MINUS_DST_COLOR,[Od]:e.ONE_MINUS_DST_ALPHA,[zd]:e.CONSTANT_COLOR,[Vd]:e.ONE_MINUS_CONSTANT_COLOR,[Gd]:e.CONSTANT_ALPHA,[Hd]:e.ONE_MINUS_CONSTANT_ALPHA};function x(Y,ge,ne,ce,Re,we,tt,_t,gt,ot){if(Y===ur){g===!0&&(Ge(e.BLEND),g=!1);return}if(g===!1&&(ye(e.BLEND),g=!0),Y!==Ed){if(Y!==m||ot!==T){if((f!==Rr||b!==Rr)&&(e.blendEquation(e.FUNC_ADD),f=Rr,b=Rr),ot)switch(Y){case ma:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Yl:e.blendFunc(e.ONE,e.ONE);break;case Zl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Jl:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case ma:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Yl:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case Zl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Jl:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}y=null,_=null,O=null,E=null,C.set(0,0,0),V=0,m=Y,T=ot}return}Re=Re||ge,we=we||ne,tt=tt||ce,(ge!==f||Re!==b)&&(e.blendEquationSeparate(be[ge],be[Re]),f=ge,b=Re),(ne!==y||ce!==_||we!==O||tt!==E)&&(e.blendFuncSeparate(B[ne],B[ce],B[we],B[tt]),y=ne,_=ce,O=we,E=tt),(_t.equals(C)===!1||gt!==V)&&(e.blendColor(_t.r,_t.g,_t.b,gt),C.copy(_t),V=gt),m=Y,T=!1}function X(Y,ge){Y.side===qi?Ge(e.CULL_FACE):ye(e.CULL_FACE);let ne=Y.side===ai;ge&&(ne=!ne),Q(ne),Y.blending===ma&&Y.transparent===!1?x(ur):x(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),s.setFunc(Y.depthFunc),s.setTest(Y.depthTest),s.setMask(Y.depthWrite),n.setMask(Y.colorWrite);let ce=Y.stencilWrite;o.setTest(ce),ce&&(o.setMask(Y.stencilWriteMask),o.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),o.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),he(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?ye(e.SAMPLE_ALPHA_TO_COVERAGE):Ge(e.SAMPLE_ALPHA_TO_COVERAGE)}function Q(Y){S!==Y&&(Y?e.frontFace(e.CW):e.frontFace(e.CCW),S=Y)}function J(Y){Y!==wd?(ye(e.CULL_FACE),Y!==D&&(Y===ql?e.cullFace(e.BACK):Y===Td?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ge(e.CULL_FACE),D=Y}function fe(Y){Y!==A&&(q&&e.lineWidth(Y),A=Y)}function he(Y,ge,ne){Y?(ye(e.POLYGON_OFFSET_FILL),(U!==ge||I!==ne)&&(e.polygonOffset(ge,ne),U=ge,I=ne)):Ge(e.POLYGON_OFFSET_FILL)}function ve(Y){Y?ye(e.SCISSOR_TEST):Ge(e.SCISSOR_TEST)}function L(Y){Y===void 0&&(Y=e.TEXTURE0+j-1),de!==Y&&(e.activeTexture(Y),de=Y)}function w(Y,ge,ne){ne===void 0&&(de===null?ne=e.TEXTURE0+j-1:ne=de);let ce=Me[ne];ce===void 0&&(ce={type:void 0,texture:void 0},Me[ne]=ce),(ce.type!==Y||ce.texture!==ge)&&(de!==ne&&(e.activeTexture(ne),de=ne),e.bindTexture(Y,ge||Ue[Y]),ce.type=Y,ce.texture=ge)}function Z(){let Y=Me[de];Y!==void 0&&Y.type!==void 0&&(e.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function re(){try{e.compressedTexImage2D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function se(){try{e.compressedTexImage3D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ie(){try{e.texSubImage2D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Te(){try{e.texSubImage3D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function _e(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Le(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function We(){try{e.texStorage2D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function xe(){try{e.texStorage3D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ce(){try{e.texImage2D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Xe(){try{e.texImage3D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function qe(Y){ae.equals(Y)===!1&&(e.scissor(Y.x,Y.y,Y.z,Y.w),ae.copy(Y))}function Ie(Y){oe.equals(Y)===!1&&(e.viewport(Y.x,Y.y,Y.z,Y.w),oe.copy(Y))}function Ke(Y,ge){let ne=h.get(ge);ne===void 0&&(ne=new WeakMap,h.set(ge,ne));let ce=ne.get(Y);ce===void 0&&(ce=e.getUniformBlockIndex(ge,Y.name),ne.set(Y,ce))}function Qe(Y,ge){let ne=h.get(ge).get(Y);l.get(ge)!==ne&&(e.uniformBlockBinding(ge,ne,Y.__bindingPointIndex),l.set(ge,ne))}function mt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),c={},de=null,Me={},u={},d=new WeakMap,p=[],v=null,g=!1,m=null,f=null,y=null,_=null,b=null,O=null,E=null,C=new Pe(0,0,0),V=0,T=!1,S=null,D=null,A=null,U=null,I=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:ye,disable:Ge,bindFramebuffer:Ze,drawBuffers:He,useProgram:le,setBlending:x,setMaterial:X,setFlipSided:Q,setCullFace:J,setLineWidth:fe,setPolygonOffset:he,setScissorTest:ve,activeTexture:L,bindTexture:w,unbindTexture:Z,compressedTexImage2D:re,compressedTexImage3D:se,texImage2D:Ce,texImage3D:Xe,updateUBOMapping:Ke,uniformBlockBinding:Qe,texStorage2D:We,texStorage3D:xe,texSubImage2D:ie,texSubImage3D:Te,compressedTexSubImage2D:_e,compressedTexSubImage3D:Le,scissor:qe,viewport:Ie,reset:mt}}function $3(e,t){let i=e.image&&e.image.width?e.image.width/e.image.height:1;return i>t?(e.repeat.x=1,e.repeat.y=i/t,e.offset.x=0,e.offset.y=(1-e.repeat.y)/2):(e.repeat.x=t/i,e.repeat.y=1,e.offset.x=(1-e.repeat.x)/2,e.offset.y=0),e}function K3(e,t){let i=e.image&&e.image.width?e.image.width/e.image.height:1;return i>t?(e.repeat.x=t/i,e.repeat.y=1,e.offset.x=(1-e.repeat.x)/2,e.offset.y=0):(e.repeat.x=1,e.repeat.y=i/t,e.offset.x=0,e.offset.y=(1-e.repeat.y)/2),e}function ex(e){return e.repeat.x=1,e.repeat.y=1,e.offset.x=0,e.offset.y=0,e}function rh(e,t,i,r){let a=tx(r);switch(i){case gh:return e*t;case _h:return e*t;case xh:return e*t*2;case P0:return e*t/a.components*a.byteLength;case Ss:return e*t/a.components*a.byteLength;case yh:return e*t*2/a.components*a.byteLength;case U0:return e*t*2/a.components*a.byteLength;case vh:return e*t*3/a.components*a.byteLength;case ri:return e*t*4/a.components*a.byteLength;case D0:return e*t*4/a.components*a.byteLength;case Zn:case Jn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Qn:case $n:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Zo:case Qo:return Math.max(e,16)*Math.max(t,8)/4;case Yo:case Jo:return Math.max(e,8)*Math.max(t,8)/2;case $o:case Ko:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case e0:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case t0:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case i0:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case r0:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case a0:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case n0:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case s0:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case o0:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case l0:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case h0:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case c0:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case u0:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case d0:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case p0:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case f0:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Kn:case m0:case g0:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Mh:case v0:return Math.ceil(e/4)*Math.ceil(t/4)*8;case _0:case x0:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function tx(e){switch(e){case Qi:case ph:return{byteLength:1,components:1};case hn:case fh:case fn:return{byteLength:2,components:1};case L0:case I0:return{byteLength:2,components:4};case gr:case R0:case di:return{byteLength:4,components:1};case mh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}var ix={contain:$3,cover:K3,fill:ex,getByteLength:rh};function rx(e,t,i,r,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new me,c=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(L,w){return p?new OffscreenCanvas(L,w):us("canvas")}function g(L,w,Z){let re=1,se=ve(L);if((se.width>Z||se.height>Z)&&(re=Z/Math.max(se.width,se.height)),re<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ie=Math.floor(re*se.width),Te=Math.floor(re*se.height);u===void 0&&(u=v(ie,Te));let _e=w?v(ie,Te):u;return _e.width=ie,_e.height=Te,_e.getContext("2d").drawImage(L,0,0,ie,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ie+"x"+Te+")."),_e}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),L;return L}function m(L){return L.generateMipmaps}function f(L){e.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?e.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function _(L,w,Z,re,se=!1){if(L!==null){if(e[L]!==void 0)return e[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ie=w;if(w===e.RED&&(Z===e.FLOAT&&(ie=e.R32F),Z===e.HALF_FLOAT&&(ie=e.R16F),Z===e.UNSIGNED_BYTE&&(ie=e.R8)),w===e.RED_INTEGER&&(Z===e.UNSIGNED_BYTE&&(ie=e.R8UI),Z===e.UNSIGNED_SHORT&&(ie=e.R16UI),Z===e.UNSIGNED_INT&&(ie=e.R32UI),Z===e.BYTE&&(ie=e.R8I),Z===e.SHORT&&(ie=e.R16I),Z===e.INT&&(ie=e.R32I)),w===e.RG&&(Z===e.FLOAT&&(ie=e.RG32F),Z===e.HALF_FLOAT&&(ie=e.RG16F),Z===e.UNSIGNED_BYTE&&(ie=e.RG8)),w===e.RG_INTEGER&&(Z===e.UNSIGNED_BYTE&&(ie=e.RG8UI),Z===e.UNSIGNED_SHORT&&(ie=e.RG16UI),Z===e.UNSIGNED_INT&&(ie=e.RG32UI),Z===e.BYTE&&(ie=e.RG8I),Z===e.SHORT&&(ie=e.RG16I),Z===e.INT&&(ie=e.RG32I)),w===e.RGB_INTEGER&&(Z===e.UNSIGNED_BYTE&&(ie=e.RGB8UI),Z===e.UNSIGNED_SHORT&&(ie=e.RGB16UI),Z===e.UNSIGNED_INT&&(ie=e.RGB32UI),Z===e.BYTE&&(ie=e.RGB8I),Z===e.SHORT&&(ie=e.RGB16I),Z===e.INT&&(ie=e.RGB32I)),w===e.RGBA_INTEGER&&(Z===e.UNSIGNED_BYTE&&(ie=e.RGBA8UI),Z===e.UNSIGNED_SHORT&&(ie=e.RGBA16UI),Z===e.UNSIGNED_INT&&(ie=e.RGBA32UI),Z===e.BYTE&&(ie=e.RGBA8I),Z===e.SHORT&&(ie=e.RGBA16I),Z===e.INT&&(ie=e.RGBA32I)),w===e.RGB&&Z===e.UNSIGNED_INT_5_9_9_9_REV&&(ie=e.RGB9_E5),w===e.RGBA){let Te=se?ws:st.getTransfer(re);Z===e.FLOAT&&(ie=e.RGBA32F),Z===e.HALF_FLOAT&&(ie=e.RGBA16F),Z===e.UNSIGNED_BYTE&&(ie=Te===ut?e.SRGB8_ALPHA8:e.RGBA8),Z===e.UNSIGNED_SHORT_4_4_4_4&&(ie=e.RGBA4),Z===e.UNSIGNED_SHORT_5_5_5_1&&(ie=e.RGB5_A1)}return(ie===e.R16F||ie===e.R32F||ie===e.RG16F||ie===e.RG32F||ie===e.RGBA16F||ie===e.RGBA32F)&&t.get("EXT_color_buffer_float"),ie}function b(L,w){let Z;return L?w===null||w===gr||w===ya?Z=e.DEPTH24_STENCIL8:w===di?Z=e.DEPTH32F_STENCIL8:w===hn&&(Z=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===gr||w===ya?Z=e.DEPTH_COMPONENT24:w===di?Z=e.DEPTH_COMPONENT32F:w===hn&&(Z=e.DEPTH_COMPONENT16),Z}function O(L,w){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==jt&&L.minFilter!==kt?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function E(L){let w=L.target;w.removeEventListener("dispose",E),V(w),w.isVideoTexture&&c.delete(w)}function C(L){let w=L.target;w.removeEventListener("dispose",C),S(w)}function V(L){let w=r.get(L);if(w.__webglInit===void 0)return;let Z=L.source,re=d.get(Z);if(re){let se=re[w.__cacheKey];se.usedTimes--,se.usedTimes===0&&T(L),Object.keys(re).length===0&&d.delete(Z)}r.remove(L)}function T(L){let w=r.get(L);e.deleteTexture(w.__webglTexture);let Z=L.source,re=d.get(Z);delete re[w.__cacheKey],s.memory.textures--}function S(L){let w=r.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),r.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(w.__webglFramebuffer[re]))for(let se=0;se<w.__webglFramebuffer[re].length;se++)e.deleteFramebuffer(w.__webglFramebuffer[re][se]);else e.deleteFramebuffer(w.__webglFramebuffer[re]);w.__webglDepthbuffer&&e.deleteRenderbuffer(w.__webglDepthbuffer[re])}else{if(Array.isArray(w.__webglFramebuffer))for(let re=0;re<w.__webglFramebuffer.length;re++)e.deleteFramebuffer(w.__webglFramebuffer[re]);else e.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&e.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&e.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let re=0;re<w.__webglColorRenderbuffer.length;re++)w.__webglColorRenderbuffer[re]&&e.deleteRenderbuffer(w.__webglColorRenderbuffer[re]);w.__webglDepthRenderbuffer&&e.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Z=L.textures;for(let re=0,se=Z.length;re<se;re++){let ie=r.get(Z[re]);ie.__webglTexture&&(e.deleteTexture(ie.__webglTexture),s.memory.textures--),r.remove(Z[re])}r.remove(L)}let D=0;function A(){D=0}function U(){let L=D;return L>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+a.maxTextures),D+=1,L}function I(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function j(L,w){let Z=r.get(L);if(L.isVideoTexture&&fe(L),L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){let re=L.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{oe(Z,L,w);return}}i.bindTexture(e.TEXTURE_2D,Z.__webglTexture,e.TEXTURE0+w)}function q(L,w){let Z=r.get(L);if(L.version>0&&Z.__version!==L.version){oe(Z,L,w);return}i.bindTexture(e.TEXTURE_2D_ARRAY,Z.__webglTexture,e.TEXTURE0+w)}function K(L,w){let Z=r.get(L);if(L.version>0&&Z.__version!==L.version){oe(Z,L,w);return}i.bindTexture(e.TEXTURE_3D,Z.__webglTexture,e.TEXTURE0+w)}function ee(L,w){let Z=r.get(L);if(L.version>0&&Z.__version!==L.version){De(Z,L,w);return}i.bindTexture(e.TEXTURE_CUBE_MAP,Z.__webglTexture,e.TEXTURE0+w)}let de={[ns]:e.REPEAT,[Ri]:e.CLAMP_TO_EDGE,[ss]:e.MIRRORED_REPEAT},Me={[jt]:e.NEAREST,[dh]:e.NEAREST_MIPMAP_NEAREST,[rn]:e.NEAREST_MIPMAP_LINEAR,[kt]:e.LINEAR,[Yn]:e.LINEAR_MIPMAP_NEAREST,[Yi]:e.LINEAR_MIPMAP_LINEAR},Ne={[sp]:e.NEVER,[dp]:e.ALWAYS,[op]:e.LESS,[Sh]:e.LEQUAL,[lp]:e.EQUAL,[up]:e.GEQUAL,[hp]:e.GREATER,[cp]:e.NOTEQUAL};function je(L,w){if(w.type===di&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===kt||w.magFilter===Yn||w.magFilter===rn||w.magFilter===Yi||w.minFilter===kt||w.minFilter===Yn||w.minFilter===rn||w.minFilter===Yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(L,e.TEXTURE_WRAP_S,de[w.wrapS]),e.texParameteri(L,e.TEXTURE_WRAP_T,de[w.wrapT]),(L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY)&&e.texParameteri(L,e.TEXTURE_WRAP_R,de[w.wrapR]),e.texParameteri(L,e.TEXTURE_MAG_FILTER,Me[w.magFilter]),e.texParameteri(L,e.TEXTURE_MIN_FILTER,Me[w.minFilter]),w.compareFunction&&(e.texParameteri(L,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(L,e.TEXTURE_COMPARE_FUNC,Ne[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===jt||w.minFilter!==rn&&w.minFilter!==Yi||w.type===di&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||r.get(w).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");e.texParameterf(L,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,a.getMaxAnisotropy())),r.get(w).__currentAnisotropy=w.anisotropy}}}function ae(L,w){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",E));let re=w.source,se=d.get(re);se===void 0&&(se={},d.set(re,se));let ie=I(w);if(ie!==L.__cacheKey){se[ie]===void 0&&(se[ie]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,Z=!0),se[ie].usedTimes++;let Te=se[L.__cacheKey];Te!==void 0&&(se[L.__cacheKey].usedTimes--,Te.usedTimes===0&&T(w)),L.__cacheKey=ie,L.__webglTexture=se[ie].texture}return Z}function oe(L,w,Z){let re=e.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(re=e.TEXTURE_2D_ARRAY),w.isData3DTexture&&(re=e.TEXTURE_3D);let se=ae(L,w),ie=w.source;i.bindTexture(re,L.__webglTexture,e.TEXTURE0+Z);let Te=r.get(ie);if(ie.version!==Te.__version||se===!0){i.activeTexture(e.TEXTURE0+Z);let _e=st.getPrimaries(st.workingColorSpace),Le=w.colorSpace===lr?null:st.getPrimaries(w.colorSpace),We=w.colorSpace===lr||_e===Le?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let xe=g(w.image,!1,a.maxTextureSize);xe=he(w,xe);let Ce=n.convert(w.format,w.colorSpace),Xe=n.convert(w.type),qe=_(w.internalFormat,Ce,Xe,w.colorSpace,w.isVideoTexture);je(re,w);let Ie,Ke=w.mipmaps,Qe=w.isVideoTexture!==!0,mt=Te.__version===void 0||se===!0,Y=ie.dataReady,ge=O(w,xe);if(w.isDepthTexture)qe=b(w.format===Ma,w.type),mt&&(Qe?i.texStorage2D(e.TEXTURE_2D,1,qe,xe.width,xe.height):i.texImage2D(e.TEXTURE_2D,0,qe,xe.width,xe.height,0,Ce,Xe,null));else if(w.isDataTexture)if(Ke.length>0){Qe&&mt&&i.texStorage2D(e.TEXTURE_2D,ge,qe,Ke[0].width,Ke[0].height);for(let ne=0,ce=Ke.length;ne<ce;ne++)Ie=Ke[ne],Qe?Y&&i.texSubImage2D(e.TEXTURE_2D,ne,0,0,Ie.width,Ie.height,Ce,Xe,Ie.data):i.texImage2D(e.TEXTURE_2D,ne,qe,Ie.width,Ie.height,0,Ce,Xe,Ie.data);w.generateMipmaps=!1}else Qe?(mt&&i.texStorage2D(e.TEXTURE_2D,ge,qe,xe.width,xe.height),Y&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,xe.width,xe.height,Ce,Xe,xe.data)):i.texImage2D(e.TEXTURE_2D,0,qe,xe.width,xe.height,0,Ce,Xe,xe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Qe&&mt&&i.texStorage3D(e.TEXTURE_2D_ARRAY,ge,qe,Ke[0].width,Ke[0].height,xe.depth);for(let ne=0,ce=Ke.length;ne<ce;ne++)if(Ie=Ke[ne],w.format!==ri)if(Ce!==null)if(Qe){if(Y)if(w.layerUpdates.size>0){let Re=rh(Ie.width,Ie.height,w.format,w.type);for(let we of w.layerUpdates){let tt=Ie.data.subarray(we*Re/Ie.data.BYTES_PER_ELEMENT,(we+1)*Re/Ie.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,we,Ie.width,Ie.height,1,Ce,tt)}w.clearLayerUpdates()}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,0,Ie.width,Ie.height,xe.depth,Ce,Ie.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ne,qe,Ie.width,Ie.height,xe.depth,0,Ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qe?Y&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,0,Ie.width,Ie.height,xe.depth,Ce,Xe,Ie.data):i.texImage3D(e.TEXTURE_2D_ARRAY,ne,qe,Ie.width,Ie.height,xe.depth,0,Ce,Xe,Ie.data)}else{Qe&&mt&&i.texStorage2D(e.TEXTURE_2D,ge,qe,Ke[0].width,Ke[0].height);for(let ne=0,ce=Ke.length;ne<ce;ne++)Ie=Ke[ne],w.format!==ri?Ce!==null?Qe?Y&&i.compressedTexSubImage2D(e.TEXTURE_2D,ne,0,0,Ie.width,Ie.height,Ce,Ie.data):i.compressedTexImage2D(e.TEXTURE_2D,ne,qe,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qe?Y&&i.texSubImage2D(e.TEXTURE_2D,ne,0,0,Ie.width,Ie.height,Ce,Xe,Ie.data):i.texImage2D(e.TEXTURE_2D,ne,qe,Ie.width,Ie.height,0,Ce,Xe,Ie.data)}else if(w.isDataArrayTexture)if(Qe){if(mt&&i.texStorage3D(e.TEXTURE_2D_ARRAY,ge,qe,xe.width,xe.height,xe.depth),Y)if(w.layerUpdates.size>0){let ne=rh(xe.width,xe.height,w.format,w.type);for(let ce of w.layerUpdates){let Re=xe.data.subarray(ce*ne/xe.data.BYTES_PER_ELEMENT,(ce+1)*ne/xe.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ce,xe.width,xe.height,1,Ce,Xe,Re)}w.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Ce,Xe,xe.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,qe,xe.width,xe.height,xe.depth,0,Ce,Xe,xe.data);else if(w.isData3DTexture)Qe?(mt&&i.texStorage3D(e.TEXTURE_3D,ge,qe,xe.width,xe.height,xe.depth),Y&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Ce,Xe,xe.data)):i.texImage3D(e.TEXTURE_3D,0,qe,xe.width,xe.height,xe.depth,0,Ce,Xe,xe.data);else if(w.isFramebufferTexture){if(mt)if(Qe)i.texStorage2D(e.TEXTURE_2D,ge,qe,xe.width,xe.height);else{let ne=xe.width,ce=xe.height;for(let Re=0;Re<ge;Re++)i.texImage2D(e.TEXTURE_2D,Re,qe,ne,ce,0,Ce,Xe,null),ne>>=1,ce>>=1}}else if(Ke.length>0){if(Qe&&mt){let ne=ve(Ke[0]);i.texStorage2D(e.TEXTURE_2D,ge,qe,ne.width,ne.height)}for(let ne=0,ce=Ke.length;ne<ce;ne++)Ie=Ke[ne],Qe?Y&&i.texSubImage2D(e.TEXTURE_2D,ne,0,0,Ce,Xe,Ie):i.texImage2D(e.TEXTURE_2D,ne,qe,Ce,Xe,Ie);w.generateMipmaps=!1}else if(Qe){if(mt){let ne=ve(xe);i.texStorage2D(e.TEXTURE_2D,ge,qe,ne.width,ne.height)}Y&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,Ce,Xe,xe)}else i.texImage2D(e.TEXTURE_2D,0,qe,Ce,Xe,xe);m(w)&&f(re),Te.__version=ie.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function De(L,w,Z){if(w.image.length!==6)return;let re=ae(L,w),se=w.source;i.bindTexture(e.TEXTURE_CUBE_MAP,L.__webglTexture,e.TEXTURE0+Z);let ie=r.get(se);if(se.version!==ie.__version||re===!0){i.activeTexture(e.TEXTURE0+Z);let Te=st.getPrimaries(st.workingColorSpace),_e=w.colorSpace===lr?null:st.getPrimaries(w.colorSpace),Le=w.colorSpace===lr||Te===_e?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let We=w.isCompressedTexture||w.image[0].isCompressedTexture,xe=w.image[0]&&w.image[0].isDataTexture,Ce=[];for(let ce=0;ce<6;ce++)!We&&!xe?Ce[ce]=g(w.image[ce],!0,a.maxCubemapSize):Ce[ce]=xe?w.image[ce].image:w.image[ce],Ce[ce]=he(w,Ce[ce]);let Xe=Ce[0],qe=n.convert(w.format,w.colorSpace),Ie=n.convert(w.type),Ke=_(w.internalFormat,qe,Ie,w.colorSpace),Qe=w.isVideoTexture!==!0,mt=ie.__version===void 0||re===!0,Y=se.dataReady,ge=O(w,Xe);je(e.TEXTURE_CUBE_MAP,w);let ne;if(We){Qe&&mt&&i.texStorage2D(e.TEXTURE_CUBE_MAP,ge,Ke,Xe.width,Xe.height);for(let ce=0;ce<6;ce++){ne=Ce[ce].mipmaps;for(let Re=0;Re<ne.length;Re++){let we=ne[Re];w.format!==ri?qe!==null?Qe?Y&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re,0,0,we.width,we.height,qe,we.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re,Ke,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?Y&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re,0,0,we.width,we.height,qe,Ie,we.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re,Ke,we.width,we.height,0,qe,Ie,we.data)}}}else{if(ne=w.mipmaps,Qe&&mt){ne.length>0&&ge++;let ce=ve(Ce[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,ge,Ke,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(xe){Qe?Y&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Ce[ce].width,Ce[ce].height,qe,Ie,Ce[ce].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ke,Ce[ce].width,Ce[ce].height,0,qe,Ie,Ce[ce].data);for(let Re=0;Re<ne.length;Re++){let we=ne[Re].image[ce].image;Qe?Y&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re+1,0,0,we.width,we.height,qe,Ie,we.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re+1,Ke,we.width,we.height,0,qe,Ie,we.data)}}else{Qe?Y&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,qe,Ie,Ce[ce]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ke,qe,Ie,Ce[ce]);for(let Re=0;Re<ne.length;Re++){let we=ne[Re];Qe?Y&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re+1,0,0,qe,Ie,we.image[ce]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re+1,Ke,qe,Ie,we.image[ce])}}}m(w)&&f(e.TEXTURE_CUBE_MAP),ie.__version=se.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Ue(L,w,Z,re,se,ie){let Te=n.convert(Z.format,Z.colorSpace),_e=n.convert(Z.type),Le=_(Z.internalFormat,Te,_e,Z.colorSpace),We=r.get(w),xe=r.get(Z);if(xe.__renderTarget=w,!We.__hasExternalTextures){let Ce=Math.max(1,w.width>>ie),Xe=Math.max(1,w.height>>ie);se===e.TEXTURE_3D||se===e.TEXTURE_2D_ARRAY?i.texImage3D(se,ie,Le,Ce,Xe,w.depth,0,Te,_e,null):i.texImage2D(se,ie,Le,Ce,Xe,0,Te,_e,null)}i.bindFramebuffer(e.FRAMEBUFFER,L),J(w)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,se,xe.__webglTexture,0,Q(w)):(se===e.TEXTURE_2D||se>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,re,se,xe.__webglTexture,ie),i.bindFramebuffer(e.FRAMEBUFFER,null)}function ye(L,w,Z){if(e.bindRenderbuffer(e.RENDERBUFFER,L),w.depthBuffer){let re=w.depthTexture,se=re&&re.isDepthTexture?re.type:null,ie=b(w.stencilBuffer,se),Te=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,_e=Q(w);J(w)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e,ie,w.width,w.height):Z?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e,ie,w.width,w.height):e.renderbufferStorage(e.RENDERBUFFER,ie,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Te,e.RENDERBUFFER,L)}else{let re=w.textures;for(let se=0;se<re.length;se++){let ie=re[se],Te=n.convert(ie.format,ie.colorSpace),_e=n.convert(ie.type),Le=_(ie.internalFormat,Te,_e,ie.colorSpace),We=Q(w);Z&&J(w)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,We,Le,w.width,w.height):J(w)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,We,Le,w.width,w.height):e.renderbufferStorage(e.RENDERBUFFER,Le,w.width,w.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ge(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(e.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=r.get(w.depthTexture);Z.__renderTarget=w,(!Z.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),j(w.depthTexture,0);let re=Z.__webglTexture,se=Q(w);if(w.depthTexture.format===ga)J(w)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,re,0,se):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,re,0);else if(w.depthTexture.format===Ma)J(w)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,re,0,se):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function Ze(L){let w=r.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let re=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),re){let se=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,re.removeEventListener("dispose",se)};re.addEventListener("dispose",se),w.__depthDisposeCallback=se}w.__boundDepthTexture=re}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");Ge(w.__webglFramebuffer,L)}else if(Z){w.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(i.bindFramebuffer(e.FRAMEBUFFER,w.__webglFramebuffer[re]),w.__webglDepthbuffer[re]===void 0)w.__webglDepthbuffer[re]=e.createRenderbuffer(),ye(w.__webglDepthbuffer[re],L,!1);else{let se=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ie=w.__webglDepthbuffer[re];e.bindRenderbuffer(e.RENDERBUFFER,ie),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,ie)}}else if(i.bindFramebuffer(e.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=e.createRenderbuffer(),ye(w.__webglDepthbuffer,L,!1);else{let re=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,se=w.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,se),e.framebufferRenderbuffer(e.FRAMEBUFFER,re,e.RENDERBUFFER,se)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function He(L,w,Z){let re=r.get(L);w!==void 0&&Ue(re.__webglFramebuffer,L,L.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),Z!==void 0&&Ze(L)}function le(L){let w=L.texture,Z=r.get(L),re=r.get(w);L.addEventListener("dispose",C);let se=L.textures,ie=L.isWebGLCubeRenderTarget===!0,Te=se.length>1;if(Te||(re.__webglTexture===void 0&&(re.__webglTexture=e.createTexture()),re.__version=w.version,s.memory.textures++),ie){Z.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer[_e]=[];for(let Le=0;Le<w.mipmaps.length;Le++)Z.__webglFramebuffer[_e][Le]=e.createFramebuffer()}else Z.__webglFramebuffer[_e]=e.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer=[];for(let _e=0;_e<w.mipmaps.length;_e++)Z.__webglFramebuffer[_e]=e.createFramebuffer()}else Z.__webglFramebuffer=e.createFramebuffer();if(Te)for(let _e=0,Le=se.length;_e<Le;_e++){let We=r.get(se[_e]);We.__webglTexture===void 0&&(We.__webglTexture=e.createTexture(),s.memory.textures++)}if(L.samples>0&&J(L)===!1){Z.__webglMultisampledFramebuffer=e.createFramebuffer(),Z.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let _e=0;_e<se.length;_e++){let Le=se[_e];Z.__webglColorRenderbuffer[_e]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,Z.__webglColorRenderbuffer[_e]);let We=n.convert(Le.format,Le.colorSpace),xe=n.convert(Le.type),Ce=_(Le.internalFormat,We,xe,Le.colorSpace,L.isXRRenderTarget===!0),Xe=Q(L);e.renderbufferStorageMultisample(e.RENDERBUFFER,Xe,Ce,L.width,L.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.RENDERBUFFER,Z.__webglColorRenderbuffer[_e])}e.bindRenderbuffer(e.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=e.createRenderbuffer(),ye(Z.__webglDepthRenderbuffer,L,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ie){i.bindTexture(e.TEXTURE_CUBE_MAP,re.__webglTexture),je(e.TEXTURE_CUBE_MAP,w);for(let _e=0;_e<6;_e++)if(w.mipmaps&&w.mipmaps.length>0)for(let Le=0;Le<w.mipmaps.length;Le++)Ue(Z.__webglFramebuffer[_e][Le],L,w,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Le);else Ue(Z.__webglFramebuffer[_e],L,w,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);m(w)&&f(e.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Te){for(let _e=0,Le=se.length;_e<Le;_e++){let We=se[_e],xe=r.get(We);i.bindTexture(e.TEXTURE_2D,xe.__webglTexture),je(e.TEXTURE_2D,We),Ue(Z.__webglFramebuffer,L,We,e.COLOR_ATTACHMENT0+_e,e.TEXTURE_2D,0),m(We)&&f(e.TEXTURE_2D)}i.unbindTexture()}else{let _e=e.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(_e=L.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(_e,re.__webglTexture),je(_e,w),w.mipmaps&&w.mipmaps.length>0)for(let Le=0;Le<w.mipmaps.length;Le++)Ue(Z.__webglFramebuffer[Le],L,w,e.COLOR_ATTACHMENT0,_e,Le);else Ue(Z.__webglFramebuffer,L,w,e.COLOR_ATTACHMENT0,_e,0);m(w)&&f(_e),i.unbindTexture()}L.depthBuffer&&Ze(L)}function be(L){let w=L.textures;for(let Z=0,re=w.length;Z<re;Z++){let se=w[Z];if(m(se)){let ie=y(L),Te=r.get(se).__webglTexture;i.bindTexture(ie,Te),f(ie),i.unbindTexture()}}}let B=[],x=[];function X(L){if(L.samples>0){if(J(L)===!1){let w=L.textures,Z=L.width,re=L.height,se=e.COLOR_BUFFER_BIT,ie=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Te=r.get(L),_e=w.length>1;if(_e)for(let Le=0;Le<w.length;Le++)i.bindFramebuffer(e.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Le,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,Te.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Le,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Le=0;Le<w.length;Le++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(se|=e.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(se|=e.STENCIL_BUFFER_BIT)),_e){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Te.__webglColorRenderbuffer[Le]);let We=r.get(w[Le]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,We,0)}e.blitFramebuffer(0,0,Z,re,0,0,Z,re,se,e.NEAREST),l===!0&&(B.length=0,x.length=0,B.push(e.COLOR_ATTACHMENT0+Le),L.depthBuffer&&L.resolveDepthBuffer===!1&&(B.push(ie),x.push(ie),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,x)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,B))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),_e)for(let Le=0;Le<w.length;Le++){i.bindFramebuffer(e.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Le,e.RENDERBUFFER,Te.__webglColorRenderbuffer[Le]);let We=r.get(w[Le]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,Te.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Le,e.TEXTURE_2D,We,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let w=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[w])}}}function Q(L){return Math.min(a.maxSamples,L.samples)}function J(L){let w=r.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function fe(L){let w=s.render.frame;c.get(L)!==w&&(c.set(L,w),L.update())}function he(L,w){let Z=L.colorSpace,re=L.format,se=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Z!==Sa&&Z!==lr&&(st.getTransfer(Z)===ut?(re!==ri||se!==Qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),w}function ve(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(h.width=L.naturalWidth||L.width,h.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(h.width=L.displayWidth,h.height=L.displayHeight):(h.width=L.width,h.height=L.height),h}this.allocateTextureUnit=U,this.resetTextureUnits=A,this.setTexture2D=j,this.setTexture2DArray=q,this.setTexture3D=K,this.setTextureCube=ee,this.rebindTextures=He,this.setupRenderTarget=le,this.updateRenderTargetMipmap=be,this.updateMultisampleRenderTarget=X,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=J}function Np(e,t){function i(r,a=lr){let n,s=st.getTransfer(a);if(r===Qi)return e.UNSIGNED_BYTE;if(r===L0)return e.UNSIGNED_SHORT_4_4_4_4;if(r===I0)return e.UNSIGNED_SHORT_5_5_5_1;if(r===mh)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===ph)return e.BYTE;if(r===fh)return e.SHORT;if(r===hn)return e.UNSIGNED_SHORT;if(r===R0)return e.INT;if(r===gr)return e.UNSIGNED_INT;if(r===di)return e.FLOAT;if(r===fn)return e.HALF_FLOAT;if(r===gh)return e.ALPHA;if(r===vh)return e.RGB;if(r===ri)return e.RGBA;if(r===_h)return e.LUMINANCE;if(r===xh)return e.LUMINANCE_ALPHA;if(r===ga)return e.DEPTH_COMPONENT;if(r===Ma)return e.DEPTH_STENCIL;if(r===P0)return e.RED;if(r===Ss)return e.RED_INTEGER;if(r===yh)return e.RG;if(r===U0)return e.RG_INTEGER;if(r===D0)return e.RGBA_INTEGER;if(r===Zn||r===Jn||r===Qn||r===$n)if(s===ut)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===Zn)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Jn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Qn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===$n)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===Zn)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Jn)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Qn)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===$n)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Yo||r===Zo||r===Jo||r===Qo)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===Yo)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Zo)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Jo)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Qo)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===$o||r===Ko||r===e0)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===$o||r===Ko)return s===ut?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===e0)return s===ut?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===t0||r===i0||r===r0||r===a0||r===n0||r===s0||r===o0||r===l0||r===h0||r===c0||r===u0||r===d0||r===p0||r===f0)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===t0)return s===ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===i0)return s===ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===r0)return s===ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===a0)return s===ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===n0)return s===ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===s0)return s===ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===o0)return s===ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===l0)return s===ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===h0)return s===ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===c0)return s===ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===u0)return s===ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===d0)return s===ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===p0)return s===ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===f0)return s===ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Kn||r===m0||r===g0)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===Kn)return s===ut?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===m0)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===g0)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Mh||r===v0||r===_0||r===x0)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===Kn)return n.COMPRESSED_RED_RGTC1_EXT;if(r===v0)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===_0)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===x0)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ya?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var Op=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},pa=class extends dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ax={type:"move"},Il=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],u=h.position.distanceTo(c.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(ax)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new pa;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},nx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sx=`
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

}`,ox=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new Wt,a=e.properties.get(r);a.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ki({vertexShader:nx,fragmentShader:sx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new As(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lx=class extends $i{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,h=null,c=null,u=null,d=null,p=null,v=new ox,g=t.getContextAttributes(),m=null,f=null,y=[],_=[],b=new me,O=null,E=new Xt;E.viewport=new lt;let C=new Xt;C.viewport=new lt;let V=[E,C],T=new Op,S=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let oe=y[ae];return oe===void 0&&(oe=new Il,y[ae]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(ae){let oe=y[ae];return oe===void 0&&(oe=new Il,y[ae]=oe),oe.getGripSpace()},this.getHand=function(ae){let oe=y[ae];return oe===void 0&&(oe=new Il,y[ae]=oe),oe.getHandSpace()};function A(ae){let oe=_.indexOf(ae.inputSource);if(oe===-1)return;let De=y[oe];De!==void 0&&(De.update(ae.inputSource,ae.frame,l||n),De.dispatchEvent({type:ae.type,data:ae.inputSource}))}function U(){r.removeEventListener("select",A),r.removeEventListener("selectstart",A),r.removeEventListener("selectend",A),r.removeEventListener("squeeze",A),r.removeEventListener("squeezestart",A),r.removeEventListener("squeezeend",A),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",I);for(let ae=0;ae<y.length;ae++){let oe=_[ae];oe!==null&&(_[ae]=null,y[ae].disconnect(oe))}S=null,D=null,v.reset(),e.setRenderTarget(m),d=null,u=null,c=null,r=null,f=null,je.stop(),i.isPresenting=!1,e.setPixelRatio(O),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){a=ae,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){s=ae,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(ae){l=ae},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return c},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(ae){if(r=ae,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",A),r.addEventListener("selectstart",A),r.addEventListener("selectend",A),r.addEventListener("squeeze",A),r.addEventListener("squeezestart",A),r.addEventListener("squeezeend",A),r.addEventListener("end",U),r.addEventListener("inputsourceschange",I),g.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(b),r.renderState.layers===void 0){let oe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(r,t,oe),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),f=new Fi(d.framebufferWidth,d.framebufferHeight,{format:ri,type:Qi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let oe=null,De=null,Ue=null;g.depth&&(Ue=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=g.stencil?Ma:ga,De=g.stencil?ya:gr);let ye={colorFormat:t.RGBA8,depthFormat:Ue,scaleFactor:a};c=new XRWebGLBinding(r,t),u=c.createProjectionLayer(ye),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),f=new Fi(u.textureWidth,u.textureHeight,{format:ri,type:Qi,depthTexture:new Rh(u.textureWidth,u.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}f.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),je.setContext(r),je.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function I(ae){for(let oe=0;oe<ae.removed.length;oe++){let De=ae.removed[oe],Ue=_.indexOf(De);Ue>=0&&(_[Ue]=null,y[Ue].disconnect(De))}for(let oe=0;oe<ae.added.length;oe++){let De=ae.added[oe],Ue=_.indexOf(De);if(Ue===-1){for(let Ge=0;Ge<y.length;Ge++)if(Ge>=_.length){_.push(De),Ue=Ge;break}else if(_[Ge]===null){_[Ge]=De,Ue=Ge;break}if(Ue===-1)break}let ye=y[Ue];ye&&ye.connect(De)}}let j=new N,q=new N;function K(ae,oe,De){j.setFromMatrixPosition(oe.matrixWorld),q.setFromMatrixPosition(De.matrixWorld);let Ue=j.distanceTo(q),ye=oe.projectionMatrix.elements,Ge=De.projectionMatrix.elements,Ze=ye[14]/(ye[10]-1),He=ye[14]/(ye[10]+1),le=(ye[9]+1)/ye[5],be=(ye[9]-1)/ye[5],B=(ye[8]-1)/ye[0],x=(Ge[8]+1)/Ge[0],X=Ze*B,Q=Ze*x,J=Ue/(-B+x),fe=J*-B;if(oe.matrixWorld.decompose(ae.position,ae.quaternion,ae.scale),ae.translateX(fe),ae.translateZ(J),ae.matrixWorld.compose(ae.position,ae.quaternion,ae.scale),ae.matrixWorldInverse.copy(ae.matrixWorld).invert(),ye[10]===-1)ae.projectionMatrix.copy(oe.projectionMatrix),ae.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let he=Ze+J,ve=He+J,L=X-fe,w=Q+(Ue-fe),Z=le*He/ve*he,re=be*He/ve*he;ae.projectionMatrix.makePerspective(L,w,Z,re,he,ve),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert()}}function ee(ae,oe){oe===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(oe.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(r===null)return;let oe=ae.near,De=ae.far;v.texture!==null&&(v.depthNear>0&&(oe=v.depthNear),v.depthFar>0&&(De=v.depthFar)),T.near=C.near=E.near=oe,T.far=C.far=E.far=De,(S!==T.near||D!==T.far)&&(r.updateRenderState({depthNear:T.near,depthFar:T.far}),S=T.near,D=T.far),E.layers.mask=ae.layers.mask|2,C.layers.mask=ae.layers.mask|4,T.layers.mask=E.layers.mask|C.layers.mask;let Ue=ae.parent,ye=T.cameras;ee(T,Ue);for(let Ge=0;Ge<ye.length;Ge++)ee(ye[Ge],Ue);ye.length===2?K(T,E,C):T.projectionMatrix.copy(E.projectionMatrix),de(ae,T,Ue)};function de(ae,oe,De){De===null?ae.matrix.copy(oe.matrixWorld):(ae.matrix.copy(De.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(oe.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(oe.projectionMatrix),ae.projectionMatrixInverse.copy(oe.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=cn*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(u===null&&d===null))return o},this.setFoveation=function(ae){o=ae,u!==null&&(u.fixedFoveation=ae),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ae)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(T)};let Me=null;function Ne(ae,oe){if(h=oe.getViewerPose(l||n),p=oe,h!==null){let De=h.views;d!==null&&(e.setRenderTargetFramebuffer(f,d.framebuffer),e.setRenderTarget(f));let Ue=!1;De.length!==T.cameras.length&&(T.cameras.length=0,Ue=!0);for(let Ge=0;Ge<De.length;Ge++){let Ze=De[Ge],He=null;if(d!==null)He=d.getViewport(Ze);else{let be=c.getViewSubImage(u,Ze);He=be.viewport,Ge===0&&(e.setRenderTargetTextures(f,be.colorTexture,u.ignoreDepthValues?void 0:be.depthStencilTexture),e.setRenderTarget(f))}let le=V[Ge];le===void 0&&(le=new Xt,le.layers.enable(Ge),le.viewport=new lt,V[Ge]=le),le.matrix.fromArray(Ze.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(Ze.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(He.x,He.y,He.width,He.height),Ge===0&&(T.matrix.copy(le.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),Ue===!0&&T.cameras.push(le)}let ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")){let Ge=c.getDepthInformation(De[0]);Ge&&Ge.isValid&&Ge.texture&&v.init(e,Ge,r.renderState)}}for(let De=0;De<y.length;De++){let Ue=_[De],ye=y[De];Ue!==null&&ye!==void 0&&ye.update(Ue,oe,l||n)}Me&&Me(ae,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),p=null}let je=new Rp;je.setAnimationLoop(Ne),this.setAnimationLoop=function(ae){Me=ae},this.dispose=function(){}}},$r=new Bi,hx=new $e;function cx(e,t){function i(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function r(m,f){f.color.getRGB(m.fogColor.value,Tp(e)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function a(m,f,y,_,b){f.isMeshBasicMaterial||f.isMeshLambertMaterial?n(m,f):f.isMeshToonMaterial?(n(m,f),u(m,f)):f.isMeshPhongMaterial?(n(m,f),c(m,f)):f.isMeshStandardMaterial?(n(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,b)):f.isMeshMatcapMaterial?(n(m,f),v(m,f)):f.isMeshDepthMaterial?n(m,f):f.isMeshDistanceMaterial?(n(m,f),g(m,f)):f.isMeshNormalMaterial?n(m,f):f.isLineBasicMaterial?(s(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,y,_):f.isSpriteMaterial?h(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function n(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,i(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,i(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===ai&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,i(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===ai&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,i(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,i(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,i(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let y=t.get(f),_=y.envMap,b=y.envMapRotation;_&&(m.envMap.value=_,$r.copy(b),$r.x*=-1,$r.y*=-1,$r.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&($r.y*=-1,$r.z*=-1),m.envMapRotation.value.setFromMatrix4(hx.makeRotationFromEuler($r)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,i(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,i(f.aoMap,m.aoMapTransform))}function s(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,i(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,_){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=_*.5,f.map&&(m.map.value=f.map,i(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,i(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,i(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,i(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,i(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,i(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,i(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,i(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,i(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ai&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,i(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,i(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,i(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,i(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,i(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,i(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,i(f.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){let y=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function ux(e,t,i,r){let a={},n={},s=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let b=_.program;r.uniformBlockBinding(y,b)}function h(y,_){let b=a[y.id];b===void 0&&(v(y),b=c(y),a[y.id]=b,y.addEventListener("dispose",m));let O=_.program;r.updateUBOMapping(y,O);let E=t.render.frame;n[y.id]!==E&&(d(y),n[y.id]=E)}function c(y){let _=u();y.__bindingPointIndex=_;let b=e.createBuffer(),O=y.__size,E=y.usage;return e.bindBuffer(e.UNIFORM_BUFFER,b),e.bufferData(e.UNIFORM_BUFFER,O,E),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,_,b),b}function u(){for(let y=0;y<o;y++)if(s.indexOf(y)===-1)return s.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let _=a[y.id],b=y.uniforms,O=y.__cache;e.bindBuffer(e.UNIFORM_BUFFER,_);for(let E=0,C=b.length;E<C;E++){let V=Array.isArray(b[E])?b[E]:[b[E]];for(let T=0,S=V.length;T<S;T++){let D=V[T];if(p(D,E,T,O)===!0){let A=D.__offset,U=Array.isArray(D.value)?D.value:[D.value],I=0;for(let j=0;j<U.length;j++){let q=U[j],K=g(q);typeof q=="number"||typeof q=="boolean"?(D.__data[0]=q,e.bufferSubData(e.UNIFORM_BUFFER,A+I,D.__data)):q.isMatrix3?(D.__data[0]=q.elements[0],D.__data[1]=q.elements[1],D.__data[2]=q.elements[2],D.__data[3]=0,D.__data[4]=q.elements[3],D.__data[5]=q.elements[4],D.__data[6]=q.elements[5],D.__data[7]=0,D.__data[8]=q.elements[6],D.__data[9]=q.elements[7],D.__data[10]=q.elements[8],D.__data[11]=0):(q.toArray(D.__data,I),I+=K.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,A,D.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(y,_,b,O){let E=y.value,C=_+"_"+b;if(O[C]===void 0)return typeof E=="number"||typeof E=="boolean"?O[C]=E:O[C]=E.clone(),!0;{let V=O[C];if(typeof E=="number"||typeof E=="boolean"){if(V!==E)return O[C]=E,!0}else if(V.equals(E)===!1)return V.copy(E),!0}return!1}function v(y){let _=y.uniforms,b=0,O=16;for(let C=0,V=_.length;C<V;C++){let T=Array.isArray(_[C])?_[C]:[_[C]];for(let S=0,D=T.length;S<D;S++){let A=T[S],U=Array.isArray(A.value)?A.value:[A.value];for(let I=0,j=U.length;I<j;I++){let q=U[I],K=g(q),ee=b%O,de=ee%K.boundary,Me=ee+de;b+=de,Me!==0&&O-Me<K.storage&&(b+=O-Me),A.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=b,b+=K.storage}}}let E=b%O;return E>0&&(b+=O-E),y.__size=b,y.__cache={},this}function g(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let b=s.indexOf(_.__bindingPointIndex);s.splice(b,1),e.deleteBuffer(a[_.id]),delete a[_.id],delete n[_.id]}function f(){for(let y in a)e.deleteBuffer(a[y]);s=[],a={},n={}}return{bind:l,update:h,dispose:f}}var Fp=class{constructor(e={}){let{canvas:t=gp(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=n;let p=new Uint32Array(4),v=new Int32Array(4),g=null,m=null,f=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ui,this.toneMapping=dr,this.toneMappingExposure=1;let _=this,b=!1,O=0,E=0,C=null,V=-1,T=null,S=new lt,D=new lt,A=null,U=new Pe(0),I=0,j=t.width,q=t.height,K=1,ee=null,de=null,Me=new lt(0,0,j,q),Ne=new lt(0,0,j,q),je=!1,ae=new Es,oe=!1,De=!1,Ue=new $e,ye=new $e,Ge=new N,Ze=new lt,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function be(){return C===null?K:1}let B=i;function x(M,P){return t.getContext(M,P)}try{let M={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${A0}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",Re,!1),B===null){let P="webgl2";if(B=x(P,M),B===null)throw x(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let X,Q,J,fe,he,ve,L,w,Z,re,se,ie,Te,_e,Le,We,xe,Ce,Xe,qe,Ie,Ke,Qe,mt;function Y(){X=new v_(B),X.init(),Ke=new Np(B,X),Q=new u_(B,X,e,Ke),J=new Q3(B,X),Q.reverseDepthBuffer&&u&&J.buffers.depth.setReversed(!0),fe=new y_(B),he=new B3,ve=new rx(B,X,J,he,Q,Ke,fe),L=new p_(_),w=new g_(_),Z=new Ag(B),Qe=new h_(B,Z),re=new __(B,Z,fe,Qe),se=new b_(B,re,Z,fe),Xe=new M_(B,Q,ve),We=new d_(he),ie=new F3(_,L,w,X,Q,Qe,We),Te=new cx(_,he),_e=new z3,Le=new j3(X),Ce=new l_(_,L,w,J,se,d,o),xe=new Z3(_,se,Q),mt=new ux(B,fe,Q,J),qe=new c_(B,X,fe),Ie=new x_(B,X,fe),fe.programs=ie.programs,_.capabilities=Q,_.extensions=X,_.properties=he,_.renderLists=_e,_.shadowMap=xe,_.state=J,_.info=fe}Y();let ge=new lx(_,B);this.xr=ge,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let M=X.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=X.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(M){M!==void 0&&(K=M,this.setSize(j,q,!1))},this.getSize=function(M){return M.set(j,q)},this.setSize=function(M,P,G=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=M,q=P,t.width=Math.floor(M*K),t.height=Math.floor(P*K),G===!0&&(t.style.width=M+"px",t.style.height=P+"px"),this.setViewport(0,0,M,P)},this.getDrawingBufferSize=function(M){return M.set(j*K,q*K).floor()},this.setDrawingBufferSize=function(M,P,G){j=M,q=P,K=G,t.width=Math.floor(M*G),t.height=Math.floor(P*G),this.setViewport(0,0,M,P)},this.getCurrentViewport=function(M){return M.copy(S)},this.getViewport=function(M){return M.copy(Me)},this.setViewport=function(M,P,G,W){M.isVector4?Me.set(M.x,M.y,M.z,M.w):Me.set(M,P,G,W),J.viewport(S.copy(Me).multiplyScalar(K).round())},this.getScissor=function(M){return M.copy(Ne)},this.setScissor=function(M,P,G,W){M.isVector4?Ne.set(M.x,M.y,M.z,M.w):Ne.set(M,P,G,W),J.scissor(D.copy(Ne).multiplyScalar(K).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(M){J.setScissorTest(je=M)},this.setOpaqueSort=function(M){ee=M},this.setTransparentSort=function(M){de=M},this.getClearColor=function(M){return M.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor.apply(Ce,arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha.apply(Ce,arguments)},this.clear=function(M=!0,P=!0,G=!0){let W=0;if(M){let k=!1;if(C!==null){let pe=C.texture.format;k=pe===D0||pe===U0||pe===Ss}if(k){let pe=C.texture.type,Se=pe===Qi||pe===gr||pe===hn||pe===ya||pe===L0||pe===I0,ue=Ce.getClearColor(),Ee=Ce.getClearAlpha(),Fe=ue.r,Je=ue.g,Ve=ue.b;Se?(p[0]=Fe,p[1]=Je,p[2]=Ve,p[3]=Ee,B.clearBufferuiv(B.COLOR,0,p)):(v[0]=Fe,v[1]=Je,v[2]=Ve,v[3]=Ee,B.clearBufferiv(B.COLOR,0,v))}else W|=B.COLOR_BUFFER_BIT}P&&(W|=B.DEPTH_BUFFER_BIT),G&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),_e.dispose(),Le.dispose(),he.dispose(),L.dispose(),w.dispose(),se.dispose(),Qe.dispose(),mt.dispose(),ie.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",_i),ge.removeEventListener("sessionend",xr),Yt.stop()};function ne(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let M=fe.autoReset,P=xe.enabled,G=xe.autoUpdate,W=xe.needsUpdate,k=xe.type;Y(),fe.autoReset=M,xe.enabled=P,xe.autoUpdate=G,xe.needsUpdate=W,xe.type=k}function Re(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function we(M){let P=M.target;P.removeEventListener("dispose",we),tt(P)}function tt(M){_t(M),he.remove(M)}function _t(M){let P=he.get(M).programs;P!==void 0&&(P.forEach(function(G){ie.releaseProgram(G)}),M.isShaderMaterial&&ie.releaseShaderCache(M))}this.renderBufferDirect=function(M,P,G,W,k,pe){P===null&&(P=He);let Se=k.isMesh&&k.matrixWorld.determinant()<0,ue=H(M,P,G,W,k);J.setMaterial(W,Se);let Ee=G.index,Fe=1;if(W.wireframe===!0){if(Ee=re.getWireframeAttribute(G),Ee===void 0)return;Fe=2}let Je=G.drawRange,Ve=G.attributes.position,nt=Je.start*Fe,ht=(Je.start+Je.count)*Fe;pe!==null&&(nt=Math.max(nt,pe.start*Fe),ht=Math.min(ht,(pe.start+pe.count)*Fe)),Ee!==null?(nt=Math.max(nt,0),ht=Math.min(ht,Ee.count)):Ve!=null&&(nt=Math.max(nt,0),ht=Math.min(ht,Ve.count));let ct=ht-nt;if(ct<0||ct===1/0)return;Qe.setup(k,W,ue,G,Ee);let Ut,bt=qe;if(Ee!==null&&(Ut=Z.get(Ee),bt=Ie,bt.setIndex(Ut)),k.isMesh)W.wireframe===!0?(J.setLineWidth(W.wireframeLinewidth*be()),bt.setMode(B.LINES)):bt.setMode(B.TRIANGLES);else if(k.isLine){let ke=W.linewidth;ke===void 0&&(ke=1),J.setLineWidth(ke*be()),k.isLineSegments?bt.setMode(B.LINES):k.isLineLoop?bt.setMode(B.LINE_LOOP):bt.setMode(B.LINE_STRIP)}else k.isPoints?bt.setMode(B.POINTS):k.isSprite&&bt.setMode(B.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)bt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(X.get("WEBGL_multi_draw"))bt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let ke=k._multiDrawStarts,zr=k._multiDrawCounts,Vr=k._multiDrawCount,Pi=Ee?Z.get(Ee).bytesPerElement:1,Ia=he.get(W).currentProgram.getUniforms();for(let xi=0;xi<Vr;xi++)Ia.setValue(B,"_gl_DrawID",xi),bt.render(ke[xi]/Pi,zr[xi])}else if(k.isInstancedMesh)bt.renderInstances(nt,ct,k.count);else if(G.isInstancedBufferGeometry){let ke=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,zr=Math.min(G.instanceCount,ke);bt.renderInstances(nt,ct,zr)}else bt.render(nt,ct)};function gt(M,P,G){M.transparent===!0&&M.side===qi&&M.forceSinglePass===!1?(M.side=ai,M.needsUpdate=!0,La(M,P,G),M.side=fr,M.needsUpdate=!0,La(M,P,G),M.side=qi):La(M,P,G)}this.compile=function(M,P,G=null){G===null&&(G=M),m=Le.get(G),m.init(P),y.push(m),G.traverseVisible(function(k){k.isLight&&k.layers.test(P.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),M!==G&&M.traverseVisible(function(k){k.isLight&&k.layers.test(P.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),m.setupLights();let W=new Set;return M.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let pe=k.material;if(pe)if(Array.isArray(pe))for(let Se=0;Se<pe.length;Se++){let ue=pe[Se];gt(ue,G,k),W.add(ue)}else gt(pe,G,k),W.add(pe)}),y.pop(),m=null,W},this.compileAsync=function(M,P,G=null){let W=this.compile(M,P,G);return new Promise(k=>{function pe(){if(W.forEach(function(Se){he.get(Se).currentProgram.isReady()&&W.delete(Se)}),W.size===0){k(M);return}setTimeout(pe,10)}X.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let ot=null;function wi(M){ot&&ot(M)}function _i(){Yt.stop()}function xr(){Yt.start()}let Yt=new Rp;Yt.setAnimationLoop(wi),typeof self<"u"&&Yt.setContext(self),this.setAnimationLoop=function(M){ot=M,ge.setAnimationLoop(M),M===null?Yt.stop():Yt.start()},ge.addEventListener("sessionstart",_i),ge.addEventListener("sessionend",xr),this.render=function(M,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(P),P=ge.getCamera()),M.isScene===!0&&M.onBeforeRender(_,M,P,C),m=Le.get(M,y.length),m.init(P),y.push(m),ye.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),ae.setFromProjectionMatrix(ye),De=this.localClippingEnabled,oe=We.init(this.clippingPlanes,De),g=_e.get(M,f.length),g.init(),f.push(g),ge.enabled===!0&&ge.isPresenting===!0){let pe=_.xr.getDepthSensingMesh();pe!==null&&wn(pe,P,-1/0,_.sortObjects)}wn(M,P,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(ee,de),le=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,le&&Ce.addToRenderList(g,M),this.info.render.frame++,oe===!0&&We.beginShadows();let G=m.state.shadowsArray;xe.render(G,M,P),oe===!0&&We.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=g.opaque,k=g.transmissive;if(m.setupLights(),P.isArrayCamera){let pe=P.cameras;if(k.length>0)for(let Se=0,ue=pe.length;Se<ue;Se++){let Ee=pe[Se];ks(W,k,M,Ee)}le&&Ce.render(M);for(let Se=0,ue=pe.length;Se<ue;Se++){let Ee=pe[Se];Bs(g,M,Ee,Ee.viewport)}}else k.length>0&&ks(W,k,M,P),le&&Ce.render(M),Bs(g,M,P);C!==null&&(ve.updateMultisampleRenderTarget(C),ve.updateRenderTargetMipmap(C)),M.isScene===!0&&M.onAfterRender(_,M,P),Qe.resetDefaultState(),V=-1,T=null,y.pop(),y.length>0?(m=y[y.length-1],oe===!0&&We.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,f.pop(),f.length>0?g=f[f.length-1]:g=null};function wn(M,P,G,W){if(M.visible===!1)return;if(M.layers.test(P.layers)){if(M.isGroup)G=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(P);else if(M.isLight)m.pushLight(M),M.castShadow&&m.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||ae.intersectsSprite(M)){W&&Ze.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ye);let pe=se.update(M),Se=M.material;Se.visible&&g.push(M,pe,Se,G,Ze.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||ae.intersectsObject(M))){let pe=se.update(M),Se=M.material;if(W&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ze.copy(M.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Ze.copy(pe.boundingSphere.center)),Ze.applyMatrix4(M.matrixWorld).applyMatrix4(ye)),Array.isArray(Se)){let ue=pe.groups;for(let Ee=0,Fe=ue.length;Ee<Fe;Ee++){let Je=ue[Ee],Ve=Se[Je.materialIndex];Ve&&Ve.visible&&g.push(M,pe,Ve,G,Ze.z,Je)}}else Se.visible&&g.push(M,pe,Se,G,Ze.z,null)}}let k=M.children;for(let pe=0,Se=k.length;pe<Se;pe++)wn(k[pe],P,G,W)}function Bs(M,P,G,W){let k=M.opaque,pe=M.transmissive,Se=M.transparent;m.setupLightsView(G),oe===!0&&We.setGlobalState(_.clippingPlanes,G),W&&J.viewport(S.copy(W)),k.length>0&&Ti(k,P,G),pe.length>0&&Ti(pe,P,G),Se.length>0&&Ti(Se,P,G),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function ks(M,P,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[W.id]===void 0&&(m.state.transmissionRenderTarget[W.id]=new Fi(1,1,{generateMipmaps:!0,type:X.has("EXT_color_buffer_half_float")||X.has("EXT_color_buffer_float")?fn:Qi,minFilter:Yi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let k=m.state.transmissionRenderTarget[W.id],pe=W.viewport||S;k.setSize(pe.z,pe.w);let Se=_.getRenderTarget();_.setRenderTarget(k),_.getClearColor(U),I=_.getClearAlpha(),I<1&&_.setClearColor(16777215,.5),_.clear(),le&&Ce.render(G);let ue=_.toneMapping;_.toneMapping=dr;let Ee=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),m.setupLightsView(W),oe===!0&&We.setGlobalState(_.clippingPlanes,W),Ti(M,G,W),ve.updateMultisampleRenderTarget(k),ve.updateRenderTargetMipmap(k),X.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let Je=0,Ve=P.length;Je<Ve;Je++){let nt=P[Je],ht=nt.object,ct=nt.geometry,Ut=nt.material,bt=nt.group;if(Ut.side===qi&&ht.layers.test(W.layers)){let ke=Ut.side;Ut.side=ai,Ut.needsUpdate=!0,Ra(ht,G,W,ct,Ut,bt),Ut.side=ke,Ut.needsUpdate=!0,Fe=!0}}Fe===!0&&(ve.updateMultisampleRenderTarget(k),ve.updateRenderTargetMipmap(k))}_.setRenderTarget(Se),_.setClearColor(U,I),Ee!==void 0&&(W.viewport=Ee),_.toneMapping=ue}function Ti(M,P,G){let W=P.isScene===!0?P.overrideMaterial:null;for(let k=0,pe=M.length;k<pe;k++){let Se=M[k],ue=Se.object,Ee=Se.geometry,Fe=W===null?Se.material:W,Je=Se.group;ue.layers.test(G.layers)&&Ra(ue,P,G,Ee,Fe,Je)}}function Ra(M,P,G,W,k,pe){M.onBeforeRender(_,P,G,W,k,pe),M.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),k.onBeforeRender(_,P,G,W,M,pe),k.transparent===!0&&k.side===qi&&k.forceSinglePass===!1?(k.side=ai,k.needsUpdate=!0,_.renderBufferDirect(G,P,W,k,M,pe),k.side=fr,k.needsUpdate=!0,_.renderBufferDirect(G,P,W,k,M,pe),k.side=qi):_.renderBufferDirect(G,P,W,k,M,pe),M.onAfterRender(_,P,G,W,k,pe)}function La(M,P,G){P.isScene!==!0&&(P=He);let W=he.get(M),k=m.state.lights,pe=m.state.shadowsArray,Se=k.state.version,ue=ie.getParameters(M,k.state,pe,P,G),Ee=ie.getProgramCacheKey(ue),Fe=W.programs;W.environment=M.isMeshStandardMaterial?P.environment:null,W.fog=P.fog,W.envMap=(M.isMeshStandardMaterial?w:L).get(M.envMap||W.environment),W.envMapRotation=W.environment!==null&&M.envMap===null?P.environmentRotation:M.envMapRotation,Fe===void 0&&(M.addEventListener("dispose",we),Fe=new Map,W.programs=Fe);let Je=Fe.get(Ee);if(Je!==void 0){if(W.currentProgram===Je&&W.lightsStateVersion===Se)return R(M,ue),Je}else ue.uniforms=ie.getUniforms(M),M.onBeforeCompile(ue,_),Je=ie.acquireProgram(ue,Ee),Fe.set(Ee,Je),W.uniforms=ue.uniforms;let Ve=W.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ve.clippingPlanes=We.uniform),R(M,ue),W.needsLights=te(M),W.lightsStateVersion=Se,W.needsLights&&(Ve.ambientLightColor.value=k.state.ambient,Ve.lightProbe.value=k.state.probe,Ve.directionalLights.value=k.state.directional,Ve.directionalLightShadows.value=k.state.directionalShadow,Ve.spotLights.value=k.state.spot,Ve.spotLightShadows.value=k.state.spotShadow,Ve.rectAreaLights.value=k.state.rectArea,Ve.ltc_1.value=k.state.rectAreaLTC1,Ve.ltc_2.value=k.state.rectAreaLTC2,Ve.pointLights.value=k.state.point,Ve.pointLightShadows.value=k.state.pointShadow,Ve.hemisphereLights.value=k.state.hemi,Ve.directionalShadowMap.value=k.state.directionalShadowMap,Ve.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ve.spotShadowMap.value=k.state.spotShadowMap,Ve.spotLightMatrix.value=k.state.spotLightMatrix,Ve.spotLightMap.value=k.state.spotLightMap,Ve.pointShadowMap.value=k.state.pointShadowMap,Ve.pointShadowMatrix.value=k.state.pointShadowMatrix),W.currentProgram=Je,W.uniformsList=null,Je}function zs(M){if(M.uniformsList===null){let P=M.currentProgram.getUniforms();M.uniformsList=Bo.seqWithValue(P.seq,M.uniforms)}return M.uniformsList}function R(M,P){let G=he.get(M);G.outputColorSpace=P.outputColorSpace,G.batching=P.batching,G.batchingColor=P.batchingColor,G.instancing=P.instancing,G.instancingColor=P.instancingColor,G.instancingMorph=P.instancingMorph,G.skinning=P.skinning,G.morphTargets=P.morphTargets,G.morphNormals=P.morphNormals,G.morphColors=P.morphColors,G.morphTargetsCount=P.morphTargetsCount,G.numClippingPlanes=P.numClippingPlanes,G.numIntersection=P.numClipIntersection,G.vertexAlphas=P.vertexAlphas,G.vertexTangents=P.vertexTangents,G.toneMapping=P.toneMapping}function H(M,P,G,W,k){P.isScene!==!0&&(P=He),ve.resetTextureUnits();let pe=P.fog,Se=W.isMeshStandardMaterial?P.environment:null,ue=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Sa,Ee=(W.isMeshStandardMaterial?w:L).get(W.envMap||Se),Fe=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Je=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ve=!!G.morphAttributes.position,nt=!!G.morphAttributes.normal,ht=!!G.morphAttributes.color,ct=dr;W.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ct=_.toneMapping);let Ut=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,bt=Ut!==void 0?Ut.length:0,ke=he.get(W),zr=m.state.lights;if(oe===!0&&(De===!0||M!==T)){let oi=M===T&&W.id===V;We.setState(W,M,oi)}let Vr=!1;W.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==zr.state.version||ke.outputColorSpace!==ue||k.isBatchedMesh&&ke.batching===!1||!k.isBatchedMesh&&ke.batching===!0||k.isBatchedMesh&&ke.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&ke.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&ke.instancing===!1||!k.isInstancedMesh&&ke.instancing===!0||k.isSkinnedMesh&&ke.skinning===!1||!k.isSkinnedMesh&&ke.skinning===!0||k.isInstancedMesh&&ke.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&ke.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&ke.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&ke.instancingMorph===!1&&k.morphTexture!==null||ke.envMap!==Ee||W.fog===!0&&ke.fog!==pe||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==We.numPlanes||ke.numIntersection!==We.numIntersection)||ke.vertexAlphas!==Fe||ke.vertexTangents!==Je||ke.morphTargets!==Ve||ke.morphNormals!==nt||ke.morphColors!==ht||ke.toneMapping!==ct||ke.morphTargetsCount!==bt)&&(Vr=!0):(Vr=!0,ke.__version=W.version);let Pi=ke.currentProgram;Vr===!0&&(Pi=La(W,P,k));let Ia=!1,xi=!1,Tn=!1,yt=Pi.getUniforms(),Hi=ke.uniforms;if(J.useProgram(Pi.program)&&(Ia=!0,xi=!0,Tn=!0),W.id!==V&&(V=W.id,xi=!0),Ia||T!==M){J.buffers.depth.getReversed()?(Ue.copy(M.projectionMatrix),$m(Ue),Km(Ue),yt.setValue(B,"projectionMatrix",Ue)):yt.setValue(B,"projectionMatrix",M.projectionMatrix),yt.setValue(B,"viewMatrix",M.matrixWorldInverse);let oi=yt.map.cameraPosition;oi!==void 0&&oi.setValue(B,Ge.setFromMatrixPosition(M.matrixWorld)),Q.logarithmicDepthBuffer&&yt.setValue(B,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&yt.setValue(B,"isOrthographic",M.isOrthographicCamera===!0),T!==M&&(T=M,xi=!0,Tn=!0)}if(k.isSkinnedMesh){yt.setOptional(B,k,"bindMatrix"),yt.setOptional(B,k,"bindMatrixInverse");let oi=k.skeleton;oi&&(oi.boneTexture===null&&oi.computeBoneTexture(),yt.setValue(B,"boneTexture",oi.boneTexture,ve))}k.isBatchedMesh&&(yt.setOptional(B,k,"batchingTexture"),yt.setValue(B,"batchingTexture",k._matricesTexture,ve),yt.setOptional(B,k,"batchingIdTexture"),yt.setValue(B,"batchingIdTexture",k._indirectTexture,ve),yt.setOptional(B,k,"batchingColorTexture"),k._colorsTexture!==null&&yt.setValue(B,"batchingColorTexture",k._colorsTexture,ve));let En=G.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&Xe.update(k,G,Pi),(xi||ke.receiveShadow!==k.receiveShadow)&&(ke.receiveShadow=k.receiveShadow,yt.setValue(B,"receiveShadow",k.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Hi.envMap.value=Ee,Hi.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&P.environment!==null&&(Hi.envMapIntensity.value=P.environmentIntensity),xi&&(yt.setValue(B,"toneMappingExposure",_.toneMappingExposure),ke.needsLights&&z(Hi,Tn),pe&&W.fog===!0&&Te.refreshFogUniforms(Hi,pe),Te.refreshMaterialUniforms(Hi,W,K,q,m.state.transmissionRenderTarget[M.id]),Bo.upload(B,zs(ke),Hi,ve)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Bo.upload(B,zs(ke),Hi,ve),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&yt.setValue(B,"center",k.center),yt.setValue(B,"modelViewMatrix",k.modelViewMatrix),yt.setValue(B,"normalMatrix",k.normalMatrix),yt.setValue(B,"modelMatrix",k.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let oi=W.uniformsGroups;for(let An=0,yr=oi.length;An<yr;An++){let pc=oi[An];mt.update(pc,Pi),mt.bind(pc,Pi)}}return Pi}function z(M,P){M.ambientLightColor.needsUpdate=P,M.lightProbe.needsUpdate=P,M.directionalLights.needsUpdate=P,M.directionalLightShadows.needsUpdate=P,M.pointLights.needsUpdate=P,M.pointLightShadows.needsUpdate=P,M.spotLights.needsUpdate=P,M.spotLightShadows.needsUpdate=P,M.rectAreaLights.needsUpdate=P,M.hemisphereLights.needsUpdate=P}function te(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(M,P,G){he.get(M.texture).__webglTexture=P,he.get(M.depthTexture).__webglTexture=G;let W=he.get(M);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||X.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,P){let G=he.get(M);G.__webglFramebuffer=P,G.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(M,P=0,G=0){C=M,O=P,E=G;let W=!0,k=null,pe=!1,Se=!1;if(M){let ue=he.get(M);if(ue.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(B.FRAMEBUFFER,null),W=!1;else if(ue.__webglFramebuffer===void 0)ve.setupRenderTarget(M);else if(ue.__hasExternalTextures)ve.rebindTextures(M,he.get(M.texture).__webglTexture,he.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Je=M.depthTexture;if(ue.__boundDepthTexture!==Je){if(Je!==null&&he.has(Je)&&(M.width!==Je.image.width||M.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ve.setupDepthRenderbuffer(M)}}let Ee=M.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(Se=!0);let Fe=he.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Fe[P])?k=Fe[P][G]:k=Fe[P],pe=!0):M.samples>0&&ve.useMultisampledRTT(M)===!1?k=he.get(M).__webglMultisampledFramebuffer:Array.isArray(Fe)?k=Fe[G]:k=Fe,S.copy(M.viewport),D.copy(M.scissor),A=M.scissorTest}else S.copy(Me).multiplyScalar(K).floor(),D.copy(Ne).multiplyScalar(K).floor(),A=je;if(J.bindFramebuffer(B.FRAMEBUFFER,k)&&W&&J.drawBuffers(M,k),J.viewport(S),J.scissor(D),J.setScissorTest(A),pe){let ue=he.get(M.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+P,ue.__webglTexture,G)}else if(Se){let ue=he.get(M.texture),Ee=P||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,ue.__webglTexture,G||0,Ee)}V=-1},this.readRenderTargetPixels=function(M,P,G,W,k,pe,Se){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=he.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Se!==void 0&&(ue=ue[Se]),ue){J.bindFramebuffer(B.FRAMEBUFFER,ue);try{let Ee=M.texture,Fe=Ee.format,Je=Ee.type;if(!Q.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=M.width-W&&G>=0&&G<=M.height-k&&B.readPixels(P,G,W,k,Ke.convert(Fe),Ke.convert(Je),pe)}finally{let Ee=C!==null?he.get(C).__webglFramebuffer:null;J.bindFramebuffer(B.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(M,P,G,W,k,pe,Se){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=he.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Se!==void 0&&(ue=ue[Se]),ue){let Ee=M.texture,Fe=Ee.format,Je=Ee.type;if(!Q.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(P>=0&&P<=M.width-W&&G>=0&&G<=M.height-k){J.bindFramebuffer(B.FRAMEBUFFER,ue);let Ve=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ve),B.bufferData(B.PIXEL_PACK_BUFFER,pe.byteLength,B.STREAM_READ),B.readPixels(P,G,W,k,Ke.convert(Fe),Ke.convert(Je),0);let nt=C!==null?he.get(C).__webglFramebuffer:null;J.bindFramebuffer(B.FRAMEBUFFER,nt);let ht=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Qm(B,ht,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ve),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,pe),B.deleteBuffer(Ve),B.deleteSync(ht),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,P=null,G=0){M.isTexture!==!0&&(Xn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),P=arguments[0]||null,M=arguments[1]);let W=Math.pow(2,-G),k=Math.floor(M.image.width*W),pe=Math.floor(M.image.height*W),Se=P!==null?P.x:0,ue=P!==null?P.y:0;ve.setTexture2D(M,0),B.copyTexSubImage2D(B.TEXTURE_2D,G,0,0,Se,ue,k,pe),J.unbindTexture()},this.copyTextureToTexture=function(M,P,G=null,W=null,k=0){M.isTexture!==!0&&(Xn("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,M=arguments[1],P=arguments[2],k=arguments[3]||0,G=null);let pe,Se,ue,Ee,Fe,Je,Ve,nt,ht,ct=M.isCompressedTexture?M.mipmaps[k]:M.image;G!==null?(pe=G.max.x-G.min.x,Se=G.max.y-G.min.y,ue=G.isBox3?G.max.z-G.min.z:1,Ee=G.min.x,Fe=G.min.y,Je=G.isBox3?G.min.z:0):(pe=ct.width,Se=ct.height,ue=ct.depth||1,Ee=0,Fe=0,Je=0),W!==null?(Ve=W.x,nt=W.y,ht=W.z):(Ve=0,nt=0,ht=0);let Ut=Ke.convert(P.format),bt=Ke.convert(P.type),ke;P.isData3DTexture?(ve.setTexture3D(P,0),ke=B.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(ve.setTexture2DArray(P,0),ke=B.TEXTURE_2D_ARRAY):(ve.setTexture2D(P,0),ke=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,P.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,P.unpackAlignment);let zr=B.getParameter(B.UNPACK_ROW_LENGTH),Vr=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Pi=B.getParameter(B.UNPACK_SKIP_PIXELS),Ia=B.getParameter(B.UNPACK_SKIP_ROWS),xi=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,ct.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ct.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ee),B.pixelStorei(B.UNPACK_SKIP_ROWS,Fe),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Je);let Tn=M.isDataArrayTexture||M.isData3DTexture,yt=P.isDataArrayTexture||P.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let Hi=he.get(M),En=he.get(P),oi=he.get(Hi.__renderTarget),An=he.get(En.__renderTarget);J.bindFramebuffer(B.READ_FRAMEBUFFER,oi.__webglFramebuffer),J.bindFramebuffer(B.DRAW_FRAMEBUFFER,An.__webglFramebuffer);for(let yr=0;yr<ue;yr++)Tn&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,he.get(M).__webglTexture,k,Je+yr),M.isDepthTexture?(yt&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,he.get(P).__webglTexture,k,ht+yr),B.blitFramebuffer(Ee,Fe,pe,Se,Ve,nt,pe,Se,B.DEPTH_BUFFER_BIT,B.NEAREST)):yt?B.copyTexSubImage3D(ke,k,Ve,nt,ht+yr,Ee,Fe,pe,Se):B.copyTexSubImage2D(ke,k,Ve,nt,ht+yr,Ee,Fe,pe,Se);J.bindFramebuffer(B.READ_FRAMEBUFFER,null),J.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else yt?M.isDataTexture||M.isData3DTexture?B.texSubImage3D(ke,k,Ve,nt,ht,pe,Se,ue,Ut,bt,ct.data):P.isCompressedArrayTexture?B.compressedTexSubImage3D(ke,k,Ve,nt,ht,pe,Se,ue,Ut,ct.data):B.texSubImage3D(ke,k,Ve,nt,ht,pe,Se,ue,Ut,bt,ct):M.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,k,Ve,nt,pe,Se,Ut,bt,ct.data):M.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,k,Ve,nt,ct.width,ct.height,Ut,ct.data):B.texSubImage2D(B.TEXTURE_2D,k,Ve,nt,pe,Se,Ut,bt,ct);B.pixelStorei(B.UNPACK_ROW_LENGTH,zr),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Vr),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Pi),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ia),B.pixelStorei(B.UNPACK_SKIP_IMAGES,xi),k===0&&P.generateMipmaps&&B.generateMipmap(ke),J.unbindTexture()},this.copyTextureToTexture3D=function(M,P,G=null,W=null,k=0){return M.isTexture!==!0&&(Xn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,M=arguments[2],P=arguments[3],k=arguments[4]||0),Xn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,P,G,W,k)},this.initRenderTarget=function(M){he.get(M).__webglFramebuffer===void 0&&ve.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?ve.setTextureCube(M,0):M.isData3DTexture?ve.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?ve.setTexture2DArray(M,0):ve.setTexture2D(M,0),J.unbindTexture()},this.resetState=function(){O=0,E=0,C=null,J.reset(),Qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}},Bp=class kp{constructor(t,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pe(t),this.density=i}clone(){return new kp(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},zp=class Vp{constructor(t,i=1,r=1e3){this.isFog=!0,this.name="",this.color=new Pe(t),this.near=i,this.far=r}clone(){return new Vp(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ph=class extends dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},z0=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=hs,this.updateRanges=[],this.version=0,this.uuid=bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ei=new N,ds=class Gp{constructor(t,i,r,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=r,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,r=this.data.count;i<r;i++)ei.fromBufferAttribute(this,i),ei.applyMatrix4(t),this.setXYZ(i,ei.x,ei.y,ei.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)ei.fromBufferAttribute(this,i),ei.applyNormalMatrix(t),this.setXYZ(i,ei.x,ei.y,ei.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)ei.fromBufferAttribute(this,i),ei.transformDirection(t),this.setXYZ(i,ei.x,ei.y,ei.z);return this}getComponent(t,i){let r=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(r=ii(r,this.array)),r}setComponent(t,i,r){return this.normalized&&(r=et(r,this.array)),this.data.array[t*this.data.stride+this.offset+i]=r,this}setX(t,i){return this.normalized&&(i=et(i,this.array)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=et(i,this.array)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=et(i,this.array)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=et(i,this.array)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=ii(i,this.array)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=ii(i,this.array)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=ii(i,this.array)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=ii(i,this.array)),i}setXY(t,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(i=et(i,this.array),r=et(r,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this}setXYZ(t,i,r,a){return t=t*this.data.stride+this.offset,this.normalized&&(i=et(i,this.array),r=et(r,this.array),a=et(a,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this}setXYZW(t,i,r,a,n){return t=t*this.data.stride+this.offset,this.normalized&&(i=et(i,this.array),r=et(r,this.array),a=et(a,this.array),n=et(n,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this.data.array[t+3]=n,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return new ft(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Gp(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Uh=class extends Kt{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Za,On=new N,Ja=new N,Qa=new N,$a=new me,Fn=new me,Hp=new $e,ho=new N,Bn=new N,co=new N,Cu=new me,Pl=new me,Ru=new me,Wp=class extends dt{constructor(e=new Uh){if(super(),this.isSprite=!0,this.type="Sprite",Za===void 0){Za=new at;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new z0(t,5);Za.setIndex([0,1,2,0,2,3]),Za.setAttribute("position",new ds(i,3,0,!1)),Za.setAttribute("uv",new ds(i,2,3,!1))}this.geometry=Za,this.material=e,this.center=new me(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ja.setFromMatrixScale(this.matrixWorld),Hp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Qa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ja.multiplyScalar(-Qa.z);let i=this.material.rotation,r,a;i!==0&&(a=Math.cos(i),r=Math.sin(i));let n=this.center;uo(ho.set(-.5,-.5,0),Qa,n,Ja,r,a),uo(Bn.set(.5,-.5,0),Qa,n,Ja,r,a),uo(co.set(.5,.5,0),Qa,n,Ja,r,a),Cu.set(0,0),Pl.set(1,0),Ru.set(1,1);let s=e.ray.intersectTriangle(ho,Bn,co,!1,On);if(s===null&&(uo(Bn.set(-.5,.5,0),Qa,n,Ja,r,a),Pl.set(0,1),s=e.ray.intersectTriangle(ho,co,Bn,!1,On),s===null))return;let o=e.ray.origin.distanceTo(On);o<e.near||o>e.far||t.push({distance:o,point:On.clone(),uv:Lr.getInterpolation(On,ho,Bn,co,Cu,Pl,Ru,new me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function uo(e,t,i,r,a,n){$a.subVectors(e,i).addScalar(.5).multiply(r),a!==void 0?(Fn.x=n*$a.x-a*$a.y,Fn.y=a*$a.x+n*$a.y):Fn.copy($a),e.copy(t),e.x+=Fn.x,e.y+=Fn.y,e.applyMatrix4(Hp)}var po=new N,Lu=new N,Xp=class extends dt{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let i=0,r=t.length;i<r;i++){let a=t[i];this.addLevel(a.object.clone(),a.distance,a.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,i=0){t=Math.abs(t);let r=this.levels,a;for(a=0;a<r.length&&!(t<r[a].distance);a++);return r.splice(a,0,{distance:t,hysteresis:i,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let i=0;i<t.length;i++)if(t[i].distance===e){let r=t.splice(i,1);return this.remove(r[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let i,r;for(i=1,r=t.length;i<r;i++){let a=t[i].distance;if(t[i].object.visible&&(a-=a*t[i].hysteresis),e<a)break}return t[i-1].object}return null}raycast(e,t){if(this.levels.length>0){po.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo(po);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){po.setFromMatrixPosition(e.matrixWorld),Lu.setFromMatrixPosition(this.matrixWorld);let i=po.distanceTo(Lu)/e.zoom;t[0].object.visible=!0;let r,a;for(r=1,a=t.length;r<a;r++){let n=t[r].distance;if(t[r].object.visible&&(n-=n*t[r].hysteresis),i>=n)t[r-1].object.visible=!1,t[r].object.visible=!0;else break}for(this._currentLevel=r-1;r<a;r++)t[r].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let i=this.levels;for(let r=0,a=i.length;r<a;r++){let n=i[r];t.object.levels.push({object:n.object.uuid,distance:n.distance,hysteresis:n.hysteresis})}return t}},Iu=new N,Pu=new lt,Uu=new lt,dx=new N,Du=new $e,fo=new N,Ul=new $t,Nu=new $e,Dl=new mn,jp=class extends Pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ql,this.bindMatrix=new $e,this.bindMatrixInverse=new $e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ni),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,fo),this.boundingBox.expandByPoint(fo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new $t),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,fo),this.boundingSphere.expandByPoint(fo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ul.copy(this.boundingSphere),Ul.applyMatrix4(r),e.ray.intersectsSphere(Ul)!==!1&&(Nu.copy(r).invert(),Dl.copy(e.ray).applyMatrix4(Nu),!(this.boundingBox!==null&&Dl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Dl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ql?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Kd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;Pu.fromBufferAttribute(r.attributes.skinIndex,e),Uu.fromBufferAttribute(r.attributes.skinWeight,e),Iu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){let n=Uu.getComponent(a);if(n!==0){let s=Pu.getComponent(a);Du.multiplyMatrices(i.bones[s].matrixWorld,i.boneInverses[s]),t.addScaledVector(dx.copy(Iu).applyMatrix4(Du),n)}}return t.applyMatrix4(this.bindMatrixInverse)}},Dh=class extends dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ji=class extends Wt{constructor(e=null,t=1,i=1,r,a,n,s,o,l=jt,h=jt,c,u){super(null,n,s,o,l,h,r,a,c,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ou=new $e,px=new $e,qp=class Yp{constructor(t=[],i=[]){this.uuid=bi(),this.bones=t.slice(0),this.boneInverses=i,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,i=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),i.length===0)this.calculateInverses();else if(t.length!==i.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let r=0,a=this.bones.length;r<a;r++)this.boneInverses.push(new $e)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,i=this.bones.length;t<i;t++){let r=new $e;this.bones[t]&&r.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(r)}}pose(){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];r&&r.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];r&&(r.parent&&r.parent.isBone?(r.matrix.copy(r.parent.matrixWorld).invert(),r.matrix.multiply(r.matrixWorld)):r.matrix.copy(r.matrixWorld),r.matrix.decompose(r.position,r.quaternion,r.scale))}}update(){let t=this.bones,i=this.boneInverses,r=this.boneMatrices,a=this.boneTexture;for(let n=0,s=t.length;n<s;n++){let o=t[n]?t[n].matrixWorld:px;Ou.multiplyMatrices(o,i[n]),Ou.toArray(r,n*16)}a!==null&&(a.needsUpdate=!0)}clone(){return new Yp(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let i=new Float32Array(t*t*4);i.set(this.boneMatrices);let r=new Ji(i,t,t,ri,di);return r.needsUpdate=!0,this.boneMatrices=i,this.boneTexture=r,this}getBoneByName(t){for(let i=0,r=this.bones.length;i<r;i++){let a=this.bones[i];if(a.name===t)return a}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,i){this.uuid=t.uuid;for(let r=0,a=t.bones.length;r<a;r++){let n=t.bones[r],s=i[n];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",n),s=new Dh),this.bones.push(s),this.boneInverses.push(new $e().fromArray(t.boneInverses[r]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let i=this.bones,r=this.boneInverses;for(let a=0,n=i.length;a<n;a++){let s=i[a];t.bones.push(s.uuid);let o=r[a];t.boneInverses.push(o.toArray())}return t}},dn=class extends ft{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ka=new $e,Fu=new $e,mo=[],Bu=new ni,fx=new $e,kn=new Pt,zn=new $t,Nh=class extends Pt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new dn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,fx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ni),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ka),Bu.copy(e.boundingBox).applyMatrix4(Ka),this.boundingBox.union(Bu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $t),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ka),zn.copy(e.boundingSphere).applyMatrix4(Ka),this.boundingSphere.union(zn)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,n=e*a+1;for(let s=0;s<i.length;s++)i[s]=r[n+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(kn.geometry=this.geometry,kn.material=this.material,kn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zn.copy(this.boundingSphere),zn.applyMatrix4(i),e.ray.intersectsSphere(zn)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Ka),Fu.multiplyMatrices(i,Ka),kn.matrixWorld=Fu,kn.raycast(e,mo);for(let n=0,s=mo.length;n<s;n++){let o=mo[n];o.instanceId=a,o.object=this,t.push(o)}mo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new dn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ji(new Float32Array(r*this.count),r,this.count,P0,di));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<i.length;l++)n+=i[l];let s=this.geometry.morphTargetsRelative?1:1-n,o=r*e;a[o]=s,a.set(i,o+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};function Nl(e,t){return e-t}function mx(e,t){return e.z-t.z}function gx(e,t){return t.z-e.z}var vx=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,n=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let s=a[this.index];n.push(s),this.index++,s.start=e,s.count=t,s.z=i,s.index=r}reset(){this.list.length=0,this.index=0}},hi=new $e,_x=new Pe(1,1,1),Ol=new Es,go=new ni,Kr=new $t,Vn=new N,ku=new N,xx=new N,Fl=new vx,Qt=new Pt,vo=[];function yx(e,t,i=0){let r=t.itemSize;if(e.isInterleavedBufferAttribute||e.array.constructor!==t.array.constructor){let a=e.count;for(let n=0;n<a;n++)for(let s=0;s<r;s++)t.setComponent(n+i,s,e.getComponent(n,s))}else t.array.set(e.array,i*r);t.needsUpdate=!0}function ea(e,t){if(e.constructor!==t.constructor){let i=Math.min(e.length,t.length);for(let r=0;r<i;r++)t[r]=e[r]}else{let i=Math.min(e.length,t.length);t.set(new e.constructor(e.buffer,0,i))}}var Zp=class extends Pt{get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}constructor(e,t,i=t*2,r){super(new at,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),i=new Ji(t,e,e,ri,di);this._matricesTexture=i}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),i=new Ji(t,e,e,Ss,gr);this._indirectTexture=i}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),i=new Ji(t,e,e,ri,di);i.colorSpace=st.workingColorSpace,this._colorsTexture=i}_initializeGeometry(e){let t=this.geometry,i=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let a in e.attributes){let n=e.getAttribute(a),{array:s,itemSize:o,normalized:l}=n,h=new s.constructor(i*o),c=new ft(h,o,l);t.setAttribute(a,c)}if(e.getIndex()!==null){let a=i>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new ft(a,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('BatchedMesh: All geometries must consistently have "index".');for(let i in t.attributes){if(!e.hasAttribute(i))throw new Error(`BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let r=e.getAttribute(i),a=t.getAttribute(i);if(r.itemSize!==a.itemSize||r.normalized!==a.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let a=t[i].geometryIndex;this.getMatrixAt(i,hi),this.getBoundingBoxAt(a,go).applyMatrix4(hi),e.union(go)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $t);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let a=t[i].geometryIndex;this.getMatrixAt(i,hi),this.getBoundingSphereAt(a,Kr).applyMatrix4(hi),e.union(Kr)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("BatchedMesh: Maximum item count reached.");let t={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Nl),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=t):(i=this._instanceInfo.length,this._instanceInfo.push(t));let r=this._matricesTexture;hi.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(_x.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,i=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},a=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let n=e.getIndex();if(n!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=i===-1?n.count:i),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");let s;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Nl),s=this._availableGeometryIds.shift(),a[s]=r):(s=this._geometryCount,this._geometryCount++,a.push(r)),this.setGeometryAt(s,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,s}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let i=this.geometry,r=i.getIndex()!==null,a=i.getIndex(),n=t.getIndex(),s=this._geometryInfo[e];if(r&&n.count>s.reservedIndexCount||t.attributes.position.count>s.reservedVertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");let o=s.vertexStart,l=s.reservedVertexCount;s.vertexCount=t.getAttribute("position").count;for(let h in i.attributes){let c=t.getAttribute(h),u=i.getAttribute(h);yx(c,u,o);let d=c.itemSize;for(let p=c.count,v=l;p<v;p++){let g=o+p;for(let m=0;m<d;m++)u.setComponent(g,m,0)}u.needsUpdate=!0,u.addUpdateRange(o*d,l*d)}if(r){let h=s.indexStart,c=s.reservedIndexCount;s.indexCount=t.getIndex().count;for(let u=0;u<n.count;u++)a.setX(h+u,o+n.getX(u));for(let u=n.count,d=c;u<d;u++)a.setX(h+u,o);a.needsUpdate=!0,a.addUpdateRange(h,s.reservedIndexCount)}return s.start=r?s.indexStart:s.vertexStart,s.count=r?s.indexCount:s.vertexCount,s.boundingBox=null,t.boundingBox!==null&&(s.boundingBox=t.boundingBox.clone()),s.boundingSphere=null,t.boundingSphere!==null&&(s.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let i=this._instanceInfo;for(let r=0,a=i.length;r<a;r++)i[r].geometryIndex===e&&this.deleteInstance(r);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){let t=this._instanceInfo;return e>=t.length||t[e].active===!1?this:(t[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this)}optimize(){let e=0,t=0,i=this._geometryInfo,r=i.map((n,s)=>s).sort((n,s)=>i[n].vertexStart-i[s].vertexStart),a=this.geometry;for(let n=0,s=i.length;n<s;n++){let o=r[n],l=i[o];if(l.active!==!1){if(a.index!==null){if(l.indexStart!==t){let{indexStart:h,vertexStart:c,reservedIndexCount:u}=l,d=a.index,p=d.array,v=e-c;for(let g=h;g<h+u;g++)p[g]=p[g]+v;d.array.copyWithin(t,h,h+u),d.addUpdateRange(t,u),l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){let{vertexStart:h,reservedVertexCount:c}=l,u=a.attributes;for(let d in u){let p=u[d],{array:v,itemSize:g}=p;v.copyWithin(e*g,h*g,(h+c)*g),p.addUpdateRange(e*g,c*g)}l.vertexStart=e}e+=l.reservedVertexCount,l.start=a.index?l.indexStart:l.vertexStart,this._nextIndexStart=a.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let a=new ni,n=i.index,s=i.attributes.position;for(let o=r.start,l=r.start+r.count;o<l;o++){let h=o;n&&(h=n.getX(h)),a.expandByPoint(Vn.fromBufferAttribute(s,h))}r.boundingBox=a}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let a=new $t;this.getBoundingBoxAt(e,go),go.getCenter(a.center);let n=i.index,s=i.attributes.position,o=0;for(let l=r.start,h=r.start+r.count;l<h;l++){let c=l;n&&(c=n.getX(c)),Vn.fromBufferAttribute(s,c),o=Math.max(o,a.center.distanceToSquared(Vn))}a.radius=Math.sqrt(o),r.boundingSphere=a}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){let i=this._instanceInfo,r=this._matricesTexture,a=this._matricesTexture.image.data;return e>=i.length||i[e].active===!1?this:(t.toArray(a,e*16),r.needsUpdate=!0,this)}getMatrixAt(e,t){let i=this._instanceInfo,r=this._matricesTexture.image.data;return e>=i.length||i[e].active===!1?null:t.fromArray(r,e*16)}setColorAt(e,t){this._colorsTexture===null&&this._initColorsTexture();let i=this._colorsTexture,r=this._colorsTexture.image.data,a=this._instanceInfo;return e>=a.length||a[e].active===!1?this:(t.toArray(r,e*4),i.needsUpdate=!0,this)}getColorAt(e,t){let i=this._colorsTexture.image.data,r=this._instanceInfo;return e>=r.length||r[e].active===!1?null:t.fromArray(i,e*4)}setVisibleAt(e,t){let i=this._instanceInfo;return e>=i.length||i[e].active===!1||i[e].visible===t?this:(i[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){let t=this._instanceInfo;return e>=t.length||t[e].active===!1?!1:t[e].visible}setGeometryIdAt(e,t){let i=this._instanceInfo,r=this._geometryInfo;return e>=i.length||i[e].active===!1||t>=r.length||r[t].active===!1?null:(i[e].geometryIndex=t,this)}getGeometryIdAt(e){let t=this._instanceInfo;return e>=t.length||t[e].active===!1?-1:t[e].geometryIndex}getGeometryRangeAt(e,t={}){if(e<0||e>=this._geometryCount)return null;let i=this._geometryInfo[e];return t.vertexStart=i.vertexStart,t.vertexCount=i.vertexCount,t.reservedVertexCount=i.reservedVertexCount,t.indexStart=i.indexStart,t.indexCount=i.indexCount,t.reservedIndexCount=i.reservedIndexCount,t.start=i.start,t.count=i.count,t}setInstanceCount(e){let t=this._availableInstanceIds,i=this._instanceInfo;for(t.sort(Nl);t[t.length-1]===i.length;)i.pop(),t.pop();if(e<i.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),a=new Int32Array(e);ea(this._multiDrawCounts,r),ea(this._multiDrawStarts,a),this._multiDrawCounts=r,this._multiDrawStarts=a,this._maxInstanceCount=e;let n=this._indirectTexture,s=this._matricesTexture,o=this._colorsTexture;n.dispose(),this._initIndirectTexture(),ea(n.image.data,this._indirectTexture.image.data),s.dispose(),this._initMatricesTexture(),ea(s.image.data,this._matricesTexture.image.data),o&&(o.dispose(),this._initColorsTexture(),ea(o.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let i=[...this._geometryInfo].filter(n=>n.active);if(Math.max(...i.map(n=>n.vertexStart+n.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(n=>n.indexStart+n.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new at,this._initializeGeometry(r));let a=this.geometry;r.index&&ea(r.index.array,a.index.array);for(let n in r.attributes)ea(r.attributes[n].array,a.attributes[n].array)}raycast(e,t){let i=this._instanceInfo,r=this._geometryInfo,a=this.matrixWorld,n=this.geometry;Qt.material=this.material,Qt.geometry.index=n.index,Qt.geometry.attributes=n.attributes,Qt.geometry.boundingBox===null&&(Qt.geometry.boundingBox=new ni),Qt.geometry.boundingSphere===null&&(Qt.geometry.boundingSphere=new $t);for(let s=0,o=i.length;s<o;s++){if(!i[s].visible||!i[s].active)continue;let l=i[s].geometryIndex,h=r[l];Qt.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(s,Qt.matrixWorld).premultiply(a),this.getBoundingBoxAt(l,Qt.geometry.boundingBox),this.getBoundingSphereAt(l,Qt.geometry.boundingSphere),Qt.raycast(e,vo);for(let c=0,u=vo.length;c<u;c++){let d=vo[c];d.object=this,d.batchId=s,t.push(d)}vo.length=0}Qt.material=null,Qt.geometry.index=null,Qt.geometry.attributes={},Qt.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._geometryCount=e._geometryCount,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this}onBeforeRender(e,t,i,r,a){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let n=r.getIndex(),s=n===null?1:n.array.BYTES_PER_ELEMENT,o=this._instanceInfo,l=this._multiDrawStarts,h=this._multiDrawCounts,c=this._geometryInfo,u=this.perObjectFrustumCulled,d=this._indirectTexture,p=d.image.data;u&&(hi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(this.matrixWorld),Ol.setFromProjectionMatrix(hi,e.coordinateSystem));let v=0;if(this.sortObjects){hi.copy(this.matrixWorld).invert(),Vn.setFromMatrixPosition(i.matrixWorld).applyMatrix4(hi),ku.set(0,0,-1).transformDirection(i.matrixWorld).transformDirection(hi);for(let f=0,y=o.length;f<y;f++)if(o[f].visible&&o[f].active){let _=o[f].geometryIndex;this.getMatrixAt(f,hi),this.getBoundingSphereAt(_,Kr).applyMatrix4(hi);let b=!1;if(u&&(b=!Ol.intersectsSphere(Kr)),!b){let O=c[_],E=xx.subVectors(Kr.center,Vn).dot(ku);Fl.push(O.start,O.count,E,f)}}let g=Fl.list,m=this.customSort;m===null?g.sort(a.transparent?gx:mx):m.call(this,g,i);for(let f=0,y=g.length;f<y;f++){let _=g[f];l[v]=_.start*s,h[v]=_.count,p[v]=_.index,v++}Fl.reset()}else for(let g=0,m=o.length;g<m;g++)if(o[g].visible&&o[g].active){let f=o[g].geometryIndex,y=!1;if(u&&(this.getMatrixAt(g,hi),this.getBoundingSphereAt(f,Kr).applyMatrix4(hi),y=!Ol.intersectsSphere(Kr)),!y){let _=c[f];l[v]=_.start*s,h[v]=_.count,p[v]=g,v++}}d.needsUpdate=!0,this._multiDrawCount=v,this._visibilityChanged=!1}onBeforeShadow(e,t,i,r,a,n){this.onBeforeRender(e,null,r,a,n)}},si=class extends Kt{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},M0=new N,b0=new N,zu=new $e,Gn=new mn,_o=new $t,Bl=new N,Vu=new N,Dr=class extends dt{constructor(e=new at,t=new si){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)M0.fromBufferAttribute(t,r-1),b0.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=M0.distanceTo(b0);e.setAttribute("lineDistance",new Oe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_o.copy(i.boundingSphere),_o.applyMatrix4(r),_o.radius+=a,e.ray.intersectsSphere(_o)===!1)return;zu.copy(r).invert(),Gn.copy(e.ray).applyMatrix4(zu);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=this.isLineSegments?2:1,h=i.index,c=i.attributes.position;if(h!==null){let u=Math.max(0,n.start),d=Math.min(h.count,n.start+n.count);for(let p=u,v=d-1;p<v;p+=l){let g=h.getX(p),m=h.getX(p+1),f=xo(this,e,Gn,o,g,m);f&&t.push(f)}if(this.isLineLoop){let p=h.getX(d-1),v=h.getX(u),g=xo(this,e,Gn,o,p,v);g&&t.push(g)}}else{let u=Math.max(0,n.start),d=Math.min(c.count,n.start+n.count);for(let p=u,v=d-1;p<v;p+=l){let g=xo(this,e,Gn,o,p,p+1);g&&t.push(g)}if(this.isLineLoop){let p=xo(this,e,Gn,o,d-1,u);p&&t.push(p)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function xo(e,t,i,r,a,n){let s=e.geometry.attributes.position;if(M0.fromBufferAttribute(s,a),b0.fromBufferAttribute(s,n),i.distanceSqToSegment(M0,b0,Bl,Vu)>r)return;Bl.applyMatrix4(e.matrixWorld);let o=t.ray.origin.distanceTo(Bl);if(!(o<t.near||o>t.far))return{distance:o,point:Vu.clone().applyMatrix4(e.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:e}}var Gu=new N,Hu=new N,Ki=class extends Dr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)Gu.fromBufferAttribute(t,r),Hu.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Gu.distanceTo(Hu);e.setAttribute("lineDistance",new Oe(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Jp=class extends Dr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Oh=class extends Kt{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wu=new $e,ah=new mn,yo=new $t,Mo=new N,Qp=class extends dt{constructor(e=new at,t=new Oh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),yo.copy(i.boundingSphere),yo.applyMatrix4(r),yo.radius+=a,e.ray.intersectsSphere(yo)===!1)return;Wu.copy(r).invert(),ah.copy(e.ray).applyMatrix4(Wu);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=i.index,h=i.attributes.position;if(l!==null){let c=Math.max(0,n.start),u=Math.min(l.count,n.start+n.count);for(let d=c,p=u;d<p;d++){let v=l.getX(d);Mo.fromBufferAttribute(h,v),Xu(Mo,v,o,r,e,t,this)}}else{let c=Math.max(0,n.start),u=Math.min(h.count,n.start+n.count);for(let d=c,p=u;d<p;d++)Mo.fromBufferAttribute(h,d),Xu(Mo,d,o,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function Xu(e,t,i,r,a,n,s){let o=ah.distanceSqToPoint(e);if(o<i){let l=new N;ah.closestPointToPoint(e,l),l.applyMatrix4(r);let h=a.ray.origin.distanceTo(l);if(h<a.near||h>a.far)return;n.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var Mx=class extends Wt{constructor(e,t,i,r,a,n,s,o,l){super(e,t,i,r,a,n,s,o,l),this.isVideoTexture=!0,this.minFilter=n!==void 0?n:kt,this.magFilter=a!==void 0?a:kt,this.generateMipmaps=!1;let h=this;function c(){h.needsUpdate=!0,e.requestVideoFrameCallback(c)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(c)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;!("requestVideoFrameCallback"in e)&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}},bx=class extends Wt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=jt,this.minFilter=jt,this.generateMipmaps=!1,this.needsUpdate=!0}},V0=class extends Wt{constructor(e,t,i,r,a,n,s,o,l,h,c,u){super(null,n,s,o,l,h,r,a,c,u),this.isCompressedTexture=!0,this.image={width:t,height:i},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Sx=class extends V0{constructor(e,t,i,r,a,n){super(e,t,i,a,n),this.isCompressedArrayTexture=!0,this.image.depth=r,this.wrapR=Ri,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},wx=class extends V0{constructor(e,t,i){super(void 0,e[0].width,e[0].height,t,i,mr),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},$p=class extends Wt{constructor(e,t,i,r,a,n,s,o,l){super(e,t,i,r,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},zi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)i=this.getPoint(n/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,a=i.length,n;t?n=t:n=e*i[a-1];let s=0,o=a-1,l;for(;s<=o;)if(r=Math.floor(s+(o-s)/2),l=i[r]-n,l<0)s=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===n)return r/(a-1);let h=i[r],c=i[r+1]-h,u=(n-h)/c;return(r+u)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),n=this.getPoint(r),s=t||(a.isVector2?new me:new N);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new N,r=[],a=[],n=[],s=new N,o=new $e;for(let d=0;d<=e;d++){let p=d/e;r[d]=this.getTangentAt(p,new N)}a[0]=new N,n[0]=new N;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),c=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),c<=l&&(l=c,i.set(0,1,0)),u<=l&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],s),n[0].crossVectors(r[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),n[d]=n[d-1].clone(),s.crossVectors(r[d-1],r[d]),s.length()>Number.EPSILON){s.normalize();let p=Math.acos(At(r[d-1].dot(r[d]),-1,1));a[d].applyMatrix4(o.makeRotationAxis(s,p))}n[d].crossVectors(r[d],a[d])}if(t===!0){let d=Math.acos(At(a[0].dot(a[e]),-1,1));d/=e,r[0].dot(s.crossVectors(a[0],a[e]))>0&&(d=-d);for(let p=1;p<=e;p++)a[p].applyMatrix4(o.makeRotationAxis(r[p],d*p)),n[p].crossVectors(r[p],a[p])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},G0=class extends zi{constructor(e=0,t=0,i=1,r=1,a=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new me){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(n?a=0:a=r),this.aClockwise===!0&&!n&&(a===r?a=-r:a=a-r);let s=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let h=Math.cos(this.aRotation),c=Math.sin(this.aRotation),u=o-this.aX,d=l-this.aY;o=u*h-d*c+this.aX,l=u*c+d*h+this.aY}return i.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Kp=class extends G0{constructor(e,t,i,r,a,n){super(e,t,i,i,r,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function Fh(){let e=0,t=0,i=0,r=0;function a(n,s,o,l){e=n,t=o,i=-3*n+3*s-2*o-l,r=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,h){a(s,o,h*(o-n),h*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,h,c,u){let d=(s-n)/h-(o-n)/(h+c)+(o-s)/c,p=(o-s)/c-(l-s)/(c+u)+(l-o)/u;d*=c,p*=c,a(s,o,d,p)},calc:function(n){let s=n*n,o=s*n;return e+t*n+i*s+r*o}}}var bo=new N,kl=new Fh,zl=new Fh,Vl=new Fh,ef=class extends zi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new N){let i=t,r=this.points,a=r.length,n=(a-(this.closed?0:1))*e,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let l,h;this.closed||s>0?l=r[(s-1)%a]:(bo.subVectors(r[0],r[1]).add(r[0]),l=bo);let c=r[s%a],u=r[(s+1)%a];if(this.closed||s+2<a?h=r[(s+2)%a]:(bo.subVectors(r[a-1],r[a-2]).add(r[a-1]),h=bo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(c),d),v=Math.pow(c.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),kl.initNonuniformCatmullRom(l.x,c.x,u.x,h.x,p,v,g),zl.initNonuniformCatmullRom(l.y,c.y,u.y,h.y,p,v,g),Vl.initNonuniformCatmullRom(l.z,c.z,u.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(kl.initCatmullRom(l.x,c.x,u.x,h.x,this.tension),zl.initCatmullRom(l.y,c.y,u.y,h.y,this.tension),Vl.initCatmullRom(l.z,c.z,u.z,h.z,this.tension));return i.set(kl.calc(o),zl.calc(o),Vl.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new N().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ju(e,t,i,r,a){let n=(r-t)*.5,s=(a-i)*.5,o=e*e,l=e*o;return(2*i-2*r+n+s)*l+(-3*i+3*r-2*n-s)*o+n*e+i}function Tx(e,t){let i=1-e;return i*i*t}function Ex(e,t){return 2*(1-e)*e*t}function Ax(e,t){return e*e*t}function ts(e,t,i,r){return Tx(e,t)+Ex(e,i)+Ax(e,r)}function Cx(e,t){let i=1-e;return i*i*i*t}function Rx(e,t){let i=1-e;return 3*i*i*e*t}function Lx(e,t){return 3*(1-e)*e*e*t}function Ix(e,t){return e*e*e*t}function is(e,t,i,r,a){return Cx(e,t)+Rx(e,i)+Lx(e,r)+Ix(e,a)}var Bh=class extends zi{constructor(e=new me,t=new me,i=new me,r=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new me){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(is(e,r.x,a.x,n.x,s.x),is(e,r.y,a.y,n.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tf=class extends zi{constructor(e=new N,t=new N,i=new N,r=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new N){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(is(e,r.x,a.x,n.x,s.x),is(e,r.y,a.y,n.y,s.y),is(e,r.z,a.z,n.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},kh=class extends zi{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rf=class extends zi{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zh=class extends zi{constructor(e=new me,t=new me,i=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new me){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(ts(e,r.x,a.x,n.x),ts(e,r.y,a.y,n.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vh=class extends zi{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(ts(e,r.x,a.x,n.x),ts(e,r.y,a.y,n.y),ts(e,r.z,a.z,n.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gh=class extends zi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let i=t,r=this.points,a=(r.length-1)*e,n=Math.floor(a),s=a-n,o=r[n===0?n:n-1],l=r[n],h=r[n>r.length-2?r.length-1:n+1],c=r[n>r.length-3?r.length-1:n+2];return i.set(ju(s,o.x,l.x,h.x,c.x),ju(s,o.y,l.y,h.y,c.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new me().fromArray(r))}return this}},S0=Object.freeze({__proto__:null,ArcCurve:Kp,CatmullRomCurve3:ef,CubicBezierCurve:Bh,CubicBezierCurve3:tf,EllipseCurve:G0,LineCurve:kh,LineCurve3:rf,QuadraticBezierCurve:zh,QuadraticBezierCurve3:Vh,SplineCurve:Gh}),af=class extends zi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new S0[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let n=r[a]-i,s=this.curves[a],o=s.getLength(),l=o===0?0:1-n/o;return s.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let n=a[r],s=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,o=n.getPoints(s);for(let l=0;l<o.length;l++){let h=o[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new S0[r.type]().fromJSON(r))}return this}},ps=class extends af{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new kh(this.currentPoint.clone(),new me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new zh(this.currentPoint.clone(),new me(e,t),new me(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,n){let s=new Bh(this.currentPoint.clone(),new me(e,t),new me(i,r),new me(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Gh(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,n){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,i,r,a,n),this}absarc(e,t,i,r,a,n){return this.absellipse(e,t,i,i,r,a,n),this}ellipse(e,t,i,r,a,n,s,o){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,a,n,s,o),this}absellipse(e,t,i,r,a,n,s,o){let l=new G0(e,t,i,r,a,n,s,o);if(this.curves.length>0){let c=l.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Hh=class nf extends at{constructor(t=[new me(0,-.5),new me(.5,0),new me(0,.5)],i=12,r=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:r,phiLength:a},i=Math.floor(i),a=At(a,0,Math.PI*2);let n=[],s=[],o=[],l=[],h=[],c=1/i,u=new N,d=new me,p=new N,v=new N,g=new N,m=0,f=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:m=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,p.x=f*1,p.y=-m,p.z=f*0,v.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(v)}for(let y=0;y<=i;y++){let _=r+y*c*a,b=Math.sin(_),O=Math.cos(_);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*b,u.y=t[E].y,u.z=t[E].x*O,s.push(u.x,u.y,u.z),d.x=y/i,d.y=E/(t.length-1),o.push(d.x,d.y);let C=l[3*E+0]*b,V=l[3*E+1],T=l[3*E+0]*O;h.push(C,V,T)}}for(let y=0;y<i;y++)for(let _=0;_<t.length-1;_++){let b=_+y*t.length,O=b,E=b+t.length,C=b+t.length+1,V=b+1;n.push(O,E,V),n.push(C,V,E)}this.setIndex(n),this.setAttribute("position",new Oe(s,3)),this.setAttribute("uv",new Oe(o,2)),this.setAttribute("normal",new Oe(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nf(t.points,t.segments,t.phiStart,t.phiLength)}},sf=class of extends Hh{constructor(t=1,i=1,r=4,a=8){let n=new ps;n.absarc(0,-i/2,t,Math.PI*1.5,0),n.absarc(0,i/2,t,0,Math.PI*.5),super(n.getPoints(r),a),this.type="CapsuleGeometry",this.parameters={radius:t,length:i,capSegments:r,radialSegments:a}}static fromJSON(t){return new of(t.radius,t.length,t.capSegments,t.radialSegments)}},lf=class hf extends at{constructor(t=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let n=[],s=[],o=[],l=[],h=new N,c=new me;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=i;u++,d+=3){let p=r+u/i*a;h.x=t*Math.cos(p),h.y=t*Math.sin(p),s.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(s[d]/t+1)/2,c.y=(s[d+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=i;u++)n.push(u,u+1,0);this.setIndex(n),this.setAttribute("position",new Oe(s,3)),this.setAttribute("normal",new Oe(o,3)),this.setAttribute("uv",new Oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hf(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Rs=class cf extends at{constructor(t=1,i=1,r=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let h=this;a=Math.floor(a),n=Math.floor(n);let c=[],u=[],d=[],p=[],v=0,g=[],m=r/2,f=0;y(),s===!1&&(t>0&&_(!0),i>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new Oe(u,3)),this.setAttribute("normal",new Oe(d,3)),this.setAttribute("uv",new Oe(p,2));function y(){let b=new N,O=new N,E=0,C=(i-t)/r;for(let V=0;V<=n;V++){let T=[],S=V/n,D=S*(i-t)+t;for(let A=0;A<=a;A++){let U=A/a,I=U*l+o,j=Math.sin(I),q=Math.cos(I);O.x=D*j,O.y=-S*r+m,O.z=D*q,u.push(O.x,O.y,O.z),b.set(j,C,q).normalize(),d.push(b.x,b.y,b.z),p.push(U,1-S),T.push(v++)}g.push(T)}for(let V=0;V<a;V++)for(let T=0;T<n;T++){let S=g[T][V],D=g[T+1][V],A=g[T+1][V+1],U=g[T][V+1];(t>0||T!==0)&&(c.push(S,D,U),E+=3),(i>0||T!==n-1)&&(c.push(D,A,U),E+=3)}h.addGroup(f,E,0),f+=E}function _(b){let O=v,E=new me,C=new N,V=0,T=b===!0?t:i,S=b===!0?1:-1;for(let A=1;A<=a;A++)u.push(0,m*S,0),d.push(0,S,0),p.push(.5,.5),v++;let D=v;for(let A=0;A<=a;A++){let U=A/a*l+o,I=Math.cos(U),j=Math.sin(U);C.x=T*j,C.y=m*S,C.z=T*I,u.push(C.x,C.y,C.z),d.push(0,S,0),E.x=I*.5+.5,E.y=j*.5*S+.5,p.push(E.x,E.y),v++}for(let A=0;A<a;A++){let U=O+A,I=D+A;b===!0?c.push(I,I+1,U):c.push(I+1,I,U),V+=3}h.addGroup(f,V,b===!0?1:2),f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cf(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wh=class uf extends Rs{constructor(t=1,i=1,r=32,a=1,n=!1,s=0,o=Math.PI*2){super(0,t,i,r,a,n,s,o),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:r,heightSegments:a,openEnded:n,thetaStart:s,thetaLength:o}}static fromJSON(t){return new uf(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vn=class df extends at{constructor(t=[],i=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:a};let n=[],s=[];o(a),h(r),c(),this.setAttribute("position",new Oe(n,3)),this.setAttribute("normal",new Oe(n.slice(),3)),this.setAttribute("uv",new Oe(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let _=new N,b=new N,O=new N;for(let E=0;E<i.length;E+=3)p(i[E+0],_),p(i[E+1],b),p(i[E+2],O),l(_,b,O,y)}function l(y,_,b,O){let E=O+1,C=[];for(let V=0;V<=E;V++){C[V]=[];let T=y.clone().lerp(b,V/E),S=_.clone().lerp(b,V/E),D=E-V;for(let A=0;A<=D;A++)A===0&&V===E?C[V][A]=T:C[V][A]=T.clone().lerp(S,A/D)}for(let V=0;V<E;V++)for(let T=0;T<2*(E-V)-1;T++){let S=Math.floor(T/2);T%2===0?(d(C[V][S+1]),d(C[V+1][S]),d(C[V][S])):(d(C[V][S+1]),d(C[V+1][S+1]),d(C[V+1][S]))}}function h(y){let _=new N;for(let b=0;b<n.length;b+=3)_.x=n[b+0],_.y=n[b+1],_.z=n[b+2],_.normalize().multiplyScalar(y),n[b+0]=_.x,n[b+1]=_.y,n[b+2]=_.z}function c(){let y=new N;for(let _=0;_<n.length;_+=3){y.x=n[_+0],y.y=n[_+1],y.z=n[_+2];let b=m(y)/2/Math.PI+.5,O=f(y)/Math.PI+.5;s.push(b,1-O)}v(),u()}function u(){for(let y=0;y<s.length;y+=6){let _=s[y+0],b=s[y+2],O=s[y+4],E=Math.max(_,b,O),C=Math.min(_,b,O);E>.9&&C<.1&&(_<.2&&(s[y+0]+=1),b<.2&&(s[y+2]+=1),O<.2&&(s[y+4]+=1))}}function d(y){n.push(y.x,y.y,y.z)}function p(y,_){let b=y*3;_.x=t[b+0],_.y=t[b+1],_.z=t[b+2]}function v(){let y=new N,_=new N,b=new N,O=new N,E=new me,C=new me,V=new me;for(let T=0,S=0;T<n.length;T+=9,S+=6){y.set(n[T+0],n[T+1],n[T+2]),_.set(n[T+3],n[T+4],n[T+5]),b.set(n[T+6],n[T+7],n[T+8]),E.set(s[S+0],s[S+1]),C.set(s[S+2],s[S+3]),V.set(s[S+4],s[S+5]),O.copy(y).add(_).add(b).divideScalar(3);let D=m(O);g(E,S+0,y,D),g(C,S+2,_,D),g(V,S+4,b,D)}}function g(y,_,b,O){O<0&&y.x===1&&(s[_]=y.x-1),b.x===0&&b.z===0&&(s[_]=O/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new df(t.vertices,t.indices,t.radius,t.details)}},pf=class ff extends vn{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=1/r,n=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-r,0,-a,r,0,a,-r,0,a,r,-a,-r,0,-a,r,0,a,-r,0,a,r,0,-r,0,-a,r,0,-a,-r,0,a,r,0,a],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(n,s,t,i),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new ff(t.radius,t.detail)}},So=new N,wo=new N,Gl=new N,To=new Lr,mf=class extends at{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(va*t),a=e.getIndex(),n=e.getAttribute("position"),s=a?a.count:n.count,o=[0,0,0],l=["a","b","c"],h=new Array(3),c={},u=[];for(let d=0;d<s;d+=3){a?(o[0]=a.getX(d),o[1]=a.getX(d+1),o[2]=a.getX(d+2)):(o[0]=d,o[1]=d+1,o[2]=d+2);let{a:p,b:v,c:g}=To;if(p.fromBufferAttribute(n,o[0]),v.fromBufferAttribute(n,o[1]),g.fromBufferAttribute(n,o[2]),To.getNormal(Gl),h[0]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,h[1]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,h[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let m=0;m<3;m++){let f=(m+1)%3,y=h[m],_=h[f],b=To[l[m]],O=To[l[f]],E=`${y}_${_}`,C=`${_}_${y}`;C in c&&c[C]?(Gl.dot(c[C].normal)<=r&&(u.push(b.x,b.y,b.z),u.push(O.x,O.y,O.z)),c[C]=null):E in c||(c[E]={index0:o[m],index1:o[f],normal:Gl.clone()})}}for(let d in c)if(c[d]){let{index0:p,index1:v}=c[d];So.fromBufferAttribute(n,p),wo.fromBufferAttribute(n,v),u.push(So.x,So.y,So.z),u.push(wo.x,wo.y,wo.z)}this.setAttribute("position",new Oe(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},_a=class extends ps{constructor(e){super(e),this.uuid=bi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new ps().fromJSON(r))}return this}},Px={triangulate:function(e,t,i=2){let r=t&&t.length,a=r?t[0]*i:e.length,n=gf(e,0,a,i,!0),s=[];if(!n||n.next===n.prev)return s;let o,l,h,c,u,d,p;if(r&&(n=Fx(e,t,n,i)),e.length>80*i){o=h=e[0],l=c=e[1];for(let v=i;v<a;v+=i)u=e[v],d=e[v+1],u<o&&(o=u),d<l&&(l=d),u>h&&(h=u),d>c&&(c=d);p=Math.max(h-o,c-l),p=p!==0?32767/p:0}return fs(n,s,i,o,l,p,0),s}};function gf(e,t,i,r,a){let n,s;if(a===Yx(e,t,i,r)>0)for(n=t;n<i;n+=r)s=qu(n,e[n],e[n+1],s);else for(n=i-r;n>=t;n-=r)s=qu(n,e[n],e[n+1],s);return s&&H0(s,s.next)&&(gs(s),s=s.next),s}function ba(e,t){if(!e)return e;t||(t=e);let i=e,r;do if(r=!1,!i.steiner&&(H0(i,i.next)||St(i.prev,i,i.next)===0)){if(gs(i),i=t=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function fs(e,t,i,r,a,n,s){if(!e)return;!s&&n&&Gx(e,r,a,n);let o=e,l,h;for(;e.prev!==e.next;){if(l=e.prev,h=e.next,n?Dx(e,r,a,n):Ux(e)){t.push(l.i/i|0),t.push(e.i/i|0),t.push(h.i/i|0),gs(e),e=h.next,o=h.next;continue}if(e=h,e===o){s?s===1?(e=Nx(ba(e),t,i),fs(e,t,i,r,a,n,2)):s===2&&Ox(e,t,i,r,a,n):fs(ba(e),t,i,r,a,n,1);break}}}function Ux(e){let t=e.prev,i=e,r=e.next;if(St(t,i,r)>=0)return!1;let a=t.x,n=i.x,s=r.x,o=t.y,l=i.y,h=r.y,c=a<n?a<s?a:s:n<s?n:s,u=o<l?o<h?o:h:l<h?l:h,d=a>n?a>s?a:s:n>s?n:s,p=o>l?o>h?o:h:l>h?l:h,v=r.next;for(;v!==t;){if(v.x>=c&&v.x<=d&&v.y>=u&&v.y<=p&&sn(a,o,n,l,s,h,v.x,v.y)&&St(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Dx(e,t,i,r){let a=e.prev,n=e,s=e.next;if(St(a,n,s)>=0)return!1;let o=a.x,l=n.x,h=s.x,c=a.y,u=n.y,d=s.y,p=o<l?o<h?o:h:l<h?l:h,v=c<u?c<d?c:d:u<d?u:d,g=o>l?o>h?o:h:l>h?l:h,m=c>u?c>d?c:d:u>d?u:d,f=nh(p,v,t,i,r),y=nh(g,m,t,i,r),_=e.prevZ,b=e.nextZ;for(;_&&_.z>=f&&b&&b.z<=y;){if(_.x>=p&&_.x<=g&&_.y>=v&&_.y<=m&&_!==a&&_!==s&&sn(o,c,l,u,h,d,_.x,_.y)&&St(_.prev,_,_.next)>=0||(_=_.prevZ,b.x>=p&&b.x<=g&&b.y>=v&&b.y<=m&&b!==a&&b!==s&&sn(o,c,l,u,h,d,b.x,b.y)&&St(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;_&&_.z>=f;){if(_.x>=p&&_.x<=g&&_.y>=v&&_.y<=m&&_!==a&&_!==s&&sn(o,c,l,u,h,d,_.x,_.y)&&St(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;b&&b.z<=y;){if(b.x>=p&&b.x<=g&&b.y>=v&&b.y<=m&&b!==a&&b!==s&&sn(o,c,l,u,h,d,b.x,b.y)&&St(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Nx(e,t,i){let r=e;do{let a=r.prev,n=r.next.next;!H0(a,n)&&vf(a,r,r.next,n)&&ms(a,n)&&ms(n,a)&&(t.push(a.i/i|0),t.push(r.i/i|0),t.push(n.i/i|0),gs(r),gs(r.next),r=e=n),r=r.next}while(r!==e);return ba(r)}function Ox(e,t,i,r,a,n){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Xx(s,o)){let l=_f(s,o);s=ba(s,s.next),l=ba(l,l.next),fs(s,t,i,r,a,n,0),fs(l,t,i,r,a,n,0);return}o=o.next}s=s.next}while(s!==e)}function Fx(e,t,i,r){let a=[],n,s,o,l,h;for(n=0,s=t.length;n<s;n++)o=t[n]*r,l=n<s-1?t[n+1]*r:e.length,h=gf(e,o,l,r,!1),h===h.next&&(h.steiner=!0),a.push(Wx(h));for(a.sort(Bx),n=0;n<a.length;n++)i=kx(a[n],i);return i}function Bx(e,t){return e.x-t.x}function kx(e,t){let i=zx(e,t);if(!i)return t;let r=_f(i,e);return ba(r,r.next),ba(i,i.next)}function zx(e,t){let i=t,r=-1/0,a,n=e.x,s=e.y;do{if(s<=i.y&&s>=i.next.y&&i.next.y!==i.y){let d=i.x+(s-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(d<=n&&d>r&&(r=d,a=i.x<i.next.x?i:i.next,d===n))return a}i=i.next}while(i!==t);if(!a)return null;let o=a,l=a.x,h=a.y,c=1/0,u;i=a;do n>=i.x&&i.x>=l&&n!==i.x&&sn(s<h?n:r,s,l,h,s<h?r:n,s,i.x,i.y)&&(u=Math.abs(s-i.y)/(n-i.x),ms(i,e)&&(u<c||u===c&&(i.x>a.x||i.x===a.x&&Vx(a,i)))&&(a=i,c=u)),i=i.next;while(i!==o);return a}function Vx(e,t){return St(e.prev,e,t.prev)<0&&St(t.next,e,e.next)<0}function Gx(e,t,i,r){let a=e;do a.z===0&&(a.z=nh(a.x,a.y,t,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,Hx(a)}function Hx(e){let t,i,r,a,n,s,o,l,h=1;do{for(i=e,e=null,n=null,s=0;i;){for(s++,r=i,o=0,t=0;t<h&&(o++,r=r.nextZ,!!r);t++);for(l=h;o>0||l>0&&r;)o!==0&&(l===0||!r||i.z<=r.z)?(a=i,i=i.nextZ,o--):(a=r,r=r.nextZ,l--),n?n.nextZ=a:e=a,a.prevZ=n,n=a;i=r}n.nextZ=null,h*=2}while(s>1);return e}function nh(e,t,i,r,a){return e=(e-i)*a|0,t=(t-r)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Wx(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function sn(e,t,i,r,a,n,s,o){return(a-s)*(t-o)>=(e-s)*(n-o)&&(e-s)*(r-o)>=(i-s)*(t-o)&&(i-s)*(n-o)>=(a-s)*(r-o)}function Xx(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!jx(e,t)&&(ms(e,t)&&ms(t,e)&&qx(e,t)&&(St(e.prev,e,t.prev)||St(e,t.prev,t))||H0(e,t)&&St(e.prev,e,e.next)>0&&St(t.prev,t,t.next)>0)}function St(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function H0(e,t){return e.x===t.x&&e.y===t.y}function vf(e,t,i,r){let a=Ao(St(e,t,i)),n=Ao(St(e,t,r)),s=Ao(St(i,r,e)),o=Ao(St(i,r,t));return!!(a!==n&&s!==o||a===0&&Eo(e,i,t)||n===0&&Eo(e,r,t)||s===0&&Eo(i,e,r)||o===0&&Eo(i,t,r))}function Eo(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function Ao(e){return e>0?1:e<0?-1:0}function jx(e,t){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&vf(i,i.next,e,t))return!0;i=i.next}while(i!==e);return!1}function ms(e,t){return St(e.prev,e,e.next)<0?St(e,t,e.next)>=0&&St(e,e.prev,t)>=0:St(e,t,e.prev)<0||St(e,e.next,t)<0}function qx(e,t){let i=e,r=!1,a=(e.x+t.x)/2,n=(e.y+t.y)/2;do i.y>n!=i.next.y>n&&i.next.y!==i.y&&a<(i.next.x-i.x)*(n-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==e);return r}function _f(e,t){let i=new sh(e.i,e.x,e.y),r=new sh(t.i,t.x,t.y),a=e.next,n=t.prev;return e.next=t,t.prev=e,i.next=a,a.prev=i,r.next=i,i.prev=r,n.next=r,r.prev=n,r}function qu(e,t,i,r){let a=new sh(e,t,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function gs(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function sh(e,t,i){this.i=e,this.x=t,this.y=i,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Yx(e,t,i,r){let a=0;for(let n=t,s=i-r;n<i;n+=r)a+=(e[s]-e[n])*(e[n+1]+e[s+1]),s=n;return a}var Pr=class xf{static area(t){let i=t.length,r=0;for(let a=i-1,n=0;n<i;a=n++)r+=t[a].x*t[n].y-t[n].x*t[a].y;return r*.5}static isClockWise(t){return xf.area(t)<0}static triangulateShape(t,i){let r=[],a=[],n=[];Yu(t),Zu(r,t);let s=t.length;i.forEach(Yu);for(let l=0;l<i.length;l++)a.push(s),s+=i[l].length,Zu(r,i[l]);let o=Px.triangulate(r,a);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}};function Yu(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Zu(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}var yf=class Mf extends at{constructor(t=new _a([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let r=this,a=[],n=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];s(h)}this.setAttribute("position",new Oe(a,3)),this.setAttribute("uv",new Oe(n,2)),this.computeVertexNormals();function s(o){let l=[],h=i.curveSegments!==void 0?i.curveSegments:12,c=i.steps!==void 0?i.steps:1,u=i.depth!==void 0?i.depth:1,d=i.bevelEnabled!==void 0?i.bevelEnabled:!0,p=i.bevelThickness!==void 0?i.bevelThickness:.2,v=i.bevelSize!==void 0?i.bevelSize:p-.1,g=i.bevelOffset!==void 0?i.bevelOffset:0,m=i.bevelSegments!==void 0?i.bevelSegments:3,f=i.extrudePath,y=i.UVGenerator!==void 0?i.UVGenerator:Zx,_,b=!1,O,E,C,V;f&&(_=f.getSpacedPoints(c),b=!0,d=!1,O=f.computeFrenetFrames(c,!1),E=new N,C=new N,V=new N),d||(m=0,p=0,v=0,g=0);let T=o.extractPoints(h),S=T.shape,D=T.holes;if(!Pr.isClockWise(S)){S=S.reverse();for(let le=0,be=D.length;le<be;le++){let B=D[le];Pr.isClockWise(B)&&(D[le]=B.reverse())}}let A=Pr.triangulateShape(S,D),U=S;for(let le=0,be=D.length;le<be;le++){let B=D[le];S=S.concat(B)}function I(le,be,B){return be||console.error("THREE.ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(be,B)}let j=S.length,q=A.length;function K(le,be,B){let x,X,Q,J=le.x-be.x,fe=le.y-be.y,he=B.x-le.x,ve=B.y-le.y,L=J*J+fe*fe,w=J*ve-fe*he;if(Math.abs(w)>Number.EPSILON){let Z=Math.sqrt(L),re=Math.sqrt(he*he+ve*ve),se=be.x-fe/Z,ie=be.y+J/Z,Te=B.x-ve/re,_e=B.y+he/re,Le=((Te-se)*ve-(_e-ie)*he)/(J*ve-fe*he);x=se+J*Le-le.x,X=ie+fe*Le-le.y;let We=x*x+X*X;if(We<=2)return new me(x,X);Q=Math.sqrt(We/2)}else{let Z=!1;J>Number.EPSILON?he>Number.EPSILON&&(Z=!0):J<-Number.EPSILON?he<-Number.EPSILON&&(Z=!0):Math.sign(fe)===Math.sign(ve)&&(Z=!0),Z?(x=-fe,X=J,Q=Math.sqrt(L)):(x=J,X=fe,Q=Math.sqrt(L/2))}return new me(x/Q,X/Q)}let ee=[];for(let le=0,be=U.length,B=be-1,x=le+1;le<be;le++,B++,x++)B===be&&(B=0),x===be&&(x=0),ee[le]=K(U[le],U[B],U[x]);let de=[],Me,Ne=ee.concat();for(let le=0,be=D.length;le<be;le++){let B=D[le];Me=[];for(let x=0,X=B.length,Q=X-1,J=x+1;x<X;x++,Q++,J++)Q===X&&(Q=0),J===X&&(J=0),Me[x]=K(B[x],B[Q],B[J]);de.push(Me),Ne=Ne.concat(Me)}for(let le=0;le<m;le++){let be=le/m,B=p*Math.cos(be*Math.PI/2),x=v*Math.sin(be*Math.PI/2)+g;for(let X=0,Q=U.length;X<Q;X++){let J=I(U[X],ee[X],x);Ue(J.x,J.y,-B)}for(let X=0,Q=D.length;X<Q;X++){let J=D[X];Me=de[X];for(let fe=0,he=J.length;fe<he;fe++){let ve=I(J[fe],Me[fe],x);Ue(ve.x,ve.y,-B)}}}let je=v+g;for(let le=0;le<j;le++){let be=d?I(S[le],Ne[le],je):S[le];b?(C.copy(O.normals[0]).multiplyScalar(be.x),E.copy(O.binormals[0]).multiplyScalar(be.y),V.copy(_[0]).add(C).add(E),Ue(V.x,V.y,V.z)):Ue(be.x,be.y,0)}for(let le=1;le<=c;le++)for(let be=0;be<j;be++){let B=d?I(S[be],Ne[be],je):S[be];b?(C.copy(O.normals[le]).multiplyScalar(B.x),E.copy(O.binormals[le]).multiplyScalar(B.y),V.copy(_[le]).add(C).add(E),Ue(V.x,V.y,V.z)):Ue(B.x,B.y,u/c*le)}for(let le=m-1;le>=0;le--){let be=le/m,B=p*Math.cos(be*Math.PI/2),x=v*Math.sin(be*Math.PI/2)+g;for(let X=0,Q=U.length;X<Q;X++){let J=I(U[X],ee[X],x);Ue(J.x,J.y,u+B)}for(let X=0,Q=D.length;X<Q;X++){let J=D[X];Me=de[X];for(let fe=0,he=J.length;fe<he;fe++){let ve=I(J[fe],Me[fe],x);b?Ue(ve.x,ve.y+_[c-1].y,_[c-1].x+B):Ue(ve.x,ve.y,u+B)}}}ae(),oe();function ae(){let le=a.length/3;if(d){let be=0,B=j*be;for(let x=0;x<q;x++){let X=A[x];ye(X[2]+B,X[1]+B,X[0]+B)}be=c+m*2,B=j*be;for(let x=0;x<q;x++){let X=A[x];ye(X[0]+B,X[1]+B,X[2]+B)}}else{for(let be=0;be<q;be++){let B=A[be];ye(B[2],B[1],B[0])}for(let be=0;be<q;be++){let B=A[be];ye(B[0]+j*c,B[1]+j*c,B[2]+j*c)}}r.addGroup(le,a.length/3-le,0)}function oe(){let le=a.length/3,be=0;De(U,be),be+=U.length;for(let B=0,x=D.length;B<x;B++){let X=D[B];De(X,be),be+=X.length}r.addGroup(le,a.length/3-le,1)}function De(le,be){let B=le.length;for(;--B>=0;){let x=B,X=B-1;X<0&&(X=le.length-1);for(let Q=0,J=c+m*2;Q<J;Q++){let fe=j*Q,he=j*(Q+1),ve=be+x+fe,L=be+X+fe,w=be+X+he,Z=be+x+he;Ge(ve,L,w,Z)}}}function Ue(le,be,B){l.push(le),l.push(be),l.push(B)}function ye(le,be,B){Ze(le),Ze(be),Ze(B);let x=a.length/3,X=y.generateTopUV(r,a,x-3,x-2,x-1);He(X[0]),He(X[1]),He(X[2])}function Ge(le,be,B,x){Ze(le),Ze(be),Ze(x),Ze(be),Ze(B),Ze(x);let X=a.length/3,Q=y.generateSideWallUV(r,a,X-6,X-3,X-2,X-1);He(Q[0]),He(Q[1]),He(Q[3]),He(Q[1]),He(Q[2]),He(Q[3])}function Ze(le){a.push(l[le*3+0]),a.push(l[le*3+1]),a.push(l[le*3+2])}function He(le){n.push(le.x),n.push(le.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return Jx(i,r,t)}static fromJSON(t,i){let r=[];for(let n=0,s=t.shapes.length;n<s;n++){let o=i[t.shapes[n]];r.push(o)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new S0[a.type]().fromJSON(a)),new Mf(r,t.options)}},Zx={generateTopUV:function(e,t,i,r,a){let n=t[i*3],s=t[i*3+1],o=t[r*3],l=t[r*3+1],h=t[a*3],c=t[a*3+1];return[new me(n,s),new me(o,l),new me(h,c)]},generateSideWallUV:function(e,t,i,r,a,n){let s=t[i*3],o=t[i*3+1],l=t[i*3+2],h=t[r*3],c=t[r*3+1],u=t[r*3+2],d=t[a*3],p=t[a*3+1],v=t[a*3+2],g=t[n*3],m=t[n*3+1],f=t[n*3+2];return Math.abs(o-c)<Math.abs(s-h)?[new me(s,1-l),new me(h,1-u),new me(d,1-v),new me(g,1-f)]:[new me(o,1-l),new me(c,1-u),new me(p,1-v),new me(m,1-f)]}};function Jx(e,t,i){if(i.shapes=[],Array.isArray(e))for(let r=0,a=e.length;r<a;r++){let n=e[r];i.shapes.push(n.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},t),t.extrudePath!==void 0&&(i.options.extrudePath=t.extrudePath.toJSON()),i}var w0=class bf extends vn{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,n,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new bf(t.radius,t.detail)}},Xh=class Sf extends vn{constructor(t=1,i=0){let r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,a,t,i),this.type="OctahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Sf(t.radius,t.detail)}},jh=class wf extends at{constructor(t=.5,i=1,r=32,a=1,n=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:r,phiSegments:a,thetaStart:n,thetaLength:s},r=Math.max(3,r),a=Math.max(1,a);let o=[],l=[],h=[],c=[],u=t,d=(i-t)/a,p=new N,v=new me;for(let g=0;g<=a;g++){for(let m=0;m<=r;m++){let f=n+m/r*s;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),h.push(0,0,1),v.x=(p.x/i+1)/2,v.y=(p.y/i+1)/2,c.push(v.x,v.y)}u+=d}for(let g=0;g<a;g++){let m=g*(r+1);for(let f=0;f<r;f++){let y=f+m,_=y,b=y+r+1,O=y+r+2,E=y+1;o.push(_,b,E),o.push(b,O,E)}}this.setIndex(o),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wf(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Tf=class Ef extends at{constructor(t=new _a([new me(0,.5),new me(-.5,-.5),new me(.5,-.5)]),i=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:i};let r=[],a=[],n=[],s=[],o=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(r),this.setAttribute("position",new Oe(a,3)),this.setAttribute("normal",new Oe(n,3)),this.setAttribute("uv",new Oe(s,2));function h(c){let u=a.length/3,d=c.extractPoints(i),p=d.shape,v=d.holes;Pr.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=v.length;m<f;m++){let y=v[m];Pr.isClockWise(y)===!0&&(v[m]=y.reverse())}let g=Pr.triangulateShape(p,v);for(let m=0,f=v.length;m<f;m++){let y=v[m];p=p.concat(y)}for(let m=0,f=p.length;m<f;m++){let y=p[m];a.push(y.x,y.y,0),n.push(0,0,1),s.push(y.x,y.y)}for(let m=0,f=g.length;m<f;m++){let y=g[m],_=y[0]+u,b=y[1]+u,O=y[2]+u;r.push(_,b,O),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes;return Qx(i,t)}static fromJSON(t,i){let r=[];for(let a=0,n=t.shapes.length;a<n;a++){let s=i[t.shapes[a]];r.push(s)}return new Ef(r,t.curveSegments)}};function Qx(e,t){if(t.shapes=[],Array.isArray(e))for(let i=0,r=e.length;i<r;i++){let a=e[i];t.shapes.push(a.uuid)}else t.shapes.push(e.uuid);return t}var vs=class Af extends at{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),h=0,c=[],u=new N,d=new N,p=[],v=[],g=[],m=[];for(let f=0;f<=r;f++){let y=[],_=f/r,b=0;f===0&&s===0?b=.5/i:f===r&&l===Math.PI&&(b=-.5/i);for(let O=0;O<=i;O++){let E=O/i;u.x=-t*Math.cos(a+E*n)*Math.sin(s+_*o),u.y=t*Math.cos(s+_*o),u.z=t*Math.sin(a+E*n)*Math.sin(s+_*o),v.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(E+b,1-_),y.push(h++)}c.push(y)}for(let f=0;f<r;f++)for(let y=0;y<i;y++){let _=c[f][y+1],b=c[f][y],O=c[f+1][y],E=c[f+1][y+1];(f!==0||s>0)&&p.push(_,b,E),(f!==r-1||l<Math.PI)&&p.push(b,O,E)}this.setIndex(p),this.setAttribute("position",new Oe(v,3)),this.setAttribute("normal",new Oe(g,3)),this.setAttribute("uv",new Oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Af(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Cf=class Rf extends vn{constructor(t=1,i=0){let r=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],a=[2,1,0,0,3,2,1,3,0,2,3,1];super(r,a,t,i),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Rf(t.radius,t.detail)}},T0=class Lf extends at{constructor(t=1,i=.4,r=12,a=48,n=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:n},r=Math.floor(r),a=Math.floor(a);let s=[],o=[],l=[],h=[],c=new N,u=new N,d=new N;for(let p=0;p<=r;p++)for(let v=0;v<=a;v++){let g=v/a*n,m=p/r*Math.PI*2;u.x=(t+i*Math.cos(m))*Math.cos(g),u.y=(t+i*Math.cos(m))*Math.sin(g),u.z=i*Math.sin(m),o.push(u.x,u.y,u.z),c.x=t*Math.cos(g),c.y=t*Math.sin(g),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),h.push(v/a),h.push(p/r)}for(let p=1;p<=r;p++)for(let v=1;v<=a;v++){let g=(a+1)*p+v-1,m=(a+1)*(p-1)+v-1,f=(a+1)*(p-1)+v,y=(a+1)*p+v;s.push(g,m,y),s.push(m,f,y)}this.setIndex(s),this.setAttribute("position",new Oe(o,3)),this.setAttribute("normal",new Oe(l,3)),this.setAttribute("uv",new Oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lf(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},If=class Pf extends at{constructor(t=1,i=.4,r=64,a=8,n=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:i,tubularSegments:r,radialSegments:a,p:n,q:s},r=Math.floor(r),a=Math.floor(a);let o=[],l=[],h=[],c=[],u=new N,d=new N,p=new N,v=new N,g=new N,m=new N,f=new N;for(let _=0;_<=r;++_){let b=_/r*n*Math.PI*2;y(b,n,s,t,p),y(b+.01,n,s,t,v),m.subVectors(v,p),f.addVectors(v,p),g.crossVectors(m,f),f.crossVectors(g,m),g.normalize(),f.normalize();for(let O=0;O<=a;++O){let E=O/a*Math.PI*2,C=-i*Math.cos(E),V=i*Math.sin(E);u.x=p.x+(C*f.x+V*g.x),u.y=p.y+(C*f.y+V*g.y),u.z=p.z+(C*f.z+V*g.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),h.push(d.x,d.y,d.z),c.push(_/r),c.push(O/a)}}for(let _=1;_<=r;_++)for(let b=1;b<=a;b++){let O=(a+1)*(_-1)+(b-1),E=(a+1)*_+(b-1),C=(a+1)*_+b,V=(a+1)*(_-1)+b;o.push(O,E,V),o.push(E,C,V)}this.setIndex(o),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(c,2));function y(_,b,O,E,C){let V=Math.cos(_),T=Math.sin(_),S=O/b*_,D=Math.cos(S);C.x=E*(2+D)*.5*V,C.y=E*(2+D)*T*.5,C.z=E*Math.sin(S)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pf(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Uf=class Df extends at{constructor(t=new Vh(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),i=64,r=1,a=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:r,radialSegments:a,closed:n};let s=t.computeFrenetFrames(i,n);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new N,l=new N,h=new me,c=new N,u=[],d=[],p=[],v=[];g(),this.setIndex(v),this.setAttribute("position",new Oe(u,3)),this.setAttribute("normal",new Oe(d,3)),this.setAttribute("uv",new Oe(p,2));function g(){for(let _=0;_<i;_++)m(_);m(n===!1?i:0),y(),f()}function m(_){c=t.getPointAt(_/i,c);let b=s.normals[_],O=s.binormals[_];for(let E=0;E<=a;E++){let C=E/a*Math.PI*2,V=Math.sin(C),T=-Math.cos(C);l.x=T*b.x+V*O.x,l.y=T*b.y+V*O.y,l.z=T*b.z+V*O.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=c.x+r*l.x,o.y=c.y+r*l.y,o.z=c.z+r*l.z,u.push(o.x,o.y,o.z)}}function f(){for(let _=1;_<=i;_++)for(let b=1;b<=a;b++){let O=(a+1)*(_-1)+(b-1),E=(a+1)*_+(b-1),C=(a+1)*_+b,V=(a+1)*(_-1)+b;v.push(O,E,V),v.push(E,C,V)}}function y(){for(let _=0;_<=i;_++)for(let b=0;b<=a;b++)h.x=_/i,h.y=b/a,p.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Df(new S0[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Nf=class extends at{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new N,a=new N;if(e.index!==null){let n=e.attributes.position,s=e.index,o=e.groups;o.length===0&&(o=[{start:0,count:s.count,materialIndex:0}]);for(let l=0,h=o.length;l<h;++l){let c=o[l],u=c.start,d=c.count;for(let p=u,v=u+d;p<v;p+=3)for(let g=0;g<3;g++){let m=s.getX(p+g),f=s.getX(p+(g+1)%3);r.fromBufferAttribute(n,m),a.fromBufferAttribute(n,f),Ju(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let n=e.attributes.position;for(let s=0,o=n.count/3;s<o;s++)for(let l=0;l<3;l++){let h=3*s+l,c=3*s+(l+1)%3;r.fromBufferAttribute(n,h),a.fromBufferAttribute(n,c),Ju(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Oe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Ju(e,t,i){let r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`,a=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`;return i.has(r)===!0||i.has(a)===!0?!1:(i.add(r),i.add(a),!0)}var Qu=Object.freeze({__proto__:null,BoxGeometry:wa,CapsuleGeometry:sf,CircleGeometry:lf,ConeGeometry:Wh,CylinderGeometry:Rs,DodecahedronGeometry:pf,EdgesGeometry:mf,ExtrudeGeometry:yf,IcosahedronGeometry:w0,LatheGeometry:Hh,OctahedronGeometry:Xh,PlaneGeometry:As,PolyhedronGeometry:vn,RingGeometry:jh,ShapeGeometry:Tf,SphereGeometry:vs,TetrahedronGeometry:Cf,TorusGeometry:T0,TorusKnotGeometry:If,TubeGeometry:Uf,WireframeGeometry:Nf}),Of=class extends Kt{static get type(){return"ShadowMaterial"}constructor(e){super(),this.isShadowMaterial=!0,this.color=new Pe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},Ff=class extends ki{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},ln=class extends Kt{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nr,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bf=class extends ln{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return At(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},kf=class extends Kt{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new Pe(16777215),this.specular=new Pe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nr,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=bs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zf=class extends Kt{static get type(){return"MeshToonMaterial"}constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new Pe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nr,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Vf=class extends Kt{static get type(){return"MeshNormalMaterial"}constructor(e){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nr,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Gf=class extends Kt{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nr,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=bs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Hf=class extends Kt{static get type(){return"MeshMatcapMaterial"}constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.color=new Pe(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nr,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wf=class extends si{static get type(){return"LineDashedMaterial"}constructor(e){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function fa(e,t,i){return!e||!i&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Xf(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function jf(e){function t(a,n){return e[a]-e[n]}let i=e.length,r=new Array(i);for(let a=0;a!==i;++a)r[a]=a;return r.sort(t),r}function oh(e,t,i){let r=e.length,a=new e.constructor(r);for(let n=0,s=0;s!==r;++n){let o=i[n]*t;for(let l=0;l!==t;++l)a[s++]=e[o+l]}return a}function qh(e,t,i,r){let a=1,n=e[0];for(;n!==void 0&&n[r]===void 0;)n=e[a++];if(n===void 0)return;let s=n[r];if(s!==void 0)if(Array.isArray(s))do s=n[r],s!==void 0&&(t.push(n.time),i.push.apply(i,s)),n=e[a++];while(n!==void 0);else if(s.toArray!==void 0)do s=n[r],s!==void 0&&(t.push(n.time),s.toArray(i,i.length)),n=e[a++];while(n!==void 0);else do s=n[r],s!==void 0&&(t.push(n.time),i.push(s)),n=e[a++];while(n!==void 0)}function $x(e,t,i,r,a=30){let n=e.clone();n.name=t;let s=[];for(let l=0;l<n.tracks.length;++l){let h=n.tracks[l],c=h.getValueSize(),u=[],d=[];for(let p=0;p<h.times.length;++p){let v=h.times[p]*a;if(!(v<i||v>=r)){u.push(h.times[p]);for(let g=0;g<c;++g)d.push(h.values[p*c+g])}}u.length!==0&&(h.times=fa(u,h.times.constructor),h.values=fa(d,h.values.constructor),s.push(h))}n.tracks=s;let o=1/0;for(let l=0;l<n.tracks.length;++l)o>n.tracks[l].times[0]&&(o=n.tracks[l].times[0]);for(let l=0;l<n.tracks.length;++l)n.tracks[l].shift(-1*o);return n.resetDuration(),n}function Kx(e,t=0,i=e,r=30){r<=0&&(r=30);let a=i.tracks.length,n=t/r;for(let s=0;s<a;++s){let o=i.tracks[s],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let h=e.tracks.find(function(f){return f.name===o.name&&f.ValueTypeName===l});if(h===void 0)continue;let c=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(c=u/3);let d=0,p=h.getValueSize();h.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=p/3);let v=o.times.length-1,g;if(n<=o.times[0]){let f=c,y=u-c;g=o.values.slice(f,y)}else if(n>=o.times[v]){let f=v*u+c,y=f+u-c;g=o.values.slice(f,y)}else{let f=o.createInterpolant(),y=c,_=u-c;f.evaluate(n),g=f.resultBuffer.slice(y,_)}l==="quaternion"&&new pi().fromArray(g).normalize().conjugate().toArray(g);let m=h.times.length;for(let f=0;f<m;++f){let y=f*p+d;if(l==="quaternion")pi.multiplyQuaternionsFlat(h.values,y,g,0,h.values,y);else{let _=p-d*2;for(let b=0;b<_;++b)h.values[y+b]-=g[b]}}}return e.blendMode=bh,e}var ey={convertArray:fa,isTypedArray:Xf,getKeyframeOrder:jf,sortedArray:oh,flattenJSON:qh,subclip:$x,makeClipAdditive:Kx},Ls=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];e:{t:{let n;i:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break t}n=t.length;break i}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break t}n=i,i=0;break i}break e}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},qf=class extends Ls{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ca,endingEnd:ca}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case ua:a=e,s=2*t-i;break;case ls:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case ua:n=e,o=2*i-t;break;case ls:n=1,o=i+r[1]-r[0];break;default:n=e-1,o=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=a*h,this._offsetNext=n*h}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this._offsetPrev,c=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-t)/(r-t),v=p*p,g=v*p,m=-u*g+2*u*v-u*p,f=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*p+1,y=(-1-d)*g+(1.5+d)*v+.5*p,_=d*g-d*v;for(let b=0;b!==s;++b)a[b]=m*n[h+b]+f*n[l+b]+y*n[o+b]+_*n[c+b];return a}},Yh=class extends Ls{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=(i-t)/(r-t),c=1-h;for(let u=0;u!==s;++u)a[u]=n[l+u]*c+n[o+u]*h;return a}},Yf=class extends Ls{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Vi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fa(t,this.TimeBufferType),this.values=fa(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:fa(e.times,Array),values:fa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Yf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case os:t=this.InterpolantFactoryMethodDiscrete;break;case y0:t=this.InterpolantFactoryMethodLinear;break;case No:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return os;case this.InterpolantFactoryMethodLinear:return y0;case this.InterpolantFactoryMethodSmooth:return No}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(r!==void 0&&Xf(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===No,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],h=e[s+1];if(l!==h&&(s!==1||l!==e[0]))if(r)o=!0;else{let c=s*i,u=c-i,d=c+i;for(let p=0;p!==i;++p){let v=t[c+p];if(v!==t[u+p]||v!==t[d+p]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let c=s*i,u=n*i;for(let d=0;d!==i;++d)t[u+d]=t[c+d]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Vi.prototype.TimeBufferType=Float32Array;Vi.prototype.ValueBufferType=Float32Array;Vi.prototype.DefaultInterpolation=y0;var Ta=class extends Vi{constructor(e,t,i){super(e,t,i)}};Ta.prototype.ValueTypeName="bool";Ta.prototype.ValueBufferType=Array;Ta.prototype.DefaultInterpolation=os;Ta.prototype.InterpolantFactoryMethodLinear=void 0;Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var Zh=class extends Vi{};Zh.prototype.ValueTypeName="color";var _s=class extends Vi{};_s.prototype.ValueTypeName="number";var Zf=class extends Ls{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let h=l+s;l!==h;l+=4)pi.slerpFlat(a,0,n,l-s,n,l,o);return a}},Is=class extends Vi{InterpolantFactoryMethodLinear(e){return new Zf(this.times,this.values,this.getValueSize(),e)}};Is.prototype.ValueTypeName="quaternion";Is.prototype.InterpolantFactoryMethodSmooth=void 0;var Ea=class extends Vi{constructor(e,t,i){super(e,t,i)}};Ea.prototype.ValueTypeName="string";Ea.prototype.ValueBufferType=Array;Ea.prototype.DefaultInterpolation=os;Ea.prototype.InterpolantFactoryMethodLinear=void 0;Ea.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Vi{};xs.prototype.ValueTypeName="vector";var ys=class{constructor(e="",t=-1,i=[],r=N0){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=bi(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,r=1/(e.fps||1);for(let n=0,s=i.length;n!==s;++n)t.push(iy(i[n]).scale(r));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a}static toJSON(e){let t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let a=0,n=i.length;a!==n;++a)t.push(Vi.toJSON(i[a]));return r}static CreateFromMorphTargetSequence(e,t,i,r){let a=t.length,n=[];for(let s=0;s<a;s++){let o=[],l=[];o.push((s+a-1)%a,s,(s+1)%a),l.push(0,1,0);let h=jf(o);o=oh(o,1,h),l=oh(l,1,h),!r&&o[0]===0&&(o.push(a),l.push(l[0])),n.push(new _s(".morphTargetInfluences["+t[s].name+"]",o,l).scale(1/i))}return new this(e,-1,n)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let r={},a=/^([\w-]*?)([\d]+)$/;for(let s=0,o=e.length;s<o;s++){let l=e[s],h=l.name.match(a);if(h&&h.length>1){let c=h[1],u=r[c];u||(r[c]=u=[]),u.push(l)}}let n=[];for(let s in r)n.push(this.CreateFromMorphTargetSequence(s,r[s],t,i));return n}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(h,c,u,d,p){if(u.length!==0){let v=[],g=[];qh(u,v,g,d),v.length!==0&&p.push(new h(c,v,g))}},r=[],a=e.name||"default",n=e.fps||30,s=e.blendMode,o=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let c=l[h].keys;if(!(!c||c.length===0))if(c[0].morphTargets){let u={},d;for(d=0;d<c.length;d++)if(c[d].morphTargets)for(let p=0;p<c[d].morphTargets.length;p++)u[c[d].morphTargets[p]]=-1;for(let p in u){let v=[],g=[];for(let m=0;m!==c[d].morphTargets.length;++m){let f=c[d];v.push(f.time),g.push(f.morphTarget===p?1:0)}r.push(new _s(".morphTargetInfluence["+p+"]",v,g))}o=u.length*n}else{let u=".bones["+t[h].name+"]";i(xs,u+".position",c,"pos",r),i(Is,u+".quaternion",c,"rot",r),i(xs,u+".scale",c,"scl",r)}}return r.length===0?null:new this(a,o,r,s)}resetDuration(){let e=this.tracks,t=0;for(let i=0,r=e.length;i!==r;++i){let a=this.tracks[i];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function ty(e){switch(e.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return _s;case"vector":case"vector2":case"vector3":case"vector4":return xs;case"color":return Zh;case"quaternion":return Is;case"bool":case"boolean":return Ta;case"string":return Ea}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+e)}function iy(e){if(e.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=ty(e.type);if(e.times===void 0){let i=[],r=[];qh(e.keys,i,r,"value"),e.times=i,e.values=r}return t.parse!==void 0?t.parse(e):new t(e.name,e.times,e.values,e.interpolation)}var cr={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},Jh=class{constructor(e,t,i){let r=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){s++,a===!1&&r.onStart!==void 0&&r.onStart(h,n,s),a=!0},this.itemEnd=function(h){n++,r.onProgress!==void 0&&r.onProgress(h,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);return c!==-1&&l.splice(c,2),this},this.getHandler=function(h){for(let c=0,u=l.length;c<u;c+=2){let d=l[c],p=l[c+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},Jf=new Jh,fi=class{constructor(e){this.manager=e!==void 0?e:Jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};fi.DEFAULT_MATERIAL_NAME="__DEFAULT";var or={},ry=class extends Error{constructor(e,t){super(e),this.response=t}},vr=class extends fi{constructor(e){super(e)}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=cr.get(e);if(a!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0),a;if(or[e]!==void 0){or[e].push({onLoad:t,onProgress:i,onError:r});return}or[e]=[],or[e].push({onLoad:t,onProgress:i,onError:r});let n=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),s=this.mimeType,o=this.responseType;fetch(n).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=or[e],c=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0,v=0,g=new ReadableStream({start(m){f();function f(){c.read().then(({done:y,value:_})=>{if(y)m.close();else{v+=_.byteLength;let b=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let O=0,E=h.length;O<E;O++){let C=h[O];C.onProgress&&C.onProgress(b)}m.enqueue(_),f()}},y=>{m.error(y)})}}});return new Response(g)}else throw new ry(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(o){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,s));case"json":return l.json();default:if(s===void 0)return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(s),c=h&&h[1]?h[1].toLowerCase():void 0,u=new TextDecoder(c);return l.arrayBuffer().then(d=>u.decode(d))}}}).then(l=>{cr.add(e,l);let h=or[e];delete or[e];for(let c=0,u=h.length;c<u;c++){let d=h[c];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=or[e];if(h===void 0)throw this.manager.itemError(e),l;delete or[e];for(let c=0,u=h.length;c<u;c++){let d=h[c];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}},ay=class extends fi{constructor(e){super(e)}load(e,t,i,r){let a=this,n=new vr(this.manager);n.setPath(this.path),n.setRequestHeader(this.requestHeader),n.setWithCredentials(this.withCredentials),n.load(e,function(s){try{t(a.parse(JSON.parse(s)))}catch(o){r?r(o):console.error(o),a.manager.itemError(e)}},i,r)}parse(e){let t=[];for(let i=0;i<e.length;i++){let r=ys.parse(e[i]);t.push(r)}return t}},ny=class extends fi{constructor(e){super(e)}load(e,t,i,r){let a=this,n=[],s=new V0,o=new vr(this.manager);o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(a.withCredentials);let l=0;function h(c){o.load(e[c],function(u){let d=a.parse(u,!0);n[c]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},l+=1,l===6&&(d.mipmapCount===1&&(s.minFilter=kt),s.image=n,s.format=d.format,s.needsUpdate=!0,t&&t(s))},i,r)}if(Array.isArray(e))for(let c=0,u=e.length;c<u;++c)h(c);else o.load(e,function(c){let u=a.parse(c,!0);if(u.isCubemap){let d=u.mipmaps.length/u.mipmapCount;for(let p=0;p<d;p++){n[p]={mipmaps:[]};for(let v=0;v<u.mipmapCount;v++)n[p].mipmaps.push(u.mipmaps[p*u.mipmapCount+v]),n[p].format=u.format,n[p].width=u.width,n[p].height=u.height}s.image=n}else s.image.width=u.width,s.image.height=u.height,s.mipmaps=u.mipmaps;u.mipmapCount===1&&(s.minFilter=kt),s.format=u.format,s.needsUpdate=!0,t&&t(s)},i,r);return s}},Ms=class extends fi{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,n=cr.get(e);if(n!==void 0)return a.manager.itemStart(e),setTimeout(function(){t&&t(n),a.manager.itemEnd(e)},0),n;let s=us("img");function o(){h(),cr.add(e,this),t&&t(this),a.manager.itemEnd(e)}function l(c){h(),r&&r(c),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){s.removeEventListener("load",o,!1),s.removeEventListener("error",l,!1)}return s.addEventListener("load",o,!1),s.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),a.manager.itemStart(e),s.src=e,s}},sy=class extends fi{constructor(e){super(e)}load(e,t,i,r){let a=new Ts;a.colorSpace=ui;let n=new Ms(this.manager);n.setCrossOrigin(this.crossOrigin),n.setPath(this.path);let s=0;function o(l){n.load(e[l],function(h){a.images[l]=h,s++,s===6&&(a.needsUpdate=!0,t&&t(a))},void 0,r)}for(let l=0;l<e.length;++l)o(l);return a}},oy=class extends fi{constructor(e){super(e)}load(e,t,i,r){let a=this,n=new Ji,s=new vr(this.manager);return s.setResponseType("arraybuffer"),s.setRequestHeader(this.requestHeader),s.setPath(this.path),s.setWithCredentials(a.withCredentials),s.load(e,function(o){let l;try{l=a.parse(o)}catch(h){if(r!==void 0)r(h);else{console.error(h);return}}l.image!==void 0?n.image=l.image:l.data!==void 0&&(n.image.width=l.width,n.image.height=l.height,n.image.data=l.data),n.wrapS=l.wrapS!==void 0?l.wrapS:Ri,n.wrapT=l.wrapT!==void 0?l.wrapT:Ri,n.magFilter=l.magFilter!==void 0?l.magFilter:kt,n.minFilter=l.minFilter!==void 0?l.minFilter:kt,n.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(n.colorSpace=l.colorSpace),l.flipY!==void 0&&(n.flipY=l.flipY),l.format!==void 0&&(n.format=l.format),l.type!==void 0&&(n.type=l.type),l.mipmaps!==void 0&&(n.mipmaps=l.mipmaps,n.minFilter=Yi),l.mipmapCount===1&&(n.minFilter=kt),l.generateMipmaps!==void 0&&(n.generateMipmaps=l.generateMipmaps),n.needsUpdate=!0,t&&t(n,l)},i,r),n}},ly=class extends fi{constructor(e){super(e)}load(e,t,i,r){let a=new Wt,n=new Ms(this.manager);return n.setCrossOrigin(this.crossOrigin),n.setPath(this.path),n.load(e,function(s){a.image=s,a.needsUpdate=!0,t!==void 0&&t(a)},i,r),a}},Or=class extends dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Qh=class extends Or{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Hl=new $e,$u=new N,Ku=new N,$h=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;$u.setFromMatrixPosition(e.matrixWorld),t.position.copy($u),Ku.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ku),t.updateMatrixWorld(),Hl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Hl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hy=class extends $h{constructor(){super(new Xt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=cn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,a=e.distance||t.far;(i!==t.fov||r!==t.aspect||a!==t.far)&&(t.fov=i,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Qf=class extends Or{constructor(e,t,i=0,r=Math.PI/3,a=0,n=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.distance=i,this.angle=r,this.penumbra=a,this.decay=n,this.map=null,this.shadow=new hy}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ed=new $e,Hn=new N,Wl=new N,cy=class extends $h{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new me(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),Hn.setFromMatrixPosition(e.matrixWorld),i.position.copy(Hn),Wl.copy(i.position),Wl.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Wl),i.updateMatrixWorld(),r.makeTranslation(-Hn.x,-Hn.y,-Hn.z),ed.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ed)}},$f=class extends Or{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new cy}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},uy=class extends $h{constructor(){super(new Cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Kh=class extends Or{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.shadow=new uy}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Kf=class extends Or{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},e1=class extends Or{constructor(e,t,i=10,r=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=i,this.height=r}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},t1=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new N)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let i=e.x,r=e.y,a=e.z,n=this.coefficients;return t.copy(n[0]).multiplyScalar(.282095),t.addScaledVector(n[1],.488603*r),t.addScaledVector(n[2],.488603*a),t.addScaledVector(n[3],.488603*i),t.addScaledVector(n[4],1.092548*(i*r)),t.addScaledVector(n[5],1.092548*(r*a)),t.addScaledVector(n[6],.315392*(3*a*a-1)),t.addScaledVector(n[7],1.092548*(i*a)),t.addScaledVector(n[8],.546274*(i*i-r*r)),t}getIrradianceAt(e,t){let i=e.x,r=e.y,a=e.z,n=this.coefficients;return t.copy(n[0]).multiplyScalar(.886227),t.addScaledVector(n[1],2*.511664*r),t.addScaledVector(n[2],2*.511664*a),t.addScaledVector(n[3],2*.511664*i),t.addScaledVector(n[4],2*.429043*i*r),t.addScaledVector(n[5],2*.429043*r*a),t.addScaledVector(n[6],.743125*a*a-.247708),t.addScaledVector(n[7],2*.429043*i*a),t.addScaledVector(n[8],.429043*(i*i-r*r)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let i=0;i<9;i++)this.coefficients[i].addScaledVector(e.coefficients[i],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let i=0;i<9;i++)this.coefficients[i].lerp(e.coefficients[i],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let i=this.coefficients;for(let r=0;r<9;r++)i[r].fromArray(e,t+r*3);return this}toArray(e=[],t=0){let i=this.coefficients;for(let r=0;r<9;r++)i[r].toArray(e,t+r*3);return e}static getBasisAt(e,t){let i=e.x,r=e.y,a=e.z;t[0]=.282095,t[1]=.488603*r,t[2]=.488603*a,t[3]=.488603*i,t[4]=1.092548*i*r,t[5]=1.092548*r*a,t[6]=.315392*(3*a*a-1),t[7]=1.092548*i*a,t[8]=.546274*(i*i-r*r)}},i1=class extends Or{constructor(e=new t1,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},r1=class a1 extends fi{constructor(t){super(t),this.textures={}}load(t,i,r,a){let n=this,s=new vr(n.manager);s.setPath(n.path),s.setRequestHeader(n.requestHeader),s.setWithCredentials(n.withCredentials),s.load(t,function(o){try{i(n.parse(JSON.parse(o)))}catch(l){a?a(l):console.error(l),n.manager.itemError(t)}},r,a)}parse(t){let i=this.textures;function r(n){return i[n]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",n),i[n]}let a=this.createMaterialFromType(t.type);if(t.uuid!==void 0&&(a.uuid=t.uuid),t.name!==void 0&&(a.name=t.name),t.color!==void 0&&a.color!==void 0&&a.color.setHex(t.color),t.roughness!==void 0&&(a.roughness=t.roughness),t.metalness!==void 0&&(a.metalness=t.metalness),t.sheen!==void 0&&(a.sheen=t.sheen),t.sheenColor!==void 0&&(a.sheenColor=new Pe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(a.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&a.emissive!==void 0&&a.emissive.setHex(t.emissive),t.specular!==void 0&&a.specular!==void 0&&a.specular.setHex(t.specular),t.specularIntensity!==void 0&&(a.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&a.specularColor!==void 0&&a.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(a.shininess=t.shininess),t.clearcoat!==void 0&&(a.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(a.dispersion=t.dispersion),t.iridescence!==void 0&&(a.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(a.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(a.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(a.transmission=t.transmission),t.thickness!==void 0&&(a.thickness=t.thickness),t.attenuationDistance!==void 0&&(a.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&a.attenuationColor!==void 0&&a.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(a.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(a.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(a.fog=t.fog),t.flatShading!==void 0&&(a.flatShading=t.flatShading),t.blending!==void 0&&(a.blending=t.blending),t.combine!==void 0&&(a.combine=t.combine),t.side!==void 0&&(a.side=t.side),t.shadowSide!==void 0&&(a.shadowSide=t.shadowSide),t.opacity!==void 0&&(a.opacity=t.opacity),t.transparent!==void 0&&(a.transparent=t.transparent),t.alphaTest!==void 0&&(a.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(a.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(a.depthFunc=t.depthFunc),t.depthTest!==void 0&&(a.depthTest=t.depthTest),t.depthWrite!==void 0&&(a.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(a.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(a.blendSrc=t.blendSrc),t.blendDst!==void 0&&(a.blendDst=t.blendDst),t.blendEquation!==void 0&&(a.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(a.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(a.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(a.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&a.blendColor!==void 0&&a.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(a.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(a.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(a.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(a.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(a.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(a.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(a.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(a.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(a.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(a.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(a.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(a.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(a.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(a.rotation=t.rotation),t.linewidth!==void 0&&(a.linewidth=t.linewidth),t.dashSize!==void 0&&(a.dashSize=t.dashSize),t.gapSize!==void 0&&(a.gapSize=t.gapSize),t.scale!==void 0&&(a.scale=t.scale),t.polygonOffset!==void 0&&(a.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(a.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(a.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(a.dithering=t.dithering),t.alphaToCoverage!==void 0&&(a.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(a.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(a.forceSinglePass=t.forceSinglePass),t.visible!==void 0&&(a.visible=t.visible),t.toneMapped!==void 0&&(a.toneMapped=t.toneMapped),t.userData!==void 0&&(a.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?a.vertexColors=t.vertexColors>0:a.vertexColors=t.vertexColors),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(a.uniforms[n]={},s.type){case"t":a.uniforms[n].value=r(s.value);break;case"c":a.uniforms[n].value=new Pe().setHex(s.value);break;case"v2":a.uniforms[n].value=new me().fromArray(s.value);break;case"v3":a.uniforms[n].value=new N().fromArray(s.value);break;case"v4":a.uniforms[n].value=new lt().fromArray(s.value);break;case"m3":a.uniforms[n].value=new rt().fromArray(s.value);break;case"m4":a.uniforms[n].value=new $e().fromArray(s.value);break;default:a.uniforms[n].value=s.value}}if(t.defines!==void 0&&(a.defines=t.defines),t.vertexShader!==void 0&&(a.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(a.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(a.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)a.extensions[n]=t.extensions[n];if(t.lights!==void 0&&(a.lights=t.lights),t.clipping!==void 0&&(a.clipping=t.clipping),t.size!==void 0&&(a.size=t.size),t.sizeAttenuation!==void 0&&(a.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(a.map=r(t.map)),t.matcap!==void 0&&(a.matcap=r(t.matcap)),t.alphaMap!==void 0&&(a.alphaMap=r(t.alphaMap)),t.bumpMap!==void 0&&(a.bumpMap=r(t.bumpMap)),t.bumpScale!==void 0&&(a.bumpScale=t.bumpScale),t.normalMap!==void 0&&(a.normalMap=r(t.normalMap)),t.normalMapType!==void 0&&(a.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),a.normalScale=new me().fromArray(n)}return t.displacementMap!==void 0&&(a.displacementMap=r(t.displacementMap)),t.displacementScale!==void 0&&(a.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(a.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(a.roughnessMap=r(t.roughnessMap)),t.metalnessMap!==void 0&&(a.metalnessMap=r(t.metalnessMap)),t.emissiveMap!==void 0&&(a.emissiveMap=r(t.emissiveMap)),t.emissiveIntensity!==void 0&&(a.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(a.specularMap=r(t.specularMap)),t.specularIntensityMap!==void 0&&(a.specularIntensityMap=r(t.specularIntensityMap)),t.specularColorMap!==void 0&&(a.specularColorMap=r(t.specularColorMap)),t.envMap!==void 0&&(a.envMap=r(t.envMap)),t.envMapRotation!==void 0&&a.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(a.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(a.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(a.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(a.lightMap=r(t.lightMap)),t.lightMapIntensity!==void 0&&(a.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(a.aoMap=r(t.aoMap)),t.aoMapIntensity!==void 0&&(a.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(a.gradientMap=r(t.gradientMap)),t.clearcoatMap!==void 0&&(a.clearcoatMap=r(t.clearcoatMap)),t.clearcoatRoughnessMap!==void 0&&(a.clearcoatRoughnessMap=r(t.clearcoatRoughnessMap)),t.clearcoatNormalMap!==void 0&&(a.clearcoatNormalMap=r(t.clearcoatNormalMap)),t.clearcoatNormalScale!==void 0&&(a.clearcoatNormalScale=new me().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(a.iridescenceMap=r(t.iridescenceMap)),t.iridescenceThicknessMap!==void 0&&(a.iridescenceThicknessMap=r(t.iridescenceThicknessMap)),t.transmissionMap!==void 0&&(a.transmissionMap=r(t.transmissionMap)),t.thicknessMap!==void 0&&(a.thicknessMap=r(t.thicknessMap)),t.anisotropyMap!==void 0&&(a.anisotropyMap=r(t.anisotropyMap)),t.sheenColorMap!==void 0&&(a.sheenColorMap=r(t.sheenColorMap)),t.sheenRoughnessMap!==void 0&&(a.sheenRoughnessMap=r(t.sheenRoughnessMap)),a}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return a1.createMaterialFromType(t)}static createMaterialFromType(t){let i={ShadowMaterial:Of,SpriteMaterial:Uh,RawShaderMaterial:Ff,ShaderMaterial:ki,PointsMaterial:Oh,MeshPhysicalMaterial:Bf,MeshStandardMaterial:ln,MeshPhongMaterial:kf,MeshToonMaterial:zf,MeshNormalMaterial:Vf,MeshLambertMaterial:Gf,MeshDepthMaterial:Lh,MeshDistanceMaterial:Ih,MeshBasicMaterial:Li,MeshMatcapMaterial:Hf,LineDashedMaterial:Wf,LineBasicMaterial:si,Material:Kt};return new i[t]}},lh=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,r=e.length;i<r;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},n1=class extends at{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},s1=class extends fi{constructor(e){super(e)}load(e,t,i,r){let a=this,n=new vr(a.manager);n.setPath(a.path),n.setRequestHeader(a.requestHeader),n.setWithCredentials(a.withCredentials),n.load(e,function(s){try{t(a.parse(JSON.parse(s)))}catch(o){r?r(o):console.error(o),a.manager.itemError(e)}},i,r)}parse(e){let t={},i={};function r(u,d){if(t[d]!==void 0)return t[d];let p=u.interleavedBuffers[d],v=a(u,p.buffer),g=an(p.type,v),m=new z0(g,p.stride);return m.uuid=p.uuid,t[d]=m,m}function a(u,d){if(i[d]!==void 0)return i[d];let p=u.arrayBuffers[d],v=new Uint32Array(p).buffer;return i[d]=v,v}let n=e.isInstancedBufferGeometry?new n1:new at,s=e.data.index;if(s!==void 0){let u=an(s.type,s.array);n.setIndex(new ft(u,1))}let o=e.data.attributes;for(let u in o){let d=o[u],p;if(d.isInterleavedBufferAttribute){let v=r(e.data,d.data);p=new ds(v,d.itemSize,d.offset,d.normalized)}else{let v=an(d.type,d.array),g=d.isInstancedBufferAttribute?dn:ft;p=new g(v,d.itemSize,d.normalized)}d.name!==void 0&&(p.name=d.name),d.usage!==void 0&&p.setUsage(d.usage),n.setAttribute(u,p)}let l=e.data.morphAttributes;if(l)for(let u in l){let d=l[u],p=[];for(let v=0,g=d.length;v<g;v++){let m=d[v],f;if(m.isInterleavedBufferAttribute){let y=r(e.data,m.data);f=new ds(y,m.itemSize,m.offset,m.normalized)}else{let y=an(m.type,m.array);f=new ft(y,m.itemSize,m.normalized)}m.name!==void 0&&(f.name=m.name),p.push(f)}n.morphAttributes[u]=p}e.data.morphTargetsRelative&&(n.morphTargetsRelative=!0);let h=e.data.groups||e.data.drawcalls||e.data.offsets;if(h!==void 0)for(let u=0,d=h.length;u!==d;++u){let p=h[u];n.addGroup(p.start,p.count,p.materialIndex)}let c=e.data.boundingSphere;if(c!==void 0){let u=new N;c.center!==void 0&&u.fromArray(c.center),n.boundingSphere=new $t(u,c.radius)}return e.name&&(n.name=e.name),e.userData&&(n.userData=e.userData),n}},dy=class extends fi{constructor(e){super(e)}load(e,t,i,r){let a=this,n=this.path===""?lh.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||n;let s=new vr(this.manager);s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(o){let l=null;try{l=JSON.parse(o)}catch(c){r!==void 0&&r(c),console.error("THREE:ObjectLoader: Can't parse "+e+".",c.message);return}let h=l.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){r!==void 0&&r(new Error("THREE.ObjectLoader: Can't load "+e)),console.error("THREE.ObjectLoader: Can't load "+e);return}a.parse(l,t)},i,r)}async loadAsync(e,t){let i=this,r=this.path===""?lh.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||r;let a=new vr(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials);let n=await a.loadAsync(e,t),s=JSON.parse(n),o=s.metadata;if(o===void 0||o.type===void 0||o.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await i.parseAsync(s)}parse(e,t){let i=this.parseAnimations(e.animations),r=this.parseShapes(e.shapes),a=this.parseGeometries(e.geometries,r),n=this.parseImages(e.images,function(){t!==void 0&&t(l)}),s=this.parseTextures(e.textures,n),o=this.parseMaterials(e.materials,s),l=this.parseObject(e.object,a,o,s,i),h=this.parseSkeletons(e.skeletons,l);if(this.bindSkeletons(l,h),this.bindLightTargets(l),t!==void 0){let c=!1;for(let u in n)if(n[u].data instanceof HTMLImageElement){c=!0;break}c===!1&&t(l)}return l}async parseAsync(e){let t=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,i),a=await this.parseImagesAsync(e.images),n=this.parseTextures(e.textures,a),s=this.parseMaterials(e.materials,n),o=this.parseObject(e.object,r,s,n,t),l=this.parseSkeletons(e.skeletons,o);return this.bindSkeletons(o,l),this.bindLightTargets(o),o}parseShapes(e){let t={};if(e!==void 0)for(let i=0,r=e.length;i<r;i++){let a=new _a().fromJSON(e[i]);t[a.uuid]=a}return t}parseSkeletons(e,t){let i={},r={};if(t.traverse(function(a){a.isBone&&(r[a.uuid]=a)}),e!==void 0)for(let a=0,n=e.length;a<n;a++){let s=new qp().fromJSON(e[a],r);i[s.uuid]=s}return i}parseGeometries(e,t){let i={};if(e!==void 0){let r=new s1;for(let a=0,n=e.length;a<n;a++){let s,o=e[a];switch(o.type){case"BufferGeometry":case"InstancedBufferGeometry":s=r.parse(o);break;default:o.type in Qu?s=Qu[o.type].fromJSON(o,t):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${o.type}"`)}s.uuid=o.uuid,o.name!==void 0&&(s.name=o.name),o.userData!==void 0&&(s.userData=o.userData),i[o.uuid]=s}}return i}parseMaterials(e,t){let i={},r={};if(e!==void 0){let a=new r1;a.setTextures(t);for(let n=0,s=e.length;n<s;n++){let o=e[n];i[o.uuid]===void 0&&(i[o.uuid]=a.parse(o)),r[o.uuid]=i[o.uuid]}}return r}parseAnimations(e){let t={};if(e!==void 0)for(let i=0;i<e.length;i++){let r=e[i],a=ys.parse(r);t[a.uuid]=a}return t}parseImages(e,t){let i=this,r={},a;function n(o){return i.manager.itemStart(o),a.load(o,function(){i.manager.itemEnd(o)},void 0,function(){i.manager.itemError(o),i.manager.itemEnd(o)})}function s(o){if(typeof o=="string"){let l=o,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(l)?l:i.resourcePath+l;return n(h)}else return o.data?{data:an(o.type,o.data),width:o.width,height:o.height}:null}if(e!==void 0&&e.length>0){let o=new Jh(t);a=new Ms(o),a.setCrossOrigin(this.crossOrigin);for(let l=0,h=e.length;l<h;l++){let c=e[l],u=c.url;if(Array.isArray(u)){let d=[];for(let p=0,v=u.length;p<v;p++){let g=u[p],m=s(g);m!==null&&(m instanceof HTMLImageElement?d.push(m):d.push(new Ji(m.data,m.width,m.height)))}r[c.uuid]=new da(d)}else{let d=s(c.url);r[c.uuid]=new da(d)}}}return r}async parseImagesAsync(e){let t=this,i={},r;async function a(n){if(typeof n=="string"){let s=n,o=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(s)?s:t.resourcePath+s;return await r.loadAsync(o)}else return n.data?{data:an(n.type,n.data),width:n.width,height:n.height}:null}if(e!==void 0&&e.length>0){r=new Ms(this.manager),r.setCrossOrigin(this.crossOrigin);for(let n=0,s=e.length;n<s;n++){let o=e[n],l=o.url;if(Array.isArray(l)){let h=[];for(let c=0,u=l.length;c<u;c++){let d=l[c],p=await a(d);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new Ji(p.data,p.width,p.height)))}i[o.uuid]=new da(h)}else{let h=await a(o.url);i[o.uuid]=new da(h)}}}return i}parseTextures(e,t){function i(a,n){return typeof a=="number"?a:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",a),n[a])}let r={};if(e!==void 0)for(let a=0,n=e.length;a<n;a++){let s=e[a];s.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',s.uuid),t[s.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",s.image);let o=t[s.image],l=o.data,h;Array.isArray(l)?(h=new Ts,l.length===6&&(h.needsUpdate=!0)):(l&&l.data?h=new Ji:h=new Wt,l&&(h.needsUpdate=!0)),h.source=o,h.uuid=s.uuid,s.name!==void 0&&(h.name=s.name),s.mapping!==void 0&&(h.mapping=i(s.mapping,py)),s.channel!==void 0&&(h.channel=s.channel),s.offset!==void 0&&h.offset.fromArray(s.offset),s.repeat!==void 0&&h.repeat.fromArray(s.repeat),s.center!==void 0&&h.center.fromArray(s.center),s.rotation!==void 0&&(h.rotation=s.rotation),s.wrap!==void 0&&(h.wrapS=i(s.wrap[0],td),h.wrapT=i(s.wrap[1],td)),s.format!==void 0&&(h.format=s.format),s.internalFormat!==void 0&&(h.internalFormat=s.internalFormat),s.type!==void 0&&(h.type=s.type),s.colorSpace!==void 0&&(h.colorSpace=s.colorSpace),s.minFilter!==void 0&&(h.minFilter=i(s.minFilter,id)),s.magFilter!==void 0&&(h.magFilter=i(s.magFilter,id)),s.anisotropy!==void 0&&(h.anisotropy=s.anisotropy),s.flipY!==void 0&&(h.flipY=s.flipY),s.generateMipmaps!==void 0&&(h.generateMipmaps=s.generateMipmaps),s.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=s.premultiplyAlpha),s.unpackAlignment!==void 0&&(h.unpackAlignment=s.unpackAlignment),s.compareFunction!==void 0&&(h.compareFunction=s.compareFunction),s.userData!==void 0&&(h.userData=s.userData),r[s.uuid]=h}return r}parseObject(e,t,i,r,a){let n;function s(u){return t[u]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",u),t[u]}function o(u){if(u!==void 0){if(Array.isArray(u)){let d=[];for(let p=0,v=u.length;p<v;p++){let g=u[p];i[g]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",g),d.push(i[g])}return d}return i[u]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",u),i[u]}}function l(u){return r[u]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",u),r[u]}let h,c;switch(e.type){case"Scene":n=new Ph,e.background!==void 0&&(Number.isInteger(e.background)?n.background=new Pe(e.background):n.background=l(e.background)),e.environment!==void 0&&(n.environment=l(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?n.fog=new zp(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(n.fog=new Bp(e.fog.color,e.fog.density)),e.fog.name!==""&&(n.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(n.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(n.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&n.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(n.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&n.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":n=new Xt(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(n.focus=e.focus),e.zoom!==void 0&&(n.zoom=e.zoom),e.filmGauge!==void 0&&(n.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(n.filmOffset=e.filmOffset),e.view!==void 0&&(n.view=Object.assign({},e.view));break;case"OrthographicCamera":n=new Cs(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(n.zoom=e.zoom),e.view!==void 0&&(n.view=Object.assign({},e.view));break;case"AmbientLight":n=new Kf(e.color,e.intensity);break;case"DirectionalLight":n=new Kh(e.color,e.intensity),n.target=e.target||"";break;case"PointLight":n=new $f(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":n=new e1(e.color,e.intensity,e.width,e.height);break;case"SpotLight":n=new Qf(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),n.target=e.target||"";break;case"HemisphereLight":n=new Qh(e.color,e.groundColor,e.intensity);break;case"LightProbe":n=new i1().fromJSON(e);break;case"SkinnedMesh":h=s(e.geometry),c=o(e.material),n=new jp(h,c),e.bindMode!==void 0&&(n.bindMode=e.bindMode),e.bindMatrix!==void 0&&n.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(n.skeleton=e.skeleton);break;case"Mesh":h=s(e.geometry),c=o(e.material),n=new Pt(h,c);break;case"InstancedMesh":h=s(e.geometry),c=o(e.material);let u=e.count,d=e.instanceMatrix,p=e.instanceColor;n=new Nh(h,c,u),n.instanceMatrix=new dn(new Float32Array(d.array),16),p!==void 0&&(n.instanceColor=new dn(new Float32Array(p.array),p.itemSize));break;case"BatchedMesh":h=s(e.geometry),c=o(e.material),n=new Zp(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,c),n.geometry=h,n.perObjectFrustumCulled=e.perObjectFrustumCulled,n.sortObjects=e.sortObjects,n._drawRanges=e.drawRanges,n._reservedRanges=e.reservedRanges,n._visibility=e.visibility,n._active=e.active,n._bounds=e.bounds.map(v=>{let g=new ni;g.min.fromArray(v.boxMin),g.max.fromArray(v.boxMax);let m=new $t;return m.radius=v.sphereRadius,m.center.fromArray(v.sphereCenter),{boxInitialized:v.boxInitialized,box:g,sphereInitialized:v.sphereInitialized,sphere:m}}),n._maxInstanceCount=e.maxInstanceCount,n._maxVertexCount=e.maxVertexCount,n._maxIndexCount=e.maxIndexCount,n._geometryInitialized=e.geometryInitialized,n._geometryCount=e.geometryCount,n._matricesTexture=l(e.matricesTexture.uuid),e.colorsTexture!==void 0&&(n._colorsTexture=l(e.colorsTexture.uuid));break;case"LOD":n=new Xp;break;case"Line":n=new Dr(s(e.geometry),o(e.material));break;case"LineLoop":n=new Jp(s(e.geometry),o(e.material));break;case"LineSegments":n=new Ki(s(e.geometry),o(e.material));break;case"PointCloud":case"Points":n=new Qp(s(e.geometry),o(e.material));break;case"Sprite":n=new Wp(o(e.material));break;case"Group":n=new pa;break;case"Bone":n=new Dh;break;default:n=new dt}if(n.uuid=e.uuid,e.name!==void 0&&(n.name=e.name),e.matrix!==void 0?(n.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(n.matrixAutoUpdate=e.matrixAutoUpdate),n.matrixAutoUpdate&&n.matrix.decompose(n.position,n.quaternion,n.scale)):(e.position!==void 0&&n.position.fromArray(e.position),e.rotation!==void 0&&n.rotation.fromArray(e.rotation),e.quaternion!==void 0&&n.quaternion.fromArray(e.quaternion),e.scale!==void 0&&n.scale.fromArray(e.scale)),e.up!==void 0&&n.up.fromArray(e.up),e.castShadow!==void 0&&(n.castShadow=e.castShadow),e.receiveShadow!==void 0&&(n.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(n.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(n.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(n.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(n.shadow.radius=e.shadow.radius),e.shadow.mapSize!==void 0&&n.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.camera!==void 0&&(n.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(n.visible=e.visible),e.frustumCulled!==void 0&&(n.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(n.renderOrder=e.renderOrder),e.userData!==void 0&&(n.userData=e.userData),e.layers!==void 0&&(n.layers.mask=e.layers),e.children!==void 0){let u=e.children;for(let d=0;d<u.length;d++)n.add(this.parseObject(u[d],t,i,r,a))}if(e.animations!==void 0){let u=e.animations;for(let d=0;d<u.length;d++){let p=u[d];n.animations.push(a[p])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(n.autoUpdate=e.autoUpdate);let u=e.levels;for(let d=0;d<u.length;d++){let p=u[d],v=n.getObjectByProperty("uuid",p.object);v!==void 0&&n.addLevel(v,p.distance,p.hysteresis)}}return n}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(i){if(i.isSkinnedMesh===!0&&i.skeleton!==void 0){let r=t[i.skeleton];r===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",i.skeleton):i.bind(r,i.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let i=t.target,r=e.getObjectByProperty("uuid",i);r!==void 0?t.target=r:t.target=new dt}})}},py={UVMapping:C0,CubeReflectionMapping:mr,CubeRefractionMapping:Ur,EquirectangularReflectionMapping:rs,EquirectangularRefractionMapping:as,CubeUVReflectionMapping:pn},td={RepeatWrapping:ns,ClampToEdgeWrapping:Ri,MirroredRepeatWrapping:ss},id={NearestFilter:jt,NearestMipmapNearestFilter:dh,NearestMipmapLinearFilter:rn,LinearFilter:kt,LinearMipmapNearestFilter:Yn,LinearMipmapLinearFilter:Yi},fy=class extends fi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,n=cr.get(e);if(n!==void 0){if(a.manager.itemStart(e),n.then){n.then(l=>{t&&t(l),a.manager.itemEnd(e)}).catch(l=>{r&&r(l)});return}return setTimeout(function(){t&&t(n),a.manager.itemEnd(e)},0),n}let s={};s.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",s.headers=this.requestHeader;let o=fetch(e,s).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(l){return cr.add(e,l),t&&t(l),a.manager.itemEnd(e),l}).catch(function(l){r&&r(l),cr.remove(e),a.manager.itemError(e),a.manager.itemEnd(e)});cr.add(e,o),a.manager.itemStart(e)}},Co,ec=class{static getContext(){return Co===void 0&&(Co=new(window.AudioContext||window.webkitAudioContext)),Co}static setContext(e){Co=e}},my=class extends fi{constructor(e){super(e)}load(e,t,i,r){let a=this,n=new vr(this.manager);n.setResponseType("arraybuffer"),n.setPath(this.path),n.setRequestHeader(this.requestHeader),n.setWithCredentials(this.withCredentials),n.load(e,function(o){try{let l=o.slice(0);ec.getContext().decodeAudioData(l,function(h){t(h)}).catch(s)}catch(l){s(l)}},i,r);function s(o){r?r(o):console.error(o),a.manager.itemError(e)}}},rd=new $e,ad=new $e,ta=new $e,gy=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Xt,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Xt,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,ta.copy(e.projectionMatrix);let i=t.eyeSep/2,r=i*t.near/t.focus,a=t.near*Math.tan(va*t.fov*.5)/t.zoom,n,s;ad.elements[12]=-i,rd.elements[12]=i,n=-a*t.aspect+r,s=a*t.aspect+r,ta.elements[0]=2*t.near/(s-n),ta.elements[8]=(s+n)/(s-n),this.cameraL.projectionMatrix.copy(ta),n=-a*t.aspect-r,s=a*t.aspect-r,ta.elements[0]=2*t.near/(s-n),ta.elements[8]=(s+n)/(s-n),this.cameraR.projectionMatrix.copy(ta)}this.cameraL.matrixWorld.copy(e.matrixWorld).multiply(ad),this.cameraR.matrixWorld.copy(e.matrixWorld).multiply(rd)}},o1=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=nd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=nd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function nd(){return performance.now()}var ia=new N,sd=new pi,vy=new N,ra=new N,_y=class extends dt{constructor(){super(),this.type="AudioListener",this.context=ec.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new o1}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e);let t=this.context.listener,i=this.up;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(ia,sd,vy),ra.set(0,0,-1).applyQuaternion(sd),t.positionX){let r=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(ia.x,r),t.positionY.linearRampToValueAtTime(ia.y,r),t.positionZ.linearRampToValueAtTime(ia.z,r),t.forwardX.linearRampToValueAtTime(ra.x,r),t.forwardY.linearRampToValueAtTime(ra.y,r),t.forwardZ.linearRampToValueAtTime(ra.z,r),t.upX.linearRampToValueAtTime(i.x,r),t.upY.linearRampToValueAtTime(i.y,r),t.upZ.linearRampToValueAtTime(i.z,r)}else t.setPosition(ia.x,ia.y,ia.z),t.setOrientation(ra.x,ra.y,ra.z,i.x,i.y,i.z)}},l1=class extends dt{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}},aa=new N,od=new pi,xy=new N,na=new N,yy=class extends l1{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){super.connect(),this.panner.connect(this.gain)}disconnect(){super.disconnect(),this.panner.disconnect(this.gain)}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,i){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=i,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(aa,od,xy),na.set(0,0,1).applyQuaternion(od);let t=this.panner;if(t.positionX){let i=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(aa.x,i),t.positionY.linearRampToValueAtTime(aa.y,i),t.positionZ.linearRampToValueAtTime(aa.z,i),t.orientationX.linearRampToValueAtTime(na.x,i),t.orientationY.linearRampToValueAtTime(na.y,i),t.orientationZ.linearRampToValueAtTime(na.z,i)}else t.setPosition(aa.x,aa.y,aa.z),t.setOrientation(na.x,na.y,na.z)}},My=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let i=0;i<t.length;i++)e+=t[i];return e/t.length}},h1=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let r,a,n;switch(t){case"quaternion":r=this._slerp,a=this._slerpAdditive,n=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":r=this._select,a=this._select,n=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:r=this._lerp,a=this._lerpAdditive,n=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=a,this._setIdentity=n,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,r=this.valueSize,a=e*r+r,n=this.cumulativeWeight;if(n===0){for(let s=0;s!==r;++s)i[a+s]=i[s];n=t}else{n+=t;let s=t/n;this._mixBufferRegion(i,a,0,s,r)}this.cumulativeWeight=n}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,r=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,r=e*t+t,a=this.cumulativeWeight,n=this.cumulativeWeightAdditive,s=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,a<1){let o=t*this._origIndex;this._mixBufferRegion(i,r,o,1-a,t)}n>0&&this._mixBufferRegionAdditive(i,r,this._addIndex*t,1,t);for(let o=t,l=t+t;o!==l;++o)if(i[o]!==i[o+t]){s.setValue(i,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,r=i*this._origIndex;e.getValue(t,r);for(let a=i,n=r;a!==n;++a)t[a]=t[r+a%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,r,a){if(r>=.5)for(let n=0;n!==a;++n)e[t+n]=e[i+n]}_slerp(e,t,i,r){pi.slerpFlat(e,t,e,t,e,i,r)}_slerpAdditive(e,t,i,r,a){let n=this._workIndex*a;pi.multiplyQuaternionsFlat(e,n,e,t,e,i),pi.slerpFlat(e,t,e,t,e,n,r)}_lerp(e,t,i,r,a){let n=1-r;for(let s=0;s!==a;++s){let o=t+s;e[o]=e[o]*n+e[i+s]*r}}_lerpAdditive(e,t,i,r,a){for(let n=0;n!==a;++n){let s=t+n;e[s]=e[s]+e[i+n]*r}}},tc="\\[\\]\\.:\\/",by=new RegExp("["+tc+"]","g"),ic="[^"+tc+"]",Sy="[^"+tc.replace("\\.","")+"]",wy=/((?:WC+[\/:])*)/.source.replace("WC",ic),Ty=/(WCOD+)?/.source.replace("WCOD",Sy),Ey=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ic),Ay=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ic),Cy=new RegExp("^"+wy+Ty+Ey+Ay+"$"),Ry=["material","materials","bones","map"],Ly=class{constructor(e,t,i){let r=i||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},vt=class tn{constructor(t,i,r){this.path=i,this.parsedPath=r||tn.parseTrackName(i),this.node=tn.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new tn.Composite(t,i,r):new tn(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(by,"")}static parseTrackName(t){let i=Cy.exec(t);if(i===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);Ry.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=tn.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let h=i.objectIndex;switch(r){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let s=t[a];if(s===void 0){let h=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=Ly;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Iy=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=bi(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let i=0,r=arguments.length;i!==r;++i)e[arguments[i].uuid]=i;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,i=this._paths,r=this._parsedPaths,a=this._bindings,n=a.length,s,o=e.length,l=this.nCachedObjects_;for(let h=0,c=arguments.length;h!==c;++h){let u=arguments[h],d=u.uuid,p=t[d];if(p===void 0){p=o++,t[d]=p,e.push(u);for(let v=0,g=n;v!==g;++v)a[v].push(new vt(u,i[v],r[v]))}else if(p<l){s=e[p];let v=--l,g=e[v];t[g.uuid]=p,e[p]=g,t[d]=v,e[v]=u;for(let m=0,f=n;m!==f;++m){let y=a[m],_=y[v],b=y[p];y[p]=_,b===void 0&&(b=new vt(u,i[m],r[m])),y[v]=b}}else e[p]!==s&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=l}remove(){let e=this._objects,t=this._indicesByUUID,i=this._bindings,r=i.length,a=this.nCachedObjects_;for(let n=0,s=arguments.length;n!==s;++n){let o=arguments[n],l=o.uuid,h=t[l];if(h!==void 0&&h>=a){let c=a++,u=e[c];t[u.uuid]=h,e[h]=u,t[l]=c,e[c]=o;for(let d=0,p=r;d!==p;++d){let v=i[d],g=v[c],m=v[h];v[h]=g,v[c]=m}}}this.nCachedObjects_=a}uncache(){let e=this._objects,t=this._indicesByUUID,i=this._bindings,r=i.length,a=this.nCachedObjects_,n=e.length;for(let s=0,o=arguments.length;s!==o;++s){let l=arguments[s],h=l.uuid,c=t[h];if(c!==void 0)if(delete t[h],c<a){let u=--a,d=e[u],p=--n,v=e[p];t[d.uuid]=c,e[c]=d,t[v.uuid]=u,e[u]=v,e.pop();for(let g=0,m=r;g!==m;++g){let f=i[g],y=f[u],_=f[p];f[c]=y,f[u]=_,f.pop()}}else{let u=--n,d=e[u];u>0&&(t[d.uuid]=c),e[c]=d,e.pop();for(let p=0,v=r;p!==v;++p){let g=i[p];g[c]=g[u],g.pop()}}}this.nCachedObjects_=a}subscribe_(e,t){let i=this._bindingsIndicesByPath,r=i[e],a=this._bindings;if(r!==void 0)return a[r];let n=this._paths,s=this._parsedPaths,o=this._objects,l=o.length,h=this.nCachedObjects_,c=new Array(l);r=a.length,i[e]=r,n.push(e),s.push(t),a.push(c);for(let u=h,d=o.length;u!==d;++u){let p=o[u];c[u]=new vt(p,e,t)}return c}unsubscribe_(e){let t=this._bindingsIndicesByPath,i=t[e];if(i!==void 0){let r=this._paths,a=this._parsedPaths,n=this._bindings,s=n.length-1,o=n[s],l=e[s];t[l]=i,n[i]=o,n.pop(),a[i]=a[s],a.pop(),r[i]=r[s],r.pop()}}},c1=class{constructor(e,t,i=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=r;let a=t.tracks,n=a.length,s=new Array(n),o={endingStart:ca,endingEnd:ca};for(let l=0;l!==n;++l){let h=a[l].createInterpolant(null);s[l]=h,h.settings=o}this._interpolantSettings=o,this._interpolants=s,this._propertyBindings=new Array(n),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=tp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i){if(e.fadeOut(t),this.fadeIn(t),i){let r=this._clip.duration,a=e._clip.duration,n=a/r,s=r/a;e.warp(1,n,t),this.warp(s,1,t)}return this}crossFadeTo(e,t,i){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let r=this._mixer,a=r.time,n=this.timeScale,s=this._timeScaleInterpolant;s===null&&(s=r._lendControlInterpolant(),this._timeScaleInterpolant=s);let o=s.parameterPositions,l=s.sampleValues;return o[0]=a,o[1]=a+i,l[0]=e/n,l[1]=t/n,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,r){if(!this.enabled){this._updateWeight(e);return}let a=this._startTime;if(a!==null){let o=(e-a)*i;o<0||i===0?t=0:(this._startTime=null,t=i*o)}t*=this._updateTimeScale(e);let n=this._updateTime(t),s=this._updateWeight(e);if(s>0){let o=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case bh:for(let h=0,c=o.length;h!==c;++h)o[h].evaluate(n),l[h].accumulateAdditive(s);break;case N0:default:for(let h=0,c=o.length;h!==c;++h)o[h].evaluate(n),l[h].accumulate(r,s)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let r=i.evaluate(e)[0];t*=r,e>i.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let r=i.evaluate(e)[0];t*=r,e>i.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,r=this.time+e,a=this._loopCount,n=i===ip;if(e===0)return a===-1?r:n&&(a&1)===1?t-r:r;if(i===ep){a===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(a===-1&&(e>=0?(a=0,this._setEndings(!0,this.repetitions===0,n)):this._setEndings(this.repetitions===0,!0,n)),r>=t||r<0){let s=Math.floor(r/t);r-=t*s,a+=Math.abs(s);let o=this.repetitions-a;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(o===1){let l=e<0;this._setEndings(l,!l,n)}else this._setEndings(!1,!1,n);this._loopCount=a,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:s})}}else this.time=r;if(n&&(a&1)===1)return t-r}return r}_setEndings(e,t,i){let r=this._interpolantSettings;i?(r.endingStart=ua,r.endingEnd=ua):(e?r.endingStart=this.zeroSlopeAtStart?ua:ca:r.endingStart=ls,t?r.endingEnd=this.zeroSlopeAtEnd?ua:ca:r.endingEnd=ls)}_scheduleFading(e,t,i){let r=this._mixer,a=r.time,n=this._weightInterpolant;n===null&&(n=r._lendControlInterpolant(),this._weightInterpolant=n);let s=n.parameterPositions,o=n.sampleValues;return s[0]=a,o[0]=t,s[1]=a+e,o[1]=i,this}},Py=new Float32Array(1),Uy=class extends $i{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let i=e._localRoot||this._root,r=e._clip.tracks,a=r.length,n=e._propertyBindings,s=e._interpolants,o=i.uuid,l=this._bindingsByRootAndName,h=l[o];h===void 0&&(h={},l[o]=h);for(let c=0;c!==a;++c){let u=r[c],d=u.name,p=h[d];if(p!==void 0)++p.referenceCount,n[c]=p;else{if(p=n[c],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,o,d));continue}let v=t&&t._propertyBindings[c].binding.parsedPath;p=new h1(vt.create(i,d,v),u.ValueTypeName,u.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,o,d),n[c]=p}s[c].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,r=e._clip.uuid,a=this._actionsByClip[r];this._bindAction(e,a&&a.knownActions[0]),this._addInactiveAction(e,r,i)}let t=e._propertyBindings;for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.useCount++===0&&(this._lendBinding(a),a.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,r=t.length;i!==r;++i){let a=t[i];--a.useCount===0&&(a.restoreOriginalState(),this._takeBackBinding(a))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let r=this._actions,a=this._actionsByClip,n=a[t];if(n===void 0)n={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,a[t]=n;else{let s=n.knownActions;e._byClipCacheIndex=s.length,s.push(e)}e._cacheIndex=r.length,r.push(e),n.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],r=e._cacheIndex;i._cacheIndex=r,t[r]=i,t.pop(),e._cacheIndex=null;let a=e._clip.uuid,n=this._actionsByClip,s=n[a],o=s.knownActions,l=o[o.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,o[h]=l,o.pop(),e._byClipCacheIndex=null;let c=s.actionByRoot,u=(e._localRoot||this._root).uuid;delete c[u],o.length===0&&delete n[a],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,r=t.length;i!==r;++i){let a=t[i];--a.referenceCount===0&&this._removeInactiveBinding(a)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,r=this._nActiveActions++,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=i,t[i]=a}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,r=--this._nActiveActions,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=i,t[i]=a}_addInactiveBinding(e,t,i){let r=this._bindingsByRootAndName,a=this._bindings,n=r[t];n===void 0&&(n={},r[t]=n),n[i]=e,e._cacheIndex=a.length,a.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,r=i.rootNode.uuid,a=i.path,n=this._bindingsByRootAndName,s=n[r],o=t[t.length-1],l=e._cacheIndex;o._cacheIndex=l,t[l]=o,t.pop(),delete s[a],Object.keys(s).length===0&&delete n[r]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,r=this._nActiveBindings++,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=i,t[i]=a}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,r=--this._nActiveBindings,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=i,t[i]=a}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new Yh(new Float32Array(2),new Float32Array(2),1,Py),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,r=--this._nActiveControlInterpolants,a=t[r];e.__cacheIndex=r,t[r]=e,a.__cacheIndex=i,t[i]=a}clipAction(e,t,i){let r=t||this._root,a=r.uuid,n=typeof e=="string"?ys.findByName(r,e):e,s=n!==null?n.uuid:e,o=this._actionsByClip[s],l=null;if(i===void 0&&(n!==null?i=n.blendMode:i=N0),o!==void 0){let c=o.actionByRoot[a];if(c!==void 0&&c.blendMode===i)return c;l=o.knownActions[0],n===null&&(n=l._clip)}if(n===null)return null;let h=new c1(this,n,t,i);return this._bindAction(h,l),this._addInactiveAction(h,s,a),h}existingAction(e,t){let i=t||this._root,r=i.uuid,a=typeof e=="string"?ys.findByName(i,e):e,n=a?a.uuid:e,s=this._actionsByClip[n];return s!==void 0&&s.actionByRoot[r]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,r=this.time+=e,a=Math.sign(e),n=this._accuIndex^=1;for(let l=0;l!==i;++l)t[l]._update(r,e,a,n);let s=this._bindings,o=this._nActiveBindings;for(let l=0;l!==o;++l)s[l].apply(n);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,r=this._actionsByClip,a=r[i];if(a!==void 0){let n=a.knownActions;for(let s=0,o=n.length;s!==o;++s){let l=n[s];this._deactivateAction(l);let h=l._cacheIndex,c=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,c._cacheIndex=h,t[h]=c,t.pop(),this._removeInactiveBindingsForAction(l)}delete r[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let n in i){let s=i[n].actionByRoot,o=s[t];o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let r=this._bindingsByRootAndName,a=r[t];if(a!==void 0)for(let n in a){let s=a[n];s.restoreOriginalState(),this._removeInactiveBinding(s)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}},Dy=class u1{constructor(t){this.value=t}clone(){return new u1(this.value.clone===void 0?this.value:this.value.clone())}},Ny=0,Oy=class extends $i{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:Ny++}),this.name="",this.usage=hs,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){return this.dispatchEvent({type:"dispose"}),this}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let i=0,r=t.length;i<r;i++){let a=Array.isArray(t[i])?t[i]:[t[i]];for(let n=0;n<a.length;n++)this.uniforms.push(a[n].clone())}return this}clone(){return new this.constructor().copy(this)}},Fy=class extends z0{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},By=class{constructor(e,t,i,r,a){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=i,this.elementSize=r,this.count=a,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},ld=new $e,d1=class{constructor(e,t,i=0,r=1/0){this.ray=new mn(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new F0,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ld.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ld),this}intersectObject(e,t=!0,i=[]){return hh(e,this,i,t),i.sort(hd),i}intersectObjects(e,t=!0,i=[]){for(let r=0,a=e.length;r<a;r++)hh(e[r],this,i,t);return i.sort(hd),i}};function hd(e,t){return e.distance-t.distance}function hh(e,t,i,r){let a=!0;if(e.layers.test(t.layers)&&e.raycast(t,i)===!1&&(a=!1),a===!0&&r===!0){let n=e.children;for(let s=0,o=n.length;s<o;s++)hh(n[s],t,i,!0)}}var ky=class{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(At(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},zy=class{constructor(e=1,t=0,i=0){return this.radius=e,this.theta=t,this.y=i,this}set(e,t,i){return this.radius=e,this.theta=t,this.y=i,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+i*i),this.theta=Math.atan2(e,i),this.y=t,this}clone(){return new this.constructor().copy(this)}},Vy=class p1{constructor(t,i,r,a){p1.prototype.isMatrix2=!0,this.elements=[1,0,0,1],t!==void 0&&this.set(t,i,r,a)}identity(){return this.set(1,0,0,1),this}fromArray(t,i=0){for(let r=0;r<4;r++)this.elements[r]=t[r+i];return this}set(t,i,r,a){let n=this.elements;return n[0]=t,n[2]=i,n[1]=r,n[3]=a,this}},cd=new me,Gy=class{constructor(e=new me(1/0,1/0),t=new me(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=cd.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,cd).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ud=new N,Ro=new N,Hy=class{constructor(e=new N,t=new N){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){ud.subVectors(e,this.start),Ro.subVectors(this.end,this.start);let i=Ro.dot(Ro),r=Ro.dot(ud)/i;return t&&(r=At(r,0,1)),r}closestPointToPoint(e,t,i){let r=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(r).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},dd=new N,Wy=class extends dt{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let i=new at,r=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let n=0,s=1,o=32;n<o;n++,s++){let l=n/o*Math.PI*2,h=s/o*Math.PI*2;r.push(Math.cos(l),Math.sin(l),1,Math.cos(h),Math.sin(h),1)}i.setAttribute("position",new Oe(r,3));let a=new si({fog:!1,toneMapped:!1});this.cone=new Ki(i,a),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),dd.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(dd),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Ar=new N,Lo=new $e,Xl=new $e,Xy=class extends Ki{constructor(e){let t=f1(e),i=new at,r=[],a=[],n=new Pe(0,0,1),s=new Pe(0,1,0);for(let l=0;l<t.length;l++){let h=t[l];h.parent&&h.parent.isBone&&(r.push(0,0,0),r.push(0,0,0),a.push(n.r,n.g,n.b),a.push(s.r,s.g,s.b))}i.setAttribute("position",new Oe(r,3)),i.setAttribute("color",new Oe(a,3));let o=new si({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(i,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(e){let t=this.bones,i=this.geometry,r=i.getAttribute("position");Xl.copy(this.root.matrixWorld).invert();for(let a=0,n=0;a<t.length;a++){let s=t[a];s.parent&&s.parent.isBone&&(Lo.multiplyMatrices(Xl,s.matrixWorld),Ar.setFromMatrixPosition(Lo),r.setXYZ(n,Ar.x,Ar.y,Ar.z),Lo.multiplyMatrices(Xl,s.parent.matrixWorld),Ar.setFromMatrixPosition(Lo),r.setXYZ(n+1,Ar.x,Ar.y,Ar.z),n+=2)}i.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose()}};function f1(e){let t=[];e.isBone===!0&&t.push(e);for(let i=0;i<e.children.length;i++)t.push.apply(t,f1(e.children[i]));return t}var jy=class extends Pt{constructor(e,t,i){let r=new vs(t,4,2),a=new Li({wireframe:!0,fog:!1,toneMapped:!1});super(r,a),this.light=e,this.color=i,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},qy=new N,pd=new Pe,fd=new Pe,Yy=class extends dt{constructor(e,t,i){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=i,this.type="HemisphereLightHelper";let r=new Xh(t);r.rotateY(Math.PI*.5),this.material=new Li({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let a=r.getAttribute("position"),n=new Float32Array(a.count*3);r.setAttribute("color",new ft(n,3)),this.add(new Pt(r,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");pd.copy(this.light.color),fd.copy(this.light.groundColor);for(let i=0,r=t.count;i<r;i++){let a=i<r/2?pd:fd;t.setXYZ(i,a.r,a.g,a.b)}t.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),e.lookAt(qy.setFromMatrixPosition(this.light.matrixWorld).negate())}},Zy=class extends Ki{constructor(e=10,t=10,i=4473924,r=8947848){i=new Pe(i),r=new Pe(r);let a=t/2,n=e/t,s=e/2,o=[],l=[];for(let u=0,d=0,p=-s;u<=t;u++,p+=n){o.push(-s,0,p,s,0,p),o.push(p,0,-s,p,0,s);let v=u===a?i:r;v.toArray(l,d),d+=3,v.toArray(l,d),d+=3,v.toArray(l,d),d+=3,v.toArray(l,d),d+=3}let h=new at;h.setAttribute("position",new Oe(o,3)),h.setAttribute("color",new Oe(l,3));let c=new si({vertexColors:!0,toneMapped:!1});super(h,c),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},Jy=class extends Ki{constructor(e=10,t=16,i=8,r=64,a=4473924,n=8947848){a=new Pe(a),n=new Pe(n);let s=[],o=[];if(t>1)for(let c=0;c<t;c++){let u=c/t*(Math.PI*2),d=Math.sin(u)*e,p=Math.cos(u)*e;s.push(0,0,0),s.push(d,0,p);let v=c&1?a:n;o.push(v.r,v.g,v.b),o.push(v.r,v.g,v.b)}for(let c=0;c<i;c++){let u=c&1?a:n,d=e-e/i*c;for(let p=0;p<r;p++){let v=p/r*(Math.PI*2),g=Math.sin(v)*d,m=Math.cos(v)*d;s.push(g,0,m),o.push(u.r,u.g,u.b),v=(p+1)/r*(Math.PI*2),g=Math.sin(v)*d,m=Math.cos(v)*d,s.push(g,0,m),o.push(u.r,u.g,u.b)}}let l=new at;l.setAttribute("position",new Oe(s,3)),l.setAttribute("color",new Oe(o,3));let h=new si({vertexColors:!0,toneMapped:!1});super(l,h),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},md=new N,Io=new N,gd=new N,Qy=class extends dt{constructor(e,t,i){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=i,this.type="DirectionalLightHelper",t===void 0&&(t=1);let r=new at;r.setAttribute("position",new Oe([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let a=new si({fog:!1,toneMapped:!1});this.lightPlane=new Dr(r,a),this.add(this.lightPlane),r=new at,r.setAttribute("position",new Oe([0,0,0,0,0,1],3)),this.targetLine=new Dr(r,a),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),md.setFromMatrixPosition(this.light.matrixWorld),Io.setFromMatrixPosition(this.light.target.matrixWorld),gd.subVectors(Io,md),this.lightPlane.lookAt(Io),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Io),this.targetLine.scale.z=gd.length()}},Po=new N,Et=new B0,$y=class extends Ki{constructor(e){let t=new at,i=new si({color:16777215,vertexColors:!0,toneMapped:!1}),r=[],a=[],n={};s("n1","n2"),s("n2","n4"),s("n4","n3"),s("n3","n1"),s("f1","f2"),s("f2","f4"),s("f4","f3"),s("f3","f1"),s("n1","f1"),s("n2","f2"),s("n3","f3"),s("n4","f4"),s("p","n1"),s("p","n2"),s("p","n3"),s("p","n4"),s("u1","u2"),s("u2","u3"),s("u3","u1"),s("c","t"),s("p","c"),s("cn1","cn2"),s("cn3","cn4"),s("cf1","cf2"),s("cf3","cf4");function s(p,v){o(p),o(v)}function o(p){r.push(0,0,0),a.push(0,0,0),n[p]===void 0&&(n[p]=[]),n[p].push(r.length/3-1)}t.setAttribute("position",new Oe(r,3)),t.setAttribute("color",new Oe(a,3)),super(t,i),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=n,this.update();let l=new Pe(16755200),h=new Pe(16711680),c=new Pe(43775),u=new Pe(16777215),d=new Pe(3355443);this.setColors(l,h,c,u,d)}setColors(e,t,i,r,a){let n=this.geometry.getAttribute("color");n.setXYZ(0,e.r,e.g,e.b),n.setXYZ(1,e.r,e.g,e.b),n.setXYZ(2,e.r,e.g,e.b),n.setXYZ(3,e.r,e.g,e.b),n.setXYZ(4,e.r,e.g,e.b),n.setXYZ(5,e.r,e.g,e.b),n.setXYZ(6,e.r,e.g,e.b),n.setXYZ(7,e.r,e.g,e.b),n.setXYZ(8,e.r,e.g,e.b),n.setXYZ(9,e.r,e.g,e.b),n.setXYZ(10,e.r,e.g,e.b),n.setXYZ(11,e.r,e.g,e.b),n.setXYZ(12,e.r,e.g,e.b),n.setXYZ(13,e.r,e.g,e.b),n.setXYZ(14,e.r,e.g,e.b),n.setXYZ(15,e.r,e.g,e.b),n.setXYZ(16,e.r,e.g,e.b),n.setXYZ(17,e.r,e.g,e.b),n.setXYZ(18,e.r,e.g,e.b),n.setXYZ(19,e.r,e.g,e.b),n.setXYZ(20,e.r,e.g,e.b),n.setXYZ(21,e.r,e.g,e.b),n.setXYZ(22,e.r,e.g,e.b),n.setXYZ(23,e.r,e.g,e.b),n.setXYZ(24,t.r,t.g,t.b),n.setXYZ(25,t.r,t.g,t.b),n.setXYZ(26,t.r,t.g,t.b),n.setXYZ(27,t.r,t.g,t.b),n.setXYZ(28,t.r,t.g,t.b),n.setXYZ(29,t.r,t.g,t.b),n.setXYZ(30,t.r,t.g,t.b),n.setXYZ(31,t.r,t.g,t.b),n.setXYZ(32,i.r,i.g,i.b),n.setXYZ(33,i.r,i.g,i.b),n.setXYZ(34,i.r,i.g,i.b),n.setXYZ(35,i.r,i.g,i.b),n.setXYZ(36,i.r,i.g,i.b),n.setXYZ(37,i.r,i.g,i.b),n.setXYZ(38,r.r,r.g,r.b),n.setXYZ(39,r.r,r.g,r.b),n.setXYZ(40,a.r,a.g,a.b),n.setXYZ(41,a.r,a.g,a.b),n.setXYZ(42,a.r,a.g,a.b),n.setXYZ(43,a.r,a.g,a.b),n.setXYZ(44,a.r,a.g,a.b),n.setXYZ(45,a.r,a.g,a.b),n.setXYZ(46,a.r,a.g,a.b),n.setXYZ(47,a.r,a.g,a.b),n.setXYZ(48,a.r,a.g,a.b),n.setXYZ(49,a.r,a.g,a.b),n.needsUpdate=!0}update(){let e=this.geometry,t=this.pointMap,i=1,r=1;Et.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),It("c",t,e,Et,0,0,-1),It("t",t,e,Et,0,0,1),It("n1",t,e,Et,-i,-r,-1),It("n2",t,e,Et,i,-r,-1),It("n3",t,e,Et,-i,r,-1),It("n4",t,e,Et,i,r,-1),It("f1",t,e,Et,-i,-r,1),It("f2",t,e,Et,i,-r,1),It("f3",t,e,Et,-i,r,1),It("f4",t,e,Et,i,r,1),It("u1",t,e,Et,i*.7,r*1.1,-1),It("u2",t,e,Et,-i*.7,r*1.1,-1),It("u3",t,e,Et,0,r*2,-1),It("cf1",t,e,Et,-i,0,1),It("cf2",t,e,Et,i,0,1),It("cf3",t,e,Et,0,-r,1),It("cf4",t,e,Et,0,r,1),It("cn1",t,e,Et,-i,0,-1),It("cn2",t,e,Et,i,0,-1),It("cn3",t,e,Et,0,-r,-1),It("cn4",t,e,Et,0,r,-1),e.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function It(e,t,i,r,a,n,s){Po.set(a,n,s).unproject(r);let o=t[e];if(o!==void 0){let l=i.getAttribute("position");for(let h=0,c=o.length;h<c;h++)l.setXYZ(o[h],Po.x,Po.y,Po.z)}}var Uo=new ni,Ky=class extends Ki{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(8*3),a=new at;a.setIndex(new ft(i,1)),a.setAttribute("position",new ft(r,3)),super(a,new si({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(e){if(e!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&Uo.setFromObject(this.object),Uo.isEmpty())return;let t=Uo.min,i=Uo.max,r=this.geometry.attributes.position,a=r.array;a[0]=i.x,a[1]=i.y,a[2]=i.z,a[3]=t.x,a[4]=i.y,a[5]=i.z,a[6]=t.x,a[7]=t.y,a[8]=i.z,a[9]=i.x,a[10]=t.y,a[11]=i.z,a[12]=i.x,a[13]=i.y,a[14]=t.z,a[15]=t.x,a[16]=i.y,a[17]=t.z,a[18]=t.x,a[19]=t.y,a[20]=t.z,a[21]=i.x,a[22]=t.y,a[23]=t.z,r.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},eM=class extends Ki{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],a=new at;a.setIndex(new ft(i,1)),a.setAttribute("position",new Oe(r,3)),super(a,new si({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}},tM=class extends Dr{constructor(e,t=1,i=16776960){let r=i,a=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],n=new at;n.setAttribute("position",new Oe(a,3)),n.computeBoundingSphere(),super(n,new si({color:r,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let s=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],o=new at;o.setAttribute("position",new Oe(s,3)),o.computeBoundingSphere(),this.add(new Pt(o,new Li({color:r,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},vd=new N,Do,jl,iM=class extends dt{constructor(e=new N(0,0,1),t=new N(0,0,0),i=1,r=16776960,a=i*.2,n=a*.2){super(),this.type="ArrowHelper",Do===void 0&&(Do=new at,Do.setAttribute("position",new Oe([0,0,0,0,1,0],3)),jl=new Rs(0,.5,1,5,1),jl.translate(0,-.5,0)),this.position.copy(t),this.line=new Dr(Do,new si({color:r,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Pt(jl,new Li({color:r,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(i,a,n)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{vd.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(vd,t)}}setLength(e,t=e*.2,i=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(i,t,i),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},rM=class extends Ki{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],r=new at;r.setAttribute("position",new Oe(t,3)),r.setAttribute("color",new Oe(i,3));let a=new si({vertexColors:!0,toneMapped:!1});super(r,a),this.type="AxesHelper"}setColors(e,t,i){let r=new Pe,a=this.geometry.attributes.color.array;return r.set(e),r.toArray(a,0),r.toArray(a,3),r.set(t),r.toArray(a,6),r.toArray(a,9),r.set(i),r.toArray(a,12),r.toArray(a,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},aM=class{constructor(){this.type="ShapePath",this.color=new Pe,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new ps,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,i,r){return this.currentPath.quadraticCurveTo(e,t,i,r),this}bezierCurveTo(e,t,i,r,a,n){return this.currentPath.bezierCurveTo(e,t,i,r,a,n),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(m){let f=[];for(let y=0,_=m.length;y<_;y++){let b=m[y],O=new _a;O.curves=b.curves,f.push(O)}return f}function i(m,f){let y=f.length,_=!1;for(let b=y-1,O=0;O<y;b=O++){let E=f[b],C=f[O],V=C.x-E.x,T=C.y-E.y;if(Math.abs(T)>Number.EPSILON){if(T<0&&(E=f[O],V=-V,C=f[b],T=-T),m.y<E.y||m.y>C.y)continue;if(m.y===E.y){if(m.x===E.x)return!0}else{let S=T*(m.x-E.x)-V*(m.y-E.y);if(S===0)return!0;if(S<0)continue;_=!_}}else{if(m.y!==E.y)continue;if(C.x<=m.x&&m.x<=E.x||E.x<=m.x&&m.x<=C.x)return!0}}return _}let r=Pr.isClockWise,a=this.subPaths;if(a.length===0)return[];let n,s,o,l=[];if(a.length===1)return s=a[0],o=new _a,o.curves=s.curves,l.push(o),l;let h=!r(a[0].getPoints());h=e?!h:h;let c=[],u=[],d=[],p=0,v;u[p]=void 0,d[p]=[];for(let m=0,f=a.length;m<f;m++)s=a[m],v=s.getPoints(),n=r(v),n=e?!n:n,n?(!h&&u[p]&&p++,u[p]={s:new _a,p:v},u[p].s.curves=s.curves,h&&p++,d[p]=[]):d[p].push({h:s,p:v[0]});if(!u[0])return t(a);if(u.length>1){let m=!1,f=0;for(let y=0,_=u.length;y<_;y++)c[y]=[];for(let y=0,_=u.length;y<_;y++){let b=d[y];for(let O=0;O<b.length;O++){let E=b[O],C=!0;for(let V=0;V<u.length;V++)i(E.p,u[V].p)&&(y!==V&&f++,C?(C=!1,c[V].push(E)):m=!0);C&&c[y].push(E)}}f>0&&m===!1&&(d=c)}let g;for(let m=0,f=u.length;m<f;m++){o=u[m].s,l.push(o),g=d[m];for(let y=0,_=g.length;y<_;y++)o.holes.push(g[y].h)}return l}},nM=class extends $i{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}},sM=class extends Fi{constructor(e=1,t=1,i=1,r={}){console.warn('THREE.WebGLMultipleRenderTargets has been deprecated and will be removed in r172. Use THREE.WebGLRenderTarget and set the "count" parameter to enable MRT.'),super(e,t,{...r,count:i}),this.isWebGLMultipleRenderTargets=!0}get texture(){return this.textures}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:A0}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=A0);var Wn=new N;function Ci(e,t,i,r,a,n){let s=2*Math.PI*a/4,o=Math.max(n-2*a,0),l=Math.PI/4;Wn.copy(t),Wn[r]=0,Wn.normalize();let h=.5*s/(s+o),c=1-Wn.angleTo(e)/l;return Math.sign(Wn[i])===1?c*h:o/(s+o)+h+h*(1-c)}var oM=class extends wa{constructor(e=1,t=1,i=1,r=2,a=.1){if(r=r*2+1,a=Math.min(e/2,t/2,i/2,a),super(1,1,1,r,r,r),r===1)return;let n=this.toNonIndexed();this.index=null,this.attributes.position=n.attributes.position,this.attributes.normal=n.attributes.normal,this.attributes.uv=n.attributes.uv;let s=new N,o=new N,l=new N(e,t,i).divideScalar(2).subScalar(a),h=this.attributes.position.array,c=this.attributes.normal.array,u=this.attributes.uv.array,d=h.length/6,p=new N,v=.5/r;for(let g=0,m=0;g<h.length;g+=3,m+=2)switch(s.fromArray(h,g),o.copy(s),o.x-=Math.sign(o.x)*v,o.y-=Math.sign(o.y)*v,o.z-=Math.sign(o.z)*v,o.normalize(),h[g+0]=l.x*Math.sign(s.x)+o.x*a,h[g+1]=l.y*Math.sign(s.y)+o.y*a,h[g+2]=l.z*Math.sign(s.z)+o.z*a,c[g+0]=o.x,c[g+1]=o.y,c[g+2]=o.z,Math.floor(g/d)){case 0:p.set(1,0,0),u[m+0]=Ci(p,o,"z","y",a,i),u[m+1]=1-Ci(p,o,"y","z",a,t);break;case 1:p.set(-1,0,0),u[m+0]=1-Ci(p,o,"z","y",a,i),u[m+1]=1-Ci(p,o,"y","z",a,t);break;case 2:p.set(0,1,0),u[m+0]=1-Ci(p,o,"x","z",a,e),u[m+1]=Ci(p,o,"z","x",a,i);break;case 3:p.set(0,-1,0),u[m+0]=1-Ci(p,o,"x","z",a,e),u[m+1]=1-Ci(p,o,"z","x",a,i);break;case 4:p.set(0,0,1),u[m+0]=1-Ci(p,o,"x","y",a,e),u[m+1]=1-Ci(p,o,"y","x",a,t);break;case 5:p.set(0,0,-1),u[m+0]=Ci(p,o,"x","y",a,e),u[m+1]=1-Ci(p,o,"y","x",a,t);break}}},lM=`# Exported by sculta-core 0.4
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
`;function m1(e){let t=new Fp({antialias:!0,alpha:!1,powerPreference:"low-power"});t.setPixelRatio(Math.min(devicePixelRatio,2)),t.shadowMap.enabled=!0,t.shadowMap.type=uh;let i=t.domElement;e.prepend(i);let r=new Ph,a=new Cs(-6,6,10,-10,.1,100);r.background=new Pe(9684668);let n=new Kh(16776440,2.39);n.position.set(6,12,5),n.castShadow=!0,n.shadow.mapSize.set(1536,1536),Object.assign(n.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:.2,far:36}),n.shadow.normalBias=.025,n.shadow.bias=-3e-4,r.add(new Qh(15136255,12238550,1.51),n);let s=(R,H=0,z=0,te=0)=>{let M=new pa;return R.add(M),M.position.set(H,z,te),M},o=s(r),l={},h=new wa,c=new vs(1,20,14),u=new w0(1,1),d=new Rs(1,1,1,20),p=new oM(1,1,1,2,.14),v=new Wh(1,1,10),g=10377272,m=14256457,f=5780789,y=5608058,_=16772540,b=3752798,O=12926770,E=3744555,C=16756911,V=51;function T(){return V=V*16807%2147483647,V/2147483647}function S(R,H,z,te,M,P,G,W,k){let pe=typeof z=="object"?z:l[z]??=new ln({color:z,roughness:.82}),Se=new Pt(H,pe);return Se.position.set(te,M,P),Se.scale.set(G,W,k),Se.castShadow=Se.receiveShadow=!0,R.add(Se),Se}let D=(R,H,z,te,M,P,G,W)=>S(R,h,H,z,te,M,P,G,W),A=(R,H,z,te,M,P,G=P,W=P)=>S(R,c,H,z,te,M,P,G,W),U=(R,H,z,te,M,P,G)=>S(R,d,H,z,te,M,P,G,P),I=(R,H,z,te,M,P,G,W)=>S(R,p,H,z,te,M,P,G,W),j=[];function q(R){R.updateMatrixWorld(!0);let H=new Map;R.traverse(z=>{z.isMesh&&(H.has(z.geometry)||H.set(z.geometry,[]),H.get(z.geometry).push(z))}),R.clear();for(let[z,te]of H){let M=new Nh(z,new ln({roughness:.9}),te.length);te.forEach((P,G)=>{M.setMatrixAt(G,P.matrixWorld),M.setColorAt(G,P.material.color)}),R===o&&(M.userData.zones=te.map(P=>{let{x:G,y:W,z:k}=P.position;return W<.04?-1:k<-2.25&&Math.abs(G)<4.65?1:G>1&&G<4.65&&k>=-2.3&&k<2.1?2:G>-4.5&&G<.05&&k>=1.94&&k<5.35?0:-1}),M.userData.zones.some(P=>P>=0)&&j.push(M)),M.castShadow=M.receiveShadow=!0,R.add(M)}}function K(R){let H=[],z=[];for(let M of R.split(/\r?\n/)){let[P,...G]=M.split(" "),W=G.map(Number);if(P==="v"&&H.push([W[0],W[2],-W[1]]),P==="f")for(let k=2;k<W.length;k++)z.push(...H[W[0]-1],...H[W[k-1]-1],...H[W[k]-1])}let te=new at;return te.setAttribute("position",new Oe(z,3)),te.computeVertexNormals(),te}let ee=K(lM);function de(R,H,z=1.65){U(o,f,R,z/2,H,.064,z),S(o,ee,16742722,R,z-.6,H,1,1,1);for(let te of[0,-.59])U(o,f,R,z+te,H,.17,.08);for(let te of[-.18,-.29,-.41])U(o,16761688,R,z+te,H,.257,.025)}let Me=new vs(1,8,5);function Ne(R,H,z,te){let M=te?[12077414,15168906,16752293,16760257,16766149]:[2117452,3304017,5343063,7973209,10995806];U(o,f,R,z*.3,H,.16,z*.68);let P=Math.abs(R)<6.1&&H>-10;for(let G=0;G<12;G++){let W=G*2.4,k=G<7?.91:.44,pe=R+k*Math.sin(W),Se=z*.63+G*.109,ue=H+k*Math.cos(W),Ee=Math.floor(G/4);G<7&&U(o,g,R+k*.51*Math.sin(W),Se-.51,H+k*.51*Math.cos(W),.077,1.43).rotation.set(.74*Math.cos(W),0,-.74*Math.sin(W)),S(o,Me,M[Ee],pe,Se,ue,.84,.67,.82);for(let Fe=0;Fe<(P?23:5);Fe++){let Je=Fe*2.399,Ve=Fe/(P?23:5),nt=.21+.095*Math.sin(G*8+Fe),ht=.8*Math.sqrt(1-Ve*Ve);if(P&&te&&Fe%3===0)for(let ct=0;ct<5;ct++)S(o,Me,16768736,pe+ht*Math.sin(Je)+.09*Math.sin(ct*1.256),Se+.69*Ve+nt*.8,ue+ht*Math.cos(Je)+.09*Math.cos(ct*1.256),.063,.062,.081);S(o,Me,M[Ee+1+(Fe%3===0?1:0)],pe+ht*Math.sin(Je),Se+.69*Ve,ue+ht*Math.cos(Je),nt*1.24,nt,nt*1.16)}}}D(o,10008934,0,-.65,0,60,.6,60),D(o,6339516,0,-.23,11,50,.14,8);for(let R=0;R<90;R++){let H=T()*24-12,z=T()*25-14;Math.abs(H)<6&&z>-10.5||z>6||(R%3===0?Ne(H,z,2+T()*3,R%2):S(o,u,7513687,H,0,z,1,.75,1))}Ne(-5.8,-6,3.2,!0),Ne(5.5,-4.9,3.7,!0),Ne(-5.8,5.5,3,!0),Ne(5.4,5,2.5,!1);for(let R=0;R<8;R++)Ne(-10.5+R*3,-11.52,2.5+.6*Math.cos(R),R%3===0);D(o,g,0,-.32,-1,9.6,.46,16.5);for(let R=0;R<38;R++)D(o,[15115877,15643763,15248233][R%3],0,-.06,-9+R*.431,9.58,.13,.419);for(let R of[-2.2,2.25,6.6])D(o,g,0,.012,R,9.6,.022,.1);for(let R=0;R<12;R++)D(o,m,0,-.09,7.35+R*.35,2.65,.18,.33);for(let R of[-1,1]){let H=R*4.76;for(let z=0;z<11;z++)U(o,g,H,.4,z*1.56-8.7,.108,.94);for(let z of[.24,.72])D(o,g,H,z,-1,.11,.11,16.2);for(let z of[7.1,8.7,10.3])U(o,O,R*1.3,.4,z,.11,1);D(o,O,R*1.3,.76,8.7,.12,.13,3.6)}function je(R,H,z){D(o,_,R,1.17,H,z,2.34,.11);for(let te=0;te<=z*2;te++)D(o,te%4?m:g,R-z/2+te*.5,1.2,H+.08,te%4?.04:.15,2.4,.1);for(let te=0;te<6;te++)D(o,g,R,.06+te*.455,H+.1,z,.06,.1);D(o,f,R,2.37,H,z+.48,.15,.82);for(let te of[-1,1]){D(o,b,R,2.62,H+te*.29,z+.58,.09,.71).rotation.x=te*.36;for(let M=0;M<=(z+.4)*5;M++){let P=R-z/2-.2+M*.2,G=2.65+Math.pow(Math.abs((P-R)/(z/2+.2)),9)*.118;U(o,[4608363,5330797,3622753][M%3],P,G,H+te*.3,.085,.73).rotation.x=te*1.96,te>0&&(U(o,9211286,P,G-.137,H+.645,.053,.029).rotation.x=1.57)}}U(o,b,R,2.874,H,.129,z+.78).rotation.z=1.57;for(let te of[-1,1])A(o,13342289,R+te*(z/2+.29),2.89,H,.145,.168,.14)}je(0,-8.65,10),je(3.15,-2.3,3),je(-2.9,1.95,3);for(let R of[-4,0,4])de(R,-8.18,2.2);for(let R of[-4.25,4.25])for(let H of[-2.55,2.1,6.65])de(R,H);let ae=new ln({color:4703938,roughness:.34}),oe=U(r,ae,-.65,.16,-5.44,1,.48);oe.scale.set(3.3,.48,2.37);let De=new w0(1,3),Ue=De.attributes.position;for(let R=0;R<Ue.count;R++){let H=Ue.getX(R),z=Ue.getY(R),te=Ue.getZ(R),M=1+Math.sin(H*5+te*4)*.061+Math.cos(z*7+H*3)*.043;Ue.setXYZ(R,H*M,Math.tanh(1.6*z)*M,te*M)}De.computeVertexNormals();for(let R=0;R<31;R++){let H=R*6.283/31,z=.43+T()*.16;if(R%3===0)for(let te=0;te<5;te++){let M=-.65+3.38*Math.sin(H)+.154*Math.cos(te),P=-5.44+2.49*Math.cos(H)+.14*Math.sin(te);S(o,Me,[6721623,9086800,11189858][te%3],M,.675+.06*Math.sin(R+te),P,.16,.074,.136)}S(o,De,[8486008,10525581,11841438][R%3],-.65+3.28*Math.sin(H),.29,-5.44+2.35*Math.cos(H),z,.38+T()*.23,z).rotation.y=H}for(let R=0;R<6;R++)U(o,8427083,3.6+.15*(R%3),1,-7.25+R*.29,.12,2.2+T()*2);for(let R=0;R<4;R++)D(o,12373381,2.9,.05,-1.53+R*1.02,3.45,.1,.97);U(o,g,2.88,.34,-.1,.46,.58),U(o,11426354,2.88,.68,-.1,1.07,.18);for(let R of[0,1.57,3.14,4.71])I(o,5347461,2.88+1.44*Math.cos(R),.2,-.1+1.44*Math.sin(R),.8,.2,.8);let ye=[[2.54,.59],[3.31,-.74]].map(([R,H])=>{let z=s(r,R,.93,H);return U(z,_,0,0,0,.14,.236),U(z,8758362,0,.119,0,.116,.02),U(z,y,0,-.065,0,.142,.023),U(o,15183720,R,.79,H,.204,.035),{cup:z,x:R,z:H}});I(o,g,-1.99,.55,4.27,3.82,1.18,1.03);for(let R=0;R<18;R++)D(o,m,-3.71+R*.2,.55,4.79,.156,.96,.04);I(o,16761212,-1.99,1.19,4.27,4.05,.2,1.22),D(o,b,-2,1.3,4.42,1.06,.025,.99),D(o,b,-2,.83,4.92,1.06,.96,.038);for(let R=0;R<3;R++)A(o,_,-2.19+R*.19,.96+R%2*.07,4.96,.066,.085,.03);A(o,_,-2,.75,4.96,.2,.14,.04);for(let R=0;R<3;R++)I(o,_,-3.36,1.39+R*.16,4.25,.72,.15,.52);for(let R of[-3.85,-.1])de(R,2.55,2.55);for(let R=0;R<80;R++){let H=(R%2?1:-1)*(4.99+T()*3.7),z=T()*16-9;if(S(o,u,[4688232,7316566,10009693][R%3],H,.06,z,.54,.38+T()*.41,.65),R%3===0)for(let te=0;te<4;te++)A(o,te%2?16773053:16293268,H+T()*.39,.62,z+T()*.3,.115)}for(let R=0;R<24;R++){let H=(R%2?1:-1)*(2.15+T()*5),z=7.74+T()*4.6;if(U(o,R%2?5742195:7911010,H,-.124,z,.18+T()*.27,.047),R%3===0)for(let te=0;te<6;te++)A(o,te%2?16760508:16751275,H+.11*Math.cos(te),-.044,z+.11*Math.sin(te),.075,.11,.078)}for(let R=0;R<3;R++){let H=-2.3+R*1.6;for(let z=0;z<3;z++)A(o,16755288,H+z*.15,.43,-6.45+.16*z,.095)}let Ge=Z1({T:Sd,env:o,world:r,shape:S,box:D,oval:A,cyl:U,soft:I,mesh:K,water:ae,group:s,wood:g,oak:m,ivory:_,navy:b,dark:f,mint:y,red:O});D(o,10078066,0,-.24,21.4,30,.46,20);for(let R of[-1,1]){for(let H=0;H<8;H++)Ne(R*(5.6+T()),12+H*1.8,2.3+T()*1.4,H%3!==1);for(let H=0;H<11;H++){let z=R*(1.55+H*.63);S(o,u,H%2?7706984:10065795,z,.04,11.56,.46,.32,.48)}de(R*1.5,12)}for(let R=0;R<7;R++)Ne(R*1.75-5,23+T(),2.35,R%2);for(let R of[-1,1])for(let H=0;H<7;H++)Ne(R*(5.55+.38*Math.sin(H)),26+H*1.85,2.6+.36*Math.cos(H),H%3===0);for(let R=0;R<8;R++)Ne(-6+R*1.68,39.7,2.2,R%2);q(o);let Ze=document.createElement("canvas");Ze.width=Ze.height=128;let He=Ze.getContext("2d"),le=He.createRadialGradient(64,64,4,64,64,64);le.addColorStop(0,"rgba(55,25,39,.50)"),le.addColorStop(.56,"rgba(65,30,28,.27)"),le.addColorStop(1,"rgba(55,16,14,0)"),He.fillStyle=le,He.fillRect(0,0,128,128);let be=new Li({map:new $p(Ze),transparent:!0,depthWrite:!1}),B=new As;for(let[R,H,z,te,M]of[[-2,.02,4.25,5.9,2.55],[2.9,.11,-.1,3.6,3.6],[-.65,.019,-5.44,9.8,7.45],[-3,.019,-.45,3.5,1.8],[-3,.018,1.9,4.3,1.3],[0,.017,-8.45,14,2.5]]){let P=S(r,B,be,R,H,z,te,M,1);P.rotation.x=-Math.PI/2,P.castShadow=!1}let x=Array.from({length:5},(R,H)=>{let z=s(r);A(z,_,0,0,0,.1,.035,.31),A(z,O,0,.023,.1,.096,.02,.105);for(let te of[-1,1])A(z,16680254,te*.068,0,-.33,.058,.024,.126).rotation.y=-te*.62;return z}),X=s(r);for(let R of[-2.6,1.2])U(X,g,R,.56,-2.68,.095,1.15);D(X,g,-.7,.83,-2.68,3.85,.125,.16);for(let R of[-2,-1.36,-.72,-.08,.56])D(X,b,R,.52,-2.68,.6,.72,.13);let Q=new Li({color:6306085,transparent:!0,opacity:.21,depthWrite:!1}),J=K(z1);function fe(R){let H=[11122117,16775930,16236672,16775405,16774364,4540774,16421938],z=H[R],te=s(r),M=s(te),P=s(M,0,1.22,.055),G=[15182640,15173269,9218891,7568056,11634880,9662627,b][R],W=S(te,B,be,0,.035,0,1.74,1.44,1);W.rotation.x=-Math.PI/2,W.castShadow=!1,A(M,G,0,.58,0,.52,.56,.45);let k=[],pe=[],Se=[];A(P,z,0,0,0,.72,.61,.62),A(P,16774885,0,-.092,.456,.43,.29,.19);for(let ue of[-1,1]){let Ee=R===4?6637380:R===3?ue<0?16027714:4407385:z;S(P,J,Ee,ue*.425,.44,0,ue,1,1),S(P,J,C,ue*.435,.455,.095,.62*ue,.68,.68),Se.push(A(P,E,ue*.277,.102,.568,.054,.072,.04)),A(P,C,ue*.4,-.018,.526,.104,.055,.032),k.push(A(te,z,ue*.21,.153,.085,.176,.153,.227)),pe.push(A(M,z,ue*.463,.63,.185,.154,.248,.158)),D(M,_,ue*.1,.785,.427,.091,.415,.055).rotation.z=-ue*.6}for(let ue of[-1,1]){R===4&&A(P,9069143,ue*.28,.132,.493,.216,.179,.09),R===3&&A(P,ue<0?15238978:4736339,ue*.36,.28,.36,.22,.208,.126);{for(let Fe=0;Fe<2;Fe++)A(P,8341817,ue*.51,-.09+Fe*.097,.463,.13,.013,.018).rotation.y=ue*.66;if([0,2,5,6].includes(R))for(let Fe=0;Fe<2;Fe++)A(P,R===6?13133350:7692661,ue*.62,.19+Fe*.097,.183,.094,.034,.143).rotation.y=-ue*.52}let Ee=Se[ue===1?1:0];A(Ee,16777198,-.23,.33,.87,.28,.23,.22),A(M,_,ue*.18,.435,.407,.046)}if(A(M,R===6?12931121:15114346,0,.505,0,.54,.068,.479),R===0&&(A(P,b,0,.56,0,.431,.143,.425),A(P,4610681,0,.493,.37,.363,.049,.23),A(P,16761929,0,.592,.417,.066),D(M,11880754,0,.505,.478,.31,.218,.056)),R===1)for(let ue of[-1,1])A(P,15688589,.36+.1*ue,.48,.35,.14,.1,.089).rotation.z=ue*.5;if(R===3&&(A(P,4553879,0,.595,0,.37,.15,.35),A(P,b,0,.76,0,.05)),R===4)for(let ue=0;ue<5;ue++)A(P,15894701,.34+.11*Math.cos(ue*1.257),.46+.11*Math.sin(ue*1.257),.35,.082);if(R===5){for(let ue of[-1,1])S(P,new T0(.15,.019,6,20),16766852,ue*.263,.097,.625,1,1,1);D(P,16766852,0,.104,.638,.22,.026,.025)}{let ue=s(M,-.19,.37,-.27);for(let Ee=0;Ee<10;Ee++)A(ue,R===6&&Ee%4<2?11819049:Ee===9?_:z,-Math.sin(Ee*.31)*.43,Ee*.072,-.17-Ee*.06,.152);M.userData.tail=ue}A(P,E,0,.018,.646,.069,.045,.038);for(let ue of[-1,1])S(P,new T0(.058,.014,6,10,Math.PI),E,ue*.057,-.046,.649,1,1,1).rotation.z=Math.PI;if(R===6){for(let ue=-1;ue<=1;ue++)A(P,12409381,ue*.2,.395,.417,.057,.18,.077).rotation.x=-.58;A(P,b,0,.374,0,.61,.11,.535);for(let ue of[-1,1])A(P,b,-.56,.475,ue*.09,.17,.083,.145).rotation.z=ue*.55}return R===2&&(A(P,16757795,0,.69,0,.224),A(P,y,.126,.9,0,.135,.048,.07)),{root:te,head:P,feet:k,arms:pe,torso:M,eyes:Se,shadow:W}}let he=fe(6);he.root.position.set(-2,.47,3.25),he.root.scale.setScalar(1.22);let ve=[0,1,2,3,4,5].map(fe),L=new jh(.96,1,42),w=[],Z=[],re=[];for(let R=0;R<7;R++){let H=S(r,L,new Li({color:14942202,transparent:!0}),-2.6+R%4*1.16,.42,-6.2+Math.floor(R/4)*1.5,1,1,1);H.rotation.x=-Math.PI/2,H.castShadow=!1,w.push(H)}for(let R=0;R<16;R++){let H=A(r,new Li({color:16777215,transparent:!0,depthWrite:!1}),0,0,0,.3);H.castShadow=!1,Z.push(H)}for(let R=0;R<46;R++){let H=A(r,16756162,0,0,0,.077,.026,.045);H.castShadow=!1,re.push(H)}let se=[];for(let R=0;R<12;R++){let H=s(r);switch(R){case 0:U(H,g,0,.034,0,.23,.075),A(H,16168242,0,.145,0,.19,.146,.19),U(H,f,0,.278,0,.053,.07);break;case 1:for(let z of[-1,1])for(let te of[-1,1])D(H,f,z*.47,.39,te*.24,.075,.8,.075);for(let z of[.12,.68])D(H,m,0,z,0,1.14,.096,.62);for(let z=0;z<2;z++){I(H,z?11094582:5732469,0,.38+z*.59,0,.87,.37,.46);for(let te of[-1,1])D(H,15117920,te*.277,.38+z*.59,0,.08,.383,.476);I(H,f,0,.62+z*.59,0,.32,.13,.09)}break;case 2:for(let z of[.09,1.29])I(H,f,0,z,0,.6,.15,.6);I(H,16760933,0,.68,0,.47,1.09,.47);for(let z of[-1,1])for(let te of[-1,1])D(H,g,.226*z,.66,.226*te,.048,1.24,.048);for(let z of[.36,1])D(H,g,0,z,0,.505,.044,.505);break;case 3:D(H,m,0,.57,0,2.78,.077,.07);for(let z=-2;z<=2;z++){I(H,b,z*.516,0,0,.484,1.06,.077);for(let te of[-.43,.44])D(H,_,z*.516,te,.042,.476,.027,.02);for(let te=0;te<5;te++)A(H,z%2?C:_,z*.516+.08*Math.sin(te*1.256),.08*Math.cos(te*1.256),.05,.055,.062,.021)}break;case 4:for(let z of[-1,1])U(H,7504705,z*.21,.65,0,.089,1.4);U(H,10005325,0,1.26,.29,.148,1.06).rotation.x=1.78,U(H,4561818,0,.67,.89,.076,1.03);break;case 5:S(H,K(bd),14917978,0,0,0,1.24,1.24,1.24);for(let z of[.14,.5])U(H,f,0,z,0,.358+z*.15,.04);I(H,_,0,.63,0,.46,.145,.79);break;case 6:S(H,K(yd),9800312,0,0,0,1,1,1),D(H,16763748,0,1.115,0,.44,.45,.44),S(H,K(Md),6446426,0,1.34,0,1,1,1);break;case 7:for(let z=0;z<15;z++)U(H,10396503,z*.183-1.26,.53,0,.092,1.15+.16*Math.cos(z));for(let z of[.25,.82])D(H,g,0,z,.12,2.82,.089,.08);break;case 8:for(let z of[-1,0,1])I(H,z===0?15835244:y,0,.18+z*.097,0,.74,.124,.76).rotation.y=z*.14;break;case 9:for(let z of[.07,.61,1.14])D(H,g,0,z,0,1.31,.088,.55);for(let z of[-.582,.582])D(H,m,z,.58,0,.095,1.18,.52);for(let z of[-.35,0,.35])U(H,z===0?y:_,z,.846,0,.143,.358),U(H,f,z,1.04,0,.15,.053),I(H,13076046,z,.35,0,.33,.405,.5),A(H,16764259,z,.35,.267,.038);break;case 10:S(H,K(xd),b,0,0,0,1.22,1.8,1.22);for(let z=-2;z<=2;z++){U(H,y,z*.09,.94,0,.025,.85).rotation.z=-z*.24;for(let te=0;te<5;te++)A(H,z%2?_:C,z*.28+Math.sin(1.26*te)*.111,1.26-.046*z*z+.099*Math.cos(1.26*te),z%2*.12,.098)}break;case 11:for(let z=-1;z<=1;z++){let te=s(H,z*.6,0,0);te.rotation.y=z*.38,D(te,g,0,.77,0,.63,1.54,.085),D(te,_,0,.77,.047,.545,1.44,.02);for(let M=0;M<5;M++)A(te,15305083,.11*Math.sin(M*1.257),.87+.115*Math.cos(M*1.257),.064,.071,.083,.023)}}q(H),H.position.set([-.64,-3.32,-4.34,-2.89,.34,3.35,-3.38,2.21,1.58,4.25,4.26,1.16][R],[1.311,.03,.03,1.69,.03,.03,.03,.03,.12,.12,.12,.12][R],[4.29,5.65,4.68,2.19,-7.88,-3.23,-6.88,-7.9,1.48,1.12,-1.55,-1.23][R]),[9,11].includes(R)&&(H.rotation.y=R===9?-1.57:1.57),se.push(H)}let ie=s(r),Te=s(r),_e=s(r),Le=K(Y1),[We,xe,Ce,Xe]=Array.from({length:4},()=>s(r));se.push(We,xe,Ce,Xe);for(let R=0;R<16;R++){let H=-4.8+R*.58;S(ie,u,R%2?15652270:14925463,.42*Math.sin(R*.5),.034,H,.61,.083,.38).rotation.y=T()*.6}for(let R of[-1,1]){for(let z=0;z<=8;z++){let te=z-4;U(ie,g,4.15*R,.38,te,.084,.8),U(ie,_,4.15*R,.8,te,.087,.05);for(let M of[.24,.63])D(ie,m,4.15*R,M,te,.1,.1,1);for(let M=0;M<4;M++)A(ie,6460743,R*(3.99-T()*.42),.16,te+T()*.39,.26,.22,.22)}let H=1.54*R;for(let[z,te,M]of[[.12,.34,.24],[.49,.15,.56],[.81,.34,.13],[1.1,.23,.47]])U(We,z===1.1?16764773:7500653,H,z,-3,te,M);for(let z of[-1,1])for(let te of[-1,1])D(We,b,H+.18*z,1.1,-3+.18*te,.055,.46,.055);S(We,Le,b,H,1.32,-3,.32,.32,.32),A(We,14330957,H,1.68,-3,.09);for(let z=0;z<4;z++){let te=-1.86+z*.95;I(Te,g,2.35*R,.17,te,2,.32,.98),I(Te,8432969,2.35*R,.33,te,1.9,.17,.9);for(let M=0;M<7;M++){let P=2.35*R+(M%4-1.5)*.43,G=te+(M<4?-.21:.2),W=.48+T()*.2;A(Te,y,P,W-.14,G,.23,.18,.2);for(let k=0;k<5;k++)A(Te,[16743313,16761810,16773099,15964241][(z+(R>0?1:0))%4],P+.11*Math.cos(k*1.257),W,G+.11*Math.sin(k*1.257),.097,.078,.097);A(Te,16764490,P,W+.055,G,.07)}}for(let z of[-2.4,1.6])for(let te of[1.25,3.36])U(_e,g,R*te,.43,z,.09,.86);for(let z of[-2.4,1.6])I(_e,m,2.3*R,.57,z,2.43,.24,.09);for(let z of[1.25,3.36])D(_e,m,R*z,.6,-.4,.1,.08,4);I(_e,13345908,R*2.33,.03,-.4,2,.08,3.92);for(let z=0;z<6;z++)I(_e,z%2?g:m,R*2.31,.15+.19*Math.floor(z/3),-.5+z%3*.34,1.54,.18,.31);U(Ce,O,1.08*R,1.3,-1.52,.114,2.6),U(Ce,b,1.08*R,.21,-1.52,.155,.42),S(Ce,ee,16737097,.79*R,1.52,-1.52,.73,.8,.73),U(Ce,f,.79*R,2.02,-1.52,.04,.25);for(let z of[2.6,3.2])D(xe,g,-2.27+R*.93,.32,z,.15,.6,.17);for(let z of[-.76,.76])U(Xe,O,2.23+R*.76,1.45,3+z,.094,2.38)}for(let R=0;R<5;R++)I(xe,m,-2.27,.63,2.48+R*.2,2.44,.15,.19);I(xe,O,-2.7,.75,2.92,.92,.16,.74),U(xe,_,-1.6,.82,3,.14,.23),U(xe,y,-1.6,.94,3,.113,.02);for(let R of[2.14,2.58])I(Ce,O,0,R,-1.52,3.1,.19,.25);I(Ce,b,0,2.75,-1.52,3.34,.18,.42);for(let R=0;R<24;R++)A(Ce,R%3?C:15296650,-1.45+R*.123,2.74+T()*.22,-1.34,.16);U(Xe,g,2.23,.2,3,1.31,.38),U(Xe,m,2.23,.42,3,1.35,.1),S(Xe,Le,O,2.23,2.42,3,1.17,1,1.17),S(Xe,Le,b,2.23,2.53,3,1.19,1,1.19);let qe=[[.1,3.49],[.25,3.37],[.62,3.06],[1.06,2.83],[1.47,2.72],[1.76,2.69]];for(let R=0;R<8;R++){let H=R*Math.PI/4,z=Math.cos(H),te=Math.sin(H);for(let M=1;M<qe.length;M++){let[P,G]=qe[M-1],[W,k]=qe[M];U(Xe,5529211,2.23+z*(P+W)/2,(G+k)/2+.015,3+te*(P+W)/2,.044,Math.hypot(W-P,k-G)+.025).quaternion.setFromUnitVectors(new N(0,1,0),new N(z*(W-P),k-G,te*(W-P)).normalize())}A(Xe,13212243,2.23+z*1.75,2.7,3+te*1.75,.063),R%2&&(S(Xe,ee,16744529,2.23+z*1.44,1.91,3+te*1.44,.67,.77,.67),U(Xe,f,2.23+z*1.44,2.42,3+te*1.44,.035,.24))}U(Xe,14064443,2.23,3.48,3,.2,.11),A(Xe,16762198,2.23,3.61,3,.144,.2,.144);for(let R of[ie,Te,_e,We,xe,Ce,Xe])q(R),R.position.z=16.5;let Ie=G1({world:r,group:s,batch:q,mesh:K,shape:S,soft:I,box:D,cyl:U,oval:A,tree:Ne,lantern:ee,pet:fe,pose:Ti,props:se}),Ke=ve[4];Ke.root.position.set(-.38,.04,16.98);let Qe=0,mt=0,Y=-5;r.add(n.target);let ge,ne=.28,ce=.28,Re=1,we=1,tt=0,_t=0,gt=null,ot=0;function wi(){let R=e.clientWidth,H=e.clientHeight;if(!R||!H)return;t.setSize(R,H,!1);let z=Math.max(5.83,9.2*R/H);Object.assign(a,{left:-z,right:z,top:z*H/R,bottom:-z*H/R}),a.updateProjectionMatrix()}new ResizeObserver(wi).observe(e);let _i=new d1,xr=new Map;function Yt(R,H){R.traverse(z=>{z.isMesh&&(z.userData.zone=H,j.push(z))})}Yt(Ie.closed,4),Yt(Ie.kitchen,4),Yt(_e,3),Yt(Te,3),Yt(oe,1),Yt(he.root,0),Yt(X,1),se.forEach((R,H)=>Yt(R,Math.floor(H/4)));let wn=[[-.95,1.45,-6.3],[3.12,2.85,-2.25],[-2.1,3.68,3.6],[2.86,.1,5.2]],Bs=R=>new N(...R).project(a);i.onpointerdown=R=>{gt=[R.clientX,R.clientY,ce],i.setPointerCapture(R.pointerId)},i.onpointermove=R=>{gt&&(ce=Math.max(-.42,Math.min(.42,gt[2]+(gt[0]-R.clientX)*.005)))},i.onpointercancel=()=>gt=null,i.onpointerup=R=>{if(gt&&Math.hypot(R.clientX-gt[0],R.clientY-gt[1])<9){ot=tt;let H=i.getBoundingClientRect();_i.setFromCamera(new me(2*(R.clientX-H.left)/H.width-1,1-2*(R.clientY-H.top)/H.height),a);for(let z of _i.intersectObjects(j,!1)){let te=z.object;if(!te.parent.visible||!te.visible)continue;let M=te.userData.zone??te.userData.zones?.[z.instanceId];if(M>=0){e.querySelector('[data-key="upgrade:'+M+'"]')?.click();break}}}gt=null};let ks=q1();function Ti(R,H,z=0,te=H*6.5,M=0){let P=1-z;R.torso.userData.tail&&(R.torso.userData.tail.visible=M<.5,R.torso.userData.tail.rotation.y=.49*Math.sin(H*1.46)),R.head.rotation.x=-.48+Math.sin(H*1.53)*.045,R.head.rotation.z=.049*Math.sin(H*1.15),R.head.rotation.y=P*.15*Math.sin(H*.75),R.torso.position.y=z*Math.abs(Math.sin(te))*.074+P*Math.sin(H*2)*.021-.135*M,R.eyes.forEach(G=>G.scale.y=H%4.27<.14?.009:.072),R.feet.forEach((G,W)=>{let k=te+W*Math.PI;G.position.y=.16+z*Math.max(0,Math.sin(k))*.135,G.position.z=.085+z*Math.cos(k)*.17+.18*M,R.arms[W].rotation.x=z*Math.sin(k)*.55-.36*M})}function Ra(R,H,{cup:z,x:te,z:M}){let P=H%12.8,G=Ir(P/.84)*Ir((3.6-P)/.83),W=Ir(P/.52)*Ir((3.6-P)/.52),k=R.root.rotation.y;z.position.set(te+(R.root.position.x+.71*Math.sin(k)-te)*W,.93+.25*G+.075*Math.sin(Math.PI*W),M+(R.root.position.z+.71*Math.cos(k)-M)*W),z.rotation.x=.21*G*Math.cos(k),z.rotation.z=-.21*G*Math.sin(k),R.arms.forEach((pe,Se)=>{let ue=Se?1:-1;pe.position.set(ue*(.463-.22*W),.63+.26*G,.185+.39*W),pe.rotation.x-=G*.68}),R.head.rotation.x+=.16*G,G>.94&&R.eyes.forEach(pe=>pe.scale.y=.012)}function La(R){let[H,z,te,M,P,G]=ve,W=ks(R,ge.area);if(H.root.position.set(W.x,W.height,W.z),H.root.rotation.y=W.yaw,Ti(H,R,W.move,W.footfall,W.sit),Ra(H,W.stop==="tea"&&W.rest>2&&W.rest<30?W.rest-2:0,ye[0]),W.stop==="desk"){let k=Math.sin(Math.PI*Math.min(1,W.rest/3.5));H.head.rotation.x+=k*.32,H.arms[1].rotation.x=-k*(1.13+.23*Math.sin(R*5))}W.stop==="bridge"&&(H.head.rotation.x-=.25+.14*Math.sin(R*1.36));for(let[k,pe,Se,ue,Ee]of[[z,.54,-4.94,-.12,R+1.8],[te,-1.91,-5.42,.66,R+4.1]])k.root.visible=ge.area>=1,k.root.visible&&(k.shadow.visible=!1,k.root.position.set(pe,-.57+.038*Math.sin(Ee*1.37),Se),k.root.rotation.y=ue+.16*Math.sin(Ee*.49),Ti(k,Ee),Ee%13<3.2&&k.eyes.forEach(Fe=>Fe.scale.y=.011));M.root.visible=ge.area>=2,M.root.visible||Ra(M,0,ye[1]),M.root.visible&&(M.root.position.set(2.88,.31,-1.51),M.root.rotation.y=.07+.1*Math.sin(R*.44),Ti(M,R+1.18,0,0,1),Ra(M,R+1.24,ye[1])),P.root.visible=ge.area>=3,P.root.visible&&(Ti(P,R+2.8),P.root.rotation.y=-.89+.48*Math.sin(R*.41),P.head.rotation.x-=.27*Math.max(0,Math.sin(R*.74))),G.root.visible=ge.area>=3&&ge.decor[3]>=2,G.root.visible&&(G.root.position.set(-2.7,.84,19.48),G.root.rotation.y=.42+.12*Math.sin(R*.5),Ti(G,R+3,0,0,1),R%16>6&&(G.eyes.forEach(k=>k.scale.y=.01),G.head.rotation.z+=.17))}function zs(R){if(e.hidden||!ge||document.hidden||R-_t<32)return;tt+=Math.min(.08,(R-_t)/1e3),_t=R;let H=tt;Ge(H);for(let[M,P]of xr){let G=Math.min(1,(H-P)/.55);M.scale.setScalar(1+2.7*Math.pow(G-1,3)+1.7*Math.pow(G-1,2)),G===1&&xr.delete(M)}ne+=(ce-ne)*.13,we+=(Re-we)*.15,a.zoom=we,a.updateProjectionMatrix(),Qe+=(mt-Qe)*.15,n.position.z=5+Qe,n.target.position.z=Qe,a.position.set(Math.sin(ne)*16,22,Math.cos(ne)*16+.4+Qe),a.lookAt(0,0,.4+Qe),a.updateMatrixWorld(),Ti(he,H),he.root.rotation.y=.48+Math.sin(H)*.25,he.arms[1].rotation.x=-.34-Math.max(0,Math.sin(H*.53))**6*(.93+.43*Math.sin(6*H)),he.root.position.y=.55+Math.max(0,1-(H-ot)*2)*.38*Math.abs(Math.sin((H-ot)*8));let z=Math.max(0,1-(H-Y)/1.15),te=z*Math.abs(Math.sin((H-Y)*7));he.root.position.y+=te*.64,he.head.rotation.z+=.12*Math.sin(H*1.6)+te*.3,he.arms[0].rotation.x=-.3-z*1.8,z>.22&&he.eyes.forEach(M=>M.scale.y=.012),Ke.root.position.y=.04+te*.52,La(H),Ie.frame(H,ge),x.forEach((M,P)=>{let G=H*.34+P*1.27;M.position.set(4.5*Math.sin(G),-.117,8.89+Math.cos(G)*1.22),M.rotation.y=Math.atan2(4.5*Math.cos(G),-1.22*Math.sin(G))+Math.sin(9*H+P)*.12}),w.forEach((M,P)=>{let G=(H*.46+P*.38)%1;M.scale.setScalar(.14+.79*G),M.material.opacity=(1-G)*.78}),Z.forEach((M,P)=>{let G=(H*.33+P*.38)%1;M.position.set(-3+P%5+.44*Math.sin(P+G*4),.51+G*2,-6.37+P%3),M.scale.set(.23+G*.55,.11+.35*G,.32),M.material.opacity=.073*Math.sin(G*Math.PI)}),re.forEach((M,P)=>{M.position.set(-7+14*((P*.618+H*.017)%1),9-(H*.66+P*2.1)%9,Qe-10+P%21+Math.sin(P+H)),M.rotation.set(H+P,H*2+P,P)}),e.querySelectorAll(".pin").forEach((M,P)=>{let G=Bs(wn[P]);M.style.left=Math.round(e.clientWidth*Math.max(.16,Math.min(.84,(1+G.x)*.5)))+"px",M.style.top=Math.round(e.clientHeight*Math.max(.15,(1-G.y)*.5))+"px"}),t.render(r,a)}return t.setAnimationLoop(zs),{cheer(){Y=tt},update(R,H){let z=H===4?30.6:H?16.1:0;mt!==z&&(Re=1,ce=H===4?.12:.28),mt=z,Ie.closed.visible=R.area<4,Ie.kitchen.visible=!Ie.closed.visible,ge?.area===3&&R.area===4&&xr.set(Ie.kitchen,tt),_e.visible=R.area<3,Te.visible=!_e.visible,ge?.area===2&&R.area===3&&xr.set(Te,tt),ge&&ge.done===R.done&&R.coins<ge.coins&&R.decor.forEach((te,M)=>{te===ge.decor[M]+1&&xr.set(se[M*4+te-1],tt)}),ge=R,X.visible=!R.area,ae.color.set([4442563,16752300,16240226][R.soup]),se.forEach((te,M)=>te.visible=R.decor[Math.floor(M/4)]>M%4),wi()},rotate(){ce=ce>.1?-.36:ce<-.1?0:.36},zoom(){Re=Re===1?1.36:1}}}function g1(e){let t=[...Object.values(e.lines),e.garden,...e.kitchen],i=Object.keys(e.guests),r=[0,8,16,24,72,88,96],a=[32,33,34,35,80,84,85],n=[];t.forEach((x,X)=>{n[a[X]]=x.name,x.items.forEach((Q,J)=>n[r[X]+J]=Q)});let s=x=>r.indexOf(x-x%8),o=x=>a[s(x)],l=x=>a.includes(x),h=(x,X)=>x.ranks?.[X]??1,c=(x,X)=>l(x.cells[X])?x.machineLevels?.[X]??h(x,a.indexOf(x.cells[X])):0,u=(x,X,Q=h(x,X))=>Math.round(t[X].bonus*100)+5*(Q-1),d=[[0,2,0,"\u96E8\u5929\u7684\u90AE\u8DEF","\u521A\u9001\u5B8C\u5C71\u91CC\u7684\u4FE1\uFF0C\u60F3\u501F\u4E00\u53E0\u5E72\u6BDB\u5DFE\u3002",[2]],[1,4,1,"\u8336\u9999\u8BD5\u5473","\u65B0\u505A\u7684\u70B9\u5FC3\u5C11\u4E00\u5473\u8336\u9999\uFF0C\u80FD\u66FF\u6211\u5907\u597D\u8336\u5417\uFF1F",[18,9]],[2,6,2,"\u679C\u56ED\u5348\u4F11","\u6811\u4E0B\u7684\u5348\u9910\u60F3\u52A0\u4E00\u4EFD\u56E2\u5B50\u548C\u70ED\u8336\u3002",[27,19]],[4,8,3,"\u7A97\u8FB9\u6625\u8272","\u6211\u60F3\u7ED9\u6BCF\u4E2A\u623F\u95F4\u6DFB\u4E00\u675F\u65B0\u5F00\u7684\u6A31\u82B1\u3002",[76,3]],[3,10,4,"\u5199\u751F\u4FBF\u5F53","\u4ECA\u5929\u53BB\u6EAA\u8FB9\u753B\u753B\uFF0C\u60F3\u5E26\u4FBF\u5F53\u548C\u9C9C\u9C7C\u3002",[93,100]],[5,14,4,"\u6708\u4E0B\u8BFB\u4E66\u4F1A","\u5927\u5BB6\u7EA6\u5728\u9732\u53F0\u8BFB\u8BD7\uFF0C\u751C\u54C1\u548C\u8336\u5C31\u62DC\u6258\u4F60\u4E86\u3002",[30,21]]],p=x=>d.map(([X,Q,J,fe,he,ve],L)=>{let w=I(x)>=Q&&x.area>=J;return{who:X,lv:Q,area:J,title:fe,note:he,list:ve,open:w,claimed:!!(x.letters&1<<L),done:w&&je(x,{list:ve})}}),v=x=>({first:+(x.done>0),levels:I(x)-1,areas:x.area,decor:x.decor.reduce((X,Q)=>X+Math.floor(Q/2),0),chapters:2*Wr(x),letters:2*Wr({chapters:x.letters}),mastery:Math.max(0,Math.floor((x.xp-e.xp.at(-1))/300))}),g=x=>Object.values(v(x)).reduce((X,Q)=>X+Q,0),m=x=>Math.max(0,g(x)-(x.spentGifts??0)),f=540,y=(x,X)=>x.cells.reduce((Q,J,fe)=>Q+(X===J?2**(c(x,fe)-1):0),0),_=(x,X=1)=>a.filter(Q=>x.cells.includes(Q)&&y(x,Q)<=16-X);function b(x,X,Q){let J=_(x,X||1),fe=x.cells.slice(0,63).indexOf(-1);if(X===0){if(I(x)<6||!_(x).includes(a[Q]))return"\u6682\u4E0D\u53EF\u8865\u8D27";if(x.coins<f)return"\u94F6\u5E01\u4E0D\u8DB3"}else if(![1,2].includes(X)||m(x)<X)return"\u793C\u5305\u4E0D\u8DB3";if(fe<0)return"\u68CB\u76D8\u5DF2\u6EE1\uFF0C\u793C\u5305\u5DF2\u4FDD\u7559";if(!J.length)return"\u8BF7\u5148\u5408\u6210\u5DF2\u6709\u53D1\u5C04\u5668\u6216\u6269\u5EFA\u65B0\u533A\u57DF";if(!x.spentGifts&&X===2)return"\u8BF7\u5148\u6253\u5F00\u89C1\u9762\u793C";let he=X===0?a[Q]:J[oe(x,J.length)],ve=a.indexOf(he),L=16-y(x,he),w;if(!X)w=1,x.coins-=f;else if(!x.spentGifts)w=Math.min(c(x,x.cells.indexOf(he)),1+Math.floor(Math.log2(L)));else{let Z=oe(x,100);w=X===2?Z<40?2:3:Z<70?1:Z<95?2:3,w=Math.min(w,1+Math.floor(Math.log2(L)))}x.machineLevels??=x.cells.slice(0,63).map((Z,re)=>c(x,re)),x.cells[fe]=he,x.machineLevels[fe]=w,x.spentGifts=(x.spentGifts??0)+X,x.ranks??=a.map(()=>1),x.ranks[ve]=Math.max(h(x,ve),w)}let O=x=>x.area>=4?24:20,E=x=>"ABCD".indexOf(x[0])*8+Number(x[1])-1,C=[[1],[9],[3,8],[2,8],[10,0],[1,9]],V=[...C,[2,9],[1,1],[9,9],[2],[10],[0,2],[8,10],[1,8],[0,9]];function T(x,X,Q){let J=new Set(x.orders.map(ye)),fe=V.filter(he=>ye({list:he})!==Q&&!J.has(ye({list:he}))&&K({list:he})>=4);return{who:X,list:[...fe[oe(x,fe.length)]],cd:0}}let S=[57,59,61,62],D=e.energyCap;function A(){let x=Array(71).fill(-1);S.forEach((Q,J)=>x[Q]=J<2?32+J:-2);for(let[Q,J]of[[16,4],[17,3],[19,11],[23,3],[25,12],[26,11],[36,0],[38,8],[44,0],[46,8],[50,0],[52,8]])x[Q]=J;return{version:1,ranks:a.map(()=>1),gold:5,chapters:0,letters:0,rev:0,stamp:Date.now(),energy:D,partial:0,coins:0,xp:0,done:0,area:0,cells:x,orders:C.map((Q,J)=>({who:J,list:[...Q],cd:0})),decor:[0,0,0],love:Array(6).fill(0),seen:[0,3,4,8,11,12],free:!1,mute:!1,soup:0,left:0,hours:0,bank:0,elapsed:0,undo:null,seed:Math.floor(Math.random()*2**32)}}let U=x=>Number.isInteger(x)&&x>=0&&s(x)>=0,I=x=>e.xp.filter(X=>X<=x.xp).length;function j(x,X){let Q=I(x);x.xp+=X,x.gold+=I(x)-Q}let q=x=>[0,6,14,24,38][x.area]+2*Wr(x)+x.decor.reduce((X,Q)=>X+Q,0),K=x=>x.list.reduce((X,Q)=>X+2**(Q%8),0),ee=x=>x.list.some(X=>X%8>=6)?x.list.some(X=>X%8===7)?2:1:0,de=x=>K(x)<=6,Me=x=>e.coinBase+Math.min(K(x),32)*e.coinPerUnit+Math.max(0,K(x)-32)*2,Ne=(x,X)=>x.cells.filter(Q=>Q===X).length,je=(x,X)=>X.list.every((Q,J)=>Ne(x,Q)>X.list.slice(0,J).filter(fe=>Q===fe).length);function ae(x,X=Date.now()){let Q=Math.max(0,Math.floor((X-x.stamp)/1e3));if(Q){x.stamp+=Q*1e3,x.partial+=Q,x.energy=Math.min(D,x.energy+Math.floor(x.partial/e.secondsPerEnergy)),x.partial=x.energy===D?0:x.partial%e.secondsPerEnergy,x.left=Math.max(0,x.left-Q),x.left||(x.soup=0);for(let J of x.orders)J.cd=Math.max(0,J.cd-Q);if(q(x)&&x.hours<8){x.elapsed+=Q;let J=Math.min(8-x.hours,Math.floor(x.elapsed/3600));x.bank+=q(x)*J,x.hours+=J,x.elapsed=x.hours===8?0:x.elapsed%3600}}}function oe(x,X){return x.seed=Math.imul(1664525,x.seed)+1013904223>>>0,Math.floor(x.seed/4294967296*X)}let De=15;function Ue(x,X,Q){let J=i.map((Te,_e)=>_e),fe=J.map(Te=>x.orders.filter(_e=>_e.who===Te).length),he=Math.min(...fe),ve=J.filter(Te=>fe[Te]===he),L=Q>=0?x.orders[Q].who:ve[oe(x,ve.length)],w=e.maxTier[I(x)-1],Z=E(e.guests[i[L]].line+"1"),re=Z<8*(x.area+2)?Z:8*oe(x,2+x.area);if(X==="quick")return{who:L,list:[re+oe(x,3),8*oe(x,Math.min(4,2+x.area))+oe(x,2)],cd:0};if(X==="special"){let Te=a.filter(Le=>x.cells.includes(Le)),_e=r[a.indexOf(Te[oe(x,Te.length)])];return{who:L,list:[_e+6+(I(x)>=14?oe(x,2):0),8*oe(x,Math.min(4,2+x.area))+oe(x,3)],cd:0}}let se=re+w-1-oe(x,Math.min(3,w)),ie=x.area>=4&&oe(x,2)===0?r[5+oe(x,2)]+oe(x,Math.min(w,6)):x.area>=3&&oe(x,3)===0?72+oe(x,Math.min(5,w)):8*oe(x,2+Math.min(2,x.area))+oe(x,Math.min(3,w));return{who:L,list:[se,ie],cd:0}}let ye=x=>x.list.slice().sort((X,Q)=>X-Q).join(",");function Ge(x,X=-1,Q){if(!x.area||x.done<5){let L=X>=0?x.orders[X].who:i.findIndex((w,Z)=>!x.orders.some(re=>re.who===Z));return T(x,L<0?oe(x,i.length):L,Q)}let J=x.orders.filter((L,w)=>w!==X),fe=J.some(de)?X<0&&I(x)>=10&&!J.some(ee)&&oe(x,3)===0?"special":"standard":"quick",he=new Set(x.orders.map(ye));Q&&he.add(Q);let ve;for(let L=0;L<24;L++)if(ve=Ue(x,fe,X),!he.has(ye(ve)))return ve;for(let L of[0,1,8,9,2,10,3,11])if(ve.list[1]=L,!he.has(ye(ve)))return ve}function Ze(x){for(;x.orders.length<6;){let X=C.findIndex((Q,J)=>!x.done&&!x.orders.some(fe=>fe.who===J||ye(fe)===ye({list:Q})));x.orders.push(X>=0?{who:X,list:[...C[X]],cd:0}:Ge(x))}}function He(x,X){x.seen.includes(X)||x.seen.push(X)}let le=(x,X)=>Math.abs(x%7-X%7)+Math.abs(Math.floor(x/7)-Math.floor(X/7));function be(x,X,Q,J){let fe=x.cells[Q],he=x.cells[J],ve=x.orders[Q];switch(X){case"takeKey":return Sc(x,Q,J);case"chapter":return Rc(x,Q);case"letter":{let L=p(x)[Q];if(!L?.done||L.claimed)return"\u6765\u4FE1\u6682\u4E0D\u53EF\u4EA4\u4ED8";for(let w of L.list)x.cells[x.cells.indexOf(w)]=-1;x.letters=(x.letters||0)|1<<Q,x.love[L.who]+=3,x.gold+=2;break}case"redeem":{if(x.area!==4||_(x).length||!m(x))return"\u4ECD\u53EF\u5408\u6210\u53D1\u5C04\u5668\u6216\u6CA1\u6709\u591A\u4F59\u793C\u5305";x.spentGifts=(x.spentGifts||0)+1,x.gold++;break}case"stock":{let L=b(x,0,Q);if(L)return L;break}case"spawn":{if(!l(fe))return"\u8BF7\u9009\u62E9\u751F\u4EA7\u5668";let L=x.cells.slice(0,63).map((ie,Te)=>Te).filter(ie=>x.cells[ie]===-1).sort((ie,Te)=>le(Q,ie)-le(Q,Te));if(!L.length)return"\u68CB\u76D8\u5DF2\u6EE1\uFF0C\u5408\u6210\u4E00\u5BF9\u6216\u5B58\u5165\u4ED3\u5E93";if(!x.free&&!x.energy)return"\u4F53\u529B\u4E0D\u8DB3\uFF0C\u53EF\u5728\u8BBE\u7F6E\u5F00\u542F\u60A0\u95F2\u6A21\u5F0F";x.free||x.energy--;let w=a.indexOf(fe),Z=r[w],re=c(x,Q),se=oe(x,100)<u(x,w,re)?2:1;for(let ie of L.slice(0,se)){let Te=re>1?oe(x,100):100,_e=Z+(Te<Math.max(0,re-3)*4?2:Te<(re-1)*10?1:0);x.cells[ie]=_e,He(x,_e)}break}case"parcel":{let L=b(x,Q);if(L)return L;break}case"move":if(he===-2)return"\u8FD9\u4E2A\u4F4D\u7F6E\u5C1A\u672A\u89E3\u9501";if((l(fe)||l(he))&&(Q>=63||J>=63))return"\u53D1\u5C04\u5668\u8BF7\u7559\u5728\u68CB\u76D8\u4E0A";if(!(U(fe)||l(fe))||Q===J||!(he===-1||U(he)||l(he)))return"\u8BF7\u62D6\u5230\u5DF2\u5F00\u653E\u7684\u683C\u5B50";if(l(fe)||l(he))if(fe===he){let L=c(x,Q);if(L!==c(x,J))return"\u540C\u6B3E\u540C\u7EA7\u624D\u80FD\u5408\u6210";if(L>=5)return"\u53D1\u5C04\u5668\u5DF2\u6EE1\u7EA7";x.cells[Q]=-1,x.machineLevels[Q]=0,x.machineLevels[J]=L+1;let w=a.indexOf(fe);x.ranks[w]=Math.max(h(x,w),L+1)}else x.machineLevels&&([x.machineLevels[Q],x.machineLevels[J]]=[x.machineLevels[J],x.machineLevels[Q]]),[x.cells[Q],x.cells[J]]=[he,fe];else if(fe===he){if(fe%8===7)return"\u5DF2\u662F\u6700\u9AD8\u9636";x.cells[Q]=-1,x.cells[J]++,He(x,fe+1)}else[x.cells[Q],x.cells[J]]=[he,fe];break;case"store":{if(l(fe))return"\u53D1\u5C04\u5668\u8BF7\u7559\u5728\u68CB\u76D8\u4E0A";let L=x.cells.findIndex((w,Z)=>w===-1&&(Q<63?Z>=63:Z<63));return L<0?"\u6CA1\u6709\u7A7A\u4F4D\u4E86":be(x,"move",Q,L)}case"sell":if(!U(fe))return"\u8BF7\u9009\u62E9\u7269\u54C1";if(x.done<5&&x.cells.slice(0,63).includes(-1))return"\u6559\u5B66\u7ED3\u675F\u540E\u5F00\u653E\u51FA\u552E";x.undo={i:Q,a:fe,value:x.done<5?0:1},x.coins+=x.undo.value,x.cells[Q]=-1;return;case"undo":{let L=x.undo;if(!L||x.coins<L.value||x.cells[L.i]!==-1)return"\u65E0\u6CD5\u64A4\u9500";x.cells[L.i]=L.a,x.coins-=L.value;break}case"deliver":if(!ve||!je(x,ve))return"\u6750\u6599\u5C1A\u672A\u96C6\u9F50";for(let L of ve.list)x.cells[x.cells.indexOf(L)]=-1;x.love[ve.who]+=e.baths[x.soup].favorite===i[ve.who]?2:1,j(x,e.xpBase+K(ve)),x.coins+=Me(ve),x.done++,x.gold+=ee(ve),x.orders.splice(Q,1),x.orders.splice(Q,0,Ge(x,-1,ye(ve))),Ze(x);break;case"swap":case"paidSwap":{if(!ve||X==="swap"&&ve.cd)return"\u6682\u65F6\u4E0D\u80FD\u6362\u5355";let L=X==="paidSwap"&&ve.cd?De:0;if(x.coins<L)return"\u8FD8\u5DEE "+(L-x.coins)+" \u94F6\u5E01";x.orders[Q]={...Ge(x,Q),cd:L?ve.cd:300},x.coins-=L;return}case"energy":if(x.energy>=D||x.free)return"\u5F53\u524D\u4E0D\u9700\u8981\u8865\u5145\u4F53\u529B";if(x.gold<3)return"\u91D1\u5E01\u4E0D\u8DB3";x.gold-=3,x.energy=Math.min(D,x.energy+30),x.energy===D&&(x.partial=0);return;case"space":if(x.cells.length>=63+O(x))return"\u4ED3\u5E93\u5DF2\u6EE1\u7EA7";if(x.gold<6)return"\u91D1\u5E01\u4E0D\u8DB3";x.gold-=6,x.cells.push(-1,-1,-1,-1);return;case"build":{let L=e.areas[Q];if(!L||x.area+1!==Q||x.done<L.orders)return"\u8BF7\u5148\u5B8C\u6210\u524D\u7F6E\u59D4\u6258";if(!Hr(x,Q))return"\u5148\u548C\u5BA2\u4EBA\u4EA4\u8C08\uFF0C\u53D6\u5F97"+Wi[Q].item;if(x.coins<L.price)return"\u94F6\u5E01\u4E0D\u8DB3";if(Q>=3){let w=x.cells.slice(0,63).map((re,se)=>re===-1?se:-1).filter(re=>re>=0).reverse(),Z=Q===3?[80]:[84,85];if(w.length<Z.length)return Q===3?"\u8BF7\u5148\u5728\u68CB\u76D8\u817E\u51FA\u4E00\u683C\u653E\u82B1\u6D12":"\u8BF7\u5148\u817E\u51FA\u4E24\u683C\u653E\u6599\u7406\u53F0\u548C\u6D77\u9C9C\u7BB1";Z.forEach((re,se)=>{x.cells[w[se]]=re,x.machineLevels&&(x.machineLevels[w[se]]=1)}),Q===4&&x.cells.push(-1,-1,-1,-1),x.decor.push(0)}else x.cells[S[Q+1]]=33+Q,x.machineLevels&&(x.machineLevels[S[Q+1]]=1);x.area=Q,x.coins-=L.price,j(x,15*Q),Ze(x);break}case"buy":{if(Q>x.area||x.decor[Q]>=4||x.done<5)return"\u8BF7\u5148\u5B8C\u6210\u6559\u5B66\u5E76\u89E3\u9501\u533A\u57DF";let L=40<<x.decor[Q];if(x.coins<L)return"\u94F6\u5E01\u4E0D\u8DB3";x.coins-=L,x.decor[Q]++,j(x,5*x.decor[Q]);break}case"bath":{if(!x.area)return"\u8BF7\u5148\u4FEE\u590D\u6E29\u6CC9";if(Q){let L=x.cells.indexOf(E(e.baths[Q].item));if(L<0)return"\u7F3A\u5C11\u5165\u6D74\u6750\u6599";x.cells[L]=-1}x.soup=Q,x.left=Q?1800:0;break}case"claim":if(!x.bank)return"\u6BCF\u6EE1\u4E00\u5C0F\u65F6\u7ED3\u7B97\u4E00\u6B21";x.coins+=x.bank,x.bank=x.hours=0;return;case"free":case"mute":x[X]=!x[X];return;default:return"\u64CD\u4F5C\u65E0\u6548"}x.undo=null}function B(x){let X=(J,fe=Number.MAX_SAFE_INTEGER,he=0)=>Number.isSafeInteger(J)&&J>=he&&J<=fe,Q=(J,fe,he)=>Array.isArray(J)&&J.length===fe&&J.every(ve=>X(ve,he));return!!x&&Lc(x)&&wc(x)&&x.version===1&&x.stamp<=Date.now()+864e5&&X(x.rev,1e12)&&X(x.seed,4294967295)&&X(x.done,1e8)&&X(x.coins,1e12)&&X(x.xp,1e12)&&X(x.bank,560)&&X(x.gold??x.gems??5,1e9)&&["stamp","rev","coins","xp","done","bank","seed"].every(J=>X(x[J]))&&X(x.energy,D)&&X(x.area,4)&&x.done>=e.areas[x.area].orders&&X(x.partial,119)&&X(x.elapsed,3599)&&X(x.soup,2)&&X(x.left,1800)&&X(x.hours,8)&&Q(x.love,6)&&Q(x.decor,Math.max(3,x.area+1),4)&&Array.isArray(x.seen)&&x.seen.every(U)&&(x.ranks===void 0||Q(x.ranks,7,5)&&x.ranks.every(J=>J>=1))&&Array.isArray(x.cells)&&[71,75,79,83].includes(x.cells.length-(x.area>=4?4:0))&&(x.machineLevels===void 0?x.spentGifts===void 0&&a.every((J,fe)=>Ne(x,J)===+(x.area>=[0,0,1,2,3,4,4][fe])):Q(x.machineLevels,63,5)&&x.ranks!==void 0&&X(x.spentGifts,Math.max(g(x),+(x.done>0)+Math.floor(x.done/5)))&&x.machineLevels.every((J,fe)=>l(x.cells[fe])?J>=1:J===0)&&a.every((J,fe)=>x.area<[0,0,1,2,3,4,4][fe]?!Ne(x,J):y(x,J)<=16&&h(x,fe)===Math.max(...x.machineLevels.map((he,ve)=>x.cells[ve]===J?he:0))))&&x.cells.every((J,fe)=>fe===61&&x.area<1||fe===62&&x.area<2?J===-2:J===-1||X(J,31)||x.area>=3&&X(J,79,72)||x.area>=4&&X(J,103,88)||fe<63&&l(J))&&Array.isArray(x.orders)&&([1,3,6].includes(x.orders.length)||x.done===3&&!x.area&&!x.orders.length)&&x.orders.every(J=>J&&X(J.who,5)&&X(J.cd,300)&&Array.isArray(J.list)&&[1,2].includes(J.list.length)&&J.list.every(fe=>X(fe,Math.min(31,15+8*x.area))||x.area>=3&&X(fe,79,72)||x.area>=4&&X(fe,103,88)))&&(x.undo===null||X(x.undo.i,x.cells.length-1)&&U(x.undo.a)&&X(x.undo.value,1)&&x.cells[x.undo.i]===-1)&&typeof x.free=="boolean"&&typeof x.mute=="boolean"}return{letters:p,sources:v,stockPrice:f,premium:ee,quick:de,swapPrice:De,fill:Ze,starts:r,machines:a,rank:h,chance:u,levelAt:c,gifts:m,pool:_,family:s,capacity:O,lines:t,items:n,id:E,people:i,fresh:A,level:I,rate:q,reward:Me,count:Ne,ready:je,tick:ae,action:be,valid:B,isItem:U,base:S,producer:l,source:o}}var rc,ac,v1=e=>new Promise((t,i)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>i(e.error)});async function _1(e){ac=a=>{try{return e(a)}catch{return!1}};let t=indexedDB.open("chubby-inn-pwa",1);t.onupgradeneeded=()=>t.result.createObjectStore("slot"),rc=await v1(t);let i=await v1(rc.transaction("slot").objectStore("slot").getAll()),r=i.filter(ac).sort((a,n)=>n.rev-a.rev);if(i.length&&!r.length)throw Error("\u5B58\u6863\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u539F\u59CB\u6570\u636E\u5DF2\u4FDD\u7559");return r[0]}function nc(e){return new Promise((t,i)=>{let r=rc.transaction("slot","readwrite"),a=r.objectStore("slot"),n=a.getAll();n.onsuccess=()=>{if(n.result.some(s=>ac(s)&&s.rev>=e.rev))return r.abort();a.put(e,e.rev%2)},r.oncomplete=t,r.onabort=()=>i(Error("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u5173\u95ED\u5176\u4ED6\u6E38\u620F\u7A97\u53E3\u540E\u5237\u65B0"))})}var Gt=e=>document.querySelector(e),pt=e=>document.getElementById(e),Sn=pt("game"),Ct=pt("board"),Fr=[],F,$,Mt,Lt=!1,Ye="",Rt=-1,wt=0,xt=0,gi=null,Aa=!1,oc=!1,X0,vi="",x1,Os=e=>'<svg viewBox="0 0 24 24"><path d="'+e+'"/></svg>',T1=Os("M7 10V7a5 5 0 0 1 10 0v3 M5 10h14v11H5z M12 14v3"),hM=Os("M10 2h4l1 3 3 1 3 0 2 4-3 2v2l2 3-3 3-3-1-2 1-1 2H9l-1-3-2-1-3 0-2-4 2-2V9L2 7l3-3 3 1z M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0"),Ps=e=>Math.floor(e/60)+":"+String(e%60).padStart(2,"0"),ze=(e,t="")=>'<img draggable="false" class="'+t+'" alt="" src="'+Fr[e]+'">',Be=(e,t,i="",r=!1)=>'<button data-key="'+e+'" class="'+i+'" '+(r?"disabled":"")+">"+t+"</button>",Nt=(e,t,i="")=>Be(e,t,"btn wide "+i),Ii=(...e)=>'<div class="line">'+e.join("")+"</div>",E1="",sc="",Us=[],mi=e=>(E1=e,""),_n=0,Ds=-1,xn=(e,t=$.rank(F,e))=>ze(Rn(e,t),"machineIcon");async function y1(e,t,i){let r=await(await fetch("./"+e+".pack")).blob(),a=new DataView(await r.slice(0,t*4).arrayBuffer()),n=t*4;for(let s=0;s<t;s++){let o=n+a.getUint32(s*4,!0);if(o>r.size||o===n)throw Error("Incomplete icon pack");Fr[i+s]=URL.createObjectURL(r.slice(n,o,"image/webp")),n=o}}var bn=1,Ca=0,Ns=!1,Ot=0,_r="story",Si=0,A1=()=>[...Da(F),...$.letters(F)].some(e=>e.done&&!e.claimed);function C1(){if(Sn.classList.toggle("in-room",Lt),!Lt){pt("head").innerHTML=Be("toggle",Os("M12 5 5 12l7 7 M5 12h15"),"goHome")+Be("gifts",ze(87)+($.gifts(F)?"<b>"+$.gifts(F)+"</b>":""),"supply")+Be("wallet",ze(37)+(F.free?"\u60A0\u95F2":F.energy+"/100"),"counter")+Be("bag",ze(33)+"\u4ED3\u5E93","stash"),Gt(".supply").setAttribute("aria-label","\u8865\u7ED9\u793C "+$.gifts(F)+" \u5305"),Gt(".goHome").setAttribute("aria-label","\u8FD4\u56DE\u65C5\u9986");return}pt("head").innerHTML=Be("stats",mc+'<i style="--progress:'+($.level(F)===Mt.xp.length?100:(F.xp-Mt.xp[$.level(F)-1])/((Mt.xp[$.level(F)]??F.xp+1)-Mt.xp[$.level(F)-1])*100)+'%"></i><span>'+$.level(F)+"</span>","avatar")+Be("wallet",ze(36)+F.coins,"counter")+Be("wallet",ze(81)+F.gold,"counter gold")+Be("wallet",ze(37)+(F.free?"\u60A0\u95F2":F.energy+"/100"),"counter")+Be("settings",hM,"pill gear"),Gt(".avatar").classList.toggle("gift",A1()),Gt("#head .counter").setAttribute("aria-label","\u732B\u722A\u94F6\u5E01 "+F.coins),Gt("#head .gold").setAttribute("aria-label","\u732B\u722A\u91D1\u5E01 "+F.gold),Gt(".avatar").setAttribute("aria-label","\u5E97\u957F\u624B\u8D26"),Gt(".gear").setAttribute("aria-label","\u8BBE\u7F6E")}var Tt=pt("orders"),Gi=document.createElement("div");Gi.id="orderArrows";Gi.innerHTML=Be("backOrders","\u2039")+Be("moreOrders","\u203A");Gi.children[0].setAttribute("aria-label","\u4E0A\u4E00\u7EC4\u59D4\u6258");Gi.children[1].setAttribute("aria-label","\u4E0B\u4E00\u7EC4\u59D4\u6258");Tt.after(Gi);function cc(){if(!Tt.clientWidth)return;let e=Tt.scrollWidth-Tt.clientWidth;Gi.hidden=e<4||!Tt.classList.contains("queue"),Gi.children[0].hidden=Tt.scrollLeft<3,Gi.children[1].hidden=Tt.scrollLeft>e-3,Gi.style.height=Tt.clientHeight+"px";let t=Tt.getBoundingClientRect(),i=Array.from(Tt.querySelectorAll(".deliver.ok"),r=>r.getBoundingClientRect());Gi.children[0].classList.toggle("hasReady",i.some(r=>r.left<t.left-2)),Gi.children[1].classList.toggle("hasReady",i.some(r=>r.right>t.right+2))}Tt.onscroll=cc;new ResizeObserver(cc).observe(Tt);function cM(){let e=Tt.scrollLeft;Tt.classList.add("queue"),Tt.setAttribute("aria-label","\u732B\u54AA\u8BA2\u5355\uFF0C\u5DE6\u53F3\u6ED1\u52A8\u67E5\u770B\u66F4\u591A"),Tt.innerHTML=F.orders.map((t,i)=>{let r=$.ready(F,t),a=t.list.map((s,o)=>'<div class="need">'+ze(s)+($.count(F,s)>t.list.slice(0,o).filter(l=>l===s).length?"<b>\u2713</b>":"")+"</div>").join(""),n=$.premium(t)?'<i class="quality deluxe">'+ze(81)+"+"+$.premium(t)+"</i>":"";return'<div class="card'+(r?" readyOrder":"")+'" role="group" aria-label="'+$.people[t.who]+'\u7684\u59D4\u6258">'+Be("details:"+i,ze(40+t.who)+"<span>"+$.people[t.who].slice(2)+"</span>","guest")+n+Be("details:"+i,"\u21BB","refreshOrder")+Be("details:"+i,a,"needs")+Be((r?"deliver:":"details:")+i,(r?"\u4EA4\u4ED8 ":"")+ze(36)+"+"+$.reward(t),"deliver "+(r?"ok":""))+"</div>"}).join(""),Tt.scrollLeft=e,Tt.querySelectorAll(".needs").forEach((t,i)=>t.setAttribute("aria-label",F.orders[i].list.map(r=>$.items[r]).join("\u3001"))),Tt.querySelectorAll(".refreshOrder").forEach((t,i)=>t.setAttribute("aria-label","\u67E5\u770B\u5E76\u66F4\u6362\u7B2C"+(i+1)+"\u5355")),cc()}function uc(e=[]){for(let t=0;t<63;t++){let i=F.cells[t],r=Ct.children[t];if(r||(r=document.createElement("button"),r.dataset.cell=t,r.style.setProperty("--phase",-(t*37%97)/13+"s"),Ct.append(r)),r.className="cell"+(i===-1?" blank":"")+($.producer(i)?" gen":i===-2?" lock":"")+(Rt===t?" sel":Rt>=0&&F.cells[Rt]===i&&i%8!==7?" match":""),F.done<5&&F.orders.length&&!F.orders.some(a=>$.ready(F,a))){let a=F.orders[0].list.find((n,s,o)=>$.count(F,n)<=o.slice(0,s).filter(l=>l===n).length);i===32+Math.floor(a/8)&&!F.cells.slice(0,63).some(n=>n>=0&&n<a&&Math.floor(n/8)===i-32&&$.count(F,n)>=2)&&r.classList.add("guide")}if(e[t]!==i||$.producer(i)){if($.producer(i)){let a=$.machines.indexOf(i),n=$.levelAt(F,t);r.setAttribute("aria-description",Ua(a,n)+" \xB7 "+n+" \u7EA7\uFF0C\u62D6\u52A8\u6362\u4F4D\uFF0C\u540C\u6B3E\u540C\u7EA7\u5408\u6210\uFF0C\u957F\u6309\u67E5\u770B\u8BE6\u60C5")}else r.removeAttribute("aria-description");r.setAttribute("aria-label",i===-2?"\u5F85\u89E3\u9501":i===-1?"\u7A7A\u683C":($.producer(i)?"\u53D1\u5C04\u5668 \xB7 ":"")+$.items[i]),r.innerHTML=i===-2?T1+(t===61?"\u6E29\u6CC9":"\u5927\u5385"):i<0?"":($.producer(i)?xn($.machines.indexOf(i),$.levelAt(F,t)):ze(i))+($.producer(i)?ze(37,"bolt")+($.levelAt(F,t)>=1?'<b class="rank">'+$.levelAt(F,t)+"</b>":""):i%8?"<small>"+(i%8+1)+"</small>":""),i>=0&&e.length&&e[t]!==i&&r.classList.add("pop")}}}function Fs(){let e="";if(Rt>=0){let t=F.cells[Rt];e=ze(t)+'<div class="desc"><strong>'+$.items[t]+"\u3000"+(t%8+1)+"\u7EA7</strong><span>"+(t%8===7?"\u5DF2\u7ECF\u662F\u6700\u9AD8\u7B49\u7EA7":"\u5408\u6210\u540E\u83B7\u5F97"+$.items[t+1])+"</span></div>"+Be("store:"+Rt,"\u5165\u5E93")+(F.done>=5||!F.cells.slice(0,63).includes(-1)?Be("sell:"+Rt,F.done<5?"\u6E05\u7406":"\u5356 1 \u94F6"):"")}else if(F.undo)e="\u5DF2\u79FB\u51FA\u68CB\u76D8 "+Be("undo","\u64A4\u9500");else if(F.area<4&&F.done>=Mt.areas[F.area+1].orders&&Hr(F,F.area+1)&&F.coins>=Mt.areas[F.area+1].price){let t=F.area+1;e=Be("construct:"+t,ze(Wi[t].icon)+"\u6269\u5EFA"+Mt.areas[t].name+" \xB7 "+Mt.areas[t].price+" \u94F6\u5E01")}else if(F.orders.some(t=>$.ready(F,t)))e="\u5DE6\u53F3\u6ED1\u52A8\u9009\u8BA2\u5355 \xB7 \u70B9\u7EFF\u8272\u6309\u94AE\u4EA4\u4ED8";else if(!F.cells.slice(0,63).includes(-1))e="\u68CB\u76D8\u5DF2\u6EE1 "+Be("pairs","\u627E\u4E00\u5BF9")+Be("bag","\u6253\u5F00\u4ED3\u5E93");else if(F.done<5){let t=F.orders[0].list.find((r,a,n)=>$.count(F,r)<=n.slice(0,a).filter(s=>s===r).length),i=Math.floor(t/8);e=xn(i)+"\u70B9"+$.items[32+i]+"\uFF0C\u5236\u4F5C"+$.items[t];for(let r=t-1;r>=i*8;r--)if($.count(F,r)>=2){e=ze(r)+(F.cells.slice(0,63).filter(a=>a===r).length<2?"\u4ECE\u4ED3\u5E93\u53D6\u56DE"+$.items[r]:"\u62D6\u52A8\u4E24\u4EF6"+$.items[r]+"\u5408\u6210"+$.items[r+1]);break}}else e="\u70B9\u6309\u751F\u4EA7 \xB7 \u540C\u6B3E\u540C\u7EA7\u53D1\u5C04\u5668\u62D6\u52A8\u5408\u6210";pt("info").innerHTML=vi||e}for(let e of["pointerdown","touchend","keydown"])document.addEventListener(e,()=>{F&&rl(F.mute)},{passive:!0});function uM(){pt("nav").hidden=!Lt,pt("nav").innerHTML=Lt?Be("book",ze(38)+"<span>\u56FE\u9274</span>","side")+Be("bath",ze(65)+"<span>\u6362\u6C64</span>","side")+Be("toggle",vc,"startPlay"):""}var yn,W0=!1,Ft=!1;function j0(){Gt(".startPlay").setAttribute("aria-label","\u5F00\u59CB\u5408\u6210");let e=pt("outside");if(!yn&&!W0)try{yn=m1(e)}catch(d){console.error(d),W0=!0}let t=pt("mapUI");t||(t=document.createElement("div"),t.id="mapUI",e.append(t));let i=Ft||3,r=Mt.areas[i],a=F.area>=i,n=i===4?"\u5B8C\u6210 25 \u5355 \xB7 500 \u94F6\u5E01 \xB7 \u8D60 4 \u683C\u4ED3\u5E93":"\u4FEE\u597D\u5927\u5385 \xB7 \u5B8C\u6210 15 \u5355 \xB7 320 \u94F6\u5E01\u89E3\u9501\u82B1\u6D12",s=d=>{let p=Mt.areas[d],v=F.area>=d,g=F.decor[d]||0,m=v?40<<g:p.price,f=v?F.done>=5:F.done>=p.orders&&F.area+1===d,y=v?"\u5B8C\u6210 5 \u5355":F.done>=p.orders?"\u5148\u4FEE\u590D"+(F.area?"\u5927\u5385":"\u6E29\u6CC9"):F.done+" / "+p.orders+" \u5355",_=[[60,61,62,63],[64,65,66,67],[68,69,70,71],[66,68,70,82],[62,92,68,86]][d][Math.min(g,3)],b=f?g===4?"\u2713":"\u2191":T1,O=g===4?"\u6EE1\u7EA7":f?ze(36)+m+(v?'<i class="levels">'+[1,2,3,4].map(C=>C<=g?"<u></u>":"<s></s>").join("")+"</i>":""):y,E=g===4?"complete":f?F.coins>=m?"ready":"saving":"locked";return Be("upgrade:"+d,'<span class="innCloud"><i class="sample">'+(!v&&d===3?xn(4):ze(v?_:[60,65,68,80,86][d]))+"<em>"+b+'</em></i><span class="tag"><b>'+(!v||!f||g===4?p.name:p.decor[g+1])+"</b><span>"+O+"</span></span></span>",(d>=3?"plot":"pin")+" sticker "+E)},o=F.area>=3?"\u82B1\u827A\u5DF2\u5F00\u653E \xB7 "+F.decor[3]+"/4":F.area<2?"\u5148\u4FEE\u590D"+Mt.areas[F.area+1].name:F.done<r.orders?"\u59D4\u6258 "+F.done+" / "+r.orders:"\u6269\u5EFA\u9700 "+r.price+" \u94F6\u5E01",l=Ft?'<div class="route">'+r.decor.map((d,p)=>'<span class="'+(a&&F.decor[i]>=p?"finished":p===(a?F.decor[i]+1:0)?"current":"")+'"><i>'+(a&&F.decor[i]>=p?"\u2713":p+1)+"</i>"+d+"</span>").join("")+"</div>":"",h=Be("travel",Y0+ze(Ft?63:82)+"<span>"+(Ft?"\u8FD4\u56DE\u65C5\u9986":"\u6A31\u82B1\u5EAD\u9662")+"<small>"+(Ft?"\u56DE\u5230\u524D\u53F0":o)+"</small></span><b>\u203A</b>","trip"),c=!Ft&&F.area>=3?Be("kitchen",ze(86)+"<span>\u6599\u7406\u5E97<small>"+(F.area===4?"\u8425\u4E1A\u4E2D":F.done<25?F.done+"/25 \u5355":"500 \u94F6\u5E01")+"</small></span>","dinerLink"):"",u=[...t.querySelectorAll(".pin")].map(d=>[d.style.left,d.style.top]);if(t.innerHTML=(Ft?s(i):s(1)+s(2)+s(0)+Be("claim",'<span class="innCloud">'+gc+"<b>"+F.bank+"</b><small>+"+$.rate(F)+"/\u65F6</small></span>","pin bank"+(F.bank?" loaded":"")))+h+l+c+(W0?"":Be("angle",Os("M3 13a9 6 0 1 1 3 4m-3-8v5h5"),"angle")+Be("zoom",Os("M5 10V5h5m4 0h5v5m0 4v5h-5m-4 0H5v-5"),"zoom"))+(vi||Ft&&!a?'<div id="goal">'+(vi||n)+"</div>":""),t.querySelectorAll(".pin").forEach((d,p)=>{u[p]&&([d.style.left,d.style.top]=u[p])}),t.querySelectorAll(".sticker").forEach(d=>{let p=+d.dataset.key.split(":")[1],v=Mt.areas[p];d.setAttribute("aria-label",v.name+" "+(F.area>=p?"\u5DF2\u5347\u7EA7 "+F.decor[p]+" \u6B21 ":"")+d.textContent)}),W0){e.classList.add("flat");return}yn.update(F,Ft),Gt(".angle").setAttribute("aria-label","\u8F6C\u52A8\u89C6\u89D2"),Gt(".zoom").setAttribute("aria-label","\u7F29\u653E\u573A\u666F")}function Mn(e){C1(),uM(),pt("outside").hidden=!Lt,pt("work").hidden=Lt,Lt?j0():(cM(),uc(e),Fs()),er()}function M1(){let e=$.letters(F),t=e.findIndex(i=>i.done&&!i.claimed);return t>=0?t:Math.max(0,e.findIndex(i=>!i.claimed))}function dM(){let e=Da(F),t=e[Ot],i=$.letters(F),r=$.level(F),a=Mt.xp,n=r===a.length?100:100*(F.xp-a[r-1])/(a[r]-a[r-1]),s=_=>[_.silver&&ze(36)+_.silver,_.gold&&ze(81)+_.gold].filter(Boolean).join(""),o=`<div class="profile"><div class="portrait"></div><section>
 <b>\u5E97\u957F Lv.${r}</b><small>\u5DF2\u4EA4\u4ED8 ${F.done} \u5355</small>
 <div class="xp"><i style="width:${n}%"></i></div>
 ${r===a.length?"\u5DF2\u6EE1\u7EA7":"\u8FD8\u5DEE "+(a[r]-F.xp)+" \u7ECF\u9A8C "+ze(81)+" +1 "+ze(87)+" +1"}</section></div>`,l='<div class="seals">'+e.map((_,b)=>Be("stamp:"+b,ze(_.icon)+'<span aria-label="'+_.name+'">'+(_.claimed?"\u2713":b+1)+"</span>",(_.claimed?"sealed ":"")+(Ot===b&&_r==="story"?"chosen":"")+(_.done&&!_.claimed?" ready":""))).join("")+"<small>\u5370\u7AE0 "+Wr(F)+"/6<br>+"+2*Wr(F)+" \u94F6/\u65F6</small></div>",h=(_,b,O,E)=>Be(_,ze(b)+O,(_r===_?"active ":"")+(E.some(C=>C.done&&!C.claimed)?"ready":"")),c='<div class="journalTabs">'+h("story",38,"\u65C5\u9986\u7BC7\u7AE0",e)+h("today",61,"\u732B\u54AA\u6765\u4FE1",i)+"</div>",u=_r==="story",d=[[42,64,18],[68,21,32],[79,76,66],[86,93,97],[41,35,71],[61,38,78]][Ot],p=(_,b,O)=>Be(_,'<span aria-label="'+b+'"></span>',"turn",O),v=p("previousPage","\u4E0A\u4E00\u7AE0",Ot===0)+ze(t.icon)+"<div><small>\u7B2C "+(Ot+1)+" / "+e.length+" \u7AE0</small>"+t.name+"</div>"+p("nextPage","\u4E0B\u4E00\u7AE0",Ot===e.length-1),g=t.tasks.map((_,b)=>'<div class="mission">'+ze(d[b])+_.name+"<small>"+_.value+"/"+_.target+"</small>"+(_.done?"<strong>\u2713 \u5B8C\u6210</strong>":Be("goto:"+_.go,"\u524D\u5F80","candy"))+"</div>").join(""),m=Be("chapter:"+Ot,ze(87)+(t.claimed?"\u5DF2\u76D6\u7AE0 \xB7 \u6BCF\u5C0F\u65F6\u6536\u76CA +2 \u94F6\u5E01":(t.done?"\u9886\u53D6":"\u76D6\u7AE0")+" \xD72 "+s(t)),"prize",!t.done||t.claimed),f=i[Si],y=`<div class="pages">${p("letterPrev","\u4E0A\u4E00\u5C01",!Si)}${ze(40+f.who)}<div><small>${$.people[f.who]} \xB7 ${Si+1}/6</small>${f.title}</div>${p("letterNext","\u4E0B\u4E00\u5C01",Si===i.length-1)}</div>
 <div class="noteBody">${f.open?f.note:"\u5E97\u957F\u8FBE\u5230 "+f.lv+" \u7EA7\u5E76\u5F00\u653E"+Mt.areas[f.area].name+"\u540E\u6536\u5230\u8FD9\u5C01\u4FE1\u3002"}</div>
 <div class="requests">${f.list.map(_=>"<div>"+ze(_)+$.items[_]+($.count(F,_)?" \u2713":"")+"</div>").join("")}</div>
 <div class="letterPay">${ze(87)} \xD72\u3000${ze(81)} \xD72\u3000\u597D\u611F +3</div>
 ${Be(f.claimed?"close":f.done?"letter:"+Si:"goto:work",f.claimed?"\u5DF2\u56DE\u4FE1":f.open?f.done?"\u4EA4\u4ED8\u5E76\u56DE\u4FE1":"\u53BB\u5408\u6210":"\u5C1A\u672A\u89E3\u9501","prize",f.claimed||!f.open)}
 <small class="letterTip">\u6C38\u4E45\u4FDD\u7559\uFF0C\u4EA4\u4ED8\u4F1A\u6D88\u8017\u4E0A\u65B9\u7269\u54C1\u3002</small>`;return mi("\u5E97\u957F\u624B\u8D26")+`<div class="journal">
 ${o}${l}${c}<div class="paper">${u?'<div class="pages">'+v+"</div>"+g+m:y}</div>
 <div class="earn">${ze(34)}\u6BCF\u5C0F\u65F6 ${$.rate(F)} \u94F6\u5E01${Be("claim","\u9886\u53D6 "+F.bank+" \u94F6\u5E01","candy",!F.bank)}</div>
 ${Be("archive",ze(38)+"\u6625\u591C\u5BB4 \xB7 \u6545\u4E8B\u4E0E\u4FE1\u7269"+(Cn(F,F.area+1)?" \u25CF":""),"returnInn")}
 ${Be("map","\u524D\u5F80\u65C5\u9986","storyBack")}
 <details><summary>\u5370\u7AE0\u4E0E\u5347\u7EA7\u8BF4\u660E</summary>\u6BCF\u679A\u5370\u7AE0\u6BCF\u5C0F\u65F6\u591A\u8D5A 2 \u94F6\u5E01\u3002\u4EA4\u4ED8\u3001\u6269\u5EFA\u548C\u88C5\u4FEE\u53EF\u5F97\u7ECF\u9A8C\u300210 \u7EA7\u5F00\u653E\u4E03\u9636\u59D4\u6258\uFF0C14 \u7EA7\u5F00\u653E\u516B\u9636\u59D4\u6258\u3002</details></div>`}function er(){!Ye&&Cn(F,F.area+1)&&(bn=F.area+1,Ca=0,Ns=!1,Ye="tale"),pt("layer").classList.toggle("cutscene",Ye==="tale");for(let l of["head","outside","work","nav"])pt(l).inert=!!Ye;if(pt("layer").hidden=!Ye,!Ye){Us.length=0,sc="",Gt("article").replaceChildren();return}let e="",t=F.orders[xt];switch(Ye){case"archive":e=mi("\u6625\u591C\u5BB4 \xB7 \u6545\u4E8B\u518C")+'<div class="memories"><p>\u5916\u5A46\u7684\u65C5\u9986\u5DF2\u7ECF\u5B89\u9759\u4E86\u5341\u5E74\u3002\u548C\u8001\u670B\u53CB\u4EEC\u4E00\u8D77\uFF0C\u91CD\u65B0\u6446\u8D77\u90A3\u684C\u6625\u591C\u5BB4\u5427\u3002</p>'+Tc(F,Mt,ze,Be)+(F.area===4?"<p>\u706F\u4EAE\u4E86\uFF0C\u5927\u5BB6\u6324\u5728\u957F\u684C\u65C1\u3002\u80D6\u6A58\u521A\u7AEF\u4E0A\u300C"+(F.replies?.[3]===2?"\u591A\u4E00\u53CC\u7B77\u5B50":"\u56DE\u5BB6\u7684\u8DEF")+"\u300D\uFF0C\u516D\u53CC\u722A\u5B50\u5C31\u628A\u4ED6\u62C9\u5230\u7A7A\u5EA7\u4E0A\u3002\u539F\u6765\uFF0C\u8FD9\u662F\u7559\u7ED9\u4ED6\u7684\u4F4D\u5B50\u3002</p>":"")+"</div>"+Nt(Us.length?"menuBack":"stats","\u56DE\u5230\u624B\u8D26");break;case"tale":e=Ec(F,Mt,bn,Ca,ze,Be,$.people);break;case"wallet":{let l=F.cells.length-63,h=Math.min(30,100-F.energy);e=mi("\u732B\u722A\u94B1\u5305")+'<div class="balances"><b>'+ze(36)+F.coins+" \u94F6\u5E01</b><b>"+ze(81)+F.gold+" \u91D1\u5E01</b></div>"+Ii(ze(37)+"<div>\u8865\u5145\u4F53\u529B<small>"+(F.free?"\u60A0\u95F2\u6A21\u5F0F":F.energy+" / 100")+"</small></div>",Be("energy",h&&!F.free?"+"+h+" \u4F53\u529B \xB7 3 \u91D1\u5E01":"\u65E0\u9700\u8865\u5145","btn ok",!h||F.free))+Ii(ze(33)+"<div>\u4ED3\u5E93\u6269\u5BB9<small>\u5DF2\u5F00 "+l+"/"+$.capacity(F)+" \u683C</small></div>",Be("space",l<$.capacity(F)?"+4 \u683C \xB7 6 \u91D1\u5E01":"\u5DF2\u6EE1\u7EA7","btn ok",l>=$.capacity(F)))+Nt("restock",ze(36)+"\u5B9A\u5411\u8865\u8D27 \xB7 "+$.stockPrice+" \u94F6\u5E01")+"<p>\u4EA4\u4ED8\u8BA2\u5355\u548C\u65C5\u9986\u8425\u4E1A\u8D5A\u94F6\u5E01\uFF0C\u53EF\u88C5\u4FEE\u3001\u6269\u5EFA\u3001\u6362\u5355\u548C\u8865\u8D27\u3002\u5347\u7EA7\u3001\u76D6\u7AE0\u3001\u56DE\u4FE1\u53CA\u9AD8\u9636\u8BA2\u5355\u8D5A\u91D1\u5E01\uFF0C\u7528\u4E8E\u6269\u4ED3\u548C\u8865\u5145\u4F53\u529B\u3002</p>";break}case"settings":e=mi("\u65C5\u9986\u8BBE\u7F6E")+Ii("\u60A0\u95F2\u6A21\u5F0F",Be("free",F.free?"\u65E0\u9650\u4F53\u529B":"\u6B63\u5E38\u6D88\u8017","btn"))+Ii("<div>\u80CC\u666F\u97F3\u4E50<small>\u6C64\u6CC9\u5C0F\u8DF3\u6B65</small></div>",Be("music",Ei?"\u5DF2\u5F00\u542F":"\u5DF2\u5173\u95ED","btn"))+Ii('<input aria-label="\u97F3\u4E50\u97F3\u91CF" id="musicVol" type="range" min="0" max="100" value="'+Xi+'" '+(Ei?"":"disabled")+">",'<output id="musicValue">'+Xi+"%</output>")+Ii("\u64CD\u4F5C\u97F3\u6548",Be("mute",F.mute?"\u5DF2\u5173\u95ED":"\u5DF2\u5F00\u542F","btn"))+Ii('<input aria-label="\u97F3\u6548\u97F3\u91CF" id="vol" type="range" min="0" max="100" value="'+jr+'" '+(F.mute?"disabled":"")+">",Be("listen","\u5408\u6210\u8BD5\u542C","btn",F.mute),Be("ding","\u4EA4\u5355\u8BD5\u542C","btn",F.mute))+"<p>\u6BCF 2 \u5206\u949F\u6062\u590D 1 \u4F53\u529B\u3002"+(F.energy<100?'\u4E0B\u6B21\u6062\u590D <span id="timer">'+Ps(120-F.partial)+"</span>":"\u4F53\u529B\u5DF2\u6EE1")+"</p>"+Nt("export","\u5BFC\u51FA\u5B58\u6863")+Nt("import","\u4ECE\u6587\u4EF6\u6062\u590D\u8FDB\u5EA6")+'<p>\u8FDB\u5EA6\u53EA\u4FDD\u5B58\u5728\u8FD9\u4E2A\u6D4F\u89C8\u5668\u6216\u4E3B\u5C4F\u5E55\u5E94\u7528\u4E2D\uFF0C\u6E05\u7406\u6570\u636E\u524D\u8BF7\u5148\u5BFC\u51FA\u3002<br><span id="cache">'+(oc?"\u79BB\u7EBF\u8D44\u6E90\u5DF2\u5C31\u7EEA":"\u5C1A\u672A\u786E\u8BA4\u79BB\u7EBF\u7F13\u5B58")+"</span></p><p>iPhone \u4E0A\u7528 Safari \u5206\u4EAB \u2192 \u6DFB\u52A0\u5230\u4E3B\u5C4F\u5E55 \u2192 \u4F5C\u4E3A\u7F51\u9875 App \u6253\u5F00\u3002\u8BF7\u4ECE\u684C\u9762\u56FE\u6807\u8FDB\u5165\u540E\u518D\u5F00\u59CB\u957F\u671F\u6E38\u73A9\u3002</p>";break;case"stats":e=dM();break;case"details":e=mi($.people[t.who]+"\u7684\u59D4\u6258")+'<div class="commission">'+ze(40+t.who)+"<span>\u4EA4\u4ED8\u53EF\u5F97 "+ze(36)+$.reward(t)+" \u94F6\u5E01</span></div>"+t.list.map(l=>Ii(ze(l),$.items[l]+" \xB7 "+(l%8?$.items[l-1]+" \xD7 2":$.items[$.source(l)]+"\u4EA7\u51FA"))).join("")+"<p>\u53E6\u5F97 "+(Mt.xpBase+t.list.reduce((l,h)=>l+2**(h%8),0))+" \u7ECF\u9A8C"+($.premium(t)?" \xB7 "+$.premium(t)+" \u91D1\u5E01":"")+"</p>"+($.ready(F,t)?Nt("deliver:"+xt,"\u4EA4\u4ED8 \xB7 +"+$.reward(t)+" \u94F6\u5E01","ok"):Nt("close","\u7EE7\u7EED\u5236\u4F5C","ok"))+(t.cd?Nt("paidSwap:"+xt,"\u7ACB\u5373\u6362\u5355 \xB7 "+$.swapPrice+" \u94F6\u5E01")+'<p>\u8DDD\u4E0B\u6B21\u514D\u8D39\u6362\u5355 <b id="swapTimer">'+Ps(t.cd)+"</b> \xB7 \u5F53\u524D\u6709 "+F.coins+" \u94F6\u5E01</p>":Nt("swap:"+xt,"\u514D\u8D39\u6362\u5355")+"<p>\u6BCF\u5F20\u59D4\u6258\u6BCF 5 \u5206\u949F\u53EF\u514D\u8D39\u6362\u4E00\u6B21\u3002\u7B49\u5F85\u671F\u95F4\u53EF\u7528 "+$.swapPrice+" \u94F6\u5E01\u6362\u5355\u3002</p>");break;case"bath":e=mi("\u6E29\u6CC9\u914D\u65B9")+"<p>\u5F53\u524D\u4E3A"+Mt.baths[F.soup].name+" "+(F.left?Ps(F.left):"")+"\u3002\u7279\u6B8A\u6C64\u6301\u7EED 30 \u5206\u949F\uFF0C\u504F\u597D\u5BA2\u4EBA\u7684\u597D\u611F\u7FFB\u500D\u3002\u5207\u6362\u4F1A\u66FF\u6362\u65E7\u6C64\u5E76\u6D88\u8017\u4E00\u4EFD\u6750\u6599\u3002</p>"+Mt.baths.map((l,h)=>Ii(ze(l.item?$.id(l.item):65),l.name,Be("bath:"+h,l.item?"\u4F7F\u7528"+$.items[$.id(l.item)]+" \xB7 "+l.favorite:"\u514D\u8D39\u5207\u6362","btn"))).join("");break;case"bag":e=mi("\u968F\u8EAB\u4ED3\u5E93 \xB7 "+(F.cells.length-63)+" \u683C")+'<div class="grid">'+F.cells.slice(63).map((l,h)=>Be("store:"+(63+h),l<0?"\u7A7A\u4F4D":ze(l)+$.items[l],"",l<0)).join("")+"</div><p>\u70B9\u51FB\u53D6\u56DE\uFF0C\u59D4\u6258\u53EF\u76F4\u63A5\u4F7F\u7528\u4ED3\u5E93\u91CC\u7684\u7269\u54C1\u3002</p>"+Nt("wallet","\u6269\u5145\u4ED3\u5E93");break;case"restock":{let l=$.pool(F);e=mi("\u5B9A\u5411\u8865\u8D27")+'<div class="balances"><b>'+ze(36)+F.coins+" \u94F6\u5E01</b></div><p>\u6BCF\u6B21\u82B1 "+$.stockPrice+" \u94F6\u5E01\uFF0C\u9886\u53D6\u6307\u5B9A\u6B3E\u5F0F\u7684 1 \u7EA7\u53D1\u5C04\u5668\u3002\u62D6\u5230\u540C\u6B3E\u540C\u7EA7\u4E0A\u5408\u6210\u3002</p>"+($.level(F)<6?"<p>\u5E97\u957F\u8FBE\u5230 6 \u7EA7\u5F00\u653E\u3002</p>":l.length?'<div class="grid stock">'+l.map(h=>Be("stock:"+$.machines.indexOf(h),xn($.machines.indexOf(h),1)+$.items[h])).join("")+"</div>":"<p>\u5DF2\u5F00\u533A\u57DF\u7684\u53D1\u5C04\u5668\u5DF2\u5907\u9F50\u3002</p>");break}case"gifts":{let l=$.gifts(F),h=!F.spentGifts,c=$.pool(F),u=$.sources(F);e=mi("\u732B\u54AA\u8865\u7ED9\u793C")+'<div class="parcels">'+ze(87)+"<b>\u5F85\u5F00 "+l+" \u5305</b><p>"+(F.done?$.level(F)<Mt.xp.length?"\u518D\u5F97 "+(Mt.xp[$.level(F)]-F.xp)+" \u7ECF\u9A8C\uFF0C\u5347\u7EA7\u9001 1 \u5305":"\u6EE1\u7EA7\u540E\u6BCF 300 \u7ECF\u9A8C\u9001 1 \u5305":"\u9996\u5355\u9001\u89C1\u9762\u793C\uFF0C\u4FDD\u8BC1\u540C\u7EA7\u642D\u6863")+"</p><div>"+c.map(d=>xn($.machines.indexOf(d),1)).join("")+"</div>"+(c.length?"<p>\u968F\u673A\u62BD\u53D6\u4E0A\u65B9\u4E00\u79CD\u53D1\u5C04\u5668\uFF0C\u6BCF\u6B3E\u673A\u4F1A\u76F8\u540C\u3002<br>\u62D6\u52A8\u540C\u6B3E\u540C\u7EA7\u7684\u4E24\u53F0\uFF0C\u5408\u6210\u66F4\u9AD8\u4E00\u7EA7\u3002</p>":F.area===4?Nt("redeem","\u591A\u4F59\u793C\u5305\u6362 1 \u91D1\u5E01 \xB7 \u6301\u6709 "+F.gold,"ok",!l):"<p>\u5F53\u524D\u8865\u7ED9\u5DF2\u9F50\uFF0C\u5148\u5408\u6210\u6216\u6269\u5EFA\u65B0\u533A\u57DF\u5427\u3002</p>")+(h?Nt("parcel:1","\u89C1\u9762\u793C \xB7 \u83B7\u5F97\u4E00\u53F0\u540C\u7EA7\u642D\u6863","ok",!l||!c.length):Nt("parcel:1","\u6253\u5F00 1 \u5305 \xB7 \u83B7\u5F97 1 \u53F0","ok",!l||!c.length)+"<small>1 \u7EA7 70%\u30002 \u7EA7 25%\u30003 \u7EA7 5%</small>"+Nt("parcel:2","\u5408\u5E76 2 \u5305 \xB7 \u83B7\u5F97 1 \u53F0","hot",l<2||!$.pool(F,2).length)+"<small>2 \u7EA7 40%\u30003 \u7EA7 60%</small><p>\u63A5\u8FD1\u6EE1\u7EA7\u65F6\uFF0C\u8D85\u51FA\u6240\u9700\u7684\u7B49\u7EA7\u4F1A\u4E0B\u8C03\u3002\u5408\u5305\u53EA\u62BD\u8FD8\u80FD\u653E\u4E0B 2 \u7EA7\u7684\u6B3E\u5F0F\uFF0C\u51D1\u9F50 5 \u7EA7\u540E\u6682\u505C\u6389\u843D\u3002</p>")+'<div class="giftLinks">'+Be("letters","\u732B\u54AA\u6765\u4FE1","btn")+Be("restock","\u5B9A\u5411\u8865\u8D27","btn")+"</div><details><summary>\u793C\u5305\u6765\u6E90 \xB7 \u7D2F\u8BA1 "+Object.values(u).reduce((d,p)=>d+p,0)+" \u5305</summary><p>\u9996\u5355\u3001\u6BCF\u6B21\u5347\u7EA7\u548C\u6269\u5EFA\u5404 1 \u5305\u3002\u6BCF\u5904\u8BBE\u65BD\u88C5\u4FEE 2\u30014 \u6B21\u5404 1 \u5305\u3002\u6BCF\u6B21\u76D6\u7AE0\u3001\u56DE\u4FE1\u5404 2 \u5305\u3002\u6EE1\u7EA7\u540E\u6BCF 300 \u7ECF\u9A8C\u518D\u5F97 1 \u5305\u3002</p></details></div>";break}case"machine":e=Cc({G:$,s:F,focus:xt,slot:Ds,preview:_n,pic:ze,btn:Be,title:mi,wide:Nt});break;case"book":e=mi(wt===7?"\u5BA2\u4EBA\u624B\u8BB0":"\u65C5\u884C\u56FE\u9274")+Ii(Be("prev","\u2039","btn turn"),wt===7?"\u65C5\u9986\u5BA2\u4EBA":$.lines[wt].name+" \xB7 "+$.chance(F,wt)+"% \u53CC\u4EFD",Be("next","\u203A","btn turn"))+'<div class="grid">'+Array.from({length:wt===7?6:8},(l,h)=>{let c=$.starts[wt]+h;return wt===7?Be("guest:"+h,ze(40+h)+$.people[h]+" "+F.love[h],F.love[h]?"":"unknown"):Be("item:"+c,ze(c)+$.items[c],F.seen.includes(c)?"":"unknown")}).join("")+"</div>"+(wt<7?Nt("machine:"+wt,xn(wt)+$.lines[wt].name+" \xB7 "+Ua(wt,$.rank(F,wt))+(F.cells.includes($.machines[wt])?" Lv."+$.rank(F,wt):" \xB7 \u672A\u89E3\u9501"),"ok catalogMachine"):"")+Nt(wt===7?"book":"people",wt===7?"\u7269\u54C1\u56FE\u9274":"\u5BA2\u4EBA\u624B\u8BB0")+"<p>\u5DF2\u6536\u96C6 "+F.seen.length+" / 56 \u4EF6\u7269\u54C1</p>";break;case"guest":{let l=F.love[xt];e=mi($.people[xt]+" \xB7 \u597D\u611F "+l)+Ii(ze(40+xt,(l>=8?"wave":"")+(l>=15?" framed":"")),l>=15?"\u7EAA\u5FF5\u7167\u5DF2\u6536\u85CF":"15 \u597D\u611F\u89E3\u9501\u7EAA\u5FF5\u7167")+"<p>"+(l>=3?["\u5C71\u8DEF\u5F88\u957F\uFF0C\u7EC8\u4E8E\u80FD\u6B47\u811A\u5566\u3002","\u70E4\u597D\u7684\u732B\u722A\u997C\u5E72\uFF0C\u8BB0\u5F97\u8D81\u70ED\u5403\u3002","\u8FD9\u9897\u67DA\u5B50\u5C31\u9001\u7ED9\u4F60\u5427\uFF01","\u60F3\u628A\u4ECA\u5929\u7684\u665A\u971E\u753B\u4E0B\u6765\u3002","\u95E8\u53E3\u7684\u82B1\uFF0C\u660E\u65E9\u5C31\u4F1A\u5F00\u5566\u3002","\u4E66\u8BFB\u5230\u4E00\u534A\uFF0C\u5E03\u4E01\u521A\u521A\u597D\u3002"][xt]:"3 \u597D\u611F\u89E3\u9501\u7559\u8A00")+"</p>"+Nt("menuBack","\u56DE\u5230\u624B\u8BB0");break}case"item":e=mi($.items[xt])+Ii(ze(xt),$.producer(xt)?"\u53CC\u4EFD\u6982\u7387 "+$.chance(F,$.machines.indexOf(xt))+"%":$.items[$.source(xt)]+" \xB7 "+(xt%8+1)+"\u9636")+"<p>"+($.isItem(xt)&&xt%8?"\u7531\u4E24\u4EF6"+$.items[xt-1]+"\u5408\u6210\u3002":"\u70B9\u51FB\u5E26\u95EA\u7535\u7684\u751F\u4EA7\u5668\u83B7\u5F97\u7269\u54C1\u3002")+"</p>"+Nt("menuBack","\u56DE\u5230\u56FE\u9274");break;case"restore":e=mi("\u6062\u590D\u5B58\u6863")+"<p>\u6587\u4EF6\u4E2D\u7684\u8FDB\u5EA6\u4E3A "+X0.done+" \u5355\u3001"+X0.coins+" \u94F6\u5E01\u3002\u6062\u590D\u5C06\u66FF\u6362\u5F53\u524D\u8FDB\u5EA6\u3002</p>"+Nt("confirm","\u786E\u8BA4\u6062\u590D","hot")+Nt("close","\u53D6\u6D88");break}let i=Gt("article"),r=i.querySelector(".leaves"),a=sc===Ye&&r?r.scrollTop:0,n=Ye==="restore"?"settings":Us.length?"menuBack":"",s=e+'<p id="notice" role="status">'+vi+"</p>";if(i.dataset.page=Ye,i.innerHTML=Ye==="tale"?s:bc(E1,n)+'<div class="leaves">'+s+"</div>",sc=Ye,Ye==="tale")return;let o=i.querySelector(".leaves");for(let l of o.querySelectorAll(".wide,.returnInn,.prize"))l.querySelector("img")||l.insertAdjacentHTML("afterbegin",$0);if(Ye==="settings"){for(let l of o.querySelectorAll("input"))l.style.setProperty("--level",l.value+"%");for(let[l,h]of[["free",F.free],["music",Ei],["mute",!F.mute]]){let c=o.querySelector('[data-key="'+l+'"]');c.setAttribute("aria-pressed",h),c.insertAdjacentHTML("beforeend",$0)}}o.scrollTop=a}function qt(e){clearTimeout(x1),vi=e;function t(){if(Ye)(Ye!=="tale"||vi.startsWith("\u4FDD\u5B58\u5931\u8D25"))&&(pt("notice").textContent=vi);else if(Lt){let i=pt("goal");i||(i=document.createElement("div"),i.id="goal",pt("mapUI").append(i)),i.textContent=vi||(Ft&&F.area<Ft?Ft===4?"\u5B8C\u6210 25 \u5355 \xB7 500 \u94F6\u5E01 \xB7 \u8D60 4 \u683C\u4ED3\u5E93":"\u4FEE\u597D\u5927\u5385 \xB7 \u5B8C\u6210 15 \u5355 \xB7 320 \u94F6\u5E01\u89E3\u9501\u82B1\u6D12":""),i.textContent||i.remove()}else Fs()}t(),x1=setTimeout(()=>{vi="",t()},2300)}async function kr(e,t,i,r){if(Aa)return;let a=JSON.parse(JSON.stringify(F));if($.tick(a),e==="confirm")a={...X0,rev:F.rev},R1(a),$.fill(a),Tt.scrollLeft=0,Ft=!1,$.tick(a);else{let v=$.action(a,e,t,i);if(v){qt(v);return}}let n=e==="move"&&F.cells[t]===F.cells[i];a.rev++,Aa=!0;try{await nc(a)}catch{qt("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u5173\u95ED\u5176\u4ED6\u7A97\u53E3\u5E76\u5237\u65B0");return}finally{Aa=!1}let s=$.letters(a).find((v,g)=>v.open&&!$.letters(F)[g].open),o=$.gifts(a)-$.gifts(F),l=a.coins-F.coins,h=$.level(a)>$.level(F),c=a.gold-F.gold,u=F.cells;F=a,vi="",Rt=-1;let d=n&&$.producer(u[t]),p=e==="takeKey"||e==="chapter"||e==="letter"||e==="redeem"?"claim":d||e==="parcel"||e==="stock"?"upgrade":n?"merge":e==="buy"||e==="build"?"upgrade":e;if(e==="mute"?F.mute?In("stop"):Br(2):!F.mute&&["deliver","spawn","move","merge","claim","upgrade","bath"].includes(p)&&In(p,n?F.cells[i]%8+1:1,n?$.family(F.cells[i]):0),["confirm","deliver","swap","paidSwap","build","bath","claim"].includes(e)&&(Ye=""),e==="takeKey"&&(Ca=Gs(bn,1).length),e==="build"&&(Lt=!0,Ft=t>=3?t:!1,t===4&&(Ye="archive")),e==="confirm"&&(Lt=!1),(e==="parcel"||e==="stock")&&(Ye="",Lt=!1,Ft=!1),Mn(u),Lt&&e==="claim"&&Gt(".bank")&&Z0(Gt(".bank"),Sn,!0),e==="swap"||e==="paidSwap"||e==="deliver"){let v=Tt.children[t];matchMedia("(prefers-reduced-motion: reduce)").matches||v.animate([{opacity:.35,transform:"translateY(22%)"},{opacity:1,transform:"none"}],{duration:320}),e==="deliver"&&!c&&F.done!==3&&qt("\u5DF2\u4EA4\u4ED8 \xB7 +"+l+" \u94F6\u5E01")}if(e==="parcel"||e==="stock"){let v=F.cells.findIndex((f,y)=>f!==u[y]),g=$.levelAt(F,v),m=F.cells.findIndex((f,y)=>y!==v&&f===F.cells[v]&&$.levelAt(F,y)===g);if(qt("\u83B7\u5F97 "+Ua($.machines.indexOf(F.cells[v]),g)+" \xB7 "+g+" \u7EA7"+(m<0?"":"\uFF0C\u62D6\u5230\u4EAE\u6846\u5904\u5408\u6210")),m>=0)for(let f of[v,m]){let y=Ct.children[f];y.classList.add("canFuse"),setTimeout(()=>y.classList.remove("canFuse"),4500)}matchMedia("(prefers-reduced-motion: reduce)").matches||Ct.children[v].animate([{scale:".3"},{scale:"1.12"},{scale:"1"}],{duration:460})}if(d&&qt("\u5408\u6210\u6210\u529F \xB7 "+Ua($.machines.indexOf(F.cells[i]),$.levelAt(F,i))+" \xB7 "+$.levelAt(F,i)+" \u7EA7"),e==="letter"||e==="chapter"){pt("notice").textContent="\u5DF2\u9886\u53D6 "+[l?l+" \u94F6\u5E01":"",c?c+" \u91D1\u5E01":"",o>0?o+" \u5305":""].filter(Boolean).join(" \xB7 "),Gt(".prize")?.scrollIntoView({block:"nearest"});let v=Gt(".journalTabs .active");matchMedia("(prefers-reduced-motion: reduce)").matches||v.animate([{scale:".86"},{scale:"1.07"},{scale:"1"}],{duration:330})}if((c>0||o>0)&&e==="deliver"&&qt([h?"\u5E97\u957F "+$.level(F)+" \u7EA7":"",c?"+"+c+" \u91D1\u5E01":"",o?"+"+o+" \u793C\u5305":"",s?"\u624B\u8D26\u6709\u65B0\u4FE1":""].filter(Boolean).join(" \xB7 ")),!Lt&&!matchMedia("(prefers-reduced-motion: reduce)").matches){let v=(g,m)=>{let f=Ct.children[g].getBoundingClientRect(),y=Ct.children[m].getBoundingClientRect(),_=f.x-y.x,b=f.y-y.y,O=Ct.children[m],E=Math.min(f.height*.64,Math.min(f.y,y.y)-Ct.getBoundingClientRect().y+f.height*.12);O.animate([{zIndex:4},{zIndex:4}],{duration:355}),O.querySelector("img")?.animate([{transform:"translate("+_+"px,"+b+"px) scale(.5)"},{transform:"translate("+_*.48+"px,"+(b*.48-E)+"px) scale(.95) rotate(9deg)",offset:.45},{transform:"scale(1.11,.89)",offset:.77},{transform:"scale(.96,1.05)",offset:.9},{transform:"none"}],{duration:350,easing:"ease-out"})};e==="spawn"&&(Ct.children[t].querySelector("img").animate([{transform:"scale(1.09,.77) translateY(10%)"},{transform:"translateY(-11%) scale(.91,1.14) rotate(-5deg)",offset:.32},{transform:"scale(1.06,.96) rotate(3deg)",offset:.68},{transform:"none"}],{duration:335,easing:"ease-out"}),F.cells.slice(0,63).forEach((g,m)=>{u[m]!==g&&v(t,m)})),e==="move"&&!n&&u[i]>=0&&($.producer(u[t])||$.producer(u[i]))&&v(i,t),n&&Fc(Ct.children[i],d?$.levelAt(F,i):F.cells[i]%8+1,Fr[d?Rn($.machines.indexOf(u[t]),$.levelAt(F,i)-1):u[t]],r||Ct.children[t].getBoundingClientRect())}}function Br(e=0){F.mute||!jr||(Ln(),In("tap",e))}var lc=0,pM=0,hc=[];function fM(){lc=performance.now()+6200;for(let e of hc)e.cancel();hc=[]}Sn.addEventListener("pointerdown",fM,{passive:!0});function mM(){if(Lt||Ye||Aa||gi||Rt>=0||document.hidden||performance.now()<lc||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=new Map,t=[];F.cells.slice(0,63).forEach((i,r)=>{if($.producer(i)){if($.levelAt(F,r)===5)return;i=200+i*10+$.levelAt(F,r)}else if(!$.isItem(i)||i%8===7)return;e.has(i)?(t.push([e.get(i),r]),e.delete(i)):e.set(i,r)}),lc=performance.now()+8500,t.length&&(hc=t[pM++%t.length].map((i,r)=>Ct.children[i].querySelector("img").animate([{transform:"none"},{transform:"scale(1.06,.91)",offset:.17},{transform:"translateY(-10%) scale(1.05) rotate("+(r?5:-5)+"deg)",offset:.45},{transform:"scale(1.06,.94)",offset:.74},{transform:"none"}],{delay:r*125,duration:510,iterations:2,easing:"ease-in-out"})))}function gM(e){let t=F.cells[e];if(t===-2){Br(1),Lt=!0,Rt=-1,Mn();return}if($.producer(t))return kr("spawn",e);if(Rt>=0&&Rt!==e&&(t<0||F.cells[Rt]===t))return kr("move",Rt,e);(t>=0||Rt>=0)&&Br(Rt===e||t<0?1:2),Rt=Rt===e||t<0?-1:e,vi="",uc(F.cells),Fs()}function dc(){gi&&(Ct.querySelectorAll(".fuseTarget").forEach(e=>e.classList.remove("fuseTarget")),clearTimeout(gi.timer),gi.node.classList.remove("source"),gi.ghost?.remove(),gi.target?.classList.remove("target"),gi=null)}Ct.onpointerdown=e=>{if(gi||Ye||Aa||!e.isPrimary||e.button!==0)return;let t=e.target.closest("[data-cell]");if(!t)return;e.preventDefault(),Ct.setPointerCapture(e.pointerId);let i=+t.dataset.cell;gi={i,node:t,x:e.clientX,y:e.clientY,ptr:e.pointerId,timer:setTimeout(()=>{let r=F.cells[i];r>=0&&(gi.held=!0,Br(1),$.producer(r)?(Ds=i,_n=0,xt=$.machines.indexOf(r),Ye="machine",er()):qt($.items[r]+" \xB7 "+$.items[$.source(r)]+"\u4EA7\u51FA"))},550)}};Ct.onpointermove=e=>{let t=gi;!t||t.ptr!==e.pointerId||!t.ghost&&Math.hypot(e.clientX-t.x,e.clientY-t.y)<7||(clearTimeout(t.timer),t.moved=!0,!(t.held||Ye||!($.isItem(F.cells[t.i])||$.producer(F.cells[t.i])))&&(t.ghost||($.producer(F.cells[t.i])&&F.cells.slice(0,63).forEach((i,r)=>{r!==t.i&&i===F.cells[t.i]&&$.levelAt(F,r)===$.levelAt(F,t.i)&&Ct.children[r].classList.add("fuseTarget")}),vi="",Fs(),t.ghost=new Image,t.ghost.src=t.node.querySelector("img").src,t.ghost.id="ghost",document.body.append(t.ghost),t.node.classList.add("source")),t.ghost.style.left=e.clientX+"px",t.ghost.style.top=e.clientY+"px",t.target?.classList.remove("target"),t.target=document.elementFromPoint(e.clientX,e.clientY)?.closest("[data-cell]"),t.target?.classList.add("target")))};Ct.onpointerup=e=>{let t=gi;if(!t||t.ptr!==e.pointerId)return;!gi.moved&&Math.hypot(e.clientX-t.x,e.clientY-t.y)>=7&&Ct.onpointermove(e);let i=document.elementFromPoint(e.clientX,e.clientY);if(dc(),!t.moved)return t.held?void 0:gM(t.i);let r=i?.closest("[data-cell]")?.dataset.cell;t.ghost&&r!==void 0&&+r!==t.i?kr("move",t.i,+r,{left:e.clientX-25,top:e.clientY-39,width:50,height:50}):t.ghost&&i?.closest('[data-key="bag"]')&&kr("store",t.i)};Ct.onlostpointercapture=Ct.onpointercancel=dc;Ct.oncontextmenu=e=>e.preventDefault();function vM(){let e=Gs(bn,1).length;if(!Ns&&Ca===e-1)return kr("takeKey",bn,1);Ca===(Ns?e-1:e)?Ye=Ns?"archive":"":Ca++,er()}var b1=0;async function S1(e){if(performance.now()<b1)return;let t=Mt.areas[e],i=F.area>=e,r=F.decor[e];if(i&&r===4)return qt(t.name+" \u5DF2\u6EE1\u7EA7");if(i&&F.done<5)return qt("\u518D\u5B8C\u6210 "+(5-F.done)+" \u5355\u5373\u53EF\u5347\u7EA7");if(!i&&F.area+1!==e)return qt("\u5148\u4FEE\u590D"+Mt.areas[F.area+1].name);if(!i&&F.done<t.orders)return qt("\u8FD8\u9700\u5B8C\u6210 "+(t.orders-F.done)+" \u5355");let a=i?40<<r:t.price;if(F.coins<a)return qt("\u8FD8\u5DEE "+(a-F.coins)+" \u94F6\u5E01\uFF0C\u53BB\u5408\u6210\u63A5\u5355\u5427");b1=performance.now()+850;let n=F.coins,s=$.level(F);if(await kr(i?"buy":"build",e),F.coins!==n){let o=Gt('[data-key="upgrade:'+e+'"]');matchMedia("(prefers-reduced-motion: reduce)").matches||o?.animate([{scale:".65"},{scale:"1.14"},{scale:"1"}],{duration:420}),Z0(o,Sn),yn?.cheer();let l=i?t.decor[r+1]+" \u5DF2\u6446\u597D \xB7 \u6BCF\u5C0F\u65F6 +1 \u94F6\u5E01":e===4?"\u6599\u7406\u5E97\u5F00\u4E1A \xB7 \u8D60\u4E24\u53F0\u53D1\u5C04\u5668\u548C 4 \u683C\u4ED3\u5E93":e===3?"\u82B1\u6D12\u5DF2\u653E\u5165\u68CB\u76D8 \xB7 \u6BCF\u5C0F\u65F6 +10 \u94F6\u5E01":t.name+" \u5DF2\u5F00\u4E1A";qt(l+(!i||F.decor[e]%2===0?" \xB7 \u8865\u7ED9\u793C +1":"")+($.level(F)>s?" \xB7 \u5347\u7EA7\u5956\u52B1\u5DF2\u5230\u8D26":""))}}Sn.oninput=e=>{e.target.type==="range"&&e.target.style.setProperty("--level",e.target.value+"%"),e.target.id==="vol"&&Ic(+e.target.value),e.target.id==="musicVol"&&(al(Ei,+e.target.value),pt("musicValue").textContent=Xi+"%")};Sn.onclick=e=>{if(Aa||gi)return;if(Ye==="tale")return pt("layer").contains(e.target)?(Br(2),vi="",vM()):void 0;if(e.target===pt("layer")){Br(1),Ye="",er();return}if(e.target.closest("summary")){Br();return}let t=e.target.closest("[data-key]:not(:disabled)")?.dataset.key;if(!t)return;let[i,r]=t.split(":"),a=Number(r);switch(vi="",(Ye&&["archive","item","guest","machine","restock","gifts","letters","wallet"].includes(i)||Ye&&i==="goto"&&["book","people"].includes(r))&&Us.push({panel:Ye,view:wt,focus:xt,preview:_n,machineSlot:Ds,tab:_r,page:Ot,letterIndex:Si,scroll:Gt(".leaves").scrollTop}),["deliver","listen","ding","mute"].includes(i)||Br(i==="close"||i==="map"||i==="toggle"&&!Lt?1:["stamp","story","today","nextPage","previousPage","look","prev","next"].includes(i)?2:0),i){case"backOrders":case"moreOrders":Tt.scrollTo({left:i==="moreOrders"?Tt.scrollWidth:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});return;case"close":Ye="";break;case"music":al(!Ei);break;case"ding":case"listen":F.mute||(Ln(),In(i==="ding"?"deliver":"merge",3));return;case"menuBack":{let n=Us.pop();if(!n)return;({panel:Ye,view:wt,focus:xt,preview:_n,machineSlot:Ds,tab:_r,page:Ot,letterIndex:Si}=n),er(),Gt(".leaves").scrollTop=n.scroll;return}case"archive":Ye="archive";break;case"tale":bn=a,Ca=0,Ns=!0,Ye="tale";break;case"construct":return a===F.area+1&&Hr(F,a)?S1(a):void 0;case"upgrade":return S1(a);case"map":Ft=!1,Lt=!0,Ye="",Rt=-1,Mn();return;case"angle":yn?.rotate();return;case"zoom":yn?.zoom();return;case"toggle":Ye="",Lt=!Lt,Rt=-1,Mn();return;case"prev":case"next":wt=(wt+(i==="next"?1:7))%8;break;case"book":case"people":wt=i==="people"?7:0,Ye="book";break;case"travel":Ft=Ft?!1:3,j0();return;case"kitchen":Ft=4,j0();return;case"pairs":{let n=F.cells.slice(0,63),s=n.findIndex((o,l)=>$.isItem(o)&&o%8!==7&&n.indexOf(o,l+1)!==-1);if(s<0&&n.some((o,l)=>$.producer(o)&&n.some((h,c)=>c!==l&&o===h&&$.levelAt(F,l)===$.levelAt(F,c))))return qt("\u540C\u6B3E\u540C\u7EA7\u53D1\u5C04\u5668\u53EF\u62D6\u52A8\u5408\u6210");if(s<0)return qt("\u6CA1\u6709\u53EF\u914D\u5BF9\u7269\u54C1\uFF0C\u9009\u4E00\u4EF6\u5165\u5E93\u6216\u51FA\u552E");Rt=s,uc(F.cells),Fs();return}case"stats":{let n=Da(F);Ot=n.findIndex(s=>s.done&&!s.claimed),Si=M1(),_r=Ot<0&&A1()?"today":"story",Ot<0&&(Ot=n.findIndex(s=>!s.claimed)),Ot<0&&(Ot=n.length-1),Ye="stats";break}case"stamp":Ot=a,_r="story";break;case"letterPrev":Si=Math.max(0,Si-1);break;case"letterNext":Si=Math.min(5,Si+1);break;case"letters":case"today":Ye="stats",_r="today",Si=M1();break;case"story":_r=i;break;case"previousPage":Ot=Math.max(0,Ot-1);break;case"nextPage":Ot=Math.min(Da(F).length-1,Ot+1);break;case"goto":if(r==="book"||r==="people"){wt=r==="book"?0:7,Ye="book";break}Lt=r!=="work",Ft=r==="garden"?3:r==="diner"?4:!1,Ye="",Rt=-1,Mn();return;case"restock":case"gifts":case"wallet":case"settings":case"bag":case"bathMenu":Ye=i;break;case"look":_n=a;break;case"machine":Ds=-1,_n=0,xt=a,Ye=i;break;case"details":case"guest":case"item":xt=a,Ye=i;break;case"bath":if(!F.area)return qt("\u5B8C\u6210\u7B2C\u4E09\u5355\u540E\u70B9\u6E29\u6CC9\u4FEE\u590D");if(r===void 0){Ye="bath";break}return kr("bath",a);case"import":pt("restore").click();return;case"export":{let n=document.createElement("a");n.href=URL.createObjectURL(new Blob([JSON.stringify(F)],{type:"application/json"})),n.download="\u80D6\u6A58\u65C5\u9986-"+F.rev+".json",n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),3e4);return}default:return kr(i,a)}er()};pt("restore").onchange=async e=>{let t=e.target.files[0];if(e.target.value="",!!t)try{if(t.size>65536)throw Error();let i=JSON.parse(await t.text());if(!$.valid(i))throw Error();X0=i,Ye="restore",er()}catch{qt("\u65E0\u6CD5\u8BC6\u522B\u5B58\u6863\uFF0C\u539F\u8FDB\u5EA6\u672A\u6539\u53D8")}};function w1(){if(Aa||!F)return;let e=F.energy,t=F.bank,i=F.soup;if($.tick(F),e!==F.energy&&C1(),Lt&&(t!==F.bank||i!==F.soup)&&j0(),pt("timer")&&(pt("timer").textContent=F.energy===100?"\u5DF2\u6EE1":Ps(120-F.partial)),(Ye==="wallet"&&F.energy!==e||Ye==="bath"&&i!==F.soup)&&er(),Ye==="details"&&F.orders[xt]?.cd>=0){let r=pt("swapTimer");r&&(F.orders[xt].cd?r.textContent=Ps(F.orders[xt].cd):er())}}function R1(e){e.gold??=e.gems??5,delete e.gems,delete e.daily}async function _M(){Mt=await(await fetch("./data.json")).json(),$=g1(Mt);let[e]=await Promise.all([_1($.valid),y1("inn",104,0),y1("machines",35,104)]);Fr[36]=K0(!1),Fr[81]=K0(!0);for(let t=0;t<6;t++)Fr[40+t]=el(t,!0),Fr[48+t]=Fr[54+t]=el(t,!1);if(F=e||$.fresh(),R1(F),$.fill(F),$.tick(F),e||(F.rev++,await nc(F)),Lt=!0,Mn(),pt("loading").remove(),setInterval(w1,1e3),setInterval(mM,1e3),document.addEventListener("visibilitychange",()=>{dc(),w1()}),location.protocol==="file:")oc=!0;else if("serviceWorker"in navigator)try{await navigator.serviceWorker.register("./sw.js"),await navigator.serviceWorker.ready,oc=!0,Ye==="settings"&&er()}catch{}}_M().catch(e=>{console.error(e),pt("loading").textContent="\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u5B58\u50A8\u548C\u7F51\u7EDC\u540E\u5237\u65B0\u3002\u539F\u5B58\u6863\u5DF2\u4FDD\u7559\u3002"});})();
