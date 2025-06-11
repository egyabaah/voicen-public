import { Platform } from "react-native";
import * as FileSystem from 'expo-file-system';


// export const isIos = Platform.OS === "ios";
// export const isIos = true;

const PDF_SRC_FOLDER = isIos ?`${FileSystem.bundleDirectory}Assets/assets.bundle` : 'file:///android_res/raw/assets.bundle';

const PDF_DEFAULT_URL = "";

// /** Production */
const viewer = `
    "use strict";function _0x5aa3(e,t){const n=_0x3946();return(_0x5aa3=function(e,t){return n[e-=340]})(e,t)}const _0x1df04a=_0x5aa3;!function(e,t){const n=_0x5aa3,o=_0x3946();for(;;)try{if(813380===parseInt(n(354))/1*(-parseInt(n(412))/2)+-parseInt(n(448))/3*(-parseInt(n(421))/4)+-parseInt(n(438))/5*(parseInt(n(475))/6)+parseInt(n(443))/7+parseInt(n(372))/8*(parseInt(n(458))/9)+parseInt(n(374))/10+parseInt(n(494))/11*(-parseInt(n(384))/12))break;o.push(o.shift())}catch(e){o.push(o.shift())}}(),self[_0x1df04a(462)]=void 0!==CanvasRenderingContext2D.prototype[_0x1df04a(348)],loadPolyfill(),!hasGetTransform&&loadEnhanceCtx(),(!pdfjsLib[_0x1df04a(447)]||!pdfjsViewer[_0x1df04a(367)])&&alert(_0x1df04a(471));const MAX_CANVAS_PIXELS=0,TEXT_LAYER_MODE=1,MAX_IMAGE_SIZE=1048576e4,CMAP_URL="${PDF_SRC_FOLDER}/cmaps/",CMAP_PACKED=!0,STANDARD_FONT_URL="${PDF_SRC_FOLDER}/standard_fonts/",SANDBOX_BUNDLE_SRC=_0x1df04a(497);pdfjsLib[_0x1df04a(490)][_0x1df04a(520)]=self[_0x1df04a(340)];const DEFAULT_URL=_0x1df04a(349),DEFAULT_SCALE_DELTA=1.1,MAX_SCALE=10,DEFAULT_SCALE_VALUE=_0x1df04a(444);window[_0x1df04a(467)]=.25,window[_0x1df04a(487)]=!1,window.highlightedWordSpans=[],window[_0x1df04a(431)]=!1;class RRM{constructor(){const e=_0x1df04a;this.requests=new Map,this[e(455)]=0}gi(){return this.currentId++}cr(e=""){const t=e||""+this.gi(),n=new Promise(((e,n)=>{const o=_0x5aa3;this.requests[o(442)](t,{resolve:e,reject:n})}));return{id:t,promise:n}}resr(e,t){const n=_0x1df04a,o=this[n(420)][n(465)](e);o?(o.resolve(t),this[n(420)][n(437)](e)):console[n(484)](n(460)+e+n(456))}[_0x1df04a(358)](e,t){const n=_0x1df04a,o=this[n(420)][n(465)](e);o?(o[n(450)](t),this.requests[n(437)](e)):console[n(484)](n(460)+e+n(456))}}const MPF={pdfLoadingTask:null,pdfDocument:null,pdfViewer:null,pdfHistory:null,pdfLinkService:null,pdfFindController:null,eventBus:null,_touchInfo:null,supportsPinchToZoom:!0,_touchUnusedFactor:1,_touchUnusedTicks:0,currentFonts:[],rrm:null,rrrh(e,t,n="resolve"){const o=_0x1df04a;n===o(352)&&MPF[o(396)][o(513)](e,t)},rrh(e,t){const n=_0x1df04a,o=e+"_"+t,s=MPF[n(396)].cr(o),{id:r,promise:i}=s;var a;return null===(a=window.ReactNativeWebView)||void 0===a||a.postMessage(n(433)+o),i},open(e){const t=_0x1df04a;if(this[t(488)])return this[t(426)]()[t(468)](function(){return this[t(400)](e)}.bind(this));const n=e[t(459)],o=e.data,s=this;let r;if(this.rrm=new RRM,e[t(387)]){window.fetches=0,window.subArrays=[],window[t(452)]=4e3;const n=new(pdfjsLib[t(380)])(parseInt(e[t(481)]),e[t(355)]);n[t(499)]=async function(e,o){const s=t;try{fetches++;const t=await MPF[s(439)](e,o);subArrays.push(t),n[s(386)](initialDataLength),n[s(435)](e,t)}catch(t){console[s(356)](s(440)+e+", "+o+s(472),t)}},r=pdfjsLib[t(447)]({range:n,cMapUrl:CMAP_URL,cMapPacked:true,standardFontDataUrl:STANDARD_FONT_URL})}else r=pdfjsLib[t(447)]({data:o,url:n,cMapUrl:CMAP_URL,cMapPacked:true,standardFontDataUrl:STANDARD_FONT_URL});return this[t(488)]=r,r[t(495)]=function(e){const n=t;s[n(461)](e[n(404)]/e[n(511)])},r.promise.then((function(e){const n=t;var o;s[n(463)]=e,s[n(363)].setDocument(e),s[n(360)][n(345)](e),s[n(470)][n(394)]({fingerprint:e[n(378)][0]}),null===(o=window.ReactNativeWebView)||void 0===o||o[n(498)](n(469)+e[n(518)]),s[n(370)](e)}),(function(e){const n=t,o=(e&&e.message,s[n(423)]);let r;r=e instanceof pdfjsLib[n(454)]?o[n(465)]("invalid_file_error",null,"Invalid or corrupted PDF file."):e instanceof pdfjsLib[n(344)]?o[n(465)](n(474),null,n(482)):e instanceof pdfjsLib[n(496)]?o[n(465)]("unexpected_response_error",null,n(519)):o[n(465)](n(383),null,n(388)),r.then((function(e){}))}))},close(){const e=_0x1df04a;if(document[e(501)](e(369))[e(393)]=!0,!this[e(488)])return Promise[e(352)]();const t=this[e(488)][e(419)]();return this.pdfLoadingTask=null,this[e(463)]&&(this[e(463)]=null,this.pdfViewer[e(345)](null),this[e(360)].setDocument(null,null),this[e(470)]&&this.pdfHistory[e(451)]()),t},get loadingBar(){},setTitleUsingUrl:function pdfViewSetTitleUsingUrl(e){this[_0x1df04a(459)]=e;let t=pdfjsLib.getFilenameFromUrl(e)||e;try{t=decodeURIComponent(t)}catch(e){}this.setTitle(t)},setTitleUsingMetadata(e){const t=_0x1df04a,n=this;e[t(493)]()[t(468)]((function(e){const o=t,s=e.info,r=e[o(445)];let i;if(n[o(430)]=s,n[o(445)]=r,r&&r[o(368)]("dc:title")){const e=r[o(465)](o(418));"Untitled"!==e&&(i=e)}!i&&s&&s[o(417)]&&(i=s[o(417)]),i&&n.setTitle(i+o(416)+document.title)}))},setTitle:function pdfViewSetTitle(e){document[_0x1df04a(371)]=e},error:function pdfViewError(e,t){const n=_0x1df04a,o=this[n(423)],s=[o[n(465)](n(479),{version:pdfjsLib[n(507)]||"?",build:pdfjsLib[n(515)]||"?"},n(401))];t&&(s[n(366)](o[n(465)]("error_message",{message:t.message},"Message: {{message}}")),t.stack?s[n(366)](o.get("error_stack",{stack:t.stack},n(432))):(t[n(402)]&&s[n(366)](o[n(465)](n(409),{file:t.filename},n(449))),t[n(407)]&&s.push(o[n(465)](n(350),{line:t[n(407)]},n(411)))));const r=document[n(501)](n(369));r[n(393)]=!1;document[n(501)](n(457)).textContent=e;document[n(501)]("errorClose")[n(395)]=function(){r[n(393)]=!0};const i=document[n(501)](n(514)),a=document.getElementById(n(391)),c=document.getElementById("errorShowLess");a[n(395)]=function(){const e=n;i.hidden=!1,a.hidden=!0,c[e(393)]=!1,i[e(408)][e(464)]=i.scrollHeight+"px"},c[n(395)]=function(){const e=n;i[e(393)]=!0,a[e(393)]=!1,c[e(393)]=!0},a[n(393)]=!1,c[n(393)]=!0,Promise[n(410)](s).then((function(e){const t=n;i[t(510)]=e[t(478)]("\\\\n")}))},progress:function pdfViewProgress(e){Math[_0x1df04a(390)](100*e)},get pagesCount(){return this[_0x1df04a(463)].numPages},get page(){const e=_0x1df04a;return this[e(363)][e(466)]},set page(e){const t=_0x1df04a;this[t(363)][t(466)]=e},_accumulateTicks(e,t){const n=_0x1df04a;(this[t]>0&&e<0||this[t]<0&&e>0)&&(this[t]=0),this[t]+=e;const o=Math[n(351)](this[t]);return this[t]-=o,o},_accumulateFactor(e,t,n){const o=_0x1df04a;if(1===t)return 1;(this[n]>1&&t<1||this[n]<1&&t>1)&&(this[n]=1);const s=Math[o(492)](e*t*this[n]*100)/(100*e);return this[n]=t/s,s},_centerAtPos(e,t,n){const o=_0x1df04a,{pdfViewer:s}=this,r=s[o(476)]/e-1;if(0!==r){const[e,i]=s[o(353)];s.container[o(414)]+=(t-i)*r,s[o(385)][o(446)]+=(n-e)*r}},webViewerTouchStart:function webViewerTouchStart(e){const t=_0x1df04a;if(e.touches[t(389)]<2)return;if(e[t(491)](),2!==e.touches[t(389)])return void(MPF._touchInfo=null);let[n,o]=e[t(342)];n[t(398)]>o[t(398)]&&([n,o]=[o,n]),MPF[t(373)]={touch0X:n.pageX,touch0Y:n.pageY,touch1X:o.pageX,touch1Y:o.pageY}},webViewerTouchMove:function webViewerTouchMove(e){const t=_0x1df04a;if(!MPF[t(373)]||2!==e.touches.length)return;const{pdfViewer:n,_touchInfo:o,supportsPinchToZoom:s}=MPF;let[r,i]=e[t(342)];r[t(398)]>i[t(398)]&&([r,i]=[i,r]);const{pageX:a,pageY:c}=r,{pageX:d,pageY:u}=i,{touch0X:l,touch0Y:f,touch1X:h,touch1Y:p}=o;if(Math.abs(l-a)<=1&&Math[t(425)](f-c)<=1&&Math[t(425)](h-d)<=1&&Math.abs(p-u)<=1)return;if(o[t(347)]=a,o.touch0Y=c,o[t(483)]=d,o.touch1Y=u,l===a&&f===c){const e=h-a,n=p-c,o=d-a,s=u-c,r=e*s-n*o;if(Math[t(425)](r)>.02*Math[t(473)](e,n)*Math[t(473)](o,s))return}else if(h===d&&p===u){const e=l-d,n=f-u,o=a-d,s=c-u,r=e*s-n*o;if(Math.abs(r)>.02*Math.hypot(e,n)*Math[t(473)](o,s))return}else{if((a-l)*(d-h)+(c-f)*(u-p)>=0)return}e[t(491)]();const _=Math[t(473)](a-d,c-u)||1,w=Math[t(473)](l-h,f-p)||1,g=MPF[t(363)].currentScale;if(s){const e=MPF._accumulateFactor(g,_/w,"_touchUnusedFactor");if(e<1)MPF.zoomOut(null,e);else{if(!(e>1))return;MPF.zoomIn(null,e)}}else{const e=30,n=MPF[t(379)]((_-w)/e,t(509));if(n<0)MPF.zoomOut(-n);else{if(!(n>0))return;MPF[t(376)](n)}}MPF[t(517)](g,(a+d)/2,(c+u)/2)},webViewerTouchEnd:function webViewerTouchEnd(e){const t=_0x1df04a;MPF._touchInfo&&(e.preventDefault(),MPF._touchInfo=null,MPF[t(509)]=0,MPF[t(357)]=1)},zoomIn(e,t){const n=_0x1df04a;this[n(363)][n(364)]||this.pdfViewer[n(399)]({steps:e,scaleFactor:t})},zoomOut(e,t){const n=_0x1df04a;this[n(363)][n(364)]||this[n(363)][n(365)]({steps:e,scaleFactor:t})},zoomReset(){const e=_0x1df04a;this[e(363)].isInPresentationMode||(this[e(363)].currentScaleValue=DEFAULT_SCALE_VALUE)},zoomInBut:function pdfViewZoomIn(e){const t=_0x1df04a;let n=this.pdfViewer[t(476)];do{n=(1.1*n)[t(422)](2),n=Math[t(506)](10*n)/10,n=Math.min(10,n)}while(--e&&n<10);this[t(363)][t(485)]=n},zoomOutBut:function pdfViewZoomOut(e){const t=_0x1df04a;let n=this.pdfViewer[t(476)];do{n=(n/1.1).toFixed(2),n=Math[t(492)](10*n)/10,n=Math.max(MIN_SCALE,n)}while(--e&&n>MIN_SCALE);this[t(363)][t(485)]=n},initUI:function pdfViewInitUI(){const e=_0x1df04a,t=new(pdfjsViewer[e(382)]);this.eventBus=t;const n=new pdfjsViewer.PDFLinkService({eventBus:t,externalLinkEnabled:!0,externalLinkRel:e(434),externalLinkTarget:2});this[e(360)]=n,this[e(423)]=pdfjsViewer[e(508)];const o=new pdfjsViewer.PDFFindController({eventBus:t,linkService:n}),s=new(pdfjsViewer[e(516)])({eventBus:t,sandboxBundleSrc:SANDBOX_BUNDLE_SRC}),r=document[e(501)](e(429)),i=new(pdfjsViewer[e(367)])({container:r,eventBus:t,linkService:n,l10n:this[e(423)],textLayerMode:1,findController:o,scriptingManager:s,removePageBorders:!0});this[e(363)]=i,n[e(381)](i),s[e(381)](i),this[e(470)]=new pdfjsViewer.PDFHistory({eventBus:t,linkService:n}),n.setHistory(this[e(470)]),t._on(e(505),(function(){})),window[e(480)](e(397),MPF[e(406)],{passive:!1}),window.addEventListener(e(504),MPF[e(512)],{passive:!1}),window[e(480)](e(428),MPF.webViewerTouchEnd,{passive:!1}),t.on(e(415),(function(){i[e(485)]=DEFAULT_SCALE_VALUE,MIN_SCALE=.25})),t.on(e(500),(function(t){const n=e;var o;null===(o=window.ReactNativeWebView)||void 0===o||o[n(498)](n(343)+n(477)+t[n(377)].current+"totalMatchesCount="+t[n(377)][n(511)])})),t.on(e(436),(function(t){const n=e;var o;const s=t[n(453)];null===(o=window.ReactNativeWebView)||void 0===o||o[n(498)]("vcnact¬:findState="+n(413)+s+n(341)+t[n(359)]+n(477)+t[n(377)].current+n(489)+t[n(377)][n(511)])})),t.on(e(486),(function(t){const n=e;var o;const s=t[n(427)];null===(o=window[n(441)])||void 0===o||o[n(498)](n(502)+s)})),t.on(e(392),(function(t){const n=e;var o;const s=t.pageNumber;null===(o=window[n(441)])||void 0===o||o[n(498)](n(403)+s)})),t.on(e(362),(function(t){const n=e;var o;const s=t[n(427)];null===(o=window[n(441)])||void 0===o||o[n(498)](n(503)+s)})),document[e(480)](e(424),(function(t){const n=e;var o;null===(o=window[n(441)])||void 0===o||o[n(498)](n(405)+!0)}))}};function _0x3946(){const e=["File: {{file}}","reject","reset","initialDataLength","state","InvalidPDFException","currentId"," not found.","errorMessage","10433538TeYwEW","url","Request with id ","progress","hasGetTransform","pdfDocument","height","get","currentPageNumber","MIN_SCALE","then","vcnact¬:pagesCount=","pdfHistory","Error","]: ","hypot","missing_file_error","84NPTfQd","currentScale","current=","join","error_version_info","addEventListener","fileLength","Missing PDF file.","touch1X","warn","currentScaleValue","pagechanging","isLandScape","pdfLoadingTask","totalMatchesCount=","GlobalWorkerOptions","preventDefault","floor","getMetadata","22YIXywf","onProgress","UnexpectedResponseException","${PDF_SRC_FOLDER}/build/pdf.sandbox.js","postMessage","requestDataRange","updatefindmatchescount","getElementById","vcnact¬:currentPage=","vcnact¬:pageTextLayerDestroyed=","touchmove","pagesloaded","ceil","version","NullL10n","_touchUnusedTicks","value","total","webViewerTouchMove","resr","errorMoreInfo","build","PDFScriptingManager","_centerAtPos","numPages","Unexpected server response.","workerSrc","workerSource","previous=","touches","vcnact¬:matchesCount=","MissingPDFException","setDocument","DOMContentLoaded","touch0X","getTransform","${PDF_DEFAULT_URL}","error_line","trunc","resolve","containerTopLeft","106273kBIQch","initialData","error","_touchUnusedFactor","rejr","previous","pdfLinkService","initUI","textlayerdestroyed","pdfViewer","isInPresentationMode","decreaseScale","push","PDFViewer","has","errorWrapper","setTitleUsingMetadata","title","8stsuCC","_touchInfo","2168050nvvvmm","MPF","zoomIn","matchesCount","fingerprints","_accumulateTicks","PDFDataRangeTransport","setViewer","EventBus","loading_error","3658008BChOvd","container","onDataProgress","shouldUseRange","An error occurred while loading the PDF.","length","round","errorShowMore","textlayerrendered","hidden","initialize","onclick","rrm","touchstart","identifier","increaseScale","open","PDF.js v{{version}} (build: {{build}})","filename","vcnact¬:pageTextLayerRendered=","loaded","vcnact¬:click=","webViewerTouchStart","lineNumber","style","error_file","all","Line: {{line}}","8LYEVKt","state=","scrollLeft","pagesinit"," - ","Title","dc:title","destroy","requests","1096ASqzCv","toFixed","l10n","click","abs","close","pageNumber","touchend","viewerContainer","documentInfo","animationStarted","Stack: {{stack}}","vcnact¬:fetchData=","noopener noreferrer nofollow","onDataRange","updatefindcontrolstate","delete","425345dSCqSN","rrh","Error reading range [","ReactNativeWebView","set","1822891etQxuH","page-width","metadata","scrollTop","getDocument","15357KyzqBX"];return(_0x3946=function(){return e})()}window[_0x1df04a(375)]=MPF,document[_0x1df04a(480)](_0x1df04a(346),(function(){MPF[_0x1df04a(361)](),t689()}),!0);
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
//           window.MIN_SCALE = 0.25;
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

//                 eventBus.on("pagesinit", function () {
//                     // We can use pdfViewer now, e.g. let's change default scale.
//                     pdfViewer.currentScaleValue = DEFAULT_SCALE_VALUE;
//                     MIN_SCALE = 0.25;
//                 });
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
//                  pdfViewer.currentScaleValue = DEFAULT_SCALE_VALUE;
//                 MIN_SCALE = MPF.pdfViewer.currentScale = 0.25;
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