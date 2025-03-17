import { Platform } from "react-native";
import * as FileSystem from 'expo-file-system';


// export const isIos = Platform.OS === "ios";
// export const isIos = true;

const PDF_SRC_FOLDER = isIos ?`${FileSystem.bundleDirectory}Assets/assets.bundle` : 'file:///android_res/raw/assets.bundle';

const PDF_DEFAULT_URL = "";

/** Production */
const viewer = `
    "use strict";const _0x473e4f=_0xc6f5;!function(e,t){const n=_0xc6f5,i=_0x2721();for(;;)try{if(910399===-parseInt(n(323))/1+-parseInt(n(524))/2+parseInt(n(466))/3+parseInt(n(518))/4+parseInt(n(493))/5+parseInt(n(426))/6*(-parseInt(n(384))/7)+-parseInt(n(401))/8*(-parseInt(n(485))/9))break;i.push(i.shift())}catch(e){i.push(i.shift())}}(),self[_0x473e4f(309)]=void 0!==CanvasRenderingContext2D.prototype[_0x473e4f(425)],loadPolyfill(),!hasGetTransform&&loadEnhanceCtx(),(!pdfjsLib[_0x473e4f(444)]||!pdfjsViewer[_0x473e4f(521)])&&alert(_0x473e4f(517));const MAX_CANVAS_PIXELS=0,TEXT_LAYER_MODE=1,MAX_IMAGE_SIZE=1048576e4,CMAP_URL=_0x473e4f(494),CMAP_PACKED=!0,STANDARD_FONT_URL=_0x473e4f(510),SANDBOX_BUNDLE_SRC=_0x473e4f(423);pdfjsLib[_0x473e4f(330)][_0x473e4f(360)]=self[_0x473e4f(374)];const DEFAULT_URL=_0x473e4f(346),DEFAULT_SCALE_DELTA=1.1,MAX_SCALE=10,DEFAULT_SCALE_VALUE="page-width";function _0xc6f5(e,t){const n=_0x2721();return(_0xc6f5=function(e,t){return n[e-=309]})(e,t)}window[_0x473e4f(512)]=1,window.isLandScape=!1,window[_0x473e4f(407)]=[],window[_0x473e4f(532)]=!1;class RRM{constructor(){const e=_0x473e4f;this.requests=new Map,this[e(534)]=0}gi(){return this[_0x473e4f(534)]++}cr(e=""){const t=e||""+this.gi(),n=new Promise(((e,n)=>{const i=_0xc6f5;i(504)!==i(463)?this[i(338)][i(506)](t,{resolve:e,reject:n}):_0x1085ab.warn(i(486)+_0x1113bf+i(335))}));return{id:t,promise:n}}[_0x473e4f(440)](e,t){const n=_0x473e4f,i=this[n(338)][n(354)](e);i?(i[n(337)](t),this[n(338)][n(391)](e)):console[n(345)]("Request with id "+e+" not found.")}rejr(e,t){const n=_0x473e4f,i=this[n(338)][n(354)](e);if(i)"Ncyar"!==n(449)?(_0x809072[n(488)]=_0x560fcd,_0x3474a5=_0x41b856[n(317)][n(389)]):(i.reject(t),this[n(338)][n(391)](e));else{if("eCehC"===n(528))return void(_0x102f12[n(535)]=null);console.warn(n(486)+e+n(335))}}}const MPF={pdfLoadingTask:null,pdfDocument:null,pdfViewer:null,pdfHistory:null,pdfLinkService:null,pdfFindController:null,eventBus:null,_touchInfo:null,supportsPinchToZoom:!0,_touchUnusedFactor:1,_touchUnusedTicks:0,currentFonts:[],rrm:null,rrrh(e,t,n=_0x473e4f(337)){const i=_0x473e4f;"resolve"===n&&MPF[i(373)][i(440)](e,t)},rrh(e,t){const n=_0x473e4f,i=e+"_"+t,o=MPF[n(373)].cr(i),{id:r,promise:s}=o;var c;return null===(c=window[n(474)])||void 0===c||c.postMessage(n(475)+i),s},open(e){const t=_0x473e4f;if(this[t(353)])return this.close()[t(331)](function(){return this[t(545)](e)}.bind(this));const n=e[t(501)],i=e.data,o=this;let r;if(this[t(373)]=new RRM,e[t(500)])if(t(547)===t(349)){_0x349550[t(457)](100*_0x2199cc)}else{window[t(311)]=0,window[t(538)]=[],window[t(429)]=4e3;const n=new(pdfjsLib[t(539)])(parseInt(e[t(313)]),e[t(347)]);n[t(520)]=async function(e,i){const o=t;try{fetches++;const t=await MPF[o(414)](e,i);subArrays[o(381)](t),n[o(356)](initialDataLength),n[o(458)](e,t)}catch(t){o(492)!==o(498)?console[o(332)](o(495)+e+", "+i+o(439),t):_0xff9d38()}},r=pdfjsLib[t(444)]({range:n,cMapUrl:CMAP_URL,cMapPacked:true,standardFontDataUrl:STANDARD_FONT_URL})}else r=pdfjsLib[t(444)]({data:i,url:n,cMapUrl:CMAP_URL,cMapPacked:true,standardFontDataUrl:STANDARD_FONT_URL});return this[t(353)]=r,r.onProgress=function(e){const n=t;n(548)!=n(548)?_0x32d8fe=_0x8ecd25[n(366)]:o.progress(e[n(327)]/e[n(497)])},r[t(342)][t(331)]((function(e){const n=t;var i;o[n(400)]=e,o[n(317)][n(531)](e),o[n(417)][n(531)](e),o[n(408)][n(310)]({fingerprint:e[n(428)][0]}),null===(i=window[n(474)])||void 0===i||i.postMessage(n(442)+e[n(479)]),o[n(387)](e)}),(function(e){const n=t;if("Okgqk"!==n(326))_0x5bf7e5[n(345)](n(486)+_0x3ba2b4+n(335));else{e&&e[n(432)];const t=o[n(499)];let i;i=e instanceof pdfjsLib[n(390)]?t[n(354)]("invalid_file_error",null,n(522)):e instanceof pdfjsLib[n(451)]?t[n(354)](n(385),null,n(536)):e instanceof pdfjsLib[n(393)]?t[n(354)]("unexpected_response_error",null,"Unexpected server response."):t[n(354)](n(397),null,n(412)),i[n(331)]((function(e){}))}}))},close(){const e=_0x473e4f;if(document[e(392)](e(468))[e(467)]=!0,!this[e(353)])return Promise[e(337)]();const t=this.pdfLoadingTask.destroy();return this[e(353)]=null,this[e(400)]&&(this.pdfDocument=null,this[e(317)][e(531)](null),this.pdfLinkService[e(531)](null,null),this[e(408)]&&(e(320)===e(519)?_0x50ff80=_0x20d689[e(354)](e(385),null,e(536)):this.pdfHistory.reset())),t},get loadingBar(){},setTitleUsingUrl:function pdfViewSetTitleUsingUrl(e){const t=_0x473e4f;this.url=e;let n=pdfjsLib[t(314)](e)||e;try{var i;if("hZPJB"!==t(403))n=decodeURIComponent(n);else null===(i=_0x583f0d.ReactNativeWebView)||void 0===i||i[t(525)](t(482)+t(448)+_0x325926.matchesCount[t(509)]+t(436)+_0x3efaf9.matchesCount[t(497)])}catch(e){}this[t(411)](n)},setTitleUsingMetadata(e){const t=_0x473e4f,n=this;e[t(413)]().then((function(e){const i=t,o=e[i(462)],r=e.metadata;let s;if(n[i(363)]=o,n[i(419)]=r,r&&r[i(455)](i(405)))if("qlzXr"!==i(431)){const e=r.get("dc:title");e!==i(382)&&(s=e)}else _0x259d22=_0x13b09a[i(354)](i(452),null,i(522));!s&&o&&o.Title&&(s=o[i(366)]),s&&n[i(411)](s+i(437)+document[i(461)])}))},setTitle:function pdfViewSetTitle(e){document[_0x473e4f(461)]=e},error:function pdfViewError(e,t){const n=_0x473e4f,i=this.l10n,o=[i.get(n(362),{version:pdfjsLib[n(515)]||"?",build:pdfjsLib.build||"?"},n(487))];if(t)if(o[n(381)](i.get("error_message",{message:t[n(432)]},n(438))),t[n(336)]){if(n(513)!=n(513))return _0x4336b4[n(337)]();o[n(381)](i[n(354)](n(478),{stack:t.stack},n(502)))}else if(n(315)!==n(454)){if(t[n(543)]){if("aIAOW"!==n(540))return;o.push(i[n(354)](n(473),{file:t[n(543)]},n(394)))}t.lineNumber&&("VwxhN"!==n(367)?_0x5b8142[n(369)](_0xefd9ff[n(327)]/_0x34bc9a[n(497)]):o[n(381)](i.get("error_line",{line:t[n(530)]},n(418))))}else _0x5a42c7[n(381)](_0x3f27d4[n(354)]("error_line",{line:_0x3ccec7[n(530)]},n(418)));const r=document[n(392)](n(468));r.hidden=!1;document[n(392)](n(318)).textContent=e;document[n(392)]("errorClose")[n(523)]=function(){const e=n;e(453)!==e(361)?r[e(467)]=!0:_0x2ed19=_0x46c2ec(_0x582d37)};const s=document.getElementById("errorMoreInfo"),c=document[n(392)](n(333)),a=document.getElementById("errorShowLess");c[n(523)]=function(){const e=n;s[e(467)]=!1,c.hidden=!0,a[e(467)]=!1,s[e(508)].height=s[e(421)]+"px"},a[n(523)]=function(){const e=n;if("yoFMJ"!==e(351))return this[e(545)](_0x112096);s[e(467)]=!0,c[e(467)]=!1,a[e(467)]=!0},c.hidden=!1,a.hidden=!0,Promise[n(471)](o)[n(331)]((function(e){const t=n;if(t(447)===t(450)){if(_0x2dd7b7[t(392)](t(468)).hidden=!0,!this[t(353)])return _0x18a0dd.resolve();const e=this[t(353)][t(328)]();return this[t(353)]=null,this[t(400)]&&(this[t(400)]=null,this[t(317)].setDocument(null),this[t(417)][t(531)](null,null),this[t(408)]&&this.pdfHistory[t(379)]()),e}s[t(424)]=e[t(470)]("\\\\n")}))},progress:function pdfViewProgress(e){Math[_0x473e4f(457)](100*e)},get pagesCount(){return this[_0x473e4f(400)].numPages},get page(){return this[_0x473e4f(317)].currentPageNumber},set page(e){const t=_0x473e4f;this[t(317)][t(386)]=e},_accumulateTicks(e,t){const n=_0x473e4f;(this[t]>0&&e<0||this[t]<0&&e>0)&&(this[t]=0),this[t]+=e;const i=Math[n(316)](this[t]);return this[t]-=i,i},_accumulateFactor(e,t,n){const i=_0x473e4f;if(1===t)return i(546)!=i(546)?this[i(534)]++:1;if(this[n]>1&&t<1||this[n]<1&&t>1){if(i(507)===i(359)){const e=_0x58c881||""+this.gi(),t=new _0x93992f(((t,n)=>{const o=i;this[o(338)][o(506)](e,{resolve:t,reject:n})}));return{id:e,promise:t}}this[n]=1}const o=Math[i(322)](e*t*this[n]*100)/(100*e);return this[n]=t/o,o},_centerAtPos(e,t,n){const i=_0x473e4f,{pdfViewer:o}=this,r=o[i(389)]/e-1;if(0!==r){const[e,s]=o.containerTopLeft;o[i(352)].scrollLeft+=(t-s)*r,o[i(352)].scrollTop+=(n-e)*r}},webViewerTouchStart:function webViewerTouchStart(e){const t=_0x473e4f;if(e[t(542)][t(370)]<2)return;if(e[t(329)](),2!==e[t(542)].length)return void(MPF[t(535)]=null);let[n,i]=e.touches;if(n[t(380)]>i[t(380)])if(t(514)===t(505)){if(!_0x2d1ce9[t(535)])return;_0x243aae[t(329)](),_0x552c64[t(535)]=null,_0x30486b[t(368)]=0,_0x37f99c[t(480)]=1}else[n,i]=[i,n];MPF[t(535)]={touch0X:n[t(446)],touch0Y:n[t(549)],touch1X:i[t(446)],touch1Y:i[t(549)]}},webViewerTouchMove:function webViewerTouchMove(e){const t=_0x473e4f;if(!MPF[t(535)]||2!==e[t(542)][t(370)]){if("ulsAh"!==t(465))return;{this[t(501)]=_0x41cf76;let e=_0x125f40[t(314)](_0x22f020)||_0x1acd3a;try{e=_0x32dc20(e)}catch(e){}this[t(411)](e)}}const{pdfViewer:n,_touchInfo:i,supportsPinchToZoom:o}=MPF;let[r,s]=e.touches;if(r.identifier>s[t(380)]){if("bnGrw"===t(377))return;[r,s]=[s,r]}const{pageX:c,pageY:a}=r,{pageX:f,pageY:l}=s,{touch0X:u,touch0Y:d,touch1X:_,touch1Y:h}=i;if(Math[t(511)](u-c)<=1&&Math[t(511)](d-a)<=1&&Math.abs(_-f)<=1&&Math.abs(h-l)<=1)return;if(i[t(341)]=c,i[t(409)]=a,i[t(339)]=f,i[t(469)]=l,u===c&&d===a){const e=_-c,n=h-a,i=f-c,o=l-a,r=e*o-n*i;if(Math[t(511)](r)>.02*Math[t(321)](e,n)*Math[t(321)](i,o))return t(388),void t(388)}else if(_===f&&h===l){const e=u-f,n=d-l,i=c-f,o=a-l,r=e*o-n*i;if(Math[t(511)](r)>.02*Math[t(321)](e,n)*Math.hypot(i,o))return}else if(t(415)===t(410)){const{pdfViewer:e}=this,n=e.currentScale/_0x1b0444-1;if(0!==n){const[i,o]=e.containerTopLeft;e[t(352)][t(416)]+=(_0x52030d-o)*n,e[t(352)][t(404)]+=(_0xaa3963-i)*n}}else{if((c-u)*(f-_)+(a-d)*(l-h)>=0){if("TxANu"!==t(435))return;_0x25fa2d=_0x555579.getDocument({data:null!==_0x57675c&&void 0!==_0x2fee71?_0x275dfb:_0x3fddb,url:null!==_0x11d03f&&void 0!==_0x2aa533?_0x2bba18:_0x3660cf,cMapUrl:_0x50b9b3,cMapPacked:_0x3c9556,standardFontDataUrl:_0x3a46e8})}}e.preventDefault();const x=Math[t(321)](c-f,a-l)||1,p=Math[t(321)](u-_,d-h)||1,w=MPF[t(317)][t(389)];if(o)if(t(433)===t(395))this.requests[t(506)](_0x1518bc,{resolve:_0x285b3d,reject:_0xf4d73d});else{const e=MPF[t(357)](w,x/p,t(480));if(e<1)if(t(422)!=t(422)){const e=_0x2e38c4[t(357)](_0x1749a8,_0x560614/_0x253dce,"_touchUnusedFactor");if(e<1)_0x32b9cb[t(344)](null,e);else{if(!(e>1))return;_0x3f8070[t(406)](null,e)}}else MPF[t(344)](null,e);else{if(!(e>1))return;MPF[t(406)](null,e)}}else{const e=30,n=MPF._accumulateTicks((x-p)/e,t(368));if(n<0)MPF.zoomOut(-n);else{if(!(n>0))return;t(476)==t(476)?MPF[t(406)](n):_0x386797.zoomOut(null,_0x2741b1)}}MPF[t(334)](w,(c+f)/2,(a+l)/2)},webViewerTouchEnd:function webViewerTouchEnd(e){const t=_0x473e4f;if(!MPF[t(535)]){if("ncSXr"!==t(372))return;_0x496da1[t(543)]&&_0x5b2b65[t(381)](_0x22cdda[t(354)](t(473),{file:_0x5bbf48.filename},"File: {{file}}")),_0x3bf7bf[t(530)]&&_0x5d6594[t(381)](_0x41284e[t(354)](t(489),{line:_0x121ee8.lineNumber},t(418)))}e[t(329)](),MPF[t(535)]=null,MPF[t(368)]=0,MPF[t(480)]=1},zoomIn(e,t){const n=_0x473e4f;this.pdfViewer[n(441)]||this[n(317)].increaseScale({steps:e,scaleFactor:t})},zoomOut(e,t){const n=_0x473e4f;this[n(317)].isInPresentationMode||this.pdfViewer[n(375)]({steps:e,scaleFactor:t})},zoomReset(){const e=_0x473e4f;if(this[e(317)][e(441)])return e(496)===e(459)?this.pdfViewer.currentPageNumber:void 0;this.pdfViewer[e(488)]="page-width"},zoomInBut:function pdfViewZoomIn(e){const t=_0x473e4f;let n=this[t(317)][t(389)];do{n=(1.1*n)[t(340)](2),n=Math[t(312)](10*n)/10,n=Math[t(430)](10,n)}while(--e&&n<10);this[t(317)][t(488)]=n},zoomOutBut:function pdfViewZoomOut(e){const t=_0x473e4f;let n=this[t(317)][t(389)];do{var i;if("xQYxV"===t(398))n=(n/1.1)[t(340)](2),n=Math[t(322)](10*n)/10,n=Math.max(MIN_SCALE,n);else _0x1f2dea.pdfDocument=_0x4429f2,_0x562974[t(317)][t(531)](_0x45d844),_0x371228[t(417)].setDocument(_0x2f1ffb),_0x362a1c[t(408)][t(310)]({fingerprint:_0x30d2b1[t(428)][0]}),null===(i=_0x1d045c[t(474)])||void 0===i||i[t(525)](t(442)+_0x32bad8[t(479)]),_0x1f2f10.setTitleUsingMetadata(_0x3b0c74)}while(--e&&n>MIN_SCALE);this[t(317)].currentScaleValue=n},initUI:function pdfViewInitUI(){const e=_0x473e4f,t=new(pdfjsViewer[e(526)]);this[e(355)]=t;const n=new pdfjsViewer.PDFLinkService({eventBus:t,externalLinkEnabled:!0,externalLinkRel:e(483),externalLinkTarget:2});this.pdfLinkService=n,this[e(499)]=pdfjsViewer[e(443)];const i=new(pdfjsViewer[e(348)])({eventBus:t,linkService:n}),o=new(pdfjsViewer[e(445)])({eventBus:t,sandboxBundleSrc:SANDBOX_BUNDLE_SRC}),r=document[e(392)](e(533)),s=new(pdfjsViewer[e(521)])({container:r,eventBus:t,linkService:n,l10n:this[e(499)],textLayerMode:1,findController:i,scriptingManager:o,removePageBorders:!0});this.pdfViewer=s,n[e(343)](s),o[e(343)](s),this[e(408)]=new(pdfjsViewer[e(376)])({eventBus:t,linkService:n}),n.setHistory(this.pdfHistory),t[e(464)](e(350),(function(){})),window[e(491)](e(472),MPF[e(503)],{passive:!1}),window.addEventListener(e(460),MPF[e(529)],{passive:!1}),window[e(491)](e(371),MPF[e(427)],{passive:!1}),t.on(e(434),(function(){const t=e;if(t(402)!==t(541))s[t(488)]="page-width",MIN_SCALE=MPF[t(317)][t(389)];else{var n;const e=_0x55fb44[t(365)];null===(n=_0x126467.ReactNativeWebView)||void 0===n||n[t(525)]("vcnact¬:pageTextLayerRendered="+e)}})),t.on(e(484),(function(t){const n=e;if(n(396)===n(324)){const e=this[n(338)][n(354)](_0x57f935);e?(e[n(490)](_0x205d87),this[n(338)][n(391)](_0x31164d)):_0x2ab852.warn("Request with id "+_0x5eb98e+n(335))}else{var i;null===(i=window[n(474)])||void 0===i||i[n(525)](n(482)+n(448)+t[n(399)][n(509)]+n(436)+t[n(399)][n(497)])}})),t.on("updatefindcontrolstate",(function(t){const n=e;var i;const o=t[n(364)];null===(i=window[n(474)])||void 0===i||i.postMessage(n(550)+n(456)+o+"previous="+t.previous+n(448)+t.matchesCount[n(509)]+n(436)+t[n(399)].total)})),t.on(e(319),(function(t){const n=e;if(n(527)!==n(383)){var i;const e=t[n(365)];null===(i=window[n(474)])||void 0===i||i[n(525)](n(544)+e)}})),t.on(e(516),(function(t){const n=e;var i;const o=t[n(365)];null===(i=window[n(474)])||void 0===i||i[n(525)]("vcnact¬:pageTextLayerRendered="+o)})),t.on(e(420),(function(t){const n=e;var i;const o=t.pageNumber;null===(i=window[n(474)])||void 0===i||i.postMessage(n(477)+o)})),document[e(491)]("click",(function(t){const n=e;if("teogw"===n(537)){if(_0x247019[n(542)][n(370)]<2)return;if(_0x5c976b[n(329)](),2!==_0x253746[n(542)][n(370)])return void(_0x1e6cb6[n(535)]=null);let[e,t]=_0x503523.touches;e.identifier>t.identifier&&([e,t]=[t,e]),_0x558185[n(535)]={touch0X:e[n(446)],touch0Y:e.pageY,touch1X:t[n(446)],touch1Y:t[n(549)]}}else{var i;null===(i=window[n(474)])||void 0===i||i[n(525)](n(378)+!0)}}))}};function _0x2721(){const e=["UnexpectedResponseException","File: {{file}}","cmPKn","xOuln","loading_error","xQYxV","matchesCount","pdfDocument","8vicZSV","EKfcT","ocydU","scrollTop","dc:title","zoomIn","highlightedWordSpans","pdfHistory","touch0Y","baGop","setTitle","An error occurred while loading the PDF.","getMetadata","rrh","YxFxZ","scrollLeft","pdfLinkService","Line: {{line}}","metadata","textlayerdestroyed","scrollHeight","eGVxG","${PDF_SRC_FOLDER}/build/pdf.sandbox.js","value","getTransform","2279388eRRUTi","webViewerTouchEnd","fingerprints","initialDataLength","min","DXKjg","message","oFpSt","pagesinit","DQUbq","totalMatchesCount="," - ","Message: {{message}}","]: ","resr","isInPresentationMode","vcnact¬:pagesCount=","NullL10n","getDocument","PDFScriptingManager","pageX","RREYf","current=","Ncyar","ymFEn","MissingPDFException","invalid_file_error","DjAMn","UDEWe","has","state=","round","onDataRange","Nmfar","touchmove","title","info","xRivy","_on","cOCjy","2784789DqtNRc","hidden","errorWrapper","touch1Y","join","all","touchstart","error_file","ReactNativeWebView","vcnact¬:fetchData=","bFYIH","vcnact¬:pageTextLayerDestroyed=","error_stack","numPages","_touchUnusedFactor","initUI","vcnact¬:matchesCount=","noopener noreferrer nofollow","updatefindmatchescount","10408833SbHquA","Request with id ","PDF.js v{{version}} (build: {{build}})","currentScaleValue","error_line","reject","addEventListener","ZLrTR","5135455LScwXS","${PDF_SRC_FOLDER}/cmaps/","Error reading range [","asVUG","total","iBcYK","l10n","shouldUseRange","url","Stack: {{stack}}","webViewerTouchStart","ZQDim","VqUjb","set","nNNlf","style","current","${PDF_SRC_FOLDER}/standard_fonts/","abs","MIN_SCALE","xgXRr","RPFUW","version","textlayerrendered","Error","147312cNWHvR","WgkmO","requestDataRange","PDFViewer","Invalid or corrupted PDF file.","onclick","3238372HqWVDE","postMessage","EventBus","urPjL","JsFUK","webViewerTouchMove","lineNumber","setDocument","animationStarted","viewerContainer","currentId","_touchInfo","Missing PDF file.","iUiMw","subArrays","PDFDataRangeTransport","aIAOW","liMwE","touches","filename","vcnact¬:currentPage=","open","jfCsT","LOLTN","zPvaS","pageY","vcnact¬:findState=","hasGetTransform","initialize","fetches","ceil","fileLength","getFilenameFromUrl","feKhD","trunc","pdfViewer","errorMessage","pagechanging","qgEMh","hypot","floor","239236WWFfxe","dcQBB","MPF","Okgqk","loaded","destroy","preventDefault","GlobalWorkerOptions","then","error","errorShowMore","_centerAtPos"," not found.","stack","resolve","requests","touch1X","toFixed","touch0X","promise","setViewer","zoomOut","warn","${PDF_DEFAULT_URL}","initialData","PDFFindController","dVBGz","pagesloaded","yoFMJ","container","pdfLoadingTask","get","eventBus","onDataProgress","_accumulateFactor","DOMContentLoaded","aoAut","workerSrc","KQRku","error_version_info","documentInfo","state","pageNumber","Title","VwxhN","_touchUnusedTicks","progress","length","touchend","vulok","rrm","workerSource","decreaseScale","PDFHistory","CIzbE","vcnact¬:click=","reset","identifier","push","Untitled","PrNwA","7QidelE","missing_file_error","currentPageNumber","setTitleUsingMetadata","GjNBZ","currentScale","InvalidPDFException","delete","getElementById"];return(_0x2721=function(){return e})()}window[_0x473e4f(325)]=MPF,document[_0x473e4f(491)](_0x473e4f(358),(function(){MPF[_0x473e4f(481)](),t689()}),!0);
`


/** Source code */

// const viewer = `
//           "use strict";
//           self.hasGetTransform = CanvasRenderingContext2D.prototype.getTransform !== undefined;
//           // self.hasGetTransform = false;
//           loadPolyfill();
//           if (!hasGetTransform) {
//             loadEnhanceCtx();
//           }
//           if (!pdfjsLib.getDocument || !pdfjsViewer.PDFViewer) {
//             // eslint-disable-next-line no-alert
//             alert("Error");
//           }
//           const MAX_CANVAS_PIXELS = 0; // CSS-only zooming.
//           const TEXT_LAYER_MODE = 1; // DISABLE
//           const MAX_IMAGE_SIZE = 102400 * 102400;
//           const CMAP_URL = "${PDF_SRC_FOLDER}/cmaps/";
//           const CMAP_PACKED = true;
//           const STANDARD_FONT_URL = "${PDF_SRC_FOLDER}/standard_fonts/";
//           const SANDBOX_BUNDLE_SRC = "${PDF_SRC_FOLDER}/build/pdf.sandbox.js";
//           pdfjsLib.GlobalWorkerOptions.workerSrc = self.workerSource;
//           // pdfjsLib.GlobalWorkerOptions.workerSrc = "${PDF_SRC_FOLDER}/build/pdf.worker.js";
//           // const DEFAULT_URL = "${PDF_SRC_FOLDER}/def.pdf";
//           const DEFAULT_URL = "${PDF_DEFAULT_URL}";
//           const DEFAULT_SCALE_DELTA = 1.1;
//           const MAX_SCALE = 10.0;
//           const DEFAULT_SCALE_VALUE = "page-width";
//           window.MIN_SCALE = 1;
//           window.isLandScape = false;
//           window.highlightedWordSpans = [];
//           window.animationStarted =  false;

//           class RRM {
//             constructor() {
//               this.requests = new Map();
//               this.currentId = 0;
//             }

//             gi() {
//               return this.currentId++;
//             }

//             cr(customId = "") {
//               const id = customId || \`\${this.gi()}\`;

//               const promise = new Promise((resolve, reject) => {
//                 this.requests.set(id, { resolve, reject });
//               });

//               return { id, promise };
//             }

//             resr(id, data) {
//               const handlers = this.requests.get(id);
//               if (handlers) {
//                 handlers.resolve(data);
//                 this.requests.delete(id);
//               } else {
//                 console.warn(\`Request with id \${id} not found.\`);
//               }
//             }

//             rejr(id, error) {
//               const handlers = this.requests.get(id);
//               if (handlers) {
//                 handlers.reject(error);
//                 this.requests.delete(id);
//               } else {
//                 console.warn(\`Request with id \${id} not found.\`);
//               }
//             }
//           }


//           const MPF = {
//             pdfLoadingTask: null,
//             pdfDocument: null,
//             pdfViewer: null,
//             pdfHistory: null,
//             pdfLinkService: null,
//             pdfFindController: null,
//             eventBus: null,
//             _touchInfo: null,
//             supportsPinchToZoom: true,
//             _touchUnusedFactor: 1,
//             _touchUnusedTicks: 0,
//             // Custom Variable
//             currentFonts: [],
//             rrm: null,
//             rrrh(id, data, responseType = "resolve"){
//               // alert("HI");
//               if(responseType === "resolve") {
//                 MPF.rrm.resr(id, data);

//               } else {
              
//               }
//             },
//             rrh(start, end){
//               const reqId = \`\${start}_\${end}\`
//               const requestInfo = MPF.rrm.cr(reqId);
//               const { id, promise } = requestInfo;
//               // alert("HI")
//               var _window$ReactNativeWe2;
//               (_window$ReactNativeWe2 = window.ReactNativeWebView) === null || _window$ReactNativeWe2 === void 0 || _window$ReactNativeWe2.postMessage("vcnact¬:fetchData=" + reqId);
//               // promise.then((chunk)=>{

//               // })
//               // .catch(()=>{})
//               return promise;


              
//             },
//             /**
//             * Opens PDF document specified by URL.
//             * @returns {Promise} - Returns the promise, which is resolved when document
//             *                      is opened.
//             */
//             open(params) {
//               if (this.pdfLoadingTask) {
//                 // We need to destroy already opened document
//                 return this.close().then(function () {
//                   // ... and repeat the open() call.
//                   return this.open(params);
//                 }.bind(this));
//               }
//               const url = params.url;
//               const data = params.data;
//               const self = this;
//               // this.setTitleUsingUrl(url);

//               this.rrm = new RRM();
              
//               let loadingTask;
              
//               if (params.shouldUseRange) {
//                 window.fetches = 0;
//                 window.subArrays = [];
//                 window.initialDataLength = 4000;
//                 // alert(params.fileLength)
//                 const transport = new pdfjsLib.PDFDataRangeTransport(parseInt(params.fileLength), params.initialData);
//                 transport.requestDataRange = async function (begin, end) {
                  
//                   try {
//                     fetches++;
//                     // Fetch chunk
//                     // console.log()
//                     // alert(MPF.rrh);
//                     const chunk = await MPF.rrh(begin, end);
//                     // alert("hgdg")
                    
//                     subArrays.push(chunk);

//                     transport.onDataProgress(initialDataLength);
//                     transport.onDataRange(begin, chunk);  // Notify PDF.js of the data chunk
//                   } catch (error) {
//                     console.error(\`Error reading range [\${begin}, \${end}]: \`, error);
//                   }
//                 };
//                 loadingTask = pdfjsLib.getDocument({ 
//                   range: transport,
//                   cMapUrl: CMAP_URL,
//                   cMapPacked: CMAP_PACKED,
//                   standardFontDataUrl: STANDARD_FONT_URL 
//                 });

//               } else {
//                 // Loading document.
//                 loadingTask = pdfjsLib.getDocument({
//                   data: data !== null && data !== void 0 ? data : data,
//                   url: url !== null && url !== void 0 ? url : url,
//                   // maxImageSize: MAX_IMAGE_SIZE,
//                   cMapUrl: CMAP_URL,
//                   cMapPacked: CMAP_PACKED,
//                   standardFontDataUrl: STANDARD_FONT_URL
//                   // useSystemFonts: true
//                 });
//               }


//               this.pdfLoadingTask = loadingTask;
//               loadingTask.onProgress = function (progressData) {
//                 self.progress(progressData.loaded / progressData.total);
//               };
//               return loadingTask.promise.then(function (pdfDocument) {
//                 var _window$ReactNativeWe;
//                 // Document loaded, specifying document for the viewer.
//                 self.pdfDocument = pdfDocument;
//                 self.pdfViewer.setDocument(pdfDocument);
//                 self.pdfLinkService.setDocument(pdfDocument);
//                 self.pdfHistory.initialize({
//                   fingerprint: pdfDocument.fingerprints[0]
//                 });
//                 // self.loadingBar.hide();
//                 // window.ReactNativeWebView
//                 (_window$ReactNativeWe = window.ReactNativeWebView) === null || _window$ReactNativeWe === void 0 || _window$ReactNativeWe.postMessage("vcnact¬:pagesCount=" + pdfDocument.numPages);
//                 self.setTitleUsingMetadata(pdfDocument);
//               }, function (exception) {
//                 const message = exception && exception.message;
//                 const l10n = self.l10n;
//                 let loadingErrorMessage;
//                 if (exception instanceof pdfjsLib.InvalidPDFException) {
//                   // change error message also for other builds
//                   loadingErrorMessage = l10n.get("invalid_file_error", null, "Invalid or corrupted PDF file.");
//                 } else if (exception instanceof pdfjsLib.MissingPDFException) {
//                   // special message for missing PDFs
//                   loadingErrorMessage = l10n.get("missing_file_error", null, "Missing PDF file.");
//                 } else if (exception instanceof pdfjsLib.UnexpectedResponseException) {
//                   loadingErrorMessage = l10n.get("unexpected_response_error", null, "Unexpected server response.");
//                 } else {
//                   loadingErrorMessage = l10n.get("loading_error", null, "An error occurred while loading the PDF.");
//                 }
//                 loadingErrorMessage.then(function (msg) {
//                   // self.error(msg, {
//                   //   message
//                   // });
//                   // alert("Oops\\n There was a")
//                 });
//                 // self.loadingBar.hide();
//               });
//             },
//             /**
//             * Closes opened PDF document.
//             * @returns {Promise} - Returns the promise, which is resolved when all
//             *                      destruction is completed.
//             */
//             close() {
//               const errorWrapper = document.getElementById("errorWrapper");
//               errorWrapper.hidden = true;
//               if (!this.pdfLoadingTask) {
//                 return Promise.resolve();
//               }
//               const promise = this.pdfLoadingTask.destroy();
//               this.pdfLoadingTask = null;
//               if (this.pdfDocument) {
//                 this.pdfDocument = null;
//                 this.pdfViewer.setDocument(null);
//                 this.pdfLinkService.setDocument(null, null);
//                 if (this.pdfHistory) {
//                   this.pdfHistory.reset();
//                 }
//               }
//               return promise;
//             },
//             get loadingBar() {
//               // const bar = document.getElementById("loadingBar");
//               // return pdfjsLib.shadow(this, "loadingBar", new pdfjsViewer.ProgressBar(bar));
//             },
//             setTitleUsingUrl: function pdfViewSetTitleUsingUrl(url) {
//               this.url = url;
//               let title = pdfjsLib.getFilenameFromUrl(url) || url;
//               try {
//                 title = decodeURIComponent(title);
//               } catch (_unused) {
//                 // decodeURIComponent may throw URIError,
//                 // fall back to using the unprocessed url in that case
//               }
//               this.setTitle(title);
//             },
//             setTitleUsingMetadata(pdfDocument) {
//               const self = this;
//               pdfDocument.getMetadata().then(function (data) {
//                 const info = data.info,
//                   metadata = data.metadata;
//                 self.documentInfo = info;
//                 self.metadata = metadata;

//                 // Provides some basic debug information
//                 // console.log(
//                 //   "PDF " +
//                 //     pdfDocument.fingerprints[0] +
//                 //     " [" +
//                 //     info.PDFFormatVersion +
//                 //     " " +
//                 //     (info.Producer || "-").trim() +
//                 //     " / " +
//                 //     (info.Creator || "-").trim() +
//                 //     "]" +
//                 //     " (PDF.js: " +
//                 //     (pdfjsLib.version || "-") +
//                 //     ")"
//                 // );

//                 let pdfTitle;
//                 if (metadata && metadata.has("dc:title")) {
//                   const title = metadata.get("dc:title");
//                   // Ghostscript sometimes returns 'Untitled', so prevent setting the
//                   // title to 'Untitled.
//                   if (title !== "Untitled") {
//                     pdfTitle = title;
//                   }
//                 }
//                 if (!pdfTitle && info && info.Title) {
//                   pdfTitle = info.Title;
//                 }
//                 if (pdfTitle) {
//                   self.setTitle(pdfTitle + " - " + document.title);
//                 }
//               });
//             },
//             setTitle: function pdfViewSetTitle(title) {
//               document.title = title;
//               // document.getElementById("title").textContent = title;
//             },

//             error: function pdfViewError(message, moreInfo) {
//               const l10n = this.l10n;
//               const moreInfoText = [l10n.get("error_version_info", {
//                 version: pdfjsLib.version || "?",
//                 build: pdfjsLib.build || "?"
//               }, "PDF.js v{{version}} (build: {{build}})")];
//               if (moreInfo) {
//                 moreInfoText.push(l10n.get("error_message", {
//                   message: moreInfo.message
//                 }, "Message: {{message}}"));
//                 if (moreInfo.stack) {
//                   moreInfoText.push(l10n.get("error_stack", {
//                     stack: moreInfo.stack
//                   }, "Stack: {{stack}}"));
//                 } else {
//                   if (moreInfo.filename) {
//                     moreInfoText.push(l10n.get("error_file", {
//                       file: moreInfo.filename
//                     }, "File: {{file}}"));
//                   }
//                   if (moreInfo.lineNumber) {
//                     moreInfoText.push(l10n.get("error_line", {
//                       line: moreInfo.lineNumber
//                     }, "Line: {{line}}"));
//                   }
//                 }
//               }
//               const errorWrapper = document.getElementById("errorWrapper");
//               errorWrapper.hidden = false;
//               const errorMessage = document.getElementById("errorMessage");
//               errorMessage.textContent = message;
//               const closeButton = document.getElementById("errorClose");
//               closeButton.onclick = function () {
//                 errorWrapper.hidden = true;
//               };
//               const errorMoreInfo = document.getElementById("errorMoreInfo");
//               const moreInfoButton = document.getElementById("errorShowMore");
//               const lessInfoButton = document.getElementById("errorShowLess");
//               moreInfoButton.onclick = function () {
//                 errorMoreInfo.hidden = false;
//                 moreInfoButton.hidden = true;
//                 lessInfoButton.hidden = false;
//                 errorMoreInfo.style.height = errorMoreInfo.scrollHeight + "px";
//               };
//               lessInfoButton.onclick = function () {
//                 errorMoreInfo.hidden = true;
//                 moreInfoButton.hidden = false;
//                 lessInfoButton.hidden = true;
//               };
//               moreInfoButton.hidden = false;
//               lessInfoButton.hidden = true;
//               Promise.all(moreInfoText).then(function (parts) {
//                 errorMoreInfo.value = parts.join("\\n");
//               });
//             },
//             progress: function pdfViewProgress(level) {
//               const percent = Math.round(level * 100);
//               // Updating the bar if value increases.
//               // if (percent > this.loadingBar.percent || isNaN(percent)) {
//               //   this.loadingBar.percent = percent;
//               // }
//             },
//             get pagesCount() {
//               return this.pdfDocument.numPages;
//             },
//             get page() {
//               return this.pdfViewer.currentPageNumber;
//             },
//             set page(val) {
//               this.pdfViewer.currentPageNumber = val;
//             },
//             _accumulateTicks(ticks, prop) {
//               if (this[prop] > 0 && ticks < 0 || this[prop] < 0 && ticks > 0) {
//                 this[prop] = 0;
//               }
//               this[prop] += ticks;
//               const wholeTicks = Math.trunc(this[prop]);
//               this[prop] -= wholeTicks;
//               return wholeTicks;
//             },
//             _accumulateFactor(previousScale, factor, prop) {
//               if (factor === 1) {
//                 return 1;
//               }
//               if (this[prop] > 1 && factor < 1 || this[prop] < 1 && factor > 1) {
//                 this[prop] = 1;
//               }
//               const newFactor = Math.floor(previousScale * factor * this[prop] * 100) / (100 * previousScale);
//               this[prop] = factor / newFactor;
//               return newFactor;
//             },
//             _centerAtPos(previousScale, x, y) {
//               const {
//                 pdfViewer
//               } = this;
//               const scaleDiff = pdfViewer.currentScale / previousScale - 1;
//               if (scaleDiff !== 0) {
//                 const [top, left] = pdfViewer.containerTopLeft;
//                 pdfViewer.container.scrollLeft += (x - left) * scaleDiff;
//                 pdfViewer.container.scrollTop += (y - top) * scaleDiff;
//               }
//             },
//             webViewerTouchStart: function webViewerTouchStart(evt) {
//               // if (this.pdfViewer.isInPresentationMode || evt.touches.length < 2) {
//               if (evt.touches.length < 2) {
//                 return;
//               }
//               evt.preventDefault();
//               if (evt.touches.length !== 2) {
//                 MPF._touchInfo = null;
//                 return;
//               }
//               let [touch0, touch1] = evt.touches;
//               if (touch0.identifier > touch1.identifier) {
//                 [touch0, touch1] = [touch1, touch0];
//               }
//               MPF._touchInfo = {
//                 touch0X: touch0.pageX,
//                 touch0Y: touch0.pageY,
//                 touch1X: touch1.pageX,
//                 touch1Y: touch1.pageY
//               };
//             },
//             webViewerTouchMove: function webViewerTouchMove(evt) {
//               if (!MPF._touchInfo || evt.touches.length !== 2) {
//                 return;
//               }
//               const {
//                 pdfViewer,
//                 _touchInfo,
//                 supportsPinchToZoom
//               } = MPF;
//               let [touch0, touch1] = evt.touches;
//               if (touch0.identifier > touch1.identifier) {
//                 [touch0, touch1] = [touch1, touch0];
//               }
//               const {
//                 pageX: page0X,
//                 pageY: page0Y
//               } = touch0;
//               const {
//                 pageX: page1X,
//                 pageY: page1Y
//               } = touch1;
//               const {
//                 touch0X: pTouch0X,
//                 touch0Y: pTouch0Y,
//                 touch1X: pTouch1X,
//                 touch1Y: pTouch1Y
//               } = _touchInfo;
//               if (Math.abs(pTouch0X - page0X) <= 1 && Math.abs(pTouch0Y - page0Y) <= 1 && Math.abs(pTouch1X - page1X) <= 1 && Math.abs(pTouch1Y - page1Y) <= 1) {
//                 return;
//               }
//               _touchInfo.touch0X = page0X;
//               _touchInfo.touch0Y = page0Y;
//               _touchInfo.touch1X = page1X;
//               _touchInfo.touch1Y = page1Y;
//               if (pTouch0X === page0X && pTouch0Y === page0Y) {
//                 const v1X = pTouch1X - page0X;
//                 const v1Y = pTouch1Y - page0Y;
//                 const v2X = page1X - page0X;
//                 const v2Y = page1Y - page0Y;
//                 const det = v1X * v2Y - v1Y * v2X;
//                 if (Math.abs(det) > 0.02 * Math.hypot(v1X, v1Y) * Math.hypot(v2X, v2Y)) {
//                   return;
//                 }
//               } else if (pTouch1X === page1X && pTouch1Y === page1Y) {
//                 const v1X = pTouch0X - page1X;
//                 const v1Y = pTouch0Y - page1Y;
//                 const v2X = page0X - page1X;
//                 const v2Y = page0Y - page1Y;
//                 const det = v1X * v2Y - v1Y * v2X;
//                 if (Math.abs(det) > 0.02 * Math.hypot(v1X, v1Y) * Math.hypot(v2X, v2Y)) {
//                   return;
//                 }
//               } else {
//                 const diff0X = page0X - pTouch0X;
//                 const diff1X = page1X - pTouch1X;
//                 const diff0Y = page0Y - pTouch0Y;
//                 const diff1Y = page1Y - pTouch1Y;
//                 const dotProduct = diff0X * diff1X + diff0Y * diff1Y;
//                 if (dotProduct >= 0) {
//                   return;
//                 }
//               }
//               evt.preventDefault();
//               const distance = Math.hypot(page0X - page1X, page0Y - page1Y) || 1;
//               const pDistance = Math.hypot(pTouch0X - pTouch1X, pTouch0Y - pTouch1Y) || 1;
//               const previousScale = MPF.pdfViewer.currentScale;
//               if (supportsPinchToZoom) {
//                 const newScaleFactor = MPF._accumulateFactor(previousScale, distance / pDistance, "_touchUnusedFactor");
//                 if (newScaleFactor < 1) {
//                   MPF.zoomOut(null, newScaleFactor);
//                 } else if (newScaleFactor > 1) {
//                   MPF.zoomIn(null, newScaleFactor);
//                 } else {
//                   return;
//                 }
//               } else {
//                 const PIXELS_PER_LINE_SCALE = 30;
//                 const ticks = MPF._accumulateTicks((distance - pDistance) / PIXELS_PER_LINE_SCALE, "_touchUnusedTicks");
//                 if (ticks < 0) {
//                   MPF.zoomOut(-ticks);
//                 } else if (ticks > 0) {
//                   MPF.zoomIn(ticks);
//                 } else {
//                   return;
//                 }
//               }
//               MPF._centerAtPos(previousScale, (page0X + page1X) / 2, (page0Y + page1Y) / 2);
//             },
//             webViewerTouchEnd: function webViewerTouchEnd(evt) {
//               if (!MPF._touchInfo) {
//                 return;
//               }
//               evt.preventDefault();
//               MPF._touchInfo = null;
//               MPF._touchUnusedTicks = 0;
//               MPF._touchUnusedFactor = 1;
//             },
//             zoomIn(steps, scaleFactor) {
//               if (this.pdfViewer.isInPresentationMode) {
//                 return;
//               }
//               this.pdfViewer.increaseScale({
//                 // drawingDelay: 400,
//                 steps,
//                 scaleFactor
//               });
//             },
//             zoomOut(steps, scaleFactor) {
//               if (this.pdfViewer.isInPresentationMode) {
//                 return;
//               }
//               this.pdfViewer.decreaseScale({
//                 // drawingDelay: 400,
//                 steps,
//                 scaleFactor
//               });
//             },
//             zoomReset() {
//               if (this.pdfViewer.isInPresentationMode) {
//                 return;
//               }
//               this.pdfViewer.currentScaleValue = DEFAULT_SCALE_VALUE;
//             },
//             zoomInBut: function pdfViewZoomIn(ticks) {
//               // console.log(--ticks)
//               let newScale = this.pdfViewer.currentScale;
//               do {
//                 newScale = (newScale * DEFAULT_SCALE_DELTA).toFixed(2);
//                 newScale = Math.ceil(newScale * 10) / 10;
//                 newScale = Math.min(MAX_SCALE, newScale);
//               } while (--ticks && newScale < MAX_SCALE);
//               this.pdfViewer.currentScaleValue = newScale;
//             },
//             zoomOutBut: function pdfViewZoomOut(ticks) {
//               // console.log(ticks)
//               let newScale = this.pdfViewer.currentScale;
//               do {
//                 newScale = (newScale / DEFAULT_SCALE_DELTA).toFixed(2);
//                 newScale = Math.floor(newScale * 10) / 10;
//                 newScale = Math.max(MIN_SCALE, newScale);
//               } while (--ticks && newScale > MIN_SCALE);
//               this.pdfViewer.currentScaleValue = newScale;
//             },
//             // async getPageText(pn) {
//             //   const pageNumber = parseInt(pn);
//             //   let page = await this.pdfDocument.getPage(pageNumber);
//             //   let textContent = await page.getTextContent({
//             //     disableNormalization: true
//             //   });

//             //   // New changes 2
//             //   let newFonts = [];
//             //   let newFontNames = [];
//             //   for (let [key, value] of ascentCache) {
//             //     if (!this.currentFonts.includes(key)) {
//             //       newFonts.push(key);
//             //       newFonts.push(value);
//             //       newFontNames.push(key);
//             //     }
//             //   }

//             //   // New Code
//             //   let pageRect = page.view;
//             //   let shouldBreak = false;
//             //   let lastString = "";
//             //   const styles = textContent.styles;
//             //   let textString = "";
//             //   textContent.items.map(function (s) {
//             //     if (s.str !== "" && s.str != undefined) {
//             //       let tm = s.transform;
//             //       let fontName = styles[s.fontName]["fontFamily"];
//             //       // New changes
//             //       let isVerticalFont = styles[s.fontName]["vertical"] ? 1 : 0;
//             //       let isParagraph = false;
//             //       if (shouldBreak && s.str[0] === s.str[0].toUpperCase() && lastString.trim().slice(-1) != ",") {
//             //         isParagraph = true;
//             //       }
//             //       shouldBreak = false;
//             //       if (s.str.trim() !== "") {
//             //         lastString = s.str;
//             //       }
//             //       // New transform
//             //       textString += (isParagraph ? "vxmt$%!§§Paragraph=" : "") + "vxmt$%!§§Text=" + s.str + "vxmt$%!§§fontName=" + fontName + "vxmt$%!§§transform=" + \`\${tm[0]},\${tm[1]},\${tm[2]},\${tm[3]},\${tm[4]},\${tm[5]},\${s.width},\${isVerticalFont}\` + "vxmt$%!§§hasEOL=" + s.hasEOL + "vxmt$%!§§endObj";
//             //     } else if (s.str == "") {
//             //       shouldBreak = true;
//             //       // console.log(s);
//             //     }
//             //   });
//             //   textString = textString.substring(0, textString.length - 15);
//             //   // New changes 2
//             //   this.currentFonts = this.currentFonts.concat(newFontNames);
//             //   const result = \`\${pageNumber}=vxmt$%!§§pageNumber\${newFonts}=vxmt$%!§§fontAscent\${pageRect}=vxmt$%!§§pageRect\${textString}\`;
//             //   // Final changes
//             //   let _window$ReactNativeWe4;
//             //   await (_window$ReactNativeWe4 = window.ReactNativeWebView) === null || _window$ReactNativeWe4 === void 0 || _window$ReactNativeWe4.postMessage("vcnact¬:pageText=" + result);
//             //   // return result;

//             //   // New Code end
//             // },

//             // // Add a page to the queue with optional urgency
//             // addPageToQueue(pageNumber, isUrgent = false) {
//             //   const task = { pageNumber, isUrgent };
//             //   if (!this.queue){
//             //     this.queue = []
//             //   }

//             //   // If urgent, add to the front of the queue
//             //   if (isUrgent) {
//             //     this.queue.unshift(task);
//             //   } else {
//             //     this.queue.push(task);
//             //   }

//             //   // Automatically call processQueue if no batch is in progress
//             //   if (!this.isProcessing) {
//             //     this.processQueue();
//             //   }
//             // },

//             // // Process the queue one page at a time
//             // async processQueue() {
//             // // alert("here")
//             //   if (this.isProcessing) return; // Prevent concurrent processing

//             //   this.isProcessing = true;
//             //   this.batchSize  = 1

//             //   // Process one page at a time
//             //   while (this.queue.length > 0) {
//             //     const taskToProcess = this.queue.splice(0, this.batchSize)[0]; // Remove 1 task from the queue
//             //     await this.getPageText(taskToProcess.pageNumber);

//             //     // Once the current page is done, check if more tasks exist
//             //     if (this.queue.length > 0) {
//             //       continue; // Process the next task
//             //     }
//             //   }
//             //   // alert("hello")

//             //   this.isProcessing = false; // Mark processing complete
//             // },

//             // highlightWord(ssi, sso, esi, eso, pi) {
//             //   try {
//             //     const startSpanIndex=parseInt(ssi),
//             //     startSpanOffset=parseInt(sso),
//             //     endSpanIndex=parseInt(esi),
//             //     endSpanOffset=parseInt(eso),
//             //     pageIndex=parseInt(pi);
//             //     let id = 0;
//             //     let textLayer = document.querySelector(\`[data-page-number='\${pageIndex + 1}']\`).getElementsByClassName("textLayer")[0];
//             //     if (!textLayer) {
//             //       return;
//             //     }
//             //     if (highlightedWordSpans.length > 0) {
//             //       for (let span of highlightedWordSpans) {
//             //         span.innerHTML = span.innerHTML.split(/<\\/?span[^>]*>/g).join("");
//             //       }
//             //       highlightedWordSpans = [];
//             //     }
//             //     let spanArray = textLayer.querySelectorAll("span.vcntext");
//             //     for (let i = startSpanIndex; i < endSpanIndex + 1; i++) {
//             //       let currentSpan = spanArray[i];
//             //       let startIndex, endIndex;
//             //       let currentWord;
//             //       if (startSpanIndex === endSpanIndex) {
//             //         startIndex = startSpanOffset;
//             //         endIndex = endSpanOffset;
//             //         currentWord = currentSpan.innerHTML.substring(startIndex, endIndex);
//             //       } else if (i === startSpanIndex) {
//             //         startIndex = startSpanOffset;
//             //         currentWord = currentSpan.innerHTML.substring(startIndex);
//             //       } else if (i === endSpanIndex) {
//             //         endIndex = endSpanOffset;
//             //         currentWord = currentSpan.innerHTML.substring(0, endIndex);
//             //       } else {
//             //         currentWord = currentSpan.innerHTML;
//             //       }
//             //       // let backgroundColor = "yellow"
//             //       currentWord = \`<span id='vcnword\${++id}' class='vcnword'>\${currentWord}</span>\`;
//             //       let startText = startIndex !== undefined ? currentSpan.innerHTML.substring(0, startIndex) : "";
//             //       let endText = endIndex !== undefined && endIndex != currentSpan.innerHTML.length ? currentSpan.innerHTML.substring(endIndex) : "";
//             //       currentSpan.innerHTML = startText + currentWord + endText;
//             //       highlightedWordSpans.push(currentSpan);
//             //     }
//             //   } catch (_unused2) {
//             //     ;
//             //   }
//             // },
//             // highlightSentence(rect, hLayer, sentenceId, pageIndex) {
//             //   try {
//             //     let span = document.createElement("span");
//             //     span.style.left = rect.left;
//             //     span.style.top = rect.top;
//             //     span.style.width = rect.width;
//             //     span.style.height = rect.height;
//             //     span.className = \`vcnsen\${pageIndex}_\${sentenceId} vcnsentence\`;

//             //     if (rect.angle !== 0) {
//             //       span.style.transform = \`rotate(\${rect.angle}deg)\`;
//             //     }
//             //     span.addEventListener("click", function (event) {
//             //       // Sentence click handler
//             //       var _window$ReactNativeWe4;
//             //       (_window$ReactNativeWe4 = window.ReactNativeWebView) === null || _window$ReactNativeWe4 === void 0 || _window$ReactNativeWe4.postMessage("vcnact¬:selectedSentence=" + event.target.classList[0].split("vcnsen")[1]);
//             //       MPF.selectSentence(event.target.classList[0]);
//             //     });
//             //     hLayer.appendChild(span);
//             //   } catch (_unused3) {
//             //     ;
//             //   }
//             // },
//             // selectSentence(className) {
//             //   let currentSelection = document.querySelectorAll(".vcnselectedsen");
//             //   currentSelection.forEach(function (span) {
//             //     return span.classList.remove("vcnselectedsen");
//             //   });
//             //   let newSpans = document.querySelectorAll(\`.\${className}\`);
//             //   newSpans.forEach(function (span) {
//             //     return span.classList.add("vcnselectedsen");
//             //   });
//             // },
//             // highlightPageSentences(sentencesRectList, pageIndex) {
//             //   // let pageIndex = 0;
//             //   try {
//             //     const parsedSentencesRectList = JSON.parse(sentencesRectList);
//             //     const pi = parseInt(pageIndex);
//             //     // let textLayer = document.querySelector(\`[data-page-number='\${pi + 1}']\`).getElementsByClassName("textLayer")[0];
//             //     let highlightLayer = document.querySelector(\`[data-page-number='\${pi + 1}']\`).getElementsByClassName("highlightLayer")[0];
//             //     let count = 0;
//             //     for (let sentenceRects of parsedSentencesRectList) {
//             //       for (let rect of sentenceRects) {
//             //         MPF.highlightSentence(rect, highlightLayer, count, pageIndex);
//             //       }
//             //       count++;
//             //     }
//             //   } catch (_unused4) {
//             //     ;
//             //   }
//             // },
//             // highlightWordBridge(wordMarker, pageIndex) {
//             //   try {
//             //     const wm = JSON.parse(wordMarker);
//             //     const pi = parseInt(pageIndex);
//             //     MPF.highlightWord(wm.startSpanId, wm.startSpanOffset, wm.endSpanId, wm.endSpanOffset, pi);
//             //   } catch (_unused5) {
//             //     ;
//             //   }
//             // },
//             // toggleTextSelection(enable){
//             //   function addStyle() {
//             //     let style = document.getElementById('text-selection-style');
//             //     // Create and append the <style> element with an ID
//             //     if (!style){
//             //       style = document.createElement('style');
//             //       style.id = 'text-selection-style';
//             //       document.head.appendChild(style);
//             //     }

//             //     // Add a CSS rule
//             //     const sheet = style.sheet;
//             //     sheet.insertRule('.vcnsentence { pointer-events: none; }', 0);
//             //   }

//             //   function removeStyle() {
//             //     // Select the style element by ID
//             //     const style = document.getElementById('text-selection-style');
//             //     if (style) {
//             //       const sheet = style.sheet;
//             //       // Remove the rule
//             //       sheet.deleteRule(0);
//             //       const sel = window.getSelection ? window.getSelection() : document.selection;
//             //       if (sel){
//             //         sel.empty();
//             //       }
//             //     }
//             //   }

//             //   // Example usage
//             //   // Later in the code
//             //   if (enable){
//             //     addStyle();
//             //   } else{
//             //     removeStyle();
//             //     console.log("StyleRemoved")
//             //   }
//             // },
//             initUI: function pdfViewInitUI() {
//               const eventBus = new pdfjsViewer.EventBus();
//               this.eventBus = eventBus;
//               const linkService = new pdfjsViewer.PDFLinkService({
//                 eventBus,
//                 'externalLinkEnabled': true,
//                 'externalLinkRel': 'noopener noreferrer nofollow',
//                 'externalLinkTarget': 2 // Blank
//               });

//               this.pdfLinkService = linkService;
//               this.l10n = pdfjsViewer.NullL10n;

//               // Add find controller
//               const pdfFindController = new pdfjsViewer.PDFFindController({
//                 eventBus,
//                 linkService: linkService
//               });
//               //Add scripting
//               // (Optionally) enable scripting support.
//               const pdfScriptingManager = new pdfjsViewer.PDFScriptingManager({
//                 eventBus,
//                 sandboxBundleSrc: SANDBOX_BUNDLE_SRC
//               });
//               const container = document.getElementById("viewerContainer");
//               const pdfViewer = new pdfjsViewer.PDFViewer({
//                 container,
//                 eventBus,
//                 linkService,
//                 l10n: this.l10n,
//                 // maxCanvasPixels: MAX_CANVAS_PIXELS,
//                 textLayerMode: TEXT_LAYER_MODE,
//                 findController: pdfFindController,
//                 scriptingManager: pdfScriptingManager,
//                 removePageBorders: true
//               });
//               this.pdfViewer = pdfViewer;
//               linkService.setViewer(pdfViewer);
//               pdfScriptingManager.setViewer(pdfViewer);
//               this.pdfHistory = new pdfjsViewer.PDFHistory({
//                 eventBus,
//                 linkService
//               });
//               linkService.setHistory(this.pdfHistory);

//               // linkService.setF(pdfViewer)
//               // this.pdfViewer.setFindController(pdfFindController);

//               eventBus._on("pagesloaded", function () {
//                 // pdfViewer.currentPageNumber = 5;
//                 // alert("here")
//               });
//               window.addEventListener("touchstart", MPF.webViewerTouchStart, {
//                 passive: false
//               });
//               window.addEventListener("touchmove", MPF.webViewerTouchMove, {
//                 passive: false
//               });
//               window.addEventListener("touchend", MPF.webViewerTouchEnd, {
//                 passive: false
//               });

//               // document.getElementById("previous").addEventListener("click", function () {
//               //   MPF.page--;
//               // });

//               // document.getElementById("next").addEventListener("click", function () {
//               //   MPF.page++;
//               // });

//               // document.getElementById("zoomIn").addEventListener("click", function () {
//               //   MPF.zoomInBut();
//               //   // console.log("here")
//               // });

//               // document.getElementById("zoomOut").addEventListener("click", function () {
//               //   MPF.zoomOutBut();
//               // });

//               // document
//               //   .getElementById("pageNumber")
//               //   .addEventListener("click", function () {
//               //     this.select();
//               //   });

//               // document
//               //   .getElementById("pageNumber")
//               //   .addEventListener("change", function () {
//               // MPF.page = this.value | 0;

//               //     // Ensure that the page number input displays the correct value,
//               //     // even if the value entered by the user was invalid
//               //     // (e.g. a floating point number).
//               //     if (this.value !== MPF.page.toString()) {
//               //       this.value = MPF.page;
//               //     }
//               //   });

//               eventBus.on("pagesinit", function () {
//                 // We can use pdfViewer now, e.g. let's change default scale.
//                 pdfViewer.currentScaleValue = DEFAULT_SCALE_VALUE;
//                 MIN_SCALE = MPF.pdfViewer.currentScale;
//               });
//               //   // pdfViewer.currentScaleValue ='0.8';
//               //   var SEARCH_FOR = "Nutritive muscular"

//               //   if (SEARCH_FOR) { // We can try search for things
//               //     MPF.eventBus.dispatch('find', {
//               //       query: SEARCH_FOR, 
//               //       type: "highlightallchange", 
//               //       highlightAll: true,
//               //       // type,
//               //       // query: this.findField.value,
//               //       // caseSensitive: this.caseSensitive.checked,
//               //       // entireWord: this.entireWord.checked,
//               //       // highlightAll: this.highlightAll.checked,
//               //       // findPrevious: findPrev,
//               //       // matchDiacritics: this.matchDiacritics.checked
//               //   });
//               //   }
//               // });

//               eventBus.on("updatefindmatchescount", function (evt) {
//                 var _window$ReactNativeWe2;
//                 // const matchesCount = JSON.stringify(evt.matchesCount);
//                 (_window$ReactNativeWe2 = window.ReactNativeWebView) === null || _window$ReactNativeWe2 === void 0 || _window$ReactNativeWe2.postMessage("vcnact¬:matchesCount=" + "current=" + evt.matchesCount.current + "totalMatchesCount=" + evt.matchesCount.total);
//               });
//               eventBus.on("updatefindcontrolstate", function (evt) {
//                 var _window$ReactNativeWe3;
//                 const state = evt.state;
//                 // let a = {...evt, evt.state}
//                 // const matchesCount = JSON.stringify({...evt, evt.source: ""});
//                 // const matchesCount = evt.matchesCount;
//                 (_window$ReactNativeWe3 = window.ReactNativeWebView) === null || _window$ReactNativeWe3 === void 0 || _window$ReactNativeWe3.postMessage("vcnact¬:findState=" + "state=" + state + "previous=" + evt.previous + "current=" + evt.matchesCount.current + "totalMatchesCount=" + evt.matchesCount.total);
//               });
//               eventBus.on("pagechanging", function (evt) {
//                 var _window$ReactNativeWe4;
//                 const page = evt.pageNumber;
//                 (_window$ReactNativeWe4 = window.ReactNativeWebView) === null || _window$ReactNativeWe4 === void 0 || _window$ReactNativeWe4.postMessage("vcnact¬:currentPage=" + page);
//               })
//               eventBus.on("textlayerrendered", function (evt) {
//                 var _window$ReactNativeWe4;
//                 const page = evt.pageNumber;
//                 (_window$ReactNativeWe4 = window.ReactNativeWebView) === null || _window$ReactNativeWe4 === void 0 || _window$ReactNativeWe4.postMessage("vcnact¬:pageTextLayerRendered=" + page);
//               })
//               eventBus.on("textlayerdestroyed", function (evt) {
//                 var _window$ReactNativeWe4;
//                 const page = evt.pageNumber;
//                 (_window$ReactNativeWe4 = window.ReactNativeWebView) === null || _window$ReactNativeWe4 === void 0 || _window$ReactNativeWe4.postMessage("vcnact¬:pageTextLayerDestroyed=" + page);
//               })

//                 // const numPages = MPF.pagesCount;

//                 // document.getElementById("pageNumber").value = page;
//                 // document.getElementById("previous").disabled = page <= 1;
//                 // document.getElementById("next").disabled = page >= numPages;
//               // }
//               // true
//               // );

//               document.addEventListener("click", function (evt) {
//                 var _window$ReactNativeWe5;
//                 (_window$ReactNativeWe5 = window.ReactNativeWebView) === null || _window$ReactNativeWe5 === void 0 || _window$ReactNativeWe5.postMessage("vcnact¬:click=" + true);
//               });
//             }
//           };
//           window.MPF = MPF;
//           document.addEventListener("DOMContentLoaded", function () {
//             MPF.initUI();
//             // Add queue here
//             t689();
//           }, true);
//           // document.addEventListener("build", async function(){
//           //   window.alert("event picked")
//           //   // MPF.open({
//           //   //     url: ''
//           //   // });
//           // })

//           // // // The offsetParent is not set until the PDF.js iframe or object is visible;
//           // // // waiting for first animation.
//           // const animationStarted = new Promise(function (resolve) {
//           //   window.requestAnimationFrame(resolve);
//           // });

//           // // // // We need to delay opening until all HTML is loaded.
//           // animationStarted.then(async function () {
//           //   // MPF.open({
//           //   //   url: DEFAULT_URL
//           //   //   // data: aman
//           //   // });
//           //   const event = new Event("build");
//           //   alert("about to dispatch")
//           //   document.dispatchEvent(event);
//           // });
//           `


// const viewer = `
//           "use strict";
//           self.hasGetTransform = CanvasRenderingContext2D.prototype.getTransform !== undefined;
//           // self.hasGetTransform = false;
//           loadPolyfill();
//           if (!hasGetTransform) {
//             loadEnhanceCtx();
//           }
//           if (!pdfjsLib.getDocument || !pdfjsViewer.PDFViewer) {
//             // eslint-disable-next-line no-alert
//             alert("Error");
//           }
//           const MAX_CANVAS_PIXELS = 0; // CSS-only zooming.
//           const TEXT_LAYER_MODE = 1; // DISABLE
//           const MAX_IMAGE_SIZE = 102400 * 102400;
//           const CMAP_URL = "${PDF_SRC_FOLDER}/cmaps/";
//           const CMAP_PACKED = true;
//           const STANDARD_FONT_URL = "${PDF_SRC_FOLDER}/standard_fonts/";
//           const SANDBOX_BUNDLE_SRC = "${PDF_SRC_FOLDER}/build/pdf.sandbox.js";
//           pdfjsLib.GlobalWorkerOptions.workerSrc = self.workerSource;
//           // pdfjsLib.GlobalWorkerOptions.workerSrc = "${PDF_SRC_FOLDER}/build/pdf.worker.js";
//           // const DEFAULT_URL = "${PDF_SRC_FOLDER}/def.pdf";
//           const DEFAULT_URL = "${PDF_DEFAULT_URL}";
//           const DEFAULT_SCALE_DELTA = 1.1;
//           const MAX_SCALE = 10.0;
//           const DEFAULT_SCALE_VALUE = "page-width";
//           window.MIN_SCALE = 1;
//           window.isLandScape = false;
//           window.highlightedWordSpans = [];
//           window.animationStarted =  false;

//           class RequestResponseManager {
//             constructor() {
//               this.requests = new Map();
//               this.currentId = 0;
//             }

//             generateId() {
//               return this.currentId++;
//             }

//             createRequest(customId = "") {
//               const id = customId || \`\${this.generateId()}\`;

//               const promise = new Promise((resolve, reject) => {
//                 this.requests.set(id, { resolve, reject });
//               });

//               return { id, promise };
//             }

//             resolveRequest(id, data) {
//               const handlers = this.requests.get(id);
//               if (handlers) {
//                 handlers.resolve(data);
//                 this.requests.delete(id);
//               } else {
//                 console.warn(\`Request with id \${id} not found.\`);
//               }
//             }

//             rejectRequest(id, error) {
//               const handlers = this.requests.get(id);
//               if (handlers) {
//                 handlers.reject(error);
//                 this.requests.delete(id);
//               } else {
//                 console.warn(\`Request with id \${id} not found.\`);
//               }
//             }
//           }


//           const MPF = {
//             pdfLoadingTask: null,
//             pdfDocument: null,
//             pdfViewer: null,
//             pdfHistory: null,
//             pdfLinkService: null,
//             pdfFindController: null,
//             eventBus: null,
//             _touchInfo: null,
//             supportsPinchToZoom: true,
//             _touchUnusedFactor: 1,
//             _touchUnusedTicks: 0,
//             // Custom Variable
//             currentFonts: [],
//             requestResponseManager: null,
//             rangeRequestResponseHandler(id, data, responseType = "resolve"){
//               // alert("HI");
//               if(responseType === "resolve") {
//                 MPF.requestResponseManager.resolveRequest(id, data);

//               } else {
              
//               }
//             },
//             rangeRequestHandler(start, end){
//               const reqId = \`\${start}_\${end}\`
//               const requestInfo = MPF.requestResponseManager.createRequest(reqId);
//               const { id, promise } = requestInfo;
//               // alert("HI")
//               var _window$ReactNativeWe2;
//               (_window$ReactNativeWe2 = window.ReactNativeWebView) === null || _window$ReactNativeWe2 === void 0 || _window$ReactNativeWe2.postMessage("vcnact¬:fetchData=" + reqId);
//               // promise.then((chunk)=>{

//               // })
//               // .catch(()=>{})
//               return promise;


              
//             },
//             /**
//             * Opens PDF document specified by URL.
//             * @returns {Promise} - Returns the promise, which is resolved when document
//             *                      is opened.
//             */
//             open(params) {
//               if (this.pdfLoadingTask) {
//                 // We need to destroy already opened document
//                 return this.close().then(function () {
//                   // ... and repeat the open() call.
//                   return this.open(params);
//                 }.bind(this));
//               }
//               const url = params.url;
//               const data = params.data;
//               const self = this;
//               // this.setTitleUsingUrl(url);

//               this.requestResponseManager = new RequestResponseManager();
              
//               let loadingTask;
              
//               if (params.shouldUseRange) {
//                 window.fetches = 0;
//                 window.subArrays = [];
//                 window.initialDataLength = 4000;
//                 // alert(params.fileLength)
//                 const transport = new pdfjsLib.PDFDataRangeTransport(parseInt(params.fileLength), params.initialData);
//                 transport.requestDataRange = async function (begin, end) {
                  
//                   try {
//                     fetches++;
//                     // Fetch chunk
//                     // console.log()
//                     // alert(MPF.rangeRequestHandler);
//                     const chunk = await MPF.rangeRequestHandler(begin, end);
//                     // alert("hgdg")
                    
//                     subArrays.push(chunk);

//                     transport.onDataProgress(initialDataLength);
//                     transport.onDataRange(begin, chunk);  // Notify PDF.js of the data chunk
//                   } catch (error) {
//                     console.error(\`Error reading range [\${begin}, \${end}]: \`, error);
//                   }
//                 };
//                 loadingTask = pdfjsLib.getDocument({ 
//                   range: transport,
//                   cMapUrl: CMAP_URL,
//                   cMapPacked: CMAP_PACKED,
//                   standardFontDataUrl: STANDARD_FONT_URL 
//                 });

//               } else {
//                 // Loading document.
//                 loadingTask = pdfjsLib.getDocument({
//                   data: data !== null && data !== void 0 ? data : data,
//                   url: url !== null && url !== void 0 ? url : url,
//                   // maxImageSize: MAX_IMAGE_SIZE,
//                   cMapUrl: CMAP_URL,
//                   cMapPacked: CMAP_PACKED,
//                   standardFontDataUrl: STANDARD_FONT_URL
//                   // useSystemFonts: true
//                 });
//               }


//               this.pdfLoadingTask = loadingTask;
//               loadingTask.onProgress = function (progressData) {
//                 self.progress(progressData.loaded / progressData.total);
//               };
//               return loadingTask.promise.then(function (pdfDocument) {
//                 var _window$ReactNativeWe;
//                 // Document loaded, specifying document for the viewer.
//                 self.pdfDocument = pdfDocument;
//                 self.pdfViewer.setDocument(pdfDocument);
//                 self.pdfLinkService.setDocument(pdfDocument);
//                 self.pdfHistory.initialize({
//                   fingerprint: pdfDocument.fingerprints[0]
//                 });
//                 // self.loadingBar.hide();
//                 // window.ReactNativeWebView
//                 (_window$ReactNativeWe = window.ReactNativeWebView) === null || _window$ReactNativeWe === void 0 || _window$ReactNativeWe.postMessage("vcnact¬:pagesCount=" + pdfDocument.numPages);
//                 self.setTitleUsingMetadata(pdfDocument);
//               }, function (exception) {
//                 const message = exception && exception.message;
//                 const l10n = self.l10n;
//                 let loadingErrorMessage;
//                 if (exception instanceof pdfjsLib.InvalidPDFException) {
//                   // change error message also for other builds
//                   loadingErrorMessage = l10n.get("invalid_file_error", null, "Invalid or corrupted PDF file.");
//                 } else if (exception instanceof pdfjsLib.MissingPDFException) {
//                   // special message for missing PDFs
//                   loadingErrorMessage = l10n.get("missing_file_error", null, "Missing PDF file.");
//                 } else if (exception instanceof pdfjsLib.UnexpectedResponseException) {
//                   loadingErrorMessage = l10n.get("unexpected_response_error", null, "Unexpected server response.");
//                 } else {
//                   loadingErrorMessage = l10n.get("loading_error", null, "An error occurred while loading the PDF.");
//                 }
//                 loadingErrorMessage.then(function (msg) {
//                   // self.error(msg, {
//                   //   message
//                   // });
//                   // alert("Oops\\n There was a")
//                 });
//                 // self.loadingBar.hide();
//               });
//             },
//             /**
//             * Closes opened PDF document.
//             * @returns {Promise} - Returns the promise, which is resolved when all
//             *                      destruction is completed.
//             */
//             close() {
//               const errorWrapper = document.getElementById("errorWrapper");
//               errorWrapper.hidden = true;
//               if (!this.pdfLoadingTask) {
//                 return Promise.resolve();
//               }
//               const promise = this.pdfLoadingTask.destroy();
//               this.pdfLoadingTask = null;
//               if (this.pdfDocument) {
//                 this.pdfDocument = null;
//                 this.pdfViewer.setDocument(null);
//                 this.pdfLinkService.setDocument(null, null);
//                 if (this.pdfHistory) {
//                   this.pdfHistory.reset();
//                 }
//               }
//               return promise;
//             },
//             get loadingBar() {
//               // const bar = document.getElementById("loadingBar");
//               // return pdfjsLib.shadow(this, "loadingBar", new pdfjsViewer.ProgressBar(bar));
//             },
//             setTitleUsingUrl: function pdfViewSetTitleUsingUrl(url) {
//               this.url = url;
//               let title = pdfjsLib.getFilenameFromUrl(url) || url;
//               try {
//                 title = decodeURIComponent(title);
//               } catch (_unused) {
//                 // decodeURIComponent may throw URIError,
//                 // fall back to using the unprocessed url in that case
//               }
//               this.setTitle(title);
//             },
//             setTitleUsingMetadata(pdfDocument) {
//               const self = this;
//               pdfDocument.getMetadata().then(function (data) {
//                 const info = data.info,
//                   metadata = data.metadata;
//                 self.documentInfo = info;
//                 self.metadata = metadata;

//                 // Provides some basic debug information
//                 // console.log(
//                 //   "PDF " +
//                 //     pdfDocument.fingerprints[0] +
//                 //     " [" +
//                 //     info.PDFFormatVersion +
//                 //     " " +
//                 //     (info.Producer || "-").trim() +
//                 //     " / " +
//                 //     (info.Creator || "-").trim() +
//                 //     "]" +
//                 //     " (PDF.js: " +
//                 //     (pdfjsLib.version || "-") +
//                 //     ")"
//                 // );

//                 let pdfTitle;
//                 if (metadata && metadata.has("dc:title")) {
//                   const title = metadata.get("dc:title");
//                   // Ghostscript sometimes returns 'Untitled', so prevent setting the
//                   // title to 'Untitled.
//                   if (title !== "Untitled") {
//                     pdfTitle = title;
//                   }
//                 }
//                 if (!pdfTitle && info && info.Title) {
//                   pdfTitle = info.Title;
//                 }
//                 if (pdfTitle) {
//                   self.setTitle(pdfTitle + " - " + document.title);
//                 }
//               });
//             },
//             setTitle: function pdfViewSetTitle(title) {
//               document.title = title;
//               // document.getElementById("title").textContent = title;
//             },

//             error: function pdfViewError(message, moreInfo) {
//               const l10n = this.l10n;
//               const moreInfoText = [l10n.get("error_version_info", {
//                 version: pdfjsLib.version || "?",
//                 build: pdfjsLib.build || "?"
//               }, "PDF.js v{{version}} (build: {{build}})")];
//               if (moreInfo) {
//                 moreInfoText.push(l10n.get("error_message", {
//                   message: moreInfo.message
//                 }, "Message: {{message}}"));
//                 if (moreInfo.stack) {
//                   moreInfoText.push(l10n.get("error_stack", {
//                     stack: moreInfo.stack
//                   }, "Stack: {{stack}}"));
//                 } else {
//                   if (moreInfo.filename) {
//                     moreInfoText.push(l10n.get("error_file", {
//                       file: moreInfo.filename
//                     }, "File: {{file}}"));
//                   }
//                   if (moreInfo.lineNumber) {
//                     moreInfoText.push(l10n.get("error_line", {
//                       line: moreInfo.lineNumber
//                     }, "Line: {{line}}"));
//                   }
//                 }
//               }
//               const errorWrapper = document.getElementById("errorWrapper");
//               errorWrapper.hidden = false;
//               const errorMessage = document.getElementById("errorMessage");
//               errorMessage.textContent = message;
//               const closeButton = document.getElementById("errorClose");
//               closeButton.onclick = function () {
//                 errorWrapper.hidden = true;
//               };
//               const errorMoreInfo = document.getElementById("errorMoreInfo");
//               const moreInfoButton = document.getElementById("errorShowMore");
//               const lessInfoButton = document.getElementById("errorShowLess");
//               moreInfoButton.onclick = function () {
//                 errorMoreInfo.hidden = false;
//                 moreInfoButton.hidden = true;
//                 lessInfoButton.hidden = false;
//                 errorMoreInfo.style.height = errorMoreInfo.scrollHeight + "px";
//               };
//               lessInfoButton.onclick = function () {
//                 errorMoreInfo.hidden = true;
//                 moreInfoButton.hidden = false;
//                 lessInfoButton.hidden = true;
//               };
//               moreInfoButton.hidden = false;
//               lessInfoButton.hidden = true;
//               Promise.all(moreInfoText).then(function (parts) {
//                 errorMoreInfo.value = parts.join("\\n");
//               });
//             },
//             progress: function pdfViewProgress(level) {
//               const percent = Math.round(level * 100);
//               // Updating the bar if value increases.
//               // if (percent > this.loadingBar.percent || isNaN(percent)) {
//               //   this.loadingBar.percent = percent;
//               // }
//             },
//             get pagesCount() {
//               return this.pdfDocument.numPages;
//             },
//             get page() {
//               return this.pdfViewer.currentPageNumber;
//             },
//             set page(val) {
//               this.pdfViewer.currentPageNumber = val;
//             },
//             _accumulateTicks(ticks, prop) {
//               if (this[prop] > 0 && ticks < 0 || this[prop] < 0 && ticks > 0) {
//                 this[prop] = 0;
//               }
//               this[prop] += ticks;
//               const wholeTicks = Math.trunc(this[prop]);
//               this[prop] -= wholeTicks;
//               return wholeTicks;
//             },
//             _accumulateFactor(previousScale, factor, prop) {
//               if (factor === 1) {
//                 return 1;
//               }
//               if (this[prop] > 1 && factor < 1 || this[prop] < 1 && factor > 1) {
//                 this[prop] = 1;
//               }
//               const newFactor = Math.floor(previousScale * factor * this[prop] * 100) / (100 * previousScale);
//               this[prop] = factor / newFactor;
//               return newFactor;
//             },
//             _centerAtPos(previousScale, x, y) {
//               const {
//                 pdfViewer
//               } = this;
//               const scaleDiff = pdfViewer.currentScale / previousScale - 1;
//               if (scaleDiff !== 0) {
//                 const [top, left] = pdfViewer.containerTopLeft;
//                 pdfViewer.container.scrollLeft += (x - left) * scaleDiff;
//                 pdfViewer.container.scrollTop += (y - top) * scaleDiff;
//               }
//             },
//             webViewerTouchStart: function webViewerTouchStart(evt) {
//               // if (this.pdfViewer.isInPresentationMode || evt.touches.length < 2) {
//               if (evt.touches.length < 2) {
//                 return;
//               }
//               evt.preventDefault();
//               if (evt.touches.length !== 2) {
//                 MPF._touchInfo = null;
//                 return;
//               }
//               let [touch0, touch1] = evt.touches;
//               if (touch0.identifier > touch1.identifier) {
//                 [touch0, touch1] = [touch1, touch0];
//               }
//               MPF._touchInfo = {
//                 touch0X: touch0.pageX,
//                 touch0Y: touch0.pageY,
//                 touch1X: touch1.pageX,
//                 touch1Y: touch1.pageY
//               };
//             },
//             webViewerTouchMove: function webViewerTouchMove(evt) {
//               if (!MPF._touchInfo || evt.touches.length !== 2) {
//                 return;
//               }
//               const {
//                 pdfViewer,
//                 _touchInfo,
//                 supportsPinchToZoom
//               } = MPF;
//               let [touch0, touch1] = evt.touches;
//               if (touch0.identifier > touch1.identifier) {
//                 [touch0, touch1] = [touch1, touch0];
//               }
//               const {
//                 pageX: page0X,
//                 pageY: page0Y
//               } = touch0;
//               const {
//                 pageX: page1X,
//                 pageY: page1Y
//               } = touch1;
//               const {
//                 touch0X: pTouch0X,
//                 touch0Y: pTouch0Y,
//                 touch1X: pTouch1X,
//                 touch1Y: pTouch1Y
//               } = _touchInfo;
//               if (Math.abs(pTouch0X - page0X) <= 1 && Math.abs(pTouch0Y - page0Y) <= 1 && Math.abs(pTouch1X - page1X) <= 1 && Math.abs(pTouch1Y - page1Y) <= 1) {
//                 return;
//               }
//               _touchInfo.touch0X = page0X;
//               _touchInfo.touch0Y = page0Y;
//               _touchInfo.touch1X = page1X;
//               _touchInfo.touch1Y = page1Y;
//               if (pTouch0X === page0X && pTouch0Y === page0Y) {
//                 const v1X = pTouch1X - page0X;
//                 const v1Y = pTouch1Y - page0Y;
//                 const v2X = page1X - page0X;
//                 const v2Y = page1Y - page0Y;
//                 const det = v1X * v2Y - v1Y * v2X;
//                 if (Math.abs(det) > 0.02 * Math.hypot(v1X, v1Y) * Math.hypot(v2X, v2Y)) {
//                   return;
//                 }
//               } else if (pTouch1X === page1X && pTouch1Y === page1Y) {
//                 const v1X = pTouch0X - page1X;
//                 const v1Y = pTouch0Y - page1Y;
//                 const v2X = page0X - page1X;
//                 const v2Y = page0Y - page1Y;
//                 const det = v1X * v2Y - v1Y * v2X;
//                 if (Math.abs(det) > 0.02 * Math.hypot(v1X, v1Y) * Math.hypot(v2X, v2Y)) {
//                   return;
//                 }
//               } else {
//                 const diff0X = page0X - pTouch0X;
//                 const diff1X = page1X - pTouch1X;
//                 const diff0Y = page0Y - pTouch0Y;
//                 const diff1Y = page1Y - pTouch1Y;
//                 const dotProduct = diff0X * diff1X + diff0Y * diff1Y;
//                 if (dotProduct >= 0) {
//                   return;
//                 }
//               }
//               evt.preventDefault();
//               const distance = Math.hypot(page0X - page1X, page0Y - page1Y) || 1;
//               const pDistance = Math.hypot(pTouch0X - pTouch1X, pTouch0Y - pTouch1Y) || 1;
//               const previousScale = MPF.pdfViewer.currentScale;
//               if (supportsPinchToZoom) {
//                 const newScaleFactor = MPF._accumulateFactor(previousScale, distance / pDistance, "_touchUnusedFactor");
//                 if (newScaleFactor < 1) {
//                   MPF.zoomOut(null, newScaleFactor);
//                 } else if (newScaleFactor > 1) {
//                   MPF.zoomIn(null, newScaleFactor);
//                 } else {
//                   return;
//                 }
//               } else {
//                 const PIXELS_PER_LINE_SCALE = 30;
//                 const ticks = MPF._accumulateTicks((distance - pDistance) / PIXELS_PER_LINE_SCALE, "_touchUnusedTicks");
//                 if (ticks < 0) {
//                   MPF.zoomOut(-ticks);
//                 } else if (ticks > 0) {
//                   MPF.zoomIn(ticks);
//                 } else {
//                   return;
//                 }
//               }
//               MPF._centerAtPos(previousScale, (page0X + page1X) / 2, (page0Y + page1Y) / 2);
//             },
//             webViewerTouchEnd: function webViewerTouchEnd(evt) {
//               if (!MPF._touchInfo) {
//                 return;
//               }
//               evt.preventDefault();
//               MPF._touchInfo = null;
//               MPF._touchUnusedTicks = 0;
//               MPF._touchUnusedFactor = 1;
//             },
//             zoomIn(steps, scaleFactor) {
//               if (this.pdfViewer.isInPresentationMode) {
//                 return;
//               }
//               this.pdfViewer.increaseScale({
//                 // drawingDelay: 400,
//                 steps,
//                 scaleFactor
//               });
//             },
//             zoomOut(steps, scaleFactor) {
//               if (this.pdfViewer.isInPresentationMode) {
//                 return;
//               }
//               this.pdfViewer.decreaseScale({
//                 // drawingDelay: 400,
//                 steps,
//                 scaleFactor
//               });
//             },
//             zoomReset() {
//               if (this.pdfViewer.isInPresentationMode) {
//                 return;
//               }
//               this.pdfViewer.currentScaleValue = DEFAULT_SCALE_VALUE;
//             },
//             zoomInBut: function pdfViewZoomIn(ticks) {
//               // console.log(--ticks)
//               let newScale = this.pdfViewer.currentScale;
//               do {
//                 newScale = (newScale * DEFAULT_SCALE_DELTA).toFixed(2);
//                 newScale = Math.ceil(newScale * 10) / 10;
//                 newScale = Math.min(MAX_SCALE, newScale);
//               } while (--ticks && newScale < MAX_SCALE);
//               this.pdfViewer.currentScaleValue = newScale;
//             },
//             zoomOutBut: function pdfViewZoomOut(ticks) {
//               // console.log(ticks)
//               let newScale = this.pdfViewer.currentScale;
//               do {
//                 newScale = (newScale / DEFAULT_SCALE_DELTA).toFixed(2);
//                 newScale = Math.floor(newScale * 10) / 10;
//                 newScale = Math.max(MIN_SCALE, newScale);
//               } while (--ticks && newScale > MIN_SCALE);
//               this.pdfViewer.currentScaleValue = newScale;
//             },
//             // async getPageText(pn) {
//             //   const pageNumber = parseInt(pn);
//             //   let page = await this.pdfDocument.getPage(pageNumber);
//             //   let textContent = await page.getTextContent({
//             //     disableNormalization: true
//             //   });

//             //   // New changes 2
//             //   let newFonts = [];
//             //   let newFontNames = [];
//             //   for (let [key, value] of ascentCache) {
//             //     if (!this.currentFonts.includes(key)) {
//             //       newFonts.push(key);
//             //       newFonts.push(value);
//             //       newFontNames.push(key);
//             //     }
//             //   }

//             //   // New Code
//             //   let pageRect = page.view;
//             //   let shouldBreak = false;
//             //   let lastString = "";
//             //   const styles = textContent.styles;
//             //   let textString = "";
//             //   textContent.items.map(function (s) {
//             //     if (s.str !== "" && s.str != undefined) {
//             //       let tm = s.transform;
//             //       let fontName = styles[s.fontName]["fontFamily"];
//             //       // New changes
//             //       let isVerticalFont = styles[s.fontName]["vertical"] ? 1 : 0;
//             //       let isParagraph = false;
//             //       if (shouldBreak && s.str[0] === s.str[0].toUpperCase() && lastString.trim().slice(-1) != ",") {
//             //         isParagraph = true;
//             //       }
//             //       shouldBreak = false;
//             //       if (s.str.trim() !== "") {
//             //         lastString = s.str;
//             //       }
//             //       // New transform
//             //       textString += (isParagraph ? "vxmt$%!§§Paragraph=" : "") + "vxmt$%!§§Text=" + s.str + "vxmt$%!§§fontName=" + fontName + "vxmt$%!§§transform=" + \`\${tm[0]},\${tm[1]},\${tm[2]},\${tm[3]},\${tm[4]},\${tm[5]},\${s.width},\${isVerticalFont}\` + "vxmt$%!§§hasEOL=" + s.hasEOL + "vxmt$%!§§endObj";
//             //     } else if (s.str == "") {
//             //       shouldBreak = true;
//             //       // console.log(s);
//             //     }
//             //   });
//             //   textString = textString.substring(0, textString.length - 15);
//             //   // New changes 2
//             //   this.currentFonts = this.currentFonts.concat(newFontNames);
//             //   const result = \`\${pageNumber}=vxmt$%!§§pageNumber\${newFonts}=vxmt$%!§§fontAscent\${pageRect}=vxmt$%!§§pageRect\${textString}\`;
//             //   // Final changes
//             //   let _window$ReactNativeWe4;
//             //   await (_window$ReactNativeWe4 = window.ReactNativeWebView) === null || _window$ReactNativeWe4 === void 0 || _window$ReactNativeWe4.postMessage("vcnact¬:pageText=" + result);
//             //   // return result;

//             //   // New Code end
//             // },

//             // // Add a page to the queue with optional urgency
//             // addPageToQueue(pageNumber, isUrgent = false) {
//             //   const task = { pageNumber, isUrgent };
//             //   if (!this.queue){
//             //     this.queue = []
//             //   }

//             //   // If urgent, add to the front of the queue
//             //   if (isUrgent) {
//             //     this.queue.unshift(task);
//             //   } else {
//             //     this.queue.push(task);
//             //   }

//             //   // Automatically call processQueue if no batch is in progress
//             //   if (!this.isProcessing) {
//             //     this.processQueue();
//             //   }
//             // },

//             // // Process the queue one page at a time
//             // async processQueue() {
//             // // alert("here")
//             //   if (this.isProcessing) return; // Prevent concurrent processing

//             //   this.isProcessing = true;
//             //   this.batchSize  = 1

//             //   // Process one page at a time
//             //   while (this.queue.length > 0) {
//             //     const taskToProcess = this.queue.splice(0, this.batchSize)[0]; // Remove 1 task from the queue
//             //     await this.getPageText(taskToProcess.pageNumber);

//             //     // Once the current page is done, check if more tasks exist
//             //     if (this.queue.length > 0) {
//             //       continue; // Process the next task
//             //     }
//             //   }
//             //   // alert("hello")

//             //   this.isProcessing = false; // Mark processing complete
//             // },

//             // highlightWord(ssi, sso, esi, eso, pi) {
//             //   try {
//             //     const startSpanIndex=parseInt(ssi),
//             //     startSpanOffset=parseInt(sso),
//             //     endSpanIndex=parseInt(esi),
//             //     endSpanOffset=parseInt(eso),
//             //     pageIndex=parseInt(pi);
//             //     let id = 0;
//             //     let textLayer = document.querySelector(\`[data-page-number='\${pageIndex + 1}']\`).getElementsByClassName("textLayer")[0];
//             //     if (!textLayer) {
//             //       return;
//             //     }
//             //     if (highlightedWordSpans.length > 0) {
//             //       for (let span of highlightedWordSpans) {
//             //         span.innerHTML = span.innerHTML.split(/<\\/?span[^>]*>/g).join("");
//             //       }
//             //       highlightedWordSpans = [];
//             //     }
//             //     let spanArray = textLayer.querySelectorAll("span.vcntext");
//             //     for (let i = startSpanIndex; i < endSpanIndex + 1; i++) {
//             //       let currentSpan = spanArray[i];
//             //       let startIndex, endIndex;
//             //       let currentWord;
//             //       if (startSpanIndex === endSpanIndex) {
//             //         startIndex = startSpanOffset;
//             //         endIndex = endSpanOffset;
//             //         currentWord = currentSpan.innerHTML.substring(startIndex, endIndex);
//             //       } else if (i === startSpanIndex) {
//             //         startIndex = startSpanOffset;
//             //         currentWord = currentSpan.innerHTML.substring(startIndex);
//             //       } else if (i === endSpanIndex) {
//             //         endIndex = endSpanOffset;
//             //         currentWord = currentSpan.innerHTML.substring(0, endIndex);
//             //       } else {
//             //         currentWord = currentSpan.innerHTML;
//             //       }
//             //       // let backgroundColor = "yellow"
//             //       currentWord = \`<span id='vcnword\${++id}' class='vcnword'>\${currentWord}</span>\`;
//             //       let startText = startIndex !== undefined ? currentSpan.innerHTML.substring(0, startIndex) : "";
//             //       let endText = endIndex !== undefined && endIndex != currentSpan.innerHTML.length ? currentSpan.innerHTML.substring(endIndex) : "";
//             //       currentSpan.innerHTML = startText + currentWord + endText;
//             //       highlightedWordSpans.push(currentSpan);
//             //     }
//             //   } catch (_unused2) {
//             //     ;
//             //   }
//             // },
//             // highlightSentence(rect, hLayer, sentenceId, pageIndex) {
//             //   try {
//             //     let span = document.createElement("span");
//             //     span.style.left = rect.left;
//             //     span.style.top = rect.top;
//             //     span.style.width = rect.width;
//             //     span.style.height = rect.height;
//             //     span.className = \`vcnsen\${pageIndex}_\${sentenceId} vcnsentence\`;

//             //     if (rect.angle !== 0) {
//             //       span.style.transform = \`rotate(\${rect.angle}deg)\`;
//             //     }
//             //     span.addEventListener("click", function (event) {
//             //       // Sentence click handler
//             //       var _window$ReactNativeWe4;
//             //       (_window$ReactNativeWe4 = window.ReactNativeWebView) === null || _window$ReactNativeWe4 === void 0 || _window$ReactNativeWe4.postMessage("vcnact¬:selectedSentence=" + event.target.classList[0].split("vcnsen")[1]);
//             //       MPF.selectSentence(event.target.classList[0]);
//             //     });
//             //     hLayer.appendChild(span);
//             //   } catch (_unused3) {
//             //     ;
//             //   }
//             // },
//             // selectSentence(className) {
//             //   let currentSelection = document.querySelectorAll(".vcnselectedsen");
//             //   currentSelection.forEach(function (span) {
//             //     return span.classList.remove("vcnselectedsen");
//             //   });
//             //   let newSpans = document.querySelectorAll(\`.\${className}\`);
//             //   newSpans.forEach(function (span) {
//             //     return span.classList.add("vcnselectedsen");
//             //   });
//             // },
//             // highlightPageSentences(sentencesRectList, pageIndex) {
//             //   // let pageIndex = 0;
//             //   try {
//             //     const parsedSentencesRectList = JSON.parse(sentencesRectList);
//             //     const pi = parseInt(pageIndex);
//             //     // let textLayer = document.querySelector(\`[data-page-number='\${pi + 1}']\`).getElementsByClassName("textLayer")[0];
//             //     let highlightLayer = document.querySelector(\`[data-page-number='\${pi + 1}']\`).getElementsByClassName("highlightLayer")[0];
//             //     let count = 0;
//             //     for (let sentenceRects of parsedSentencesRectList) {
//             //       for (let rect of sentenceRects) {
//             //         MPF.highlightSentence(rect, highlightLayer, count, pageIndex);
//             //       }
//             //       count++;
//             //     }
//             //   } catch (_unused4) {
//             //     ;
//             //   }
//             // },
//             // highlightWordBridge(wordMarker, pageIndex) {
//             //   try {
//             //     const wm = JSON.parse(wordMarker);
//             //     const pi = parseInt(pageIndex);
//             //     MPF.highlightWord(wm.startSpanId, wm.startSpanOffset, wm.endSpanId, wm.endSpanOffset, pi);
//             //   } catch (_unused5) {
//             //     ;
//             //   }
//             // },
//             // toggleTextSelection(enable){
//             //   function addStyle() {
//             //     let style = document.getElementById('text-selection-style');
//             //     // Create and append the <style> element with an ID
//             //     if (!style){
//             //       style = document.createElement('style');
//             //       style.id = 'text-selection-style';
//             //       document.head.appendChild(style);
//             //     }

//             //     // Add a CSS rule
//             //     const sheet = style.sheet;
//             //     sheet.insertRule('.vcnsentence { pointer-events: none; }', 0);
//             //   }

//             //   function removeStyle() {
//             //     // Select the style element by ID
//             //     const style = document.getElementById('text-selection-style');
//             //     if (style) {
//             //       const sheet = style.sheet;
//             //       // Remove the rule
//             //       sheet.deleteRule(0);
//             //       const sel = window.getSelection ? window.getSelection() : document.selection;
//             //       if (sel){
//             //         sel.empty();
//             //       }
//             //     }
//             //   }

//             //   // Example usage
//             //   // Later in the code
//             //   if (enable){
//             //     addStyle();
//             //   } else{
//             //     removeStyle();
//             //     console.log("StyleRemoved")
//             //   }
//             // },
//             initUI: function pdfViewInitUI() {
//               const eventBus = new pdfjsViewer.EventBus();
//               this.eventBus = eventBus;
//               const linkService = new pdfjsViewer.PDFLinkService({
//                 eventBus,
//                 'externalLinkEnabled': true,
//                 'externalLinkRel': 'noopener noreferrer nofollow',
//                 'externalLinkTarget': 2 // Blank
//               });

//               this.pdfLinkService = linkService;
//               this.l10n = pdfjsViewer.NullL10n;

//               // Add find controller
//               const pdfFindController = new pdfjsViewer.PDFFindController({
//                 eventBus,
//                 linkService: linkService
//               });
//               //Add scripting
//               // (Optionally) enable scripting support.
//               const pdfScriptingManager = new pdfjsViewer.PDFScriptingManager({
//                 eventBus,
//                 sandboxBundleSrc: SANDBOX_BUNDLE_SRC
//               });
//               const container = document.getElementById("viewerContainer");
//               const pdfViewer = new pdfjsViewer.PDFViewer({
//                 container,
//                 eventBus,
//                 linkService,
//                 l10n: this.l10n,
//                 // maxCanvasPixels: MAX_CANVAS_PIXELS,
//                 textLayerMode: TEXT_LAYER_MODE,
//                 findController: pdfFindController,
//                 scriptingManager: pdfScriptingManager,
//                 removePageBorders: true
//               });
//               this.pdfViewer = pdfViewer;
//               linkService.setViewer(pdfViewer);
//               pdfScriptingManager.setViewer(pdfViewer);
//               this.pdfHistory = new pdfjsViewer.PDFHistory({
//                 eventBus,
//                 linkService
//               });
//               linkService.setHistory(this.pdfHistory);

//               // linkService.setF(pdfViewer)
//               // this.pdfViewer.setFindController(pdfFindController);

//               eventBus._on("pagesloaded", function () {
//                 // pdfViewer.currentPageNumber = 5;
//                 // alert("here")
//               });
//               window.addEventListener("touchstart", MPF.webViewerTouchStart, {
//                 passive: false
//               });
//               window.addEventListener("touchmove", MPF.webViewerTouchMove, {
//                 passive: false
//               });
//               window.addEventListener("touchend", MPF.webViewerTouchEnd, {
//                 passive: false
//               });

//               // document.getElementById("previous").addEventListener("click", function () {
//               //   MPF.page--;
//               // });

//               // document.getElementById("next").addEventListener("click", function () {
//               //   MPF.page++;
//               // });

//               // document.getElementById("zoomIn").addEventListener("click", function () {
//               //   MPF.zoomInBut();
//               //   // console.log("here")
//               // });

//               // document.getElementById("zoomOut").addEventListener("click", function () {
//               //   MPF.zoomOutBut();
//               // });

//               // document
//               //   .getElementById("pageNumber")
//               //   .addEventListener("click", function () {
//               //     this.select();
//               //   });

//               // document
//               //   .getElementById("pageNumber")
//               //   .addEventListener("change", function () {
//               // MPF.page = this.value | 0;

//               //     // Ensure that the page number input displays the correct value,
//               //     // even if the value entered by the user was invalid
//               //     // (e.g. a floating point number).
//               //     if (this.value !== MPF.page.toString()) {
//               //       this.value = MPF.page;
//               //     }
//               //   });

//               eventBus.on("pagesinit", function () {
//                 // We can use pdfViewer now, e.g. let's change default scale.
//                 pdfViewer.currentScaleValue = DEFAULT_SCALE_VALUE;
//                 MIN_SCALE = MPF.pdfViewer.currentScale;
//               });
//               //   // pdfViewer.currentScaleValue ='0.8';
//               //   var SEARCH_FOR = "Nutritive muscular"

//               //   if (SEARCH_FOR) { // We can try search for things
//               //     MPF.eventBus.dispatch('find', {
//               //       query: SEARCH_FOR, 
//               //       type: "highlightallchange", 
//               //       highlightAll: true,
//               //       // type,
//               //       // query: this.findField.value,
//               //       // caseSensitive: this.caseSensitive.checked,
//               //       // entireWord: this.entireWord.checked,
//               //       // highlightAll: this.highlightAll.checked,
//               //       // findPrevious: findPrev,
//               //       // matchDiacritics: this.matchDiacritics.checked
//               //   });
//               //   }
//               // });

//               eventBus.on("updatefindmatchescount", function (evt) {
//                 var _window$ReactNativeWe2;
//                 // const matchesCount = JSON.stringify(evt.matchesCount);
//                 (_window$ReactNativeWe2 = window.ReactNativeWebView) === null || _window$ReactNativeWe2 === void 0 || _window$ReactNativeWe2.postMessage("vcnact¬:matchesCount=" + "current=" + evt.matchesCount.current + "totalMatchesCount=" + evt.matchesCount.total);
//               });
//               eventBus.on("updatefindcontrolstate", function (evt) {
//                 var _window$ReactNativeWe3;
//                 const state = evt.state;
//                 // let a = {...evt, evt.state}
//                 // const matchesCount = JSON.stringify({...evt, evt.source: ""});
//                 // const matchesCount = evt.matchesCount;
//                 (_window$ReactNativeWe3 = window.ReactNativeWebView) === null || _window$ReactNativeWe3 === void 0 || _window$ReactNativeWe3.postMessage("vcnact¬:findState=" + "state=" + state + "previous=" + evt.previous + "current=" + evt.matchesCount.current + "totalMatchesCount=" + evt.matchesCount.total);
//               });
//               eventBus.on("pagechanging", function (evt) {
//                 var _window$ReactNativeWe4;
//                 const page = evt.pageNumber;
//                 (_window$ReactNativeWe4 = window.ReactNativeWebView) === null || _window$ReactNativeWe4 === void 0 || _window$ReactNativeWe4.postMessage("vcnact¬:currentPage=" + page);
//               })
//               eventBus.on("textlayerrendered", function (evt) {
//                 var _window$ReactNativeWe4;
//                 const page = evt.pageNumber;
//                 (_window$ReactNativeWe4 = window.ReactNativeWebView) === null || _window$ReactNativeWe4 === void 0 || _window$ReactNativeWe4.postMessage("vcnact¬:pageTextLayerRendered=" + page);
//               })
//               eventBus.on("textlayerdestroyed", function (evt) {
//                 var _window$ReactNativeWe4;
//                 const page = evt.pageNumber;
//                 (_window$ReactNativeWe4 = window.ReactNativeWebView) === null || _window$ReactNativeWe4 === void 0 || _window$ReactNativeWe4.postMessage("vcnact¬:pageTextLayerDestroyed=" + page);
//               })

//                 // const numPages = MPF.pagesCount;

//                 // document.getElementById("pageNumber").value = page;
//                 // document.getElementById("previous").disabled = page <= 1;
//                 // document.getElementById("next").disabled = page >= numPages;
//               // }
//               // true
//               // );

//               document.addEventListener("click", function (evt) {
//                 var _window$ReactNativeWe5;
//                 (_window$ReactNativeWe5 = window.ReactNativeWebView) === null || _window$ReactNativeWe5 === void 0 || _window$ReactNativeWe5.postMessage("vcnact¬:click=" + true);
//               });
//             }
//           };
//           window.MPF = MPF;
//           document.addEventListener("DOMContentLoaded", function () {
//             MPF.initUI();
//             // Add queue here
//             t689();
//           }, true);
//           // document.addEventListener("build", async function(){
//           //   window.alert("event picked")
//           //   // MPF.open({
//           //   //     url: ''
//           //   // });
//           // })

//           // // // The offsetParent is not set until the PDF.js iframe or object is visible;
//           // // // waiting for first animation.
//           // const animationStarted = new Promise(function (resolve) {
//           //   window.requestAnimationFrame(resolve);
//           // });

//           // // // // We need to delay opening until all HTML is loaded.
//           // animationStarted.then(async function () {
//           //   // MPF.open({
//           //   //   url: DEFAULT_URL
//           //   //   // data: aman
//           //   // });
//           //   const event = new Event("build");
//           //   alert("about to dispatch")
//           //   document.dispatchEvent(event);
//           // });
//           `

export default viewer;