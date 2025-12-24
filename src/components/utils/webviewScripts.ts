import { MAX_PAGES } from "../others/constants"
import webviewPolyfill from "./webviewPolyfill";

/** Production code */
export const pdfViewerScript = (uri: string)=>{

    return `
        const _0x3ba5d2=_0x316b;(function(_0x5ce7be,_0x407be6){const _0x32f79a=_0x316b,_0x48ef15=_0x5ce7be();while(!![]){try{const _0x21eeec=-parseInt(_0x32f79a(0x249))/0x1+-parseInt(_0x32f79a(0x292))/0x2*(parseInt(_0x32f79a(0x21a))/0x3)+parseInt(_0x32f79a(0x294))/0x4+parseInt(_0x32f79a(0x283))/0x5*(parseInt(_0x32f79a(0x2a6))/0x6)+-parseInt(_0x32f79a(0x221))/0x7+-parseInt(_0x32f79a(0x276))/0x8+-parseInt(_0x32f79a(0x250))/0x9*(-parseInt(_0x32f79a(0x265))/0xa);if(_0x21eeec===_0x407be6)break;else _0x48ef15['push'](_0x48ef15['shift']());}catch(_0x3ee0f5){_0x48ef15['push'](_0x48ef15['shift']());}}}(_0x234c,0xeb135));const _0x5ac29c=(function(){let _0x29d83f=!![];return function(_0x2623d7,_0x74ca){const _0x18a9b5=_0x316b;if(_0x18a9b5(0x2a5)===_0x18a9b5(0x217)){const _0x5c9237=_0x14e929?function(){const _0x158129=_0x18a9b5;if(_0x337952){const _0x377bd6=_0x2ac8c8[_0x158129(0x222)](_0x57b127,arguments);return _0x476a8d=null,_0x377bd6;}}:function(){};return _0xbb4684=![],_0x5c9237;}else{const _0x594fe5=_0x29d83f?function(){const _0xd45a78=_0x18a9b5;if(_0xd45a78(0x1f7)!==_0xd45a78(0x25a)){if(_0x74ca){const _0x53aba4=_0x74ca[_0xd45a78(0x222)](_0x2623d7,arguments);return _0x74ca=null,_0x53aba4;}}else{const _0xc0e826=_0x4b8265(_0xd49496),_0x2518c5=_0x422639(_0x1ed512),_0x3bb4d8=_0x4dd117(_0x5c4a48),_0x383816=_0x4523d6(_0x494a22),_0x274dbd=_0xcb6e26(_0x144f19);let _0x57cdfb=_0x2bac75[_0xd45a78(0x268)](_0xd45a78(0x223)+(_0x274dbd+0x1)+'\\x27]')[_0xd45a78(0x22b)](_0xd45a78(0x23f))[0x0];if(_0x10088b[_0xd45a78(0x263)]('.vcnword')[_0xd45a78(0x27c)](_0x2fe731=>{_0x3edce2['rswih'](_0x2fe731);}),!_0x57cdfb)return;let _0x338b3b=_0x57cdfb[_0xd45a78(0x263)](_0xd45a78(0x25c));for(let _0xb089fc=_0xc0e826;_0xb089fc<_0x3bb4d8+0x1;_0xb089fc++){let _0x21e63f=_0x338b3b[_0xb089fc],_0x2f9d0d=_0x330e9c['createRange']();_0xb089fc===_0xc0e826&&_0xb089fc===_0x3bb4d8?(_0x2f9d0d[_0xd45a78(0x1f4)](_0x21e63f[_0xd45a78(0x22c)],_0x2518c5),_0x2f9d0d['setEnd'](_0x21e63f[_0xd45a78(0x22c)],_0x383816)):_0xb089fc===_0xc0e826?(_0x2f9d0d['setStart'](_0x21e63f[_0xd45a78(0x22c)],_0x2518c5),_0x2f9d0d[_0xd45a78(0x288)](_0x21e63f[_0xd45a78(0x22c)],_0x21e63f[_0xd45a78(0x215)][_0xd45a78(0x269)])):_0xb089fc===_0x3bb4d8?(_0x2f9d0d[_0xd45a78(0x1f4)](_0x21e63f['firstChild'],0x0),_0x2f9d0d[_0xd45a78(0x288)](_0x21e63f[_0xd45a78(0x22c)],_0x383816)):_0x2f9d0d[_0xd45a78(0x213)](_0x21e63f);let _0xfa75d7=_0x23c7c9[_0xd45a78(0x25d)](_0xd45a78(0x281));_0xfa75d7[_0xd45a78(0x22f)]='vcnword',_0xfa75d7['id']=_0xd45a78(0x1f8)+_0xb089fc,_0x2f9d0d[_0xd45a78(0x29d)](_0xfa75d7);}}}:function(){};return _0x29d83f=![],_0x594fe5;}};}()),_0x2c3170=_0x5ac29c(this,function(){const _0x3e622f=_0x316b;return _0x2c3170[_0x3e622f(0x1f6)]()['search'](_0x3e622f(0x24c))['toString']()[_0x3e622f(0x214)](_0x2c3170)[_0x3e622f(0x278)](_0x3e622f(0x24c));});_0x2c3170();function _0x316b(_0x539635,_0x2bb517){_0x539635=_0x539635-0x1f0;const _0x537761=_0x234c();let _0x2c3170=_0x537761[_0x539635];return _0x2c3170;}function _0x234c(){const _0x3faaa5=['=vxmt$%!§§fontAscent','className','pagechanging','empty','GCGjN','yxbus','eas','scroll','reduce','getElementById','vcnsen','vxmt$%!§§Text=','tts','vcnact¬:batchMessage=','insertRule','vxmt$%!§§fontName=','.vcnword','textLayer','from','parentElement','CqfTB','qwBmG','scp','vcnact¬:autoScrollingDisabled=','transform','batchSize','smooth','120351jmuLbc','vcnword','${uri}','(((.+)+)+)+$','parentNode','vxmt$%!§§hasEOL=','includes','27UueirJ','currentFonts','vxmt$%!§§endObj','toUpperCase','createTextNode','eventBus','parse','top','log','queue','LKgGe','isAutoScrolling','span.vcntext','createElement','CYSbr','getTextContent','gbpt','NrQve','scrollend','querySelectorAll','add','12772580jMWpmO','iuSsJ','target','querySelector','length','vcnact¬:pageText=','SwoWQ','text-selection-style','dZBMw','view','yitxt','BVsNb','click','addEventListener','vcnCenterSpan','Failed\\x20to\\x20fetch\\x20text\\x20for\\x20page\\x20','getBoundingClientRect','10941336YIZPPG','vcnact¬:selectedSentence=','search','getSelection','then','gpt','forEach','textlayerrendered','left','\\x20vcnsentence','scrollTop','span','vcnact¬:autoScrollingEnabled=','5gmjbUu','highlightLayer','pdfDocument','str','NfDOh','setEnd','rotate(','qlohH','filter','stopAutoScroll','HENCZ','ZJXVJ','rswih','allSettled','scrollTo','1289214LoCwKW','XxyEr','304988zlgdlH','BzryR','bQEEO','Bljdy','hasEOL','style','join','unshift','head','surroundContents','substring','isProcessing','classList','=vxmt$%!§§pageRect','status','wIFQr','sheet','SyCGq','1553946rkiAQo','open','HHRza','hps','deg)','width','setStart','getAttribute','toString','yEGsi','vcnword-','height','fontFamily','remove','.vcnsentence\\x20{\\x20pointer-events:\\x20none;\\x20}','aptq','fontName','slice','reason','pdfViewer','split','value','getPage','appendChild','vxmt$%!§§Paragraph=','deleteRule','vcnselectedsen','createRange','replaceChild','viewerContainer','=vxmt$%!§§pageNumber','vcnact¬:p§§Text§§End§=','data-page-number','pageNumber','ReactNativeWebView','selection','push','selectNodeContents','constructor','innerHTML','normalize','tDznF','angle','scrollHeight','3YKcpai','currentPageNumber','postMessage','error','max','map','vcnact¬:scriptLoaded=','7500626hREFgP','apply','[data-page-number=\\x27','animationStarted','vcnact¬:renderedPages=','=vxmt$%!§§batchId','stringify','autoScrollEnabled','concat','rejected','getElementsByClassName','firstChild','clientHeight'];_0x234c=function(){return _0x3faaa5;};return _0x234c();}const animationStarted=new Promise(function(_0x54a952){window['requestAnimationFrame'](_0x54a952);});animationStarted[_0x3ba5d2(0x27a)](async function(){const _0x5b11d2=_0x3ba5d2;if(!window[_0x5b11d2(0x224)]){MPF[_0x5b11d2(0x25b)]=!0x1,MPF['stopAutoScroll']=!0x1,MPF[_0x5b11d2(0x228)]=!0x1;var _0x381624;document['getElementById'](_0x5b11d2(0x20b))[_0x5b11d2(0x272)](_0x5b11d2(0x235),()=>{const _0x4b305b=_0x5b11d2;if(_0x4b305b(0x26d)!=='dZBMw')return 0x0===_0xbb4fff&&_0x17c70d[_0x4b305b(0x273)](_0x418360),_0x326062[_0x4b305b(0x2a0)][_0x4b305b(0x264)](_0x4b305b(0x208));else{if(!MPF[_0x4b305b(0x25b)]&&MPF[_0x4b305b(0x228)]){let _0x3a6418;MPF[_0x4b305b(0x28c)]=!0x0,null===await(_0x3a6418=window[_0x4b305b(0x210)])||void 0x0===_0x3a6418||_0x3a6418[_0x4b305b(0x21c)]('vcnact¬:autoScrollingDisabled='+!0x0);}}}),MPF[_0x5b11d2(0x255)]['on'](_0x5b11d2(0x230),_0x583e62=>{const _0x45d54c=_0x5b11d2;if('YNLaU'===_0x45d54c(0x243)){for(let _0x5ccb22 of _0x1254f1)_0x481313['hs'](_0x5ccb22,_0x38d03b,_0x17dd1a,_0x24b951);_0x4d7301++;}else MPF[_0x45d54c(0x25b)]=!0x0,setTimeout(()=>{const _0x49d783=_0x45d54c;MPF[_0x49d783(0x25b)]=!0x1;},0x64);}),MPF[_0x5b11d2(0x234)]=async function _0x1f4575(){const _0xab63bf=_0x5b11d2;let _0x4b0a16;MPF[_0xab63bf(0x228)]=!0x0,MPF[_0xab63bf(0x28c)]=!0x1,null===await(_0x4b0a16=window[_0xab63bf(0x210)])||void 0x0===_0x4b0a16||_0x4b0a16[_0xab63bf(0x21c)](_0xab63bf(0x282)+!0x0);},MPF['gpt']=async function _0x286aca(_0x2d7898,_0x3e1ba2=!0x1){const _0x145949=_0x5b11d2,_0x1d8fb6=parseInt(_0x2d7898);let _0x364932=await this[_0x145949(0x285)][_0x145949(0x204)](_0x1d8fb6),_0x1cee5e=await _0x364932[_0x145949(0x25f)]({'disableNormalization':!0x0}),_0x1306ac=[],_0x441705=[];for(let [_0x3e61a8,_0x2abdb6]of ascentCache)this[_0x145949(0x251)][_0x145949(0x24f)](_0x3e61a8)||(_0x1306ac[_0x145949(0x212)](_0x3e61a8),_0x1306ac[_0x145949(0x212)](_0x2abdb6),_0x441705[_0x145949(0x212)](_0x3e61a8));let _0x5f4e36=_0x364932[_0x145949(0x26e)],_0x556615=!0x1,_0x509e3b='';const _0x2f559d=_0x1cee5e['styles'];let _0x1dac43=_0x1cee5e['items'][_0x145949(0x236)](function(_0x203cdb,_0x57cf7c){const _0x56de4e=_0x145949;if(_0x56de4e(0x296)===_0x56de4e(0x287)){let _0xbe65ec=_0x5541db[_0x59252e],_0x49c2d6=_0x1fd7a6[_0x56de4e(0x209)]();_0x2ae2f5===_0x487d80&&_0x437f6b===_0x369b37?(_0x49c2d6[_0x56de4e(0x1f4)](_0xbe65ec['firstChild'],_0x2c749d),_0x49c2d6[_0x56de4e(0x288)](_0xbe65ec['firstChild'],_0x91f7e8)):_0x5120ed===_0x4915c1?(_0x49c2d6[_0x56de4e(0x1f4)](_0xbe65ec['firstChild'],_0x569986),_0x49c2d6['setEnd'](_0xbe65ec[_0x56de4e(0x22c)],_0xbe65ec[_0x56de4e(0x215)]['length'])):_0x409b23===_0x5d1aaa?(_0x49c2d6[_0x56de4e(0x1f4)](_0xbe65ec['firstChild'],0x0),_0x49c2d6[_0x56de4e(0x288)](_0xbe65ec[_0x56de4e(0x22c)],_0x3ed40c)):_0x49c2d6[_0x56de4e(0x213)](_0xbe65ec);let _0x5d0e03=_0x13a0f8[_0x56de4e(0x25d)]('span');_0x5d0e03[_0x56de4e(0x22f)]=_0x56de4e(0x24a),_0x5d0e03['id']=_0x56de4e(0x1f8)+_0x122f4b,_0x49c2d6['surroundContents'](_0x5d0e03);}else{if(''!==_0x57cf7c['str']&&null!=_0x57cf7c[_0x56de4e(0x286)]){if(_0x56de4e(0x242)===_0x56de4e(0x28d))_0x4b2f53?function _0x20325a(){const _0x474d13=_0x56de4e;let _0x105fd3=_0x28a9fd[_0x474d13(0x237)](_0x474d13(0x26c));_0x105fd3||(_0x105fd3=_0xb0e8af[_0x474d13(0x25d)](_0x474d13(0x299)),_0x105fd3['id']=_0x474d13(0x26c),_0x165e7d[_0x474d13(0x29c)][_0x474d13(0x205)](_0x105fd3)),_0x105fd3[_0x474d13(0x2a4)][_0x474d13(0x23c)](_0x474d13(0x1fc),0x0);}():function _0x1c58db(){const _0x584046=_0x56de4e,_0x4d41c0=_0x258956[_0x584046(0x237)](_0x584046(0x26c));if(_0x4d41c0){_0x4d41c0['sheet']['deleteRule'](0x0);const _0x5de8fd=_0xcdf7c1[_0x584046(0x279)]?_0x686ff7[_0x584046(0x279)]():_0x4dbdbb[_0x584046(0x211)];_0x5de8fd&&_0x5de8fd['empty']();}}();else{let _0x65fc4=_0x57cf7c[_0x56de4e(0x246)],_0x2a5a51=_0x2f559d[_0x57cf7c[_0x56de4e(0x1fe)]][_0x56de4e(0x1fa)],_0x159598=_0x2f559d[_0x57cf7c[_0x56de4e(0x1fe)]]['vertical']?0x1:0x0,_0x37b8e5=!0x1;_0x556615&&_0x57cf7c[_0x56de4e(0x286)][0x0]===_0x57cf7c[_0x56de4e(0x286)][0x0][_0x56de4e(0x253)]()&&','!=_0x509e3b['trim']()[_0x56de4e(0x1ff)](-0x1)&&(_0x37b8e5=!0x0),_0x556615=!0x1,''!==_0x57cf7c['str']['trim']()&&(_0x509e3b=_0x57cf7c[_0x56de4e(0x286)]),_0x203cdb+=(_0x37b8e5?_0x56de4e(0x206):'')+_0x56de4e(0x239)+_0x57cf7c[_0x56de4e(0x286)]+_0x56de4e(0x23d)+_0x2a5a51+'vxmt$%!§§transform='+(_0x65fc4[0x0]+','+_0x65fc4[0x1]+','+_0x65fc4[0x2]+','+_0x65fc4[0x3]+','+_0x65fc4[0x4]+','+_0x65fc4[0x5]+','+_0x57cf7c[_0x56de4e(0x1f3)]+','+_0x159598+_0x56de4e(0x24e))+_0x57cf7c[_0x56de4e(0x298)]+_0x56de4e(0x252);}}else''==_0x57cf7c['str']&&(_0x556615=!0x0);return _0x203cdb;}},'');_0x1dac43=_0x1dac43[_0x145949(0x29e)](0x0,_0x1dac43[_0x145949(0x269)]-0xf),this[_0x145949(0x251)]=this[_0x145949(0x251)][_0x145949(0x229)](_0x441705);const _0x30aba0=_0x1d8fb6+_0x145949(0x20c)+_0x1306ac+_0x145949(0x22e)+_0x5f4e36+_0x145949(0x2a1)+_0x1dac43;if(_0x3e1ba2)return _0x30aba0;let _0xb4bd2f;null===await(_0xb4bd2f=window['ReactNativeWebView'])||void 0x0===_0xb4bd2f||_0xb4bd2f['postMessage'](_0x145949(0x26a)+_0x30aba0);},MPF[_0x5b11d2(0x260)]=async function(_0x13ce89,_0x28da43,_0x5aad92){const _0x3f86ce=_0x5b11d2;try{if(_0x3f86ce(0x25e)!==_0x3f86ce(0x25e)){const _0x543b82=function _0x2676d3(){const _0x5c5388=_0x3f86ce,_0x223b21=_0x246671[_0x5c5388(0x240)](_0x1b747d[_0x5c5388(0x263)]('.textLayer'))[_0x5c5388(0x21f)](_0x1684c3=>_0x31b1af(_0x1684c3[_0x5c5388(0x241)][_0x5c5388(0x1f5)](_0x5c5388(0x20e)))-0x1)[_0x5c5388(0x28b)](_0x2ad229=>!_0x20ee30(_0x2ad229));return[...new _0x4b27e0(_0x223b21)];}();var _0x28bb11;null===(_0x28bb11=_0x5b7f95[_0x3f86ce(0x210)])||void 0x0===_0x28bb11||_0x28bb11[_0x3f86ce(0x21c)](_0x3f86ce(0x225)+_0x3640df[_0x3f86ce(0x227)](_0x543b82));}else{const _0x50cb01=_0x3f86ce(0x20d),_0x39d43a=[];for(let _0x4c69f5=parseInt(_0x13ce89);_0x4c69f5<=parseInt(_0x28da43);_0x4c69f5++)_0x39d43a[_0x3f86ce(0x212)](_0x4c69f5);const _0x36c63a=0xa,_0x38fb40=[];for(let _0x2bbfd8=0x0;_0x2bbfd8<_0x39d43a[_0x3f86ce(0x269)];_0x2bbfd8+=_0x36c63a){if(_0x3f86ce(0x26f)!==_0x3f86ce(0x28e)){const _0x108554=_0x39d43a['slice'](_0x2bbfd8,_0x2bbfd8+_0x36c63a);(await Promise[_0x3f86ce(0x290)](_0x108554[_0x3f86ce(0x21f)](_0x5f5154=>this[_0x3f86ce(0x27b)](_0x5f5154,!0x0))))['forEach']((_0x2d299d,_0x5b58f2)=>{const _0x15e2f2=_0x3f86ce;if('vHElu'!=='nvOSn'){if('fulfilled'===_0x2d299d[_0x15e2f2(0x2a2)]&&_0x2d299d[_0x15e2f2(0x203)])_0x38fb40[_0x15e2f2(0x212)](_0x2d299d[_0x15e2f2(0x203)]);else{if(_0x15e2f2(0x22a)===_0x2d299d[_0x15e2f2(0x2a2)]){const _0x2e10f7=_0x108554[_0x5b58f2];console[_0x15e2f2(0x21d)](_0x15e2f2(0x274)+_0x2e10f7+':',_0x2d299d[_0x15e2f2(0x200)]);}}}else{const _0x4afa70=_0x174f77[_0x15e2f2(0x215)],_0x3dca1a=_0x32fa65[_0x15e2f2(0x254)](_0x4afa70),_0x336350=_0x171ff6[_0x15e2f2(0x24d)];_0x336350[_0x15e2f2(0x20a)](_0x3dca1a,_0x24369b),_0x336350['normalize']();}});}else{let _0xee54e8=_0x5ba88b[_0x3f86ce(0x25d)](_0x3f86ce(0x281));_0xee54e8[_0x3f86ce(0x299)][_0x3f86ce(0x27e)]=_0x517d34['left'],_0xee54e8['style'][_0x3f86ce(0x257)]=_0x188498[_0x3f86ce(0x257)],_0xee54e8[_0x3f86ce(0x299)][_0x3f86ce(0x1f3)]=_0x21e429[_0x3f86ce(0x1f3)],_0xee54e8['style'][_0x3f86ce(0x1f9)]=_0x1b3265[_0x3f86ce(0x1f9)],_0xee54e8[_0x3f86ce(0x22f)]=_0x3f86ce(0x238)+_0xfec8fe+'_'+_0x2b7812+_0x3f86ce(0x27f),0x0!==_0x1d0a50[_0x3f86ce(0x218)]&&(_0xee54e8['style'][_0x3f86ce(0x246)]=_0x3f86ce(0x289)+_0x5d9fa5[_0x3f86ce(0x218)]+_0x3f86ce(0x1f2)),_0xee54e8[_0x3f86ce(0x272)](_0x3f86ce(0x271),function(_0x1fa6b4){const _0x24cf73=_0x3f86ce;var _0x10401a;null===(_0x10401a=_0x542f95['ReactNativeWebView'])||void 0x0===_0x10401a||_0x10401a[_0x24cf73(0x21c)]('vcnact¬:selectedSentence='+_0x1fa6b4[_0x24cf73(0x267)]['classList'][0x0][_0x24cf73(0x202)](_0x24cf73(0x238))[0x1]),_0x53df16['ss'](_0x1fa6b4[_0x24cf73(0x267)]['classList'][0x0]);}),_0x67f542[_0x3f86ce(0x205)](_0xee54e8);}}const _0x2608cc=_0x38fb40[_0x3f86ce(0x29a)](_0x50cb01);let _0x1763b0;null===await(_0x1763b0=window['ReactNativeWebView'])||void 0x0===_0x1763b0||_0x1763b0['postMessage'](_0x3f86ce(0x23b)+_0x13ce89+'_'+_0x28da43+'_'+_0x5aad92+_0x3f86ce(0x226)+_0x2608cc);}}catch(_0xf60d98){_0x3f86ce(0x233)!=='qMiFs'?console[_0x3f86ce(0x258)]('MPQ01:\\x20',_0xf60d98):_0xdf6750[_0x3f86ce(0x258)](_0x3193c9);}},MPF[_0x5b11d2(0x1fd)]=function _0x3d0258(_0x16b5a2,_0x2361ae=!0x1){const _0x46a98a=_0x5b11d2;if(_0x46a98a(0x295)!=='BzryR')_0x5b8bd8[_0x46a98a(0x25b)]=!0x0,_0x4be544(()=>{_0x4956ba['isAutoScrolling']=!0x1;},0x64);else{const _0x3525ab={'pageNumber':_0x16b5a2,'isUrgent':_0x2361ae};this[_0x46a98a(0x259)]||(this[_0x46a98a(0x259)]=[]),_0x2361ae?this[_0x46a98a(0x259)][_0x46a98a(0x29b)](_0x3525ab):this[_0x46a98a(0x259)][_0x46a98a(0x212)](_0x3525ab),this[_0x46a98a(0x29f)]||this['pq']();}},MPF['pq']=async function _0x1b0962(){const _0x3c70d5=_0x5b11d2;if(!this[_0x3c70d5(0x29f)]){if(_0x3c70d5(0x266)===_0x3c70d5(0x1f0)){if(!_0x44f543[_0x3c70d5(0x25b)]&&_0x4f0030[_0x3c70d5(0x228)]){let _0x442990;_0x3e1cdf[_0x3c70d5(0x28c)]=!0x0,null===_0x1adabf(_0x442990=_0x212a7d[_0x3c70d5(0x210)])||void 0x0===_0x442990||_0x442990['postMessage'](_0x3c70d5(0x245)+!0x0);}}else{for(this['isProcessing']=!0x0,this[_0x3c70d5(0x247)]=this['batchSize']||0x1;this[_0x3c70d5(0x259)][_0x3c70d5(0x269)]>0x0;){const _0x10f03f=this[_0x3c70d5(0x259)]['splice'](0x0,this[_0x3c70d5(0x247)])[0x0];await this[_0x3c70d5(0x27b)](_0x10f03f[_0x3c70d5(0x20f)]),this[_0x3c70d5(0x259)]['length'];}this['isProcessing']=!0x1;}}},MPF[_0x5b11d2(0x28f)]=function _0x5c53eb(_0x300b27){const _0x57f9e5=_0x5b11d2,_0x26ae06=_0x300b27[_0x57f9e5(0x215)],_0x5b7145=document['createTextNode'](_0x26ae06),_0xa8d8fb=_0x300b27[_0x57f9e5(0x24d)];_0xa8d8fb[_0x57f9e5(0x20a)](_0x5b7145,_0x300b27),_0xa8d8fb[_0x57f9e5(0x216)]();},MPF['hw']=function _0x572277(_0x4b0af3,_0x457f89,_0x1d6cba,_0x2535be,_0x4806ef){const _0x5bc404=_0x5b11d2;try{if(_0x5bc404(0x2a3)!=='Ufhuv'){const _0x490edb=parseInt(_0x4b0af3),_0x983a46=parseInt(_0x457f89),_0x70352f=parseInt(_0x1d6cba),_0x3337ad=parseInt(_0x2535be),_0x35aefa=parseInt(_0x4806ef);let _0x28b96e=document['querySelector'](_0x5bc404(0x223)+(_0x35aefa+0x1)+'\\x27]')[_0x5bc404(0x22b)](_0x5bc404(0x23f))[0x0];if(document[_0x5bc404(0x263)](_0x5bc404(0x23e))['forEach'](_0x156db3=>{MPF['rswih'](_0x156db3);}),!_0x28b96e)return;let _0x18cdc0=_0x28b96e['querySelectorAll'](_0x5bc404(0x25c));for(let _0x4ed867=_0x490edb;_0x4ed867<_0x70352f+0x1;_0x4ed867++){let _0x447465=_0x18cdc0[_0x4ed867],_0x5cb57e=document[_0x5bc404(0x209)]();_0x4ed867===_0x490edb&&_0x4ed867===_0x70352f?(_0x5cb57e[_0x5bc404(0x1f4)](_0x447465[_0x5bc404(0x22c)],_0x983a46),_0x5cb57e[_0x5bc404(0x288)](_0x447465[_0x5bc404(0x22c)],_0x3337ad)):_0x4ed867===_0x490edb?(_0x5cb57e[_0x5bc404(0x1f4)](_0x447465[_0x5bc404(0x22c)],_0x983a46),_0x5cb57e[_0x5bc404(0x288)](_0x447465['firstChild'],_0x447465[_0x5bc404(0x215)][_0x5bc404(0x269)])):_0x4ed867===_0x70352f?(_0x5cb57e[_0x5bc404(0x1f4)](_0x447465[_0x5bc404(0x22c)],0x0),_0x5cb57e[_0x5bc404(0x288)](_0x447465[_0x5bc404(0x22c)],_0x3337ad)):_0x5cb57e[_0x5bc404(0x213)](_0x447465);let _0x4e43ea=document['createElement'](_0x5bc404(0x281));_0x4e43ea[_0x5bc404(0x22f)]='vcnword',_0x4e43ea['id']=_0x5bc404(0x1f8)+_0x4ed867,_0x5cb57e['surroundContents'](_0x4e43ea);}}else{const _0x4708c9={'pageNumber':_0x100999,'isUrgent':_0x467d71};this[_0x5bc404(0x259)]||(this['queue']=[]),_0x29280f?this[_0x5bc404(0x259)][_0x5bc404(0x29b)](_0x4708c9):this[_0x5bc404(0x259)][_0x5bc404(0x212)](_0x4708c9),this[_0x5bc404(0x29f)]||this['pq']();}}catch(_0x1ffc57){_0x5bc404(0x261)!==_0x5bc404(0x293)?console[_0x5bc404(0x258)](_0x1ffc57):_0x2a740a[_0x5bc404(0x258)]('MPQ01:\\x20',_0x1a54f5);}},MPF['hs']=function _0x111b79(_0x5f154a,_0x1a89c1,_0xf4fadc,_0xf89190){const _0x2caa03=_0x5b11d2;try{if(_0x2caa03(0x297)!=='zvlcc'){let _0x148e4b=document[_0x2caa03(0x25d)](_0x2caa03(0x281));_0x148e4b[_0x2caa03(0x299)]['left']=_0x5f154a[_0x2caa03(0x27e)],_0x148e4b[_0x2caa03(0x299)][_0x2caa03(0x257)]=_0x5f154a['top'],_0x148e4b['style']['width']=_0x5f154a['width'],_0x148e4b[_0x2caa03(0x299)]['height']=_0x5f154a[_0x2caa03(0x1f9)],_0x148e4b[_0x2caa03(0x22f)]=_0x2caa03(0x238)+_0xf89190+'_'+_0xf4fadc+_0x2caa03(0x27f),0x0!==_0x5f154a[_0x2caa03(0x218)]&&(_0x148e4b['style']['transform']=_0x2caa03(0x289)+_0x5f154a[_0x2caa03(0x218)]+_0x2caa03(0x1f2)),_0x148e4b[_0x2caa03(0x272)](_0x2caa03(0x271),function(_0x411698){const _0x39b815=_0x2caa03;var _0x4ae879;null===(_0x4ae879=window[_0x39b815(0x210)])||void 0x0===_0x4ae879||_0x4ae879[_0x39b815(0x21c)](_0x39b815(0x277)+_0x411698[_0x39b815(0x267)]['classList'][0x0][_0x39b815(0x202)](_0x39b815(0x238))[0x1]),MPF['ss'](_0x411698[_0x39b815(0x267)]['classList'][0x0]);}),_0x1a89c1[_0x2caa03(0x205)](_0x148e4b);}else{if(_0x1120e7){const _0x5dd054=_0x3cf2d6['apply'](_0x2b3476,arguments);return _0x577c76=null,_0x5dd054;}}}catch(_0x2a6ae3){}},MPF[_0x5b11d2(0x273)]=function(_0x766d13){const _0x4b0e25=_0x5b11d2;if(!_0x766d13||!MPF[_0x4b0e25(0x228)])return;const _0x240f87=document[_0x4b0e25(0x237)]('viewerContainer');if(!_0x240f87)return;const _0x246093=_0x766d13[_0x4b0e25(0x275)](),_0x4ef849=_0x240f87[_0x4b0e25(0x275)](),_0xdd9838=_0x240f87[_0x4b0e25(0x22d)],_0x41e346=_0x246093[_0x4b0e25(0x257)]+_0x246093[_0x4b0e25(0x1f9)]/0x2-(_0x4ef849[_0x4b0e25(0x257)]+_0xdd9838/0x2),_0x2d7015=_0x240f87[_0x4b0e25(0x280)]+_0x41e346,_0x439750=Math[_0x4b0e25(0x21e)](_0x240f87[_0x4b0e25(0x219)]-_0xdd9838,0x0),_0x18b5d7=Math['min'](Math[_0x4b0e25(0x21e)](_0x2d7015,0x0),_0x439750);MPF[_0x4b0e25(0x25b)]=!0x0,_0x240f87[_0x4b0e25(0x291)]({'top':_0x18b5d7,'behavior':_0x4b0e25(0x248)}),_0x240f87[_0x4b0e25(0x272)](_0x4b0e25(0x262),()=>{const _0x42d51c=_0x4b0e25;if(_0x42d51c(0x26b)==='SwoWQ')MPF[_0x42d51c(0x25b)]=!0x1;else{let _0x576108=_0x35feb2['getElementById'](_0x42d51c(0x26c));_0x576108||(_0x576108=_0x3194f8[_0x42d51c(0x25d)]('style'),_0x576108['id']=_0x42d51c(0x26c),_0x3be177['head'][_0x42d51c(0x205)](_0x576108)),_0x576108['sheet'][_0x42d51c(0x23c)](_0x42d51c(0x1fc),0x0);}},{'once':!0x0});},MPF['ss']=function _0x4ac797(_0x1599ef){const _0x2250fa=_0x5b11d2;document[_0x2250fa(0x263)]('.vcnselectedsen')[_0x2250fa(0x27c)](function(_0x140b1f){const _0x7af6fb=_0x2250fa;return _0x140b1f[_0x7af6fb(0x2a0)][_0x7af6fb(0x1fb)](_0x7af6fb(0x208));}),document[_0x2250fa(0x263)]('.'+_0x1599ef)[_0x2250fa(0x27c)](function(_0x4b8c24,_0x31bcd0){const _0x30d322=_0x2250fa;return 0x0===_0x31bcd0&&MPF[_0x30d322(0x273)](_0x4b8c24),_0x4b8c24[_0x30d322(0x2a0)][_0x30d322(0x264)](_0x30d322(0x208));});},MPF[_0x5b11d2(0x1f1)]=function _0x4271cc(_0x440fe9,_0x54c477){const _0x428323=_0x5b11d2;if(_0x428323(0x232)!=='zINiB')try{const _0x54454e=JSON[_0x428323(0x256)](_0x440fe9),_0x45a9c2=parseInt(_0x54c477);let _0x353a14=document['querySelector']('[data-page-number=\\x27'+(_0x45a9c2+0x1)+'\\x27]')[_0x428323(0x22b)]('highlightLayer')[0x0],_0x23e8c6=0x0;for(let _0x5912b2 of _0x54454e){if('eqqFq'!=='BiOHc'){for(let _0x288959 of _0x5912b2)MPF['hs'](_0x288959,_0x353a14,_0x23e8c6,_0x54c477);_0x23e8c6++;}else _0x21fbc6[_0x428323(0x25b)]=!0x1;}}catch(_0x1c710f){}else{const _0x44381d=_0x21163b[_0x428323(0x256)](_0x973662),_0x4aba93=_0x56294e(_0x59dd43);let _0xd7c529=_0x5bd967['querySelector']('[data-page-number=\\x27'+(_0x4aba93+0x1)+'\\x27]')[_0x428323(0x22b)](_0x428323(0x284))[0x0],_0x1c4f43=0x0;for(let _0x4ee0ae of _0x44381d){for(let _0x31d4f6 of _0x4ee0ae)_0x260431['hs'](_0x31d4f6,_0xd7c529,_0x1c4f43,_0xd43b73);_0x1c4f43++;}}},MPF[_0x5b11d2(0x244)]=function _0x2da9cb(_0x50c83d){const _0x19a630=_0x5b11d2;_0x50c83d>0x0&&!MPF[_0x19a630(0x28c)]&&(MPF[_0x19a630(0x201)][_0x19a630(0x21b)]=_0x50c83d);},MPF[_0x5b11d2(0x23a)]=function _0x2d27b2(_0x267b68){_0x267b68?function _0x499a20(){const _0x29ad53=_0x316b;let _0xaafc85=document['getElementById'](_0x29ad53(0x26c));_0xaafc85||(_0xaafc85=document['createElement'](_0x29ad53(0x299)),_0xaafc85['id']=_0x29ad53(0x26c),document[_0x29ad53(0x29c)][_0x29ad53(0x205)](_0xaafc85)),_0xaafc85[_0x29ad53(0x2a4)][_0x29ad53(0x23c)](_0x29ad53(0x1fc),0x0);}():function _0x52e2fe(){const _0x592448=_0x316b,_0x1fc9ce=document[_0x592448(0x237)]('text-selection-style');if(_0x1fc9ce){if('BVsNb'!==_0x592448(0x270))try{let _0x280ec4=_0x5d4b99[_0x592448(0x25d)]('span');_0x280ec4[_0x592448(0x299)][_0x592448(0x27e)]=_0x1797d2[_0x592448(0x27e)],_0x280ec4[_0x592448(0x299)][_0x592448(0x257)]=_0x124987[_0x592448(0x257)],_0x280ec4['style'][_0x592448(0x1f3)]=_0x11751a['width'],_0x280ec4[_0x592448(0x299)][_0x592448(0x1f9)]=_0x88d183[_0x592448(0x1f9)],_0x280ec4[_0x592448(0x22f)]=_0x592448(0x238)+_0x2e6306+'_'+_0x521ee9+_0x592448(0x27f),0x0!==_0x5c85e9['angle']&&(_0x280ec4[_0x592448(0x299)][_0x592448(0x246)]=_0x592448(0x289)+_0xfa9e07[_0x592448(0x218)]+_0x592448(0x1f2)),_0x280ec4[_0x592448(0x272)](_0x592448(0x271),function(_0x2e7aa2){const _0xe87f9c=_0x592448;var _0x1c76db;null===(_0x1c76db=_0x22b5f9['ReactNativeWebView'])||void 0x0===_0x1c76db||_0x1c76db[_0xe87f9c(0x21c)](_0xe87f9c(0x277)+_0x2e7aa2[_0xe87f9c(0x267)][_0xe87f9c(0x2a0)][0x0][_0xe87f9c(0x202)](_0xe87f9c(0x238))[0x1]),_0x411a36['ss'](_0x2e7aa2['target']['classList'][0x0]);}),_0xf2f90b[_0x592448(0x205)](_0x280ec4);}catch(_0x4ba34d){}else{_0x1fc9ce[_0x592448(0x2a4)][_0x592448(0x207)](0x0);const _0x5ea247=window['getSelection']?window[_0x592448(0x279)]():document[_0x592448(0x211)];_0x5ea247&&_0x5ea247[_0x592448(0x231)]();}}}();},MPF['eventBus']['on'](_0x5b11d2(0x27d),function _0x44b229(_0x1b70b6){const _0x394eb1=_0x5b11d2;if(_0x394eb1(0x28a)==='qlohH'){const _0x524c5a=function _0x3b3f72(){const _0x73dbd0=_0x394eb1,_0x400c11=Array[_0x73dbd0(0x240)](document[_0x73dbd0(0x263)]('.textLayer'))[_0x73dbd0(0x21f)](_0x4cb955=>parseInt(_0x4cb955['parentElement'][_0x73dbd0(0x1f5)](_0x73dbd0(0x20e)))-0x1)[_0x73dbd0(0x28b)](_0x28648b=>!isNaN(_0x28648b));return[...new Set(_0x400c11)];}();var _0x316ea9;null===(_0x316ea9=window[_0x394eb1(0x210)])||void 0x0===_0x316ea9||_0x316ea9[_0x394eb1(0x21c)]('vcnact¬:renderedPages='+JSON[_0x394eb1(0x227)](_0x524c5a));}else return _0x7996b4[_0x394eb1(0x2a0)][_0x394eb1(0x1fb)](_0x394eb1(0x208));}),MPF[_0x5b11d2(0x2a7)]({'url':_0x5b11d2(0x24b)}),null===(_0x381624=window['ReactNativeWebView'])||void 0x0===_0x381624||_0x381624['postMessage'](_0x5b11d2(0x220)),window[_0x5b11d2(0x224)]=!0x0;}});
    `
}

export const txtViewerScript = `
    const _0x5070fd=_0x1381;(function(_0x1162c1,_0x1181b6){const _0x3d71a0=_0x1381,_0x1d63c3=_0x1162c1();while(!![]){try{const _0x2ec1f9=parseInt(_0x3d71a0(0x1e3))/0x1+-parseInt(_0x3d71a0(0x202))/0x2+parseInt(_0x3d71a0(0x1a3))/0x3*(parseInt(_0x3d71a0(0x212))/0x4)+parseInt(_0x3d71a0(0x1fb))/0x5+-parseInt(_0x3d71a0(0x1f0))/0x6*(-parseInt(_0x3d71a0(0x1df))/0x7)+-parseInt(_0x3d71a0(0x1e8))/0x8*(parseInt(_0x3d71a0(0x1ca))/0x9)+-parseInt(_0x3d71a0(0x206))/0xa;if(_0x2ec1f9===_0x1181b6)break;else _0x1d63c3['push'](_0x1d63c3['shift']());}catch(_0x48cd54){_0x1d63c3['push'](_0x1d63c3['shift']());}}}(_0x1b42,0xb4a93));const _0x19cb1e=(function(){let _0x4323f8=!![];return function(_0x80f8b5,_0x31cadd){const _0x500a0b=_0x4323f8?function(){const _0x40f2a8=_0x1381;if(_0x40f2a8(0x1ec)!==_0x40f2a8(0x1ec))try{let _0x2b9731=_0x52cdce['createElement'](_0x40f2a8(0x1c2));_0x2b9731['style'][_0x40f2a8(0x1b2)]=_0x5611ed[_0x40f2a8(0x1b2)],_0x2b9731[_0x40f2a8(0x1cb)][_0x40f2a8(0x207)]=_0x59bfd2[_0x40f2a8(0x207)],_0x2b9731[_0x40f2a8(0x1cb)]['width']=_0x17beab[_0x40f2a8(0x203)],_0x2b9731[_0x40f2a8(0x1cb)][_0x40f2a8(0x1a2)]=_0x4e79ac[_0x40f2a8(0x1a2)],_0x2b9731['className']=_0x40f2a8(0x1f8)+_0x5443ca+'_'+_0xbc709a+_0x40f2a8(0x1af),0x0!==_0x40a92c[_0x40f2a8(0x209)]&&(_0x2b9731[_0x40f2a8(0x1cb)]['transform']='rotate('+_0x50c319[_0x40f2a8(0x209)]+_0x40f2a8(0x1ba)),_0x2b9731['addEventListener']('click',function(_0x4f53ee){const _0xff87ec=_0x40f2a8;var _0x12e998;null===(_0x12e998=_0x2aae1f[_0xff87ec(0x1e2)])||void 0x0===_0x12e998||_0x12e998[_0xff87ec(0x1d7)]('vcnact¬:selectedSentence='+_0x4f53ee['target'][_0xff87ec(0x1a1)][0x0][_0xff87ec(0x1ab)]('vcnsen')[0x1]),_0xe2aa17['ss'](_0x4f53ee['target'][_0xff87ec(0x1a1)][0x0]);}),_0x513d1a['appendChild'](_0x2b9731);}catch(_0x470fb9){}else{if(_0x31cadd){const _0x32787d=_0x31cadd['apply'](_0x80f8b5,arguments);return _0x31cadd=null,_0x32787d;}}}:function(){};return _0x4323f8=![],_0x500a0b;};}()),_0x4590fa=_0x19cb1e(this,function(){const _0xd1095d=_0x1381;return _0x4590fa[_0xd1095d(0x1c1)]()[_0xd1095d(0x200)]('(((.+)+)+)+$')['toString']()[_0xd1095d(0x1a9)](_0x4590fa)[_0xd1095d(0x200)]('(((.+)+)+)+$');});function _0x1b42(){const _0x255cc1=['click','scroll','UByGr','scrollTop','MuMWM','[data-page-number=\\x27','54fIzSzR','vcnword-','.vcnsentence\\x20{\\x20pointer-events:\\x20none;\\x20}','log','parse','scp','querySelectorAll','getSelection','vcnsen','animationStarted','RwaNX','1890210ZmCTnp','.vcnselectedsen','max','hps','scrollHeight','search','vcnCenterSpan','123672XruXSM','width','vcnselectedsen','vcnact¬:autoScrollingDisabled=','7674100HTgqXK','top','parentNode','angle','then','handleSentenceClick','remove','documentElement','getElementById','start','rotate(','scrollingElement','11652cZwnZk','Mwbxi','createTextNode','classList','height','507aVRJGx','.vcnword','target','smooth','span.vcnsen','querySelector','constructor','scrollY','split','cvEXp','deleteRule','page','\\x20vcnsentence','insertAdjacentHTML','cdp','left','vcnword','container','afterbegin','getElementsByClassName','add','rswih','EzvLs','deg)','highlightLayer','vcnact¬:selectedSentence=','lUppw','lastChild','fRaTg','function','toString','span','surroundContents','replaceChild','empty','setStart','body','wzFVx','innerHTML','10642581vLMqaD','style','createRange','selection','firstChild','forEach','insertRule','removeChild','addEventListener','sheet','createElement','stopAutoScroll','scrollIntoView','postMessage','innerHeight','beforeend','scrollend','text-selection-style','className','normalize','isAutoScrolling','716590KSnZvM','getBoundingClientRect','vcnact¬:scriptLoaded=','ReactNativeWebView','960073rQTSUe','setEnd','clientHeight','scrollTo','head','8tEpNIt','appendChild'];_0x1b42=function(){return _0x255cc1;};return _0x1b42();}function _0x1381(_0x435513,_0x28315b){_0x435513=_0x435513-0x19f;const _0x46e1b1=_0x1b42();let _0x4590fa=_0x46e1b1[_0x435513];return _0x4590fa;}_0x4590fa(),(self['MPF']={},self[_0x5070fd(0x1b1)]=0x0,self['mp']=${MAX_PAGES},MPF[_0x5070fd(0x1de)]=!0x1,MPF[_0x5070fd(0x1d5)]=!0x1,window[_0x5070fd(0x1d2)](_0x5070fd(0x1eb),()=>{const _0x1029ac=_0x5070fd;if(MPF[_0x1029ac(0x1de)])return;let _0x157747;MPF[_0x1029ac(0x1d5)]=!0x0,null===await(_0x157747=window[_0x1029ac(0x1e2)])||void 0x0===_0x157747||_0x157747['postMessage'](_0x1029ac(0x205)+!0x0);}),MPF['eas']=async function(){const _0x51edf6=_0x5070fd;let _0x5a4901;MPF[_0x51edf6(0x1d5)]=!0x1,null===await(_0x5a4901=window[_0x51edf6(0x1e2)])||void 0x0===_0x5a4901||_0x5a4901[_0x51edf6(0x1d7)]('vcnact¬:autoScrollingEnabled='+!0x0);},MPF[_0x5070fd(0x1b8)]=function(_0x495090){const _0x48f0a8=_0x5070fd,_0x18e016=_0x495090[_0x48f0a8(0x1c9)],_0x12904=document[_0x48f0a8(0x1a0)](_0x18e016),_0x5d4870=_0x495090[_0x48f0a8(0x208)];_0x5d4870[_0x48f0a8(0x1c4)](_0x12904,_0x495090),_0x5d4870[_0x48f0a8(0x1dd)]();},MPF['hw']=function(_0x43798b,_0x4cfc59,_0x4ab5f5,_0x538a27,_0x1f211e){const _0x91a4cc=_0x5070fd;try{const _0x32304b=parseInt(_0x43798b),_0x215c1d=parseInt(_0x4cfc59),_0x36a958=(parseInt(_0x4ab5f5),parseInt(_0x538a27)),_0x464ace=parseInt(_0x1f211e);document[_0x91a4cc(0x1f6)](_0x91a4cc(0x1a4))[_0x91a4cc(0x1cf)](_0x273c45=>{MPF['rswih'](_0x273c45);});const _0x28cdb4=document[_0x91a4cc(0x1a8)](_0x91a4cc(0x1a7)+_0x464ace+'_'+_0x32304b);if(!_0x28cdb4)return;const _0x2ded59=document[_0x91a4cc(0x1cc)]();_0x2ded59[_0x91a4cc(0x1c6)](_0x28cdb4[_0x91a4cc(0x1ce)],_0x215c1d),_0x2ded59[_0x91a4cc(0x1e4)](_0x28cdb4[_0x91a4cc(0x1ce)],_0x36a958);let _0x12bd66=0x0,_0x350181=document[_0x91a4cc(0x1d4)]('span');_0x350181['className']='vcnword',_0x350181['id']=_0x91a4cc(0x1f1)+_0x12bd66,_0x2ded59[_0x91a4cc(0x1c3)](_0x350181);}catch(_0x32339e){_0x91a4cc(0x1b9)!=='EzvLs'?(_0x4f7b56[_0x91a4cc(0x1f6)]('.vcnselectedsen')[_0x91a4cc(0x1cf)](function(_0x236a93){const _0x3c9f4c=_0x91a4cc;return _0x236a93[_0x3c9f4c(0x1a1)]['remove'](_0x3c9f4c(0x204));}),_0x417e81[_0x91a4cc(0x1f6)]('.'+_0x3f565e)[_0x91a4cc(0x1cf)](function(_0x331def,_0x49ccc6){const _0x13329d=_0x91a4cc;return 0x0===_0x49ccc6&&_0x505f65['vcnCenterSpan'](_0x331def),_0x331def[_0x13329d(0x1a1)][_0x13329d(0x1b7)](_0x13329d(0x204));})):console[_0x91a4cc(0x1f3)](_0x32339e);}},MPF[_0x5070fd(0x20b)]=function(_0x24e059){const _0x349020=_0x5070fd;var _0x56c395;null===(_0x56c395=window['ReactNativeWebView'])||void 0x0===_0x56c395||_0x56c395[_0x349020(0x1d7)]('vcnact¬:selectedSentence='+_0x24e059['target'][_0x349020(0x1a1)][0x0]['split'](_0x349020(0x1f8))[0x1]),MPF['ss'](_0x24e059[_0x349020(0x1a5)][_0x349020(0x1a1)][0x0]);},MPF['hs']=function(_0x4126ea,_0x4852a0,_0x2ebe07,_0x304a22){const _0x15d885=_0x5070fd;try{if(_0x15d885(0x1bf)===_0x15d885(0x1ac))return 0x0===_0x54b224&&_0x3d4152[_0x15d885(0x201)](_0x4da243),_0x1b8151[_0x15d885(0x1a1)][_0x15d885(0x1b7)]('vcnselectedsen');else{let _0x1ab9b2=document[_0x15d885(0x1d4)]('span');_0x1ab9b2[_0x15d885(0x1cb)][_0x15d885(0x1b2)]=_0x4126ea[_0x15d885(0x1b2)],_0x1ab9b2['style'][_0x15d885(0x207)]=_0x4126ea['top'],_0x1ab9b2[_0x15d885(0x1cb)][_0x15d885(0x203)]=_0x4126ea[_0x15d885(0x203)],_0x1ab9b2[_0x15d885(0x1cb)][_0x15d885(0x1a2)]=_0x4126ea[_0x15d885(0x1a2)],_0x1ab9b2[_0x15d885(0x1dc)]='vcnsen'+_0x304a22+'_'+_0x2ebe07+_0x15d885(0x1af),0x0!==_0x4126ea[_0x15d885(0x209)]&&(_0x1ab9b2['style']['transform']=_0x15d885(0x210)+_0x4126ea[_0x15d885(0x209)]+_0x15d885(0x1ba)),_0x1ab9b2['addEventListener'](_0x15d885(0x1ea),function(_0x36a748){const _0x2cc257=_0x15d885;var _0x3e6809;null===(_0x3e6809=window[_0x2cc257(0x1e2)])||void 0x0===_0x3e6809||_0x3e6809['postMessage'](_0x2cc257(0x1bc)+_0x36a748[_0x2cc257(0x1a5)][_0x2cc257(0x1a1)][0x0]['split'](_0x2cc257(0x1f8))[0x1]),MPF['ss'](_0x36a748[_0x2cc257(0x1a5)][_0x2cc257(0x1a1)][0x0]);}),_0x4852a0[_0x15d885(0x1e9)](_0x1ab9b2);}}catch(_0x20fac1){}},MPF[_0x5070fd(0x201)]=function(_0x500ff3){const _0x440534=_0x5070fd;if(!_0x500ff3||MPF[_0x440534(0x1d5)])return;const _0x57cac8=document[_0x440534(0x211)]||document[_0x440534(0x20d)]||document['body'],_0x4bbf56=_0x57cac8===document[_0x440534(0x1c7)]||_0x57cac8===document[_0x440534(0x20d)]?window:_0x57cac8,_0x19595f=_0x500ff3[_0x440534(0x1e0)](),_0x35843d=window[_0x440534(0x1d8)]||_0x57cac8&&_0x57cac8[_0x440534(0x1e5)]||0x0;if(!_0x35843d)return;const _0x2d2abc=(_0x4bbf56===window?window[_0x440534(0x1aa)]||document['documentElement'][_0x440534(0x1ed)]||0x0:_0x4bbf56[_0x440534(0x1ed)])+(_0x19595f['top']-0.25*_0x35843d),_0x42943a=_0x4bbf56===window?document[_0x440534(0x211)]?.[_0x440534(0x1ff)]||document[_0x440534(0x20d)]['scrollHeight']||document['body'][_0x440534(0x1ff)]||0x0:_0x4bbf56[_0x440534(0x1ff)],_0x313f81=Math[_0x440534(0x1fd)](_0x42943a-_0x35843d,0x0),_0x45e0af=Math['min'](Math[_0x440534(0x1fd)](_0x2d2abc,0x0),_0x313f81);_0x440534(0x1c0)==typeof _0x4bbf56[_0x440534(0x1e6)]&&(MPF[_0x440534(0x1de)]=!0x0,_0x4bbf56[_0x440534(0x1e6)]({'top':_0x45e0af,'behavior':_0x440534(0x1a6)}),_0x4bbf56[_0x440534(0x1d2)](_0x440534(0x1da),()=>{const _0x4a7fc5=_0x440534;MPF[_0x4a7fc5(0x1de)]=!0x1;},{'once':!0x0}));},MPF['ss']=function(_0x3b6647){const _0x76a7fb=_0x5070fd;document[_0x76a7fb(0x1f6)](_0x76a7fb(0x1fc))['forEach'](function(_0x1dc085){const _0x45e535=_0x76a7fb;return _0x1dc085[_0x45e535(0x1a1)][_0x45e535(0x20c)]('vcnselectedsen');}),document['querySelectorAll']('.'+_0x3b6647)[_0x76a7fb(0x1cf)](function(_0x37c49e,_0x184d08){const _0x20b950=_0x76a7fb;return 0x0===_0x184d08&&MPF[_0x20b950(0x201)](_0x37c49e),_0x37c49e[_0x20b950(0x1a1)][_0x20b950(0x1b7)](_0x20b950(0x204));});},MPF[_0x5070fd(0x1fe)]=function(_0x203055,_0x3f28fc){const _0x13786c=_0x5070fd;try{const _0x4a13a7=JSON[_0x13786c(0x1f4)](_0x203055),_0x48ad73=parseInt(_0x3f28fc);let _0x237de5=document[_0x13786c(0x1a8)](_0x13786c(0x1ef)+(_0x48ad73+0x1)+'\\x27]')['getElementsByClassName'](_0x13786c(0x1bb))[0x0],_0x2962cf=0x0;for(let _0x33b97c of _0x4a13a7){if(_0x13786c(0x1fa)!==_0x13786c(0x1fa)){const _0x229b4a=_0x546ba9(_0x1a84f7),_0x2bb1fe=_0x20ca38(_0x2f7eeb),_0x4eab85=(_0x4c04c1(_0x261b89),_0x47f362(_0x5ab8d3)),_0x19a676=_0xc694ad(_0x487d87);_0x351c40[_0x13786c(0x1f6)](_0x13786c(0x1a4))[_0x13786c(0x1cf)](_0x59aaa7=>{_0x191b1d['rswih'](_0x59aaa7);});const _0x144aff=_0x57966b[_0x13786c(0x1a8)](_0x13786c(0x1a7)+_0x19a676+'_'+_0x229b4a);if(!_0x144aff)return;const _0x5205b0=_0x19229f[_0x13786c(0x1cc)]();_0x5205b0['setStart'](_0x144aff[_0x13786c(0x1ce)],_0x2bb1fe),_0x5205b0[_0x13786c(0x1e4)](_0x144aff[_0x13786c(0x1ce)],_0x4eab85);let _0xc2f977=0x0,_0x32b029=_0x2c8a38['createElement'](_0x13786c(0x1c2));_0x32b029[_0x13786c(0x1dc)]=_0x13786c(0x1b3),_0x32b029['id']=_0x13786c(0x1f1)+_0xc2f977,_0x5205b0[_0x13786c(0x1c3)](_0x32b029);}else{for(let _0x11efd9 of _0x33b97c)MPF['hs'](_0x11efd9,_0x237de5,_0x2962cf,_0x3f28fc);_0x2962cf++;}}}catch(_0x31cb98){}},MPF[_0x5070fd(0x1f5)]=function(_0x1b93e5){},MPF['sptv']=function(_0x5df75b){const _0x4214b2=_0x5070fd,_0x2098a2=document[_0x4214b2(0x20e)](_0x4214b2(0x1ae)+_0x5df75b);_0x2098a2&&(MPF[_0x4214b2(0x1de)]=!0x0,_0x2098a2[_0x4214b2(0x1d6)]({'behavior':_0x4214b2(0x1a6),'block':'start'}),scroller[_0x4214b2(0x1d2)](_0x4214b2(0x1da),()=>{const _0x5cad69=_0x4214b2;if(_0x5cad69(0x19f)!==_0x5cad69(0x19f)){const _0x174e1e=_0x404223[_0x5cad69(0x20e)](_0x5cad69(0x1ae)+_0x21ebfb);_0x174e1e&&(_0xbaf672[_0x5cad69(0x1de)]=!0x0,_0x174e1e[_0x5cad69(0x1d6)]({'behavior':'smooth','block':_0x5cad69(0x20f)}),_0x11366f[_0x5cad69(0x1d2)](_0x5cad69(0x1da),()=>{const _0xba7916=_0x5cad69;_0xec3992[_0xba7916(0x1de)]=!0x1;},{'once':!0x0}));}else MPF[_0x5cad69(0x1de)]=!0x1;},{'once':!0x0}));},MPF['tts']=function(_0x33b5c6){_0x33b5c6?(function(){const _0xf6d288=_0x1381;if(_0xf6d288(0x1ee)!=='nmWmu'){let _0x111197=document['getElementById'](_0xf6d288(0x1db));_0x111197||(_0x111197=document[_0xf6d288(0x1d4)](_0xf6d288(0x1cb)),_0x111197['id']=_0xf6d288(0x1db),document[_0xf6d288(0x1e7)][_0xf6d288(0x1e9)](_0x111197)),_0x111197[_0xf6d288(0x1d3)][_0xf6d288(0x1d0)](_0xf6d288(0x1f2),0x0);}else{const _0x5ee2c4=_0x16dfb7[_0xf6d288(0x1c9)],_0x517d2d=_0x1c228d['createTextNode'](_0x5ee2c4),_0x169871=_0x156b46[_0xf6d288(0x208)];_0x169871[_0xf6d288(0x1c4)](_0x517d2d,_0x508f8b),_0x169871[_0xf6d288(0x1dd)]();}}()):(function(){const _0x1055b2=_0x1381,_0x1f2a93=document[_0x1055b2(0x20e)](_0x1055b2(0x1db));if(_0x1f2a93){if(_0x1055b2(0x1c8)===_0x1055b2(0x1bd)){const _0x12153b=_0x10674e[_0x1055b2(0x1f4)](_0x30fba3),_0x36fc4a=_0x57dbb9(_0x3bb870);let _0x1b7041=_0x5d1844[_0x1055b2(0x1a8)]('[data-page-number=\\x27'+(_0x36fc4a+0x1)+'\\x27]')[_0x1055b2(0x1b6)](_0x1055b2(0x1bb))[0x0],_0x290a4d=0x0;for(let _0x2da0f5 of _0x12153b){for(let _0x1f0cec of _0x2da0f5)_0x2b3948['hs'](_0x1f0cec,_0x1b7041,_0x290a4d,_0x146ed4);_0x290a4d++;}}else{_0x1f2a93[_0x1055b2(0x1d3)][_0x1055b2(0x1ad)](0x0);const _0x29cffc=window[_0x1055b2(0x1f7)]?window[_0x1055b2(0x1f7)]():document[_0x1055b2(0x1cd)];_0x29cffc&&_0x29cffc[_0x1055b2(0x1c5)]();}}}());},MPF['rhc']=function(){const _0x75a08a=_0x5070fd;document['getElementById'](_0x75a08a(0x1b4))[_0x75a08a(0x1c9)]='',self[_0x75a08a(0x1b1)]=0x0;},MPF['ac']=function(_0x54b33d,_0x11d07e=!0x1){const _0x1a1711=_0x5070fd,_0x1d556c=document[_0x1a1711(0x20e)](_0x1a1711(0x1b4));if(_0x11d07e){const _0x460d07=document[_0x1a1711(0x1c7)][_0x1a1711(0x1ed)],_0x487c6b=document[_0x1a1711(0x1c7)][_0x1a1711(0x1ff)];_0x1d556c['insertAdjacentHTML'](_0x1a1711(0x1b5),_0x54b33d),document[_0x1a1711(0x1c7)]['scrollHeight'];const _0x13053f=_0x460d07+_0x1d556c[_0x1a1711(0x1ff)]-_0x487c6b;requestAnimationFrame(()=>{const _0x12f8ac=_0x1a1711;document['body'][_0x12f8ac(0x1ed)]=_0x13053f;}),self[_0x1a1711(0x1b1)]>=mp&&_0x1d556c[_0x1a1711(0x1be)]&&(_0x1d556c[_0x1a1711(0x1d1)](_0x1d556c[_0x1a1711(0x1be)]),self['cdp']--);}else _0x1d556c[_0x1a1711(0x1b0)](_0x1a1711(0x1d9),_0x54b33d),self[_0x1a1711(0x1b1)]>=mp&&_0x1d556c[_0x1a1711(0x1ce)]&&(_0x1d556c[_0x1a1711(0x1d1)](_0x1d556c[_0x1a1711(0x1ce)]),self['cdp']--);self[_0x1a1711(0x1b1)]+=0x1;});const animationStarted=new Promise(function(_0x4df430){window['requestAnimationFrame'](_0x4df430);});animationStarted[_0x5070fd(0x20a)](async function(){const _0x264573=_0x5070fd;var _0xec0756;window[_0x264573(0x1f9)]||(null===(_0xec0756=window[_0x264573(0x1e2)])||void 0x0===_0xec0756||_0xec0756[_0x264573(0x1d7)](_0x264573(0x1e1)),window[_0x264573(0x1f9)]=!0x0);});
    `

export const webToPdfScript = `function _0x276a(a,e){var t=_0x1476();return(_0x276a=function(a,e){return t[a-=416]})(a,e)}function _0x1476(){var a=["style","923262IfXeWi","appendChild","onerror","bMPfK","FFzaF","min","image/jpeg","name","BYqUV","naturalHeight","26516regblH","640iBXVHS","lYOwT","querySelectorAll","data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjBmMGYwIiBzdHJva2U9IiNjY2MiLz48dGV4dCB4PSI1MCUiIHk9IjUwJSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjEyIiBmaWxsPSIjOTk5IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+TG9hZGluZyBUaW1lb3V0PC90ZXh0Pjwvc3ZnPg==","head","src","22470CinHPw","complete","onload","all","20070630TEPFrY","script, noscript, iframe, embed, object",'*[style*="background-image"]',"href","toDataURL","5SUFhFS","vaaw¬:error=1","naturalWidth","data-original-href","ivjJA","huNri","drawImage","textContent","NewWR","ReactNativeWebView","136296SRCCxz","height","6794946UazIye","content","text/css","title","img[src]","vaaw¬:res=","mpKrq","postMessage","590583pNwLYb","crossOrigin","canvas","forEach","querySelector","getContext","length","Voicen AI App","ownerDocument","remove","outerHTML","getAttribute","data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjBmMGYwIiBzdHJva2U9IiNjY2MiLz48dGV4dCB4PSI1MCUiIHk9IjUwJSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjEyIiBmaWxsPSIjOTk5IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+SW1hZ2UgVW5hdmFpbGFibGU8L3RleHQ+PC9zdmc+","data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlIE5vdCBBdmFpbGFibGU8L3RleHQ+PC9zdmc+","cloneNode","width","text","186ndzRBN","type",'link[rel="stylesheet"][href]',"createElement","data:","push","insertBefore","setAttribute","GUWUL","anonymous"];return(_0x1476=function(){return a})()}(function(a,e){for(var t=_0x276a,i=_0x1476();;)try{if(387759===-parseInt(t(447))/1+parseInt(t(464))/2*(-parseInt(t(418))/3)+-parseInt(t(437))/4+parseInt(t(427))/5*(parseInt(t(475))/6)+parseInt(t(485))/7*(parseInt(t(486))/8)+-parseInt(t(439))/9+parseInt(t(422))/10)break;i.push(i.shift())}catch(a){i.push(i.shift())}})(),async function(){var a=_0x276a;let e=await new Promise((async function(a){var e=_0x276a;if("GUWUL"!==e(472))_0x2216da[e(436)][e(446)](e(444)+_0x2c6876);else{var t=document[e(461)](!0).documentElement;t[e(488)](e(423))[e(450)]((function(a){var t=e;if(t(487)==t(487))a[t(456)]();else _0x32dfff[_0x19ee4b][t(458)](t(474))}));for(var i=t[e(488)](e(443)),n=[],r=0;r<i[e(453)];r++){var o=i[r];o[e(417)]&&!o[e(417)].startsWith(e(468))&&(e(445)==e(445)?n[e(469)](function(a,e){return new Promise((function(t){var i=_0x276a;if(i(478)!=i(478))_0x28337f[i(456)]();else try{var n=document[i(467)](i(449)),r=n[i(452)]("2d"),o=new Image;o[i(448)]=i(473),o[i(420)]=function(){var e=i;if("KSdQP"===e(435))_0x42468a[e(456)](),_0x20439a();else try{var o=Math[e(480)](1200/this[e(429)],800/this[e(484)]);n[e(462)]=this.naturalWidth*o,n[e(438)]=this[e(484)]*o,r.drawImage(this,0,0,n.width,n[e(438)]);var s=n[e(426)](e(481),.85);a[e(417)]=s,t()}catch(i){a[e(417)]=e(460),t()}},o[i(477)]=function(){var e=i;a[e(417)]=e(459),t()},o[i(417)]=e,setTimeout((function(){var e=i;!o.complete&&(e(431)!=e(431)?_0x58c329.querySelector(e(416)).appendChild(_0x249bf6):(a[e(417)]=e(489),t()))}),8e3)}catch(a){t()}}))}(o,o[e(417)])):(_0xb42d6d.src=e(460),_0xc9a5d0()))}await Promise[e(421)](n);for(var s=t[e(488)](e(466)),m=[],I=0;I<s[e(453)];I++)if("dtyxA"!==e(432)){var c=s[I];m[e(469)](function(a){return new Promise((async function(e){var i=_0x276a;try{var n=await fetch(a.href,{method:"GET",mode:"cors"});if(n.ok)if(i(483)!=i(483)){var r=_0x45f981[i(480)](1200/this[i(429)],800/this[i(484)]);_0x1a3488[i(462)]=this[i(429)]*r,_0x5cb075[i(438)]=this.naturalHeight*r,_0x51096d[i(433)](this,0,0,_0x627e58[i(462)],_0x416563.height);var o=_0x14649f.toDataURL(i(481),.85);_0x3451e6[i(417)]=o,_0x4614e1()}else{var s=await n[i(463)](),m=t.ownerDocument[i(467)](i(474));m[i(465)]=i(441),m[i(471)](i(430),a[i(425)]),m[i(434)]=s,a.parentNode[i(470)](m,a)}a[i(456)](),e()}catch(t){a.remove(),e()}}))}(c))}else _0x420815[e(436)][e(446)](e(428));await Promise[e(421)](m);for(var d=t[e(488)](e(424)),l=0;l<d[e(453)];l++)d[l][e(458)](e(474));var p=t[e(455)][e(467)]("style");p[e(434)]="\\n          * { \\n            -webkit-print-color-adjust: exact !important; \\n            color-adjust: exact !important; \\n          }\\n          body { \\n            margin: 0 !important; \\n            padding: 10px !important;\\n            font-size: 12px !important;\\n            line-height: 1.4 !important;\\n          }\\n          img { \\n            max-width: 100% !important; \\n            height: auto !important; \\n            page-break-inside: avoid !important;\\n          }\\n          table { \\n            page-break-inside: auto !important; \\n          }\\n          tr { \\n            page-break-inside: avoid !important; \\n            page-break-after: auto !important; \\n          }\\n          @media print {\\n            body { margin: 0 !important; }\\n            .no-print { display: none !important; }\\n          }\\n        ",t[e(451)](e(416))&&t[e(451)]("head")[e(476)](p);var h=t.ownerDocument[e(467)]("meta");h[e(471)](e(482),e(454)),h[e(471)](e(440),"Voicen AI App"),t[e(451)](e(416))[e(476)](h);const u="vaaw¬:title="+document[e(442)];a(t[e(457)]+u)}}));self[a(436)]&&self[a(436)][a(446)]&&(e?self.ReactNativeWebView[a(446)](a(444)+e):"BJIfL"===a(479)?!_0x43356e[a(419)]&&(_0x265886.src=a(489),_0x20cc10()):self[a(436)].postMessage(a(428)))}();`;



// export const pdfViewerScript1 = (uri: string)=>{

//     return `
//             ${webviewPolyfill}
//             // The offsetParent is not set until the PDF.js iframe or object is visible;
//             // waiting for first animation.
//             const animationStarted = new Promise(function (resolve) {
//                 window.requestAnimationFrame(resolve);
//             });
    
//             // // // We need to delay opening until all HTML is loaded.
//             animationStarted.then(async function () {
//                 if (!window.animationStarted){

//                     MPF.isAutoScrolling = false;
//                     MPF.stopAutoScroll = false;
//                     MPF.autoScrollEnabled = true;

//                     const viewerContainer = document.getElementById('viewerContainer');
//                     viewerContainer.addEventListener('scroll', () => {
//                         if (MPF.isAutoScrolling) return; // Skip logic for programmatic scrolls
//                         if (MPF.autoScrollEnabled) {
//                             MPF.stopAutoScroll = true;
//                             MPF.autoScrollEnabled = false;
//                             // alert('User scrolled!' + MPF.stopAutoScroll);
//                             let _window$ReactNativeWe4;
//                             await (_window$ReactNativeWe4 = window.ReactNativeWebView) === null || _window$ReactNativeWe4 === void 0 || _window$ReactNativeWe4.postMessage("vcnact¬:autoScrollingDisabled=" + true);
//                         }
//                     });
//                     // 1. Listen for the PDF.js page change event
//                     MPF.eventBus.on('pagechanging', (evt) => {
                    
//                         // Set flag to ignore subsequent scroll events
//                         MPF.isAutoScrolling = true;

//                         // 2. Reset the flag after the viewer has finished its internal jump
//                         // PDF.js doesn't always have a 'scrollend', so a 0ms timeout 
//                         // pushes the reset to the end of the current execution stack.
//                         setTimeout(() => {
//                             MPF.isAutoScrolling = false;
//                         }, 100); // Small buffer for rendering
//                     });

//                     // MPF.enableAutoScroll - New function
//                     MPF.eas = async function enableAutoScroll() {
//                         MPF.autoScrollEnabled = true;
//                         MPF.stopAutoScroll = false;
//                         let _window$ReactNativeWe4;
//                         await (_window$ReactNativeWe4 = window.ReactNativeWebView) === null || _window$ReactNativeWe4 === void 0 || _window$ReactNativeWe4.postMessage("vcnact¬:autoScrollingEnabled=" + true);
//                     };
    
//                     MPF.gpt = async function getPageText(pn, isBatch = false) {
//                         const pageNumber = parseInt(pn);
//                         let page = await this.pdfDocument.getPage(pageNumber);
//                         let textContent = await page.getTextContent({
//                             disableNormalization: true
//                         });
    
//                         // New changes 2
//                         let newFonts = [];
//                         let newFontNames = [];
//                         for (let [key, value] of ascentCache) {
//                             if (!this.currentFonts.includes(key)) {
//                             newFonts.push(key);
//                             newFonts.push(value);
//                             newFontNames.push(key);
//                             }
//                         }
    
//                         // New Code
//                         let pageRect = page.view;
//                         let shouldBreak = false;
//                         let lastString = "";
//                         const styles = textContent.styles;
//                         let textString = textContent.items.reduce(function (acc, s) {
//                             if (s.str !== "" && s.str != undefined) {
//                             let tm = s.transform;
//                             let fontName = styles[s.fontName]["fontFamily"];
//                             // New changes
//                             let isVerticalFont = styles[s.fontName]["vertical"] ? 1 : 0;
//                             let isParagraph = false;
//                             if (shouldBreak && s.str[0] === s.str[0].toUpperCase() && lastString.trim().slice(-1) != ",") {
//                                 isParagraph = true;
//                             }
//                             shouldBreak = false;
//                             if (s.str.trim() !== "") {
//                                 lastString = s.str;
//                             }
//                             // New transform
//                             acc += (isParagraph ? "vxmt$%!§§Paragraph=" : "") + "vxmt$%!§§Text=" + s.str + "vxmt$%!§§fontName=" + fontName + "vxmt$%!§§transform=" + \`\${tm[0]},\${tm[1]},\${tm[2]},\${tm[3]},\${tm[4]},\${tm[5]},\${s.width},\${isVerticalFont}\` + "vxmt$%!§§hasEOL=" + s.hasEOL + "vxmt$%!§§endObj";
//                             } else if (s.str == "") {
//                             shouldBreak = true;
//                             // console.log(s);
//                             }
//                             return acc;
//                         }, "");
//                         textString = textString.substring(0, textString.length - 15);
//                         // New changes 2
//                         this.currentFonts = this.currentFonts.concat(newFontNames);
//                         const result = \`\${pageNumber}=vxmt$%!§§pageNumber\${newFonts}=vxmt$%!§§fontAscent\${pageRect}=vxmt$%!§§pageRect\${textString}\`;
//                         // Final changes
//                         if (isBatch){
//                             return result;
//                         }
//                         let _window$ReactNativeWe4;
//                         await (_window$ReactNativeWe4 = window.ReactNativeWebView) === null || _window$ReactNativeWe4 === void 0 || _window$ReactNativeWe4.postMessage("vcnact¬:pageText=" + result);
    
//                     // New Code end
//                     }
    
//                     MPF.gbpt = async function (start, end, requester) {
//                         try {
//                             const endText = "vcnact¬:p§§Text§§End§=";
//                             const tasksToProcess = [];
//                             for (let i = parseInt(start); i <= parseInt(end); i++) {
//                                 tasksToProcess.push(i);
//                             }
    
//                             // Concurrently fetch text for pages in batches with a limit
//                             const concurrencyLimit = 10; // Adjust based on performance
//                             const batchResults = [];
//                             for (let i = 0; i < tasksToProcess.length; i += concurrencyLimit) {
//                                 const batch = tasksToProcess.slice(i, i + concurrencyLimit);
//                                 const results = await Promise.allSettled(batch.map((pageNumber) => this.gpt(pageNumber, true)));
//                                 results.forEach((res, index) => {
//                                     if (res.status === "fulfilled" && res.value) {
//                                         batchResults.push(res.value);
//                                     } else if (res.status === "rejected") {
//                                         const failedPageNumber = batch[index]; // Get the page number for the failed task
//                                         console.error(\`Failed to fetch text for page \${failedPageNumber}:\`, res.reason);
//                                     }
//                                 });
//                             }
    
//                             // Combine results and send to React Native
//                             const batchMessage = batchResults.join(endText);
//                             // console.log(batchMessage)
    
//                             // Send the batch message to React Native
//                             let _window$ReactNativeWe4;
//                             await (_window$ReactNativeWe4 = window.ReactNativeWebView) === null || _window$ReactNativeWe4 === void 0 || _window$ReactNativeWe4.postMessage("vcnact¬:batchMessage=" + \`\${start}_\${end}_\${requester}=vxmt$%!§§batchId\` + batchMessage);
//                         } catch (e) {
//                             console.log("MPQ01: ", e);
//                         }
//                     };
    
//                     // Add a page to the queue with optional urgency
//                     MPF.aptq = function addPageToQueue(pageNumber, isUrgent = false) {
//                         const task = { pageNumber, isUrgent };
//                         if (!this.queue){
//                             this.queue = []
//                         }
//                         // // Check if the page is already queued
//                         // if (this.queue.some((task) => task.pageNumber === pageNumber)) {
//                         //     return;
//                         // }
    
//                         // If urgent, add to the front of the queue
//                         if (isUrgent) {
//                             this.queue.unshift(task);
//                         } else {
//                             this.queue.push(task);
//                         }
    
//                         // Automatically call processQueue if no batch is in progress
//                         if (!this.isProcessing) {
//                             this.pq();
//                         }
//                     }
    
//                     // Process the queue one page at a time
//                     MPF.pq = async function processQueue() {
//                         // alert("here")
//                         if (this.isProcessing) return; // Prevent concurrent processing
    
//                         this.isProcessing = true;
//                         this.batchSize  = this.batchSize || 1;
    
//                         // Process one page at a time
//                         while (this.queue.length > 0) {
//                             const taskToProcess = this.queue.splice(0, this.batchSize)[0]; // Remove 1 task from the queue
//                             await this.gpt(taskToProcess.pageNumber);
    
//                             // Once the current page is done, check if more tasks exist
//                             if (this.queue.length > 0) {
//                             continue; // Process the next task
//                             }
    
                            
//                         }
//                         // alert("hello")
    
//                         this.isProcessing = false; // Mark processing complete
//                     }
    
//                     MPF.rswih = function replaceSpanWithInnerHTML(span) {
//                         const innerHTML = span.innerHTML;
//                         const textNode = document.createTextNode(innerHTML);
//                         // span.parentNode.replaceChild(textNode, span);
//                         // return innerHTML;
//                         const parent = span.parentNode;
//                         parent.replaceChild(textNode, span); // Replace span with the text node
//                         // Merge consecutive text nodes in the parent
//                         parent.normalize(); 
//                     }
    
    
//                     MPF.hw = function highlightWord(ssi, sso, esi, eso, pi) {
//                         try {
//                             // alert("##HERE##")
//                             const startSpanIndex=parseInt(ssi),
//                             startSpanOffset=parseInt(sso),
//                             endSpanIndex=parseInt(esi),
//                             endSpanOffset=parseInt(eso),
//                             pageIndex=parseInt(pi);
//                             let id = 0;
//                             let textLayer = document.querySelector(\`[data-page-number='\${pageIndex + 1}']\`).getElementsByClassName("textLayer")[0];
//                             // Remove previous highlights
//                             document.querySelectorAll(".vcnword").forEach(span => {
//                                 MPF.rswih(span);
//                             });
//                             if (!textLayer) {
//                                 return;
//                             }
//                             // alert(textLayer)
                            
                            
//                             let spanArray = textLayer.querySelectorAll("span.vcntext");
//                             for (let i = startSpanIndex; i < endSpanIndex + 1; i++) {
//                             // let currentSpan = spanArray[i];
    
//                             let currentSpan = spanArray[i];
//                             // console.log(currentSpan.outerHTML)
//                             let range = document.createRange();
    
//                             if (i === startSpanIndex && i === endSpanIndex) {
//                                 // Single span: highlight from startOffset to endOffset
//                                 range.setStart(currentSpan.firstChild, startSpanOffset);
//                                 range.setEnd(currentSpan.firstChild, endSpanOffset);
//                             } else if (i === startSpanIndex) {
//                                 // First span: highlight from startOffset to the end
//                                 range.setStart(currentSpan.firstChild, startSpanOffset);
//                                 range.setEnd(currentSpan.firstChild, currentSpan.innerHTML.length);
//                             } else if (i === endSpanIndex) {
//                                 // Last span: highlight from the start to endOffset
//                                 range.setStart(currentSpan.firstChild, 0);
//                                 range.setEnd(currentSpan.firstChild, endSpanOffset);
//                             } else {
//                                 // Full span: highlight everything
//                                 range.selectNodeContents(currentSpan);
//                             }
    
//                             // Wrap the selected text in a span
//                             let highlight = document.createElement("span");
//                             highlight.className = "vcnword";
//                             highlight.id = \`vcnword-\${i}\`;
//                             range.surroundContents(highlight);
//                         }
//                         } catch (_unused2) {
//                             console.log(_unused2);
//                         }
//                     }
                    
//                     MPF.hs = function highlightSentence(rect, hLayer, sentenceId, pageIndex) {
//                         try {
//                             let span = document.createElement("span");
//                             span.style.left = rect.left;
//                             span.style.top = rect.top;
//                             span.style.width = rect.width;
//                             span.style.height = rect.height;
//                             span.className = \`vcnsen\${pageIndex}_\${sentenceId} vcnsentence\`;
    
//                             if (rect.angle !== 0) {
//                             span.style.transform = \`rotate(\${rect.angle}deg)\`;
//                             }
//                             span.addEventListener("click", function (event) {
//                             // Sentence click handler
//                             var _window$ReactNativeWe4;
//                             (_window$ReactNativeWe4 = window.ReactNativeWebView) === null || _window$ReactNativeWe4 === void 0 || _window$ReactNativeWe4.postMessage("vcnact¬:selectedSentence=" + event.target.classList[0].split("vcnsen")[1]);
//                             MPF.ss(event.target.classList[0]);
//                             });
//                             hLayer.appendChild(span);
//                         } catch (_unused3) {
//                             ;
//                         }
//                     }

//                     // Center the first selected span in the viewport
//                     MPF.vcnCenterSpan = function(span) {
//                         if (!span || !MPF.autoScrollEnabled) return;
                        
//                         const viewerContainer = document.getElementById('viewerContainer');
//                         if (!viewerContainer) return;
                        
//                         const spanRect = span.getBoundingClientRect();
//                         const containerRect = viewerContainer.getBoundingClientRect();
//                         const containerHeight = viewerContainer.clientHeight;
                        
//                         // Calculate target position to center span in the middle of viewerContainer
//                         const spanCenterRelativeToViewport = spanRect.top + spanRect.height / 2;
//                         const containerCenterRelativeToViewport = containerRect.top + containerHeight / 2;
//                         const offset = spanCenterRelativeToViewport - containerCenterRelativeToViewport;
                        
//                         const targetScrollTop = viewerContainer.scrollTop + offset;
//                         const maxScroll = Math.max(viewerContainer.scrollHeight - containerHeight, 0);
//                         const clampedTarget = Math.min(Math.max(targetScrollTop, 0), maxScroll);
                        
//                         MPF.isAutoScrolling = true;
//                         viewerContainer.scrollTo({ top: clampedTarget, behavior: "smooth" });
//                         viewerContainer.addEventListener('scrollend', () => {
//                             MPF.autoScrollEnabled = true;
//                             MPF.isAutoScrolling = false;
//                         }, { once: true });
//                     };
                    
//                     MPF.ss = function selectSentence(className) {
//                         let currentSelection = document.querySelectorAll(".vcnselectedsen");
//                         currentSelection.forEach(function (span) {
//                             return span.classList.remove("vcnselectedsen");
//                         });
//                         let newSpans = document.querySelectorAll(\`.\${className}\`);
//                         newSpans.forEach(function (span, index) {
//                             if(index === 0) {
//                                 // Scroll first span into view
//                                 // span.scrollIntoView({ behavior: "smooth", block: "nearest" });
//                                 MPF.vcnCenterSpan(span);                                
//                             }
//                             return span.classList.add("vcnselectedsen");
//                         });
//                     }
                    
//                     MPF.hps = function highlightPageSentences(sentencesRectList, pageIndex) {
//                         // let pageIndex = 0;
//                         try {
//                             const parsedSentencesRectList = JSON.parse(sentencesRectList);
//                             const pi = parseInt(pageIndex);
//                             // let textLayer = document.querySelector(\`[data-page-number='\${pi + 1}']\`).getElementsByClassName("textLayer")[0];
//                             let highlightLayer = document.querySelector(\`[data-page-number='\${pi + 1}']\`).getElementsByClassName("highlightLayer")[0];
//                             let count = 0;
//                             for (let sentenceRects of parsedSentencesRectList) {
//                                 for (let rect of sentenceRects) {
//                                     MPF.hs(rect, highlightLayer, count, pageIndex);
//                                 }
//                                 count++;
//                             }
//                         } catch (_unused4) {
//                             ;
//                         }
//                     }
                    
                    

                    
//                     MPF.scp = function setCurrentPage(pageNumber) {
//                         if (pageNumber > 0 && !MPF.stopAutoScroll){
//                             MPF.pdfViewer.currentPageNumber = pageNumber;
//                         }
//                     }
    
//                     MPF.tts = function toggleTextSelection(enable){
//                         function addStyle() {
//                             let style = document.getElementById('text-selection-style');
//                             // Create and append the <style> element with an ID
//                             if (!style){
//                             style = document.createElement('style');
//                             style.id = 'text-selection-style';
//                             document.head.appendChild(style);
//                             }
    
//                             // Add a CSS rule
//                             const sheet = style.sheet;
//                             sheet.insertRule('.vcnsentence { pointer-events: none; }', 0);
//                         }
    
//                         function removeStyle() {
//                             // Select the style element by ID
//                             const style = document.getElementById('text-selection-style');
//                             if (style) {
//                                 const sheet = style.sheet;
//                                 // Remove the rule
//                                 sheet.deleteRule(0);
//                                 const sel = window.getSelection ? window.getSelection() : document.selection;
//                                 if (sel){
//                                     sel.empty();
//                                 }
//                             }
//                         }
    
//                         // Example usage
//                         // Later in the code
//                         if (enable){
//                             addStyle();
//                         } else{
//                             removeStyle();
//                             // console.log("StyleRemoved")
//                         }
//                     }

//                     // getRenderedPages
//                     function grp() {
//                         const renderedPages = Array.from(document.querySelectorAll('.textLayer'))
//                         .map(layer => parseInt(layer.parentElement.getAttribute("data-page-number")) - 1)
//                         .filter(page => !isNaN(page));
//                         // alert("Here:")
                        
//                         return [...new Set(renderedPages)]; // Remove duplicates
                        
//                     }

//                     // onTextLayerRendered
//                     function otlr(event) {
//                         const renderedPages = grp();
//                         // alert(renderedPages)
//                         var _window$ReactNativeWe4;
//                         (_window$ReactNativeWe4 = window.ReactNativeWebView) === null || _window$ReactNativeWe4 === void 0 || _window$ReactNativeWe4.postMessage("vcnact¬:renderedPages=" + JSON.stringify(renderedPages));
//                     }

//                     MPF.eventBus.on('textlayerrendered', otlr);
                
//                     MPF.open({
//                         url: '${uri}'
//                         // url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
//                         // url: 'file:///var/mobile/Containers/Data/Application/0146F468-C199-4EF3-A66E-0B44EA45DF7E/Documents/files/sample(1)(2).pdf'
//                         // data: pdfData
//                     });
//                     var _window$ReactNativeWe5;
//                     (_window$ReactNativeWe5 = window.ReactNativeWebView) === null || _window$ReactNativeWe5 === void 0 || _window$ReactNativeWe5.postMessage("vcnact¬:scriptLoaded=");
//                     window.animationStarted = true;
//                 }
//             });
//         `
// }


/** TxtViewer */



// export const txtViewerScript = `
//     ${webviewPolyfill}
//     self.MPF = {};
//     // currentlyDisplayedPages
//     self.cdp = 0;
//     // MAX_PAGES_TO_DISPLAY
//     self.mp = ${MAX_PAGES};
//     MPF.isAutoScrolling = false;
//     MPF.stopAutoScroll = false;
//     MPF.autoScrollEnabled = true;

//     window.addEventListener('scroll', () => {
//         if (MPF.isAutoScrolling) return; // Skip logic for programmatic scrolls
//         if (MPF.autoScrollEnabled) {
//             MPF.stopAutoScroll = true;
//             MPF.autoScrollEnabled = false;
//             // alert('User scrolled!' + MPF.stopAutoScroll);
//             let _window$ReactNativeWe4;
//             await (_window$ReactNativeWe4 = window.ReactNativeWebView) === null || _window$ReactNativeWe4 === void 0 || _window$ReactNativeWe4.postMessage("vcnact¬:autoScrollingDisabled=" + true);
//         }
//     });

//     // MPF.enableAutoScroll - New function
//     MPF.eas = async function enableAutoScroll() {
//         MPF.autoScrollEnabled = true;
//         MPF.stopAutoScroll = false;
//         let _window$ReactNativeWe4;
//         await (_window$ReactNativeWe4 = window.ReactNativeWebView) === null || _window$ReactNativeWe4 === void 0 || _window$ReactNativeWe4.postMessage("vcnact¬:autoScrollingEnabled=" + true);
//     };

//     MPF.rswih = function replaceSpanWithInnerHTML(span) {
//         const innerHTML = span.innerHTML;
//         const textNode = document.createTextNode(innerHTML);
//         // span.parentNode.replaceChild(textNode, span);
//         // return innerHTML;
//         const parent = span.parentNode;
//         parent.replaceChild(textNode, span); // Replace span with the text node
//         // Merge consecutive text nodes in the parent
//         parent.normalize(); 
//     }


//     MPF.hw = function highlightWord(ssi, sso, esi, eso, pi) {
//         try {
//             // alert("##HERE##")
//             const startSpanIndex=parseInt(ssi),
//             startSpanOffset=parseInt(sso),
//             endSpanIndex=parseInt(esi),
//             endSpanOffset=parseInt(eso),
//             pageIndex=parseInt(pi);
//             let id = 0;
//             // Remove previous highlights
//             document.querySelectorAll(".vcnword").forEach(span => {
//                 MPF.rswih(span);
//             });
            
            
//             const currentSpan = document.querySelector(\`span.vcnsen\${pageIndex}_\${startSpanIndex}\`)
//             if (!currentSpan){
//                 return;
//             }
//             const range = document.createRange();
//             range.setStart(currentSpan.firstChild, startSpanOffset);
//             range.setEnd(currentSpan.firstChild, endSpanOffset);
//             // Of no use currently just, to prevent errors
//             let i = 0;
//             // Wrap the selected text in a span
//             let highlight = document.createElement("span");
//             highlight.className = "vcnword";
//             highlight.id = \`vcnword-\${i}\`;
//             range.surroundContents(highlight);
//         } catch (_unused2) {
//             console.log(_unused2);
//         }
//     }

//     MPF.handleSentenceClick = function handleSentenceClick(event) {
//         // console.log("CLICKED SENTENCE: ", event.target.classList[0].split("vcnsen")[1]);
//         // Sentence click handler
//         var _window$ReactNativeWe4;
//         (_window$ReactNativeWe4 = window.ReactNativeWebView) === null || _window$ReactNativeWe4 === void 0 || _window$ReactNativeWe4.postMessage("vcnact¬:selectedSentence=" + event.target.classList[0].split("vcnsen")[1]);
//         MPF.ss(event.target.classList[0]);
//     }

//     MPF.hs = function highlightSentence(rect, hLayer, sentenceId, pageIndex) {
//         try {
//             let span = document.createElement("span");
//             span.style.left = rect.left;
//             span.style.top = rect.top;
//             span.style.width = rect.width;
//             span.style.height = rect.height;
//             span.className = \`vcnsen\${pageIndex}_\${sentenceId} vcnsentence\`;

//             if (rect.angle !== 0) {
//             span.style.transform = \`rotate(\${rect.angle}deg)\`;
//             }
//             span.addEventListener("click", function (event) {
//             // Sentence click handler
//             var _window$ReactNativeWe4;
//             (_window$ReactNativeWe4 = window.ReactNativeWebView) === null || _window$ReactNativeWe4 === void 0 || _window$ReactNativeWe4.postMessage("vcnact¬:selectedSentence=" + event.target.classList[0].split("vcnsen")[1]);
//                 MPF.ss(event.target.classList[0]);
//             });
//             hLayer.appendChild(span);
//         } catch (_unused3) {
//             ;
//         }
//     }

//     // Center the first selected span in the viewport
//     MPF.vcnCenterSpan = function(span) {
//         if (!span || !MPF.autoScrollEnabled) return;
//         const container = document.scrollingElement || document.documentElement || document.body;
//         const scroller = (container === document.body || container === document.documentElement) ? window : container;
//         const rect = span.getBoundingClientRect();
//         const viewportHeight = window.innerHeight || (container && container.clientHeight) || 0;
//         if (!viewportHeight) return;

//         // Aim to place the span nearer the top half (around the upper 25% of the viewport)
//         const currentScroll = scroller === window
//             ? (window.scrollY || document.documentElement.scrollTop || 0)
//             : scroller.scrollTop;
//         const desiredTopOffset = rect.top - (viewportHeight * 0.25); // push content upward
//         const targetScroll = currentScroll + desiredTopOffset;

//         const scrollHeight = scroller === window
//             ? (document.scrollingElement?.scrollHeight || document.documentElement.scrollHeight || document.body.scrollHeight || 0)
//             : scroller.scrollHeight;
//         const maxScroll = Math.max(scrollHeight - viewportHeight, 0);
//         const clampedTarget = Math.min(Math.max(targetScroll, 0), maxScroll);

//         if (typeof scroller.scrollTo === "function") {
//             MPF.isAutoScrolling = true;
//             scroller.scrollTo({ top: clampedTarget, behavior: "smooth" });
//             scroller.addEventListener('scrollend', () => {
//                 MPF.autoScrollEnabled = true;
//                 MPF.isAutoScrolling = false;
//                 // alert('Auto scrolled to sentence.');
//             }, { once: true });
//         }
//     };
    
//     MPF.ss = function selectSentence(className) {
//         let currentSelection = document.querySelectorAll(".vcnselectedsen");
//         currentSelection.forEach(function (span) {
//             return span.classList.remove("vcnselectedsen");
//         });
//         // console.log("SELECTING SENTENCE: ", className)
//         let newSpans = document.querySelectorAll(\`.\${className}\`);
//         newSpans.forEach(function (span, index) {
//             if(index === 0) {
//                 // Scroll first span into view
//                 // span.scrollIntoView({ behavior: "smooth", block: "nearest" });
//                 MPF.vcnCenterSpan(span);
//             }
//             return span.classList.add("vcnselectedsen");
//         });
//     }
    
//     MPF.hps = function highlightPageSentences(sentencesRectList, pageIndex) {
//         // let pageIndex = 0;
//         try {
//             const parsedSentencesRectList = JSON.parse(sentencesRectList);
//             const pi = parseInt(pageIndex);
//             // let textLayer = document.querySelector(\`[data-page-number='\${pi + 1}']\`).getElementsByClassName("textLayer")[0];
//             let highlightLayer = document.querySelector(\`[data-page-number='\${pi + 1}']\`).getElementsByClassName("highlightLayer")[0];
//             let count = 0;
//             for (let sentenceRects of parsedSentencesRectList) {
//                 for (let rect of sentenceRects) {
//                     MPF.hs(rect, highlightLayer, count, pageIndex);
//                 }
//                 count++;
//             }
//         } catch (_unused4) {
//             ;
//         }
//     }

//     MPF.scp = function setCurrentPage(pageNumber) {
//         return;
//     }

//     MPF.sptv = function scrollToPage(pageIndex) {
//         const pageElement = document.getElementById(\`page\${pageIndex}\`);
//         // alert(pageElement)
//         if (pageElement) {
//             MPF.isAutoScrolling = true;
//             pageElement.scrollIntoView({ behavior: "smooth", block: "start" });
//             scroller.addEventListener('scrollend', () => {
//                 MPF.isAutoScrolling = false;
//             }, { once: true });
//         } else {
//             // console.error(\`Page \${pageIndex} not found\`);
//         }
//     }

//     MPF.tts = function toggleTextSelection(enable){
//         function addStyle() {
//             let style = document.getElementById('text-selection-style');
//             // Create and append the <style> element with an ID
//             if (!style){
//             style = document.createElement('style');
//             style.id = 'text-selection-style';
//             document.head.appendChild(style);
//             }

//             // Add a CSS rule
//             const sheet = style.sheet;
//             sheet.insertRule('.vcnsentence { pointer-events: none; }', 0);
//         }

//         function removeStyle() {
//             // Select the style element by ID
//             const style = document.getElementById('text-selection-style');
//             if (style) {
//                 const sheet = style.sheet;
//                 // Remove the rule
//                 sheet.deleteRule(0);
//                 const sel = window.getSelection ? window.getSelection() : document.selection;
//                 if (sel){
//                     sel.empty();
//                 }
//             }
//         }

//         // Example usage
//         // Later in the code
//         if (enable){
//             addStyle();
//         } else{
//             removeStyle();
//             // console.log("StyleRemoved")
//         }
//     }
//     MPF.rhc = function resetReader(){
//         const container = document.getElementById("container");
//         container.innerHTML = "";
//         self.cdp = 0;
//     }
//     MPF.ac = function addContent(content, insertAbove = false){
//         // alert(content);
//         // console.log(content);
//         const container = document.getElementById("container");
//         if (insertAbove){
//             // Logic to restore previous scroll position before insertion
//             const previousScroll = document.body.scrollTop;
//             const previousHeight = document.body.scrollHeight;

//             container.insertAdjacentHTML("afterbegin", content);

//             // Logic to restore previous scroll position before insertion
//             const newHeight = document.body.scrollHeight;
//             const scrollPositionBeforInsertion = previousScroll + container.scrollHeight - previousHeight;
//             requestAnimationFrame(() => {
//                 document.body.scrollTop = scrollPositionBeforInsertion;
//                 // alert(document.body.scrollTop)
//             });
            
//             if (self.cdp >= mp && container.lastChild) {
//                 container.removeChild(container.lastChild); // Remove last child
//                 self.cdp--;
//             }
//         } else {
//             container.insertAdjacentHTML("beforeend", content);
//             if (self.cdp >= mp && container.firstChild) {
//                 container.removeChild(container.firstChild); // Remove first child
//                 self.cdp--;
//             }
//         }
//         self.cdp += 1;
//     }
//     const animationStarted = new Promise(function (resolve) {
//         window.requestAnimationFrame(resolve);
//     });
    
//     // // // We need to delay opening until all HTML is loaded.
//     animationStarted.then(async function () {
//         if (!window.animationStarted){
//             var _window$ReactNativeWe5;
//             (_window$ReactNativeWe5 = window.ReactNativeWebView) === null || _window$ReactNativeWe5 === void 0 || _window$ReactNativeWe5.postMessage("vcnact¬:scriptLoaded=");
//             window.animationStarted = true;
//         }
//     });
// `













/** Original source codes */

/** PDFViewer script */
// export const pdfViewerScript = (uri: string)=>{

//  return   `
//             // // The offsetParent is not set until the PDF.js iframe or object is visible;
//             // // waiting for first animation.
//             const animationStarted = new Promise(function (resolve) {
//                 window.requestAnimationFrame(resolve);
//             });
    
//             // // // We need to delay opening until all HTML is loaded.
//             animationStarted.then(async function () {
//                 if (!window.animationStarted){
    
//                     MPF.getPageText = async function getPageText(pn, isBatch = false) {
//                         const pageNumber = parseInt(pn);
//                         let page = await this.pdfDocument.getPage(pageNumber);
//                         let textContent = await page.getTextContent({
//                             disableNormalization: true
//                         });
    
//                         // New changes 2
//                         let newFonts = [];
//                         let newFontNames = [];
//                         for (let [key, value] of ascentCache) {
//                             if (!this.currentFonts.includes(key)) {
//                             newFonts.push(key);
//                             newFonts.push(value);
//                             newFontNames.push(key);
//                             }
//                         }
    
//                         // New Code
//                         let pageRect = page.view;
//                         let shouldBreak = false;
//                         let lastString = "";
//                         const styles = textContent.styles;
//                         let textString = textContent.items.reduce(function (acc, s) {
//                             if (s.str !== "" && s.str != undefined) {
//                             let tm = s.transform;
//                             let fontName = styles[s.fontName]["fontFamily"];
//                             // New changes
//                             let isVerticalFont = styles[s.fontName]["vertical"] ? 1 : 0;
//                             let isParagraph = false;
//                             if (shouldBreak && s.str[0] === s.str[0].toUpperCase() && lastString.trim().slice(-1) != ",") {
//                                 isParagraph = true;
//                             }
//                             shouldBreak = false;
//                             if (s.str.trim() !== "") {
//                                 lastString = s.str;
//                             }
//                             // New transform
//                             acc += (isParagraph ? "vxmt$%!§§Paragraph=" : "") + "vxmt$%!§§Text=" + s.str + "vxmt$%!§§fontName=" + fontName + "vxmt$%!§§transform=" + \`\${tm[0]},\${tm[1]},\${tm[2]},\${tm[3]},\${tm[4]},\${tm[5]},\${s.width},\${isVerticalFont}\` + "vxmt$%!§§hasEOL=" + s.hasEOL + "vxmt$%!§§endObj";
//                             } else if (s.str == "") {
//                             shouldBreak = true;
//                             // console.log(s);
//                             }
//                             return acc;
//                         }, "");
//                         textString = textString.substring(0, textString.length - 15);
//                         // New changes 2
//                         this.currentFonts = this.currentFonts.concat(newFontNames);
//                         const result = \`\${pageNumber}=vxmt$%!§§pageNumber\${newFonts}=vxmt$%!§§fontAscent\${pageRect}=vxmt$%!§§pageRect\${textString}\`;
//                         // Final changes
//                         if (isBatch){
//                             return result;
//                         }
//                         let _window$ReactNativeWe4;
//                         await (_window$ReactNativeWe4 = window.ReactNativeWebView) === null || _window$ReactNativeWe4 === void 0 || _window$ReactNativeWe4.postMessage("vcnact¬:pageText=" + result);
    
//                     // New Code end
//                     }
    
//                     MPF.getBatchPagesText = async function (start, end, requester) {
//                         try {
//                             const endText = "vcnact¬:p§§Text§§End§=";
//                             const tasksToProcess = [];
//                             for (let i = parseInt(start); i <= parseInt(end); i++) {
//                                 tasksToProcess.push(i);
//                             }
    
//                             // Concurrently fetch text for pages in batches with a limit
//                             const concurrencyLimit = 10; // Adjust based on performance
//                             const batchResults = [];
//                             for (let i = 0; i < tasksToProcess.length; i += concurrencyLimit) {
//                                 const batch = tasksToProcess.slice(i, i + concurrencyLimit);
//                                 const results = await Promise.allSettled(batch.map((pageNumber) => this.getPageText(pageNumber, true)));
//                                 results.forEach((res, index) => {
//                                     if (res.status === "fulfilled" && res.value) {
//                                         batchResults.push(res.value);
//                                     } else if (res.status === "rejected") {
//                                         const failedPageNumber = batch[index]; // Get the page number for the failed task
//                                         console.error(\`Failed to fetch text for page \${failedPageNumber}:\`, res.reason);
//                                     }
//                                 });
//                             }
    
//                             // Combine results and send to React Native
//                             const batchMessage = batchResults.join(endText);
//                             // console.log(batchMessage)
    
//                             // Send the batch message to React Native
//                             let _window$ReactNativeWe4;
//                             await (_window$ReactNativeWe4 = window.ReactNativeWebView) === null || _window$ReactNativeWe4 === void 0 || _window$ReactNativeWe4.postMessage("vcnact¬:batchMessage=" + \`\${start}_\${end}_\${requester}=vxmt$%!§§batchId\` + batchMessage);
//                         } catch (e) {
//                             console.log("MPQ01: ", e);
//                         }
//                     };
    
//                     // Add a page to the queue with optional urgency
//                     MPF.addPageToQueue = function addPageToQueue(pageNumber, isUrgent = false) {
//                         const task = { pageNumber, isUrgent };
//                         if (!this.queue){
//                             this.queue = []
//                         }
//                         // // Check if the page is already queued
//                         // if (this.queue.some((task) => task.pageNumber === pageNumber)) {
//                         //     return;
//                         // }
    
//                         // If urgent, add to the front of the queue
//                         if (isUrgent) {
//                             this.queue.unshift(task);
//                         } else {
//                             this.queue.push(task);
//                         }
    
//                         // Automatically call processQueue if no batch is in progress
//                         if (!this.isProcessing) {
//                             this.processQueue();
//                         }
//                     }
    
//                     // Process the queue one page at a time
//                     MPF.processQueue = async function processQueue() {
//                         // alert("here")
//                         if (this.isProcessing) return; // Prevent concurrent processing
    
//                         this.isProcessing = true;
//                         this.batchSize  = this.batchSize || 1;
    
//                         // Process one page at a time
//                         while (this.queue.length > 0) {
//                             const taskToProcess = this.queue.splice(0, this.batchSize)[0]; // Remove 1 task from the queue
//                             await this.getPageText(taskToProcess.pageNumber);
    
//                             // Once the current page is done, check if more tasks exist
//                             if (this.queue.length > 0) {
//                             continue; // Process the next task
//                             }
    
                            
//                         }
//                         // alert("hello")
    
//                         this.isProcessing = false; // Mark processing complete
//                     }
    
//                     MPF.replaceSpanWithInnerHTML = function replaceSpanWithInnerHTML(span) {
//                         const innerHTML = span.innerHTML;
//                         const textNode = document.createTextNode(innerHTML);
//                         // span.parentNode.replaceChild(textNode, span);
//                         // return innerHTML;
//                         const parent = span.parentNode;
//                         parent.replaceChild(textNode, span); // Replace span with the text node
//                         // Merge consecutive text nodes in the parent
//                         parent.normalize(); 
//                     }
    
    
//                     MPF.highlightWord = function highlightWord(ssi, sso, esi, eso, pi) {
//                         try {
//                             // alert("##HERE##")
//                             const startSpanIndex=parseInt(ssi),
//                             startSpanOffset=parseInt(sso),
//                             endSpanIndex=parseInt(esi),
//                             endSpanOffset=parseInt(eso),
//                             pageIndex=parseInt(pi);
//                             let id = 0;
//                             let textLayer = document.querySelector(\`[data-page-number='\${pageIndex + 1}']\`).getElementsByClassName("textLayer")[0];
//                             // Remove previous highlights
//                             document.querySelectorAll(".vcnword").forEach(span => {
//                                 MPF.replaceSpanWithInnerHTML(span);
//                             });
//                             if (!textLayer) {
//                                 return;
//                             }
//                             // alert(textLayer)
                            
                            
//                             let spanArray = textLayer.querySelectorAll("span.vcntext");
//                             for (let i = startSpanIndex; i < endSpanIndex + 1; i++) {
//                             // let currentSpan = spanArray[i];
    
//                             let currentSpan = spanArray[i];
//                             // console.log(currentSpan.outerHTML)
//                             let range = document.createRange();
    
//                             if (i === startSpanIndex && i === endSpanIndex) {
//                                 // Single span: highlight from startOffset to endOffset
//                                 range.setStart(currentSpan.firstChild, startSpanOffset);
//                                 range.setEnd(currentSpan.firstChild, endSpanOffset);
//                             } else if (i === startSpanIndex) {
//                                 // First span: highlight from startOffset to the end
//                                 range.setStart(currentSpan.firstChild, startSpanOffset);
//                                 range.setEnd(currentSpan.firstChild, currentSpan.innerHTML.length);
//                             } else if (i === endSpanIndex) {
//                                 // Last span: highlight from the start to endOffset
//                                 range.setStart(currentSpan.firstChild, 0);
//                                 range.setEnd(currentSpan.firstChild, endSpanOffset);
//                             } else {
//                                 // Full span: highlight everything
//                                 range.selectNodeContents(currentSpan);
//                             }
    
//                             // Wrap the selected text in a span
//                             let highlight = document.createElement("span");
//                             highlight.className = "vcnword";
//                             highlight.id = \`vcnword-\${i}\`;
//                             range.surroundContents(highlight);
//                         }
//                         } catch (_unused2) {
//                             console.log(_unused2);
//                         }
//                     }
                    
//                     MPF.highlightSentence = function highlightSentence(rect, hLayer, sentenceId, pageIndex) {
//                         try {
//                             let span = document.createElement("span");
//                             span.style.left = rect.left;
//                             span.style.top = rect.top;
//                             span.style.width = rect.width;
//                             span.style.height = rect.height;
//                             span.className = \`vcnsen\${pageIndex}_\${sentenceId} vcnsentence\`;
    
//                             if (rect.angle !== 0) {
//                             span.style.transform = \`rotate(\${rect.angle}deg)\`;
//                             }
//                             span.addEventListener("click", function (event) {
//                             // Sentence click handler
//                             var _window$ReactNativeWe4;
//                             (_window$ReactNativeWe4 = window.ReactNativeWebView) === null || _window$ReactNativeWe4 === void 0 || _window$ReactNativeWe4.postMessage("vcnact¬:selectedSentence=" + event.target.classList[0].split("vcnsen")[1]);
//                             MPF.selectSentence(event.target.classList[0]);
//                             });
//                             hLayer.appendChild(span);
//                         } catch (_unused3) {
//                             ;
//                         }
//                     }
                    
//                     MPF.selectSentence = function selectSentence(className) {
//                         let currentSelection = document.querySelectorAll(".vcnselectedsen");
//                         currentSelection.forEach(function (span) {
//                             return span.classList.remove("vcnselectedsen");
//                         });
//                         let newSpans = document.querySelectorAll(\`.\${className}\`);
//                         newSpans.forEach(function (span) {
//                             return span.classList.add("vcnselectedsen");
//                         });
//                     }
                    
//                     MPF.highlightPageSentences = function highlightPageSentences(sentencesRectList, pageIndex) {
//                         // let pageIndex = 0;
//                         try {
//                             const parsedSentencesRectList = JSON.parse(sentencesRectList);
//                             const pi = parseInt(pageIndex);
//                             // let textLayer = document.querySelector(\`[data-page-number='\${pi + 1}']\`).getElementsByClassName("textLayer")[0];
//                             let highlightLayer = document.querySelector(\`[data-page-number='\${pi + 1}']\`).getElementsByClassName("highlightLayer")[0];
//                             let count = 0;
//                             for (let sentenceRects of parsedSentencesRectList) {
//                                 for (let rect of sentenceRects) {
//                                     MPF.highlightSentence(rect, highlightLayer, count, pageIndex);
//                                 }
//                                 count++;
//                             }
//                         } catch (_unused4) {
//                             ;
//                         }
//                     }
    
//                     MPF.toggleTextSelection = function toggleTextSelection(enable){
//                         function addStyle() {
//                             let style = document.getElementById('text-selection-style');
//                             // Create and append the <style> element with an ID
//                             if (!style){
//                             style = document.createElement('style');
//                             style.id = 'text-selection-style';
//                             document.head.appendChild(style);
//                             }
    
//                             // Add a CSS rule
//                             const sheet = style.sheet;
//                             sheet.insertRule('.vcnsentence { pointer-events: none; }', 0);
//                         }
    
//                         function removeStyle() {
//                             // Select the style element by ID
//                             const style = document.getElementById('text-selection-style');
//                             if (style) {
//                                 const sheet = style.sheet;
//                                 // Remove the rule
//                                 sheet.deleteRule(0);
//                                 const sel = window.getSelection ? window.getSelection() : document.selection;
//                                 if (sel){
//                                     sel.empty();
//                                 }
//                             }
//                         }
    
//                         // Example usage
//                         // Later in the code
//                         if (enable){
//                             addStyle();
//                         } else{
//                             removeStyle();
//                             // console.log("StyleRemoved")
//                         }
//                     }
                
//                     MPF.open({
//                         url: '${uri}'
//                         // url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
//                         // url: 'file:///var/mobile/Containers/Data/Application/0146F468-C199-4EF3-A66E-0B44EA45DF7E/Documents/files/sample(1)(2).pdf'
//                         // data: pdfData
//                     });
//                     var _window$ReactNativeWe5;
//                     (_window$ReactNativeWe5 = window.ReactNativeWebView) === null || _window$ReactNativeWe5 === void 0 || _window$ReactNativeWe5.postMessage("vcnact¬:scriptLoaded=");
//                     window.animationStarted = true;
//                 }
//             });
//         `
// }





/** TxtViewer script */
// export const txtViewerScript = `
//   window.MPF = {};
//   MPF.replaceSpanWithInnerHTML = function replaceSpanWithInnerHTML(span) {
//       const innerHTML = span.innerHTML;
//       const textNode = document.createTextNode(innerHTML);
//       // span.parentNode.replaceChild(textNode, span);
//       // return innerHTML;
//       const parent = span.parentNode;
//       parent.replaceChild(textNode, span); // Replace span with the text node
//       // Merge consecutive text nodes in the parent
//       parent.normalize(); 
//   }


//   MPF.highlightWord = function highlightWord(ssi, sso, esi, eso, pi) {
//       try {
//           // alert("##HERE##")
//           const startSpanIndex=parseInt(ssi),
//           startSpanOffset=parseInt(sso),
//           endSpanIndex=parseInt(esi),
//           endSpanOffset=parseInt(eso),
//           pageIndex=parseInt(pi);
//           let id = 0;
//           // Remove previous highlights
//           document.querySelectorAll(".vcnword").forEach(span => {
//             MPF.replaceSpanWithInnerHTML(span);
//           });
          
          
//           const currentSpan = document.querySelector(\`span.vcnsen\${pageIndex}_\${startSpanIndex}\`)
//           if (!currentSpan){
//             return;
//           }
//           const range = document.createRange();
//           range.setStart(currentSpan.firstChild, startSpanOffset);
//           range.setEnd(currentSpan.firstChild, endSpanOffset);
//           // Of no use currently just, to prevent errors
//           let i = 0;
//           // Wrap the selected text in a span
//           let highlight = document.createElement("span");
//           highlight.className = "vcnword";
//           highlight.id = \`vcnword-\${i}\`;
//           range.surroundContents(highlight);
//       } catch (_unused2) {
//           console.log(_unused2);
//       }
//   }

//   MPF.handleSentenceClick = function handleSentenceClick(event) {
//     // console.log("CLICKED SENTENCE: ", event.target.classList[0].split("vcnsen")[1]);
//     // Sentence click handler
//     var _window$ReactNativeWe4;
//     (_window$ReactNativeWe4 = window.ReactNativeWebView) === null || _window$ReactNativeWe4 === void 0 || _window$ReactNativeWe4.postMessage("vcnact¬:selectedSentence=" + event.target.classList[0].split("vcnsen")[1]);
//     MPF.selectSentence(event.target.classList[0]);
//   }

//   MPF.highlightSentence = function highlightSentence(rect, hLayer, sentenceId, pageIndex) {
//       try {
//           let span = document.createElement("span");
//           span.style.left = rect.left;
//           span.style.top = rect.top;
//           span.style.width = rect.width;
//           span.style.height = rect.height;
//           span.className = \`vcnsen\${pageIndex}_\${sentenceId} vcnsentence\`;

//           if (rect.angle !== 0) {
//           span.style.transform = \`rotate(\${rect.angle}deg)\`;
//           }
//           span.addEventListener("click", function (event) {
//           // Sentence click handler
//           var _window$ReactNativeWe4;
//           (_window$ReactNativeWe4 = window.ReactNativeWebView) === null || _window$ReactNativeWe4 === void 0 || _window$ReactNativeWe4.postMessage("vcnact¬:selectedSentence=" + event.target.classList[0].split("vcnsen")[1]);
//           MPF.selectSentence(event.target.classList[0]);
//           });
//           hLayer.appendChild(span);
//       } catch (_unused3) {
//           ;
//       }
//   }
  
//   MPF.selectSentence = function selectSentence(className) {
//       let currentSelection = document.querySelectorAll(".vcnselectedsen");
//       currentSelection.forEach(function (span) {
//           return span.classList.remove("vcnselectedsen");
//       });
//       // console.log("SELECTING SENTENCE: ", className)
//       let newSpans = document.querySelectorAll(\`.\${className}\`);
//       newSpans.forEach(function (span) {
//           return span.classList.add("vcnselectedsen");
//       });
//   }
  
//   MPF.highlightPageSentences = function highlightPageSentences(sentencesRectList, pageIndex) {
//       // let pageIndex = 0;
//       try {
//           const parsedSentencesRectList = JSON.parse(sentencesRectList);
//           const pi = parseInt(pageIndex);
//           // let textLayer = document.querySelector(\`[data-page-number='\${pi + 1}']\`).getElementsByClassName("textLayer")[0];
//           let highlightLayer = document.querySelector(\`[data-page-number='\${pi + 1}']\`).getElementsByClassName("highlightLayer")[0];
//           let count = 0;
//           for (let sentenceRects of parsedSentencesRectList) {
//               for (let rect of sentenceRects) {
//                   MPF.highlightSentence(rect, highlightLayer, count, pageIndex);
//               }
//               count++;
//           }
//       } catch (_unused4) {
//           ;
//       }
//   }

//   MPF.toggleTextSelection = function toggleTextSelection(enable){
//       function addStyle() {
//           let style = document.getElementById('text-selection-style');
//           // Create and append the <style> element with an ID
//           if (!style){
//           style = document.createElement('style');
//           style.id = 'text-selection-style';
//           document.head.appendChild(style);
//           }

//           // Add a CSS rule
//           const sheet = style.sheet;
//           sheet.insertRule('.vcnsentence { pointer-events: none; }', 0);
//       }

//       function removeStyle() {
//           // Select the style element by ID
//           const style = document.getElementById('text-selection-style');
//           if (style) {
//               const sheet = style.sheet;
//               // Remove the rule
//               sheet.deleteRule(0);
//               const sel = window.getSelection ? window.getSelection() : document.selection;
//               if (sel){
//                   sel.empty();
//               }
//           }
//       }

//       // Example usage
//       // Later in the code
//       if (enable){
//           addStyle();
//       } else{
//           removeStyle();
//           // console.log("StyleRemoved")
//       }
//   }
//   MPF.addContent = function addContent(content){
//     // alert(content);
//     // console.log(content);
//     const container = document.getElementById("container");
//     container.innerHTML += content;
//   }
// `


/** Original Web to PDF script */
// const webToPdfScript = `
//     (async function() {
//         let html = await new Promise(async function(resolve) {
//             // console.log('Starting comprehensive HTML processing...');
            
//             // Create a clean copy of the document
//             var docClone = document.cloneNode(true);
//             var clonedHTML = docClone.documentElement;
            
//             // Remove problematic elements that might cause issues in PDF
//             var problematicElements = clonedHTML.querySelectorAll('script, noscript, iframe, embed, object');
//             problematicElements.forEach(function(el) { el.remove(); });
            
//             // Process all images to base64
//             var images = clonedHTML.querySelectorAll('img[src]');
//             var imagePromises = [];
            
//             // console.log('Processing ' + images.length + ' images...');
            
//             for (var i = 0; i < images.length; i++) {
//               var img = images[i];
              
//               if (img.src && !img.src.startsWith('data:')) {
//                 imagePromises.push(
//                   (function(imgElement, originalSrc) {
//                     return new Promise(function(imgResolve) {
//                       try {
//                         var canvas = document.createElement('canvas');
//                         var ctx = canvas.getContext('2d');
//                         var tempImg = new Image();
                        
//                         tempImg.crossOrigin = 'anonymous';
                        
//                         tempImg.onload = function() {
//                           try {
//                             // Limit image size for PDF efficiency
//                             var maxWidth = 1200;
//                             var maxHeight = 800;
//                             var ratio = Math.min(maxWidth / this.naturalWidth, maxHeight / this.naturalHeight);
                            
//                             canvas.width = this.naturalWidth * ratio;
//                             canvas.height = this.naturalHeight * ratio;
                            
//                             ctx.drawImage(this, 0, 0, canvas.width, canvas.height);
                            
//                             // Use JPEG for better compression
//                             var dataURL = canvas.toDataURL('image/jpeg', 0.85);
//                             imgElement.src = dataURL;
                            
//                             // console.log('Converted image: ' + originalSrc.substring(0, 50) + '...');
//                             imgResolve();
//                           } catch (e) {
//                             // console.log('Canvas conversion failed for:', originalSrc, e);
//                             imgElement.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlIE5vdCBBdmFpbGFibGU8L3RleHQ+PC9zdmc+';
//                             imgResolve();
//                           }
//                         };
                        
//                         tempImg.onerror = function() {
//                         //   console.log('Failed to load image:', originalSrc);
//                           // Use placeholder for failed images
//                           imgElement.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjBmMGYwIiBzdHJva2U9IiNjY2MiLz48dGV4dCB4PSI1MCUiIHk9IjUwJSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjEyIiBmaWxsPSIjOTk5IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+SW1hZ2UgVW5hdmFpbGFibGU8L3RleHQ+PC9zdmc+';
//                           imgResolve();
//                         };
                        
//                         // Start loading
//                         tempImg.src = originalSrc;
                        
//                         // Timeout fallback
//                         setTimeout(function() {
//                           if (!tempImg.complete) {
//                             // console.log('Image load timeout:', originalSrc);
//                             imgElement.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjBmMGYwIiBzdHJva2U9IiNjY2MiLz48dGV4dCB4PSI1MCUiIHk9IjUwJSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjEyIiBmaWxsPSIjOTk5IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+TG9hZGluZyBUaW1lb3V0PC90ZXh0Pjwvc3ZnPg==';
//                             imgResolve();
//                           }
//                         }, 8000);
                        
//                       } catch (e) {
//                         // console.log('Image processing error:', e);
//                         imgResolve();
//                       }
//                     });
//                   })(img, img.src)
//                 );
//               }
//             }
            
//             // Wait for all images to process
//             await Promise.all(imagePromises);
            
//             // Process CSS files
//             var cssLinks = clonedHTML.querySelectorAll('link[rel="stylesheet"][href]');
//             var cssPromises = [];
            
//             // console.log('Processing ' + cssLinks.length + ' CSS files...');
            
//             for (var j = 0; j < cssLinks.length; j++) {
//               var link = cssLinks[j];
              
//               cssPromises.push(
//                 (function(linkElement) {
//                   return new Promise(async function(cssResolve) {
//                     try {
//                       var response = await fetch(linkElement.href, {
//                         method: 'GET',
//                         mode: 'cors'
//                       });
                      
//                       if (response.ok) {
//                         var cssText = await response.text();
                        
//                         // Create style element
//                         var styleEl = clonedHTML.ownerDocument.createElement('style');
//                         styleEl.type = 'text/css';
//                         styleEl.setAttribute('data-original-href', linkElement.href);
//                         styleEl.textContent = cssText;
                        
//                         // Insert before the link
//                         linkElement.parentNode.insertBefore(styleEl, linkElement);
                        
//                         // console.log('Inlined CSS from:', linkElement.href);
//                       } else {
//                         // console.log('Failed to fetch CSS:', linkElement.href, response.status);
//                       }
                      
//                       // Remove the original link regardless
//                       linkElement.remove();
//                       cssResolve();
                      
//                     } catch (e) {
//                     //   console.log('CSS processing error:', linkElement.href, e);
//                       linkElement.remove(); // Remove broken links
//                       cssResolve();
//                     }
//                   });
//                 })(link)
//               );
//             }
            
//             await Promise.all(cssPromises);
            
//             // Process background images in inline styles
//             var elementsWithBgImages = clonedHTML.querySelectorAll('*[style*="background-image"]');
//             for (var k = 0; k < elementsWithBgImages.length; k++) {
//               var el = elementsWithBgImages[k];
//               var style = el.getAttribute('style');
//               // This is a simplified approach - you might want to handle this more thoroughly
//             //   console.log('Found element with background-image, consider processing:', style.substring(0, 100));
//             }
            
//             // Add PDF-optimized styles
//             var pdfStyles = clonedHTML.ownerDocument.createElement('style');
//             pdfStyles.textContent = \`
//               /* PDF Optimization Styles */
//               * { 
//                 -webkit-print-color-adjust: exact !important; 
//                 color-adjust: exact !important; 
//               }
//               body { 
//                 margin: 0 !important; 
//                 padding: 10px !important;
//                 font-size: 12px !important;
//                 line-height: 1.4 !important;
//               }
//               img { 
//                 max-width: 100% !important; 
//                 height: auto !important; 
//                 page-break-inside: avoid !important;
//               }
//               table { 
//                 page-break-inside: auto !important; 
//               }
//               tr { 
//                 page-break-inside: avoid !important; 
//                 page-break-after: auto !important; 
//               }
//               @media print {
//                 body { margin: 0 !important; }
//                 .no-print { display: none !important; }
//               }
//             \`;
            
//             if (clonedHTML.querySelector('head')) {
//               clonedHTML.querySelector('head').appendChild(pdfStyles);
//             }
            
//             // Add metadata
//             var meta = clonedHTML.ownerDocument.createElement('meta');
//             meta.setAttribute('name', 'Voicen AI App');
//             meta.setAttribute('content', 'Voicen AI App');
//             clonedHTML.querySelector('head').appendChild(meta);
//             const title = "vaaw¬:title=" + document.title;
//             // console.log('HTML processing complete');
//             // console.log(clonedHTML.outerHTML + title);
//             resolve(clonedHTML.outerHTML + title);
//           });
//         if (!self.ReactNativeWebView || !self.ReactNativeWebView.postMessage) {
//             return;
//         }
//         if (html) {
//         //   console.log(html);
//             // Send html to js side
//             self.ReactNativeWebView.postMessage("vaaw¬:res=" + html);
//         } else {
//             // Handle Error during conversion
//             self.ReactNativeWebView.postMessage("vaaw¬:error=1");
//         }
//     })();
//     `