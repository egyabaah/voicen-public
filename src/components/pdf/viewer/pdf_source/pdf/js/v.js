import { Platform } from "react-native";

const PDF_SRC_FOLDER = Platform.OS === "android" ? 'file:///android_asset/fonts/assets.bundle' : './assets.bundle';
const PDF_DEFAULT_URL = "";

/** Production */
const viewer = `
    "use strict";const _0x5800be=_0x5c7b;!function(e,t){const n=_0x5c7b,i=_0x8fbb();for(;;)try{if(519576===-parseInt(n(246))/1+-parseInt(n(280))/2+-parseInt(n(347))/3*(parseInt(n(268))/4)+-parseInt(n(207))/5+parseInt(n(252))/6+-parseInt(n(373))/7+parseInt(n(200))/8)break;i.push(i.shift())}catch(e){i.push(i.shift())}}(),self.hasGetTransform=void 0!==CanvasRenderingContext2D[_0x5800be(300)][_0x5800be(283)],loadPolyfill(),!hasGetTransform&&loadEnhanceCtx(),(!pdfjsLib[_0x5800be(257)]||!pdfjsViewer[_0x5800be(324)])&&alert(_0x5800be(323));const MAX_CANVAS_PIXELS=0,TEXT_LAYER_MODE=1,MAX_IMAGE_SIZE=1048576e4,CMAP_URL=_0x5800be(284),CMAP_PACKED=!0,STANDARD_FONT_URL=_0x5800be(330),SANDBOX_BUNDLE_SRC=_0x5800be(235);pdfjsLib[_0x5800be(342)].workerSrc=self[_0x5800be(153)];const DEFAULT_URL=_0x5800be(307),DEFAULT_SCALE_DELTA=1.1,MAX_SCALE=10,DEFAULT_SCALE_VALUE="page-width";window[_0x5800be(334)]=1,window[_0x5800be(199)]=!1,window[_0x5800be(210)]=[],window[_0x5800be(305)]=!1;class RequestResponseManager{constructor(){const e=_0x5800be;this[e(356)]=new Map,this[e(372)]=0}[_0x5800be(313)](){return this[_0x5800be(372)]++}[_0x5800be(308)](e=""){const t=e||""+this.generateId(),n=new Promise(((e,n)=>{this.requests.set(t,{resolve:e,reject:n})}));return{id:t,promise:n}}[_0x5800be(338)](e,t){const n=_0x5800be,i=this[n(356)][n(211)](e);i?n(275)===n(154)?(this[n(244)]=null,this[n(212)].setDocument(null),this[n(296)][n(254)](null,null),this[n(181)]&&this[n(181)][n(361)]()):(i[n(273)](t),this[n(356)][n(161)](e)):console[n(327)](n(255)+e+" not found.")}[_0x5800be(180)](e,t){const n=_0x5800be,i=this.requests[n(211)](e);i?(i[n(217)](t),this[n(356)][n(161)](e)):n(185)!==n(302)?console[n(327)](n(255)+e+n(224)):_0x2a8104=_0x1f8da8}}function _0x5c7b(e,t){const n=_0x8fbb();return(_0x5c7b=function(e,t){return n[e-=153]})(e,t)}function _0x8fbb(){const e=["HERNy","webViewerTouchStart","scrollTop","zoomOut","vcnact¬:findState=","touchend","min","errorClose","3572092dWhUhx","style","abs","DMVkw","obgCO","resolve","bind","VekUs","url","TqMDd","tMAEW","join","2062408DRHjdH","eCUZf","PDF.js v{{version}} (build: {{build}})","getTransform","${PDF_SRC_FOLDER}/cmaps/","QSWSU","currentScaleValue","previous=","currentPageNumber","pagesloaded","increaseScale","pageX","Message: {{message}}","setTitle","touchmove","destroy","pdfLinkService","ReactNativeWebView","promise","requestResponseManager","prototype","container","Vwtnc","close","Error reading range [","animationStarted","pagesinit","${PDF_DEFAULT_URL}","createRequest","EUMZB","l10n","vKfuD","metadata","generateId","invalid_file_error","Olykm","ojAmj","CAyTj","loading_error","has","DOMContentLoaded","pageNumber","gcUcN","Error","PDFViewer","YfbDu","ceil","warn","subArrays","touches","${PDF_SRC_FOLDER}/standard_fonts/","getElementById","errorMessage","_centerAtPos","MIN_SCALE","initialData","eventBus","getMetadata","resolveRequest","currentScale","_touchInfo","length","GlobalWorkerOptions","totalMatchesCount=","onDataRange","hidden","onDataProgress","3jHeBhM","trunc","Stack: {{stack}}","containerTopLeft","title","webViewerTouchMove","error","Invalid or corrupted PDF file.","textlayerrendered","requests","dNJUi","wIaIY","identifier","round","reset","rangeRequestHandler","updatefindcontrolstate","GxXkL","PDFFindController","_touchUnusedTicks","preventDefault","oiNDU","UlKOv","_touchUnusedFactor","postMessage","currentId","3492468tHmqOe","workerSource","gPWGc","previous","pdfLoadingTask","errorWrapper","pageY","juEkY","touch1X","delete","PDFHistory","initUI","state","onclick","yPlkX","RpBue","scrollHeight","missing_file_error","eobxi","xtNMC","lineNumber","vcnact¬:pagesCount=","setHistory","bahNB","click","error_line","stack","touch1Y","rejectRequest","pdfHistory","sWPsi","errorMoreInfo","errorShowLess","lDqpA","toFixed","File: {{file}}","setTitleUsingMetadata","matchesCount","all","numPages","cLmvb","current","vcnact¬:pageTextLayerDestroyed=","initialize","viewerContainer","state=","error_file","isLandScape","23196240wDQANC","vrIld","info","hypot","build","floor","open","3435465EBzKkG","then","addEventListener","highlightedWordSpans","get","pdfViewer","unexpected_response_error","Title","filename","fileLength","reject","GhEbJ","_on","_accumulateFactor","vcnact¬:matchesCount=","error_stack","value"," not found.","vcnact¬:click=","touchstart","dc:title","]: ","aYaAP","version","scrollLeft","total","sXWFk","zoomIn","${PDF_SRC_FOLDER}/build/pdf.sandbox.js","lWpze","message","MPF","setViewer","vekQI","fEWre","current=","webViewerTouchEnd","pdfDocument","Unexpected server response.","177087ecwvvi","wbRXz","iDLRS","fetches","vcnact¬:currentPage=","getFilenameFromUrl","5444262evNyYx","push","setDocument","Request with id ","textlayerdestroyed","getDocument","CHkRH","MissingPDFException"];return(_0x8fbb=function(){return e})()}const MPF={pdfLoadingTask:null,pdfDocument:null,pdfViewer:null,pdfHistory:null,pdfLinkService:null,pdfFindController:null,eventBus:null,_touchInfo:null,supportsPinchToZoom:!0,_touchUnusedFactor:1,_touchUnusedTicks:0,currentFonts:[],requestResponseManager:null,rangeRequestResponseHandler(e,t,n="resolve"){const i=_0x5800be;n===i(273)&&MPF[i(299)][i(338)](e,t)},rangeRequestHandler(e,t){const n=_0x5800be,i=e+"_"+t,s=MPF[n(299)][n(308)](i),{id:o,promise:r}=s;var a;return null===(a=window.ReactNativeWebView)||void 0===a||a[n(371)]("vcnact¬:fetchData="+i),r},open(e){const t=_0x5800be;if(this[t(156)]){if(t(311)!==t(201))return this[t(303)]()[t(208)](function(){return this.open(e)}[t(274)](this));{var n;const e=_0x2e8ca5[t(164)];null===(n=_0xe041d2[t(297)])||void 0===n||n[t(371)](t(264)+t(197)+e+t(287)+_0x50be8b[t(155)]+t(242)+_0x5ec162[t(189)].current+t(343)+_0x4a7c58.matchesCount[t(232)])}}const i=e[t(276)],s=e.data,o=this;let r;if(this[t(299)]=new RequestResponseManager,e.shouldUseRange){window[t(249)]=0,window[t(328)]=[],window.initialDataLength=4e3;const n=new pdfjsLib.PDFDataRangeTransport(parseInt(e[t(216)]),e[t(335)]);n.requestDataRange=async function(e,i){const s=t;try{fetches++;const t=await MPF[s(362)](e,i);subArrays[s(253)](t),n[s(346)](initialDataLength),n[s(344)](e,t)}catch(t){s(236)!==s(364)?console[s(353)](s(304)+e+", "+i+s(228),t):(_0x52dc8f[s(286)]=_0x41cd6e,_0x5700f9=_0x351e4a[s(212)][s(339)])}},r=pdfjsLib.getDocument({range:n,cMapUrl:CMAP_URL,cMapPacked:true,standardFontDataUrl:STANDARD_FONT_URL})}else{if("oiNDU"!==t(368))return;r=pdfjsLib[t(257)]({data:s,url:i,cMapUrl:CMAP_URL,cMapPacked:true,standardFontDataUrl:STANDARD_FONT_URL})}return this.pdfLoadingTask=r,r.onProgress=function(e){const n=t;if("wbRXz"!==n(247)){let e=this.pdfViewer[n(339)];do{e=(e*_0x49ff7c)[n(186)](2),e=_0x2ee282[n(326)](10*e)/10,e=_0x141845[n(266)](_0x4d3a69,e)}while(--_0x20323a&&e<_0x15281c);this[n(212)][n(286)]=e}else o.progress(e.loaded/e[n(232)])},r[t(298)][t(208)]((function(e){const n=t;var i;o[n(244)]=e,o[n(212)][n(254)](e),o.pdfLinkService.setDocument(e),o.pdfHistory[n(195)]({fingerprint:e.fingerprints[0]}),null===(i=window[n(297)])||void 0===i||i[n(371)](n(173)+e[n(191)]),o[n(188)](e)}),(function(e){const n=t,i=(e&&e[n(237)],o[n(310)]);let s;e instanceof pdfjsLib.InvalidPDFException?s=i[n(211)](n(314),null,n(354)):e instanceof pdfjsLib[n(259)]?s=i[n(211)](n(169),null,"Missing PDF file."):e instanceof pdfjsLib.UnexpectedResponseException?s=i[n(211)](n(213),null,n(245)):n(170)==n(170)?s=i[n(211)](n(318),null,"An error occurred while loading the PDF."):_0x9d5344.warn(n(255)+_0x2191da+n(224)),s[n(208)]((function(e){}))}))},close(){const e=_0x5800be;if(document[e(331)]("errorWrapper")[e(345)]=!0,!this[e(156)]){if(e(229)!=e(229)){if(_0x5a0b0b.getElementById(e(157)).hidden=!0,!this[e(156)])return _0x292ad6.resolve();const t=this[e(156)][e(295)]();return this[e(156)]=null,this[e(244)]&&(this[e(244)]=null,this[e(212)][e(254)](null),this[e(296)].setDocument(null,null),this[e(181)]&&this.pdfHistory[e(361)]()),t}return Promise[e(273)]()}const t=this.pdfLoadingTask[e(295)]();var n;(this.pdfLoadingTask=null,this[e(244)])&&(e(167)!==e(357)?(this[e(244)]=null,this[e(212)][e(254)](null),this[e(296)].setDocument(null,null),this[e(181)]&&this[e(181)][e(361)]()):null===(n=_0x4e4f08[e(297)])||void 0===n||n[e(371)](e(225)+!0));return t},get loadingBar(){},setTitleUsingUrl:function pdfViewSetTitleUsingUrl(e){const t=_0x5800be;this.url=e;let n=pdfjsLib[t(251)](e)||e;try{t(285)==t(285)?n=decodeURIComponent(n):_0x2583b9.push(_0x3a1783.get(t(222),{stack:_0x496cb2[t(178)]},t(349)))}catch(e){}this[t(293)](n)},setTitleUsingMetadata(e){const t=_0x5800be,n=this;e[t(337)]().then((function(e){const i=t,s=e[i(202)],o=e[i(312)];let r;if(n.documentInfo=s,n.metadata=o,o&&o[i(319)](i(227))){if(i(248)===i(317)){(this[_0x1bd081]>0&&_0x3cbcc7<0||this[_0x4c42e9]<0&&_0x513855>0)&&(this[_0x2a9c8a]=0),this[_0xda46fd]+=_0x30423d;const e=_0x577460[i(348)](this[_0x59ba62]);return this[_0x5dbbb1]-=e,e}{const e=o[i(211)](i(227));"Untitled"!==e&&(r=e)}}if(!r&&s&&s[i(214)]){if("vekQI"!==i(240))return this[i(206)](_0x553119);r=s[i(214)]}r&&n[i(293)](r+" - "+document[i(351)])}))},setTitle:function pdfViewSetTitle(e){document[_0x5800be(351)]=e},error:function pdfViewError(e,t){const n=_0x5800be,i=this.l10n,s=[i.get("error_version_info",{version:pdfjsLib[n(230)]||"?",build:pdfjsLib[n(204)]||"?"},n(282))];if(t)if(s[n(253)](i[n(211)]("error_message",{message:t[n(237)]},n(292))),t[n(178)])s[n(253)](i[n(211)]("error_stack",{stack:t[n(178)]},n(349)));else if(t.filename&&s.push(i.get(n(198),{file:t[n(215)]},n(187))),t[n(172)]){if("UjjIB"===n(316))return this[n(244)][n(191)];s[n(253)](i[n(211)](n(177),{line:t[n(172)]},"Line: {{line}}"))}const o=document[n(331)](n(157));o[n(345)]=!1;document[n(331)](n(332)).textContent=e;document[n(331)](n(267))[n(165)]=function(){o[n(345)]=!0};const r=document[n(331)](n(183)),a=document[n(331)]("errorShowMore"),c=document[n(331)](n(184));a[n(165)]=function(){const e=n;"fEWre"===e(241)&&(r.hidden=!1,a.hidden=!0,c[e(345)]=!1,r[e(269)].height=r[e(168)]+"px")},c[n(165)]=function(){const e=n;if(e(233)!=e(233)){const t=_0x2ee87c-_0x59b832,n=_0x4c42a7-_0x19eaef,i=_0x1f9b60-_0x505613,s=_0x215fb5-_0x3cd183,o=t*s-n*i;if(_0xdbff5d[e(270)](o)>.02*_0x211cb7[e(203)](t,n)*_0x29f7da[e(203)](i,s))return}else r.hidden=!0,a[e(345)]=!1,c.hidden=!0},a[n(345)]=!1,c.hidden=!0,Promise[n(190)](s)[n(208)]((function(e){const t=n;r[t(223)]=e[t(279)]("\\\\n")}))},progress:function pdfViewProgress(e){Math[_0x5800be(360)](100*e)},get pagesCount(){return this[_0x5800be(244)].numPages},get page(){const e=_0x5800be;return this[e(212)][e(288)]},set page(e){this[_0x5800be(212)].currentPageNumber=e},_accumulateTicks(e,t){const n=_0x5800be;(this[t]>0&&e<0||this[t]<0&&e>0)&&(this[t]=0),this[t]+=e;const i=Math[n(348)](this[t]);return this[t]-=i,i},_accumulateFactor(e,t,n){const i=_0x5800be;if(1===t){if("yZlmx"!==i(322))return 1;{const e=this[i(356)][i(211)](_0x3e9d1f);e?(e[i(273)](_0x2e6295),this[i(356)].delete(_0x49311a)):_0x158d4f.warn(i(255)+_0x3956ed+i(224))}}(this[n]>1&&t<1||this[n]<1&&t>1)&&(this[n]=1);const s=Math.floor(e*t*this[n]*100)/(100*e);return this[n]=t/s,s},_centerAtPos(e,t,n){const i=_0x5800be,{pdfViewer:s}=this,o=s[i(339)]/e-1;if(0!==o){if(i(166)!=i(166))return;{const[e,r]=s[i(350)];s[i(301)][i(231)]+=(t-r)*o,s[i(301)][i(262)]+=(n-e)*o}}},webViewerTouchStart:function webViewerTouchStart(e){const t=_0x5800be;if(e.touches[t(341)]<2)return;if(e[t(367)](),2!==e[t(329)][t(341)])return void(MPF._touchInfo=null);let[n,i]=e[t(329)];if(n[t(359)]>i[t(359)])if("eCUZf"!==t(281)){var s;const e=_0x4476a0[t(321)];null===(s=_0xc9f3d1[t(297)])||void 0===s||s.postMessage(t(194)+e)}else[n,i]=[i,n];MPF[t(340)]={touch0X:n[t(291)],touch0Y:n.pageY,touch1X:i.pageX,touch1Y:i[t(158)]}},webViewerTouchMove:function webViewerTouchMove(e){const t=_0x5800be;if(!MPF[t(340)]||2!==e[t(329)][t(341)]){if(t(159)==t(159))return;this[t(181)][t(361)]()}const{pdfViewer:n,_touchInfo:i,supportsPinchToZoom:s}=MPF;let[o,r]=e[t(329)];o.identifier>r.identifier&&([o,r]=[r,o]);const{pageX:a,pageY:c}=o,{pageX:u,pageY:l}=r,{touch0X:d,touch0Y:f,touch1X:h,touch1Y:_}=i;if(Math[t(270)](d-a)<=1&&Math[t(270)](f-c)<=1&&Math[t(270)](h-u)<=1&&Math.abs(_-l)<=1)return;if(i.touch0X=a,i.touch0Y=c,i[t(160)]=u,i[t(179)]=l,d===a&&f===c)if(t(218)!==t(315)){const e=h-a,n=_-c,i=u-a,s=l-c,o=e*s-n*i;if(Math.abs(o)>.02*Math[t(203)](e,n)*Math[t(203)](i,s))return}else _0x4ff69c[t(345)]=!0;else if(h===u&&_===l)if(t(258)!=t(258))_0x39103b.warn(t(255)+_0x1f527a+t(224));else{const e=d-u,n=f-l,i=a-u,s=c-l,o=e*s-n*i;if(Math[t(270)](o)>.02*Math.hypot(e,n)*Math[t(203)](i,s))return}else{if((a-d)*(u-h)+(c-f)*(l-_)>=0){if("HtPIA"!==t(271))return;[_0x3b9bf4,_0x382367]=[_0x5c552c,_0x31c0af]}}e[t(367)]();const x=Math[t(203)](a-u,c-l)||1,p=Math[t(203)](d-h,f-_)||1,b=MPF[t(212)][t(339)];if(s){const e=MPF[t(220)](b,x/p,t(370));if(e<1)MPF[t(263)](null,e);else{if(!(e>1))return;if(t(192)!=t(192))return;MPF[t(234)](null,e)}}else if("ZbrzH"===t(272))_0x161da6[t(353)]("Error reading range ["+_0x42b4b8+", "+_0x257714+t(228),_0x117827);else{const e=30,n=MPF._accumulateTicks((x-p)/e,t(366));if(n<0)t(309)==t(309)?MPF[t(263)](-n):_0x3a6e06=_0x174724[t(211)](t(314),null,t(354));else{if(!(n>0))return;MPF[t(234)](n)}}MPF[t(333)](b,(a+u)/2,(c+l)/2)},webViewerTouchEnd:function webViewerTouchEnd(e){const t=_0x5800be;MPF._touchInfo&&(e[t(367)](),MPF[t(340)]=null,MPF[t(366)]=0,MPF._touchUnusedFactor=1)},zoomIn(e,t){const n=_0x5800be;this[n(212)].isInPresentationMode||this[n(212)][n(290)]({steps:e,scaleFactor:t})},zoomOut(e,t){const n=_0x5800be;this.pdfViewer.isInPresentationMode||this[n(212)].decreaseScale({steps:e,scaleFactor:t})},zoomReset(){const e=_0x5800be;if(this.pdfViewer.isInPresentationMode){if(e(369)!==e(277))return;_0x3c4bc7=_0x1f90a9.get(e(169),null,"Missing PDF file.")}this[e(212)].currentScaleValue="page-width"},zoomInBut:function pdfViewZoomIn(e){const t=_0x5800be;let n=this[t(212)].currentScale;do{n=(1.1*n)[t(186)](2),n=Math[t(326)](10*n)/10,n=Math.min(10,n)}while(--e&&n<10);this[t(212)][t(286)]=n},zoomOutBut:function pdfViewZoomOut(e){const t=_0x5800be;let n=this[t(212)][t(339)];do{if("JwYwI"===t(171))return;n=(n/1.1)[t(186)](2),n=Math[t(205)](10*n)/10,n=Math.max(MIN_SCALE,n)}while(--e&&n>MIN_SCALE);this[t(212)].currentScaleValue=n},initUI:function pdfViewInitUI(){const e=_0x5800be,t=new pdfjsViewer.EventBus;this[e(336)]=t;const n=new pdfjsViewer.PDFLinkService({eventBus:t,externalLinkEnabled:!0,externalLinkRel:"noopener noreferrer nofollow",externalLinkTarget:2});this[e(296)]=n,this[e(310)]=pdfjsViewer.NullL10n;const i=new(pdfjsViewer[e(365)])({eventBus:t,linkService:n}),s=new pdfjsViewer.PDFScriptingManager({eventBus:t,sandboxBundleSrc:SANDBOX_BUNDLE_SRC}),o=document[e(331)](e(196)),r=new(pdfjsViewer[e(324)])({container:o,eventBus:t,linkService:n,l10n:this.l10n,textLayerMode:1,findController:i,scriptingManager:s,removePageBorders:!0});this[e(212)]=r,n[e(239)](r),s.setViewer(r),this[e(181)]=new(pdfjsViewer[e(162)])({eventBus:t,linkService:n}),n[e(174)](this[e(181)]),t[e(219)](e(289),(function(){})),window.addEventListener(e(226),MPF[e(261)],{passive:!1}),window.addEventListener(e(294),MPF[e(352)],{passive:!1}),window[e(209)](e(265),MPF[e(243)],{passive:!1}),t.on(e(306),(function(){const t=e;r[t(286)]="page-width",MIN_SCALE=MPF.pdfViewer[t(339)]})),t.on("updatefindmatchescount",(function(t){const n=e;if(n(175)===n(260))return _0x5ed7ac[n(273)]();var i;null===(i=window[n(297)])||void 0===i||i[n(371)](n(221)+n(242)+t[n(189)][n(193)]+n(343)+t[n(189)][n(232)])})),t.on(e(363),(function(t){const n=e;var i;const s=t[n(164)];null===(i=window[n(297)])||void 0===i||i.postMessage(n(264)+n(197)+s+n(287)+t.previous+"current="+t[n(189)].current+n(343)+t[n(189)][n(232)])})),t.on("pagechanging",(function(t){const n=e;if("qvMDX"!==n(358)){var i;const e=t.pageNumber;null===(i=window.ReactNativeWebView)||void 0===i||i.postMessage(n(250)+e)}else this[n(356)]=new _0xd8a43d,this[n(372)]=0})),t.on(e(355),(function(t){const n=e;var i;const s=t[n(321)];null===(i=window[n(297)])||void 0===i||i.postMessage("vcnact¬:pageTextLayerRendered="+s)})),t.on(e(256),(function(t){const n=e;if(n(325)===n(182))_0x5a9cb6.initUI(),_0xccef2a();else{var i;const e=t[n(321)];null===(i=window[n(297)])||void 0===i||i[n(371)]("vcnact¬:pageTextLayerDestroyed="+e)}})),document.addEventListener(e(176),(function(t){const n=e;if("FMwBM"===n(278))return this[n(212)][n(288)];var i;null===(i=window.ReactNativeWebView)||void 0===i||i[n(371)](n(225)+!0)}))}};window[_0x5800be(238)]=MPF,document[_0x5800be(209)](_0x5800be(320),(function(){MPF[_0x5800be(163)](),t689()}),!0);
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