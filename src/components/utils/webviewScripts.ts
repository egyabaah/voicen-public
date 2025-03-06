// export const pdfViewerScript = (uri: string)=>{

//     `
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
export const pdfViewerScript = (uri: string)=>{

    return `
            // // The offsetParent is not set until the PDF.js iframe or object is visible;
            // // waiting for first animation.
            const animationStarted = new Promise(function (resolve) {
                window.requestAnimationFrame(resolve);
            });
    
            // // // We need to delay opening until all HTML is loaded.
            animationStarted.then(async function () {
                if (!window.animationStarted){
    
                    MPF.getPageText = async function getPageText(pn, isBatch = false) {
                        const pageNumber = parseInt(pn);
                        let page = await this.pdfDocument.getPage(pageNumber);
                        let textContent = await page.getTextContent({
                            disableNormalization: true
                        });
    
                        // New changes 2
                        let newFonts = [];
                        let newFontNames = [];
                        for (let [key, value] of ascentCache) {
                            if (!this.currentFonts.includes(key)) {
                            newFonts.push(key);
                            newFonts.push(value);
                            newFontNames.push(key);
                            }
                        }
    
                        // New Code
                        let pageRect = page.view;
                        let shouldBreak = false;
                        let lastString = "";
                        const styles = textContent.styles;
                        let textString = textContent.items.reduce(function (acc, s) {
                            if (s.str !== "" && s.str != undefined) {
                            let tm = s.transform;
                            let fontName = styles[s.fontName]["fontFamily"];
                            // New changes
                            let isVerticalFont = styles[s.fontName]["vertical"] ? 1 : 0;
                            let isParagraph = false;
                            if (shouldBreak && s.str[0] === s.str[0].toUpperCase() && lastString.trim().slice(-1) != ",") {
                                isParagraph = true;
                            }
                            shouldBreak = false;
                            if (s.str.trim() !== "") {
                                lastString = s.str;
                            }
                            // New transform
                            acc += (isParagraph ? "vxmt$%!§§Paragraph=" : "") + "vxmt$%!§§Text=" + s.str + "vxmt$%!§§fontName=" + fontName + "vxmt$%!§§transform=" + \`\${tm[0]},\${tm[1]},\${tm[2]},\${tm[3]},\${tm[4]},\${tm[5]},\${s.width},\${isVerticalFont}\` + "vxmt$%!§§hasEOL=" + s.hasEOL + "vxmt$%!§§endObj";
                            } else if (s.str == "") {
                            shouldBreak = true;
                            // console.log(s);
                            }
                            return acc;
                        }, "");
                        textString = textString.substring(0, textString.length - 15);
                        // New changes 2
                        this.currentFonts = this.currentFonts.concat(newFontNames);
                        const result = \`\${pageNumber}=vxmt$%!§§pageNumber\${newFonts}=vxmt$%!§§fontAscent\${pageRect}=vxmt$%!§§pageRect\${textString}\`;
                        // Final changes
                        if (isBatch){
                            return result;
                        }
                        let _window$ReactNativeWe4;
                        await (_window$ReactNativeWe4 = window.ReactNativeWebView) === null || _window$ReactNativeWe4 === void 0 || _window$ReactNativeWe4.postMessage("vcnact¬:pageText=" + result);
    
                    // New Code end
                    }
    
                    MPF.getBatchPagesText = async function (start, end, requester) {
                        try {
                            const endText = "vcnact¬:p§§Text§§End§=";
                            const tasksToProcess = [];
                            for (let i = parseInt(start); i <= parseInt(end); i++) {
                                tasksToProcess.push(i);
                            }
    
                            // Concurrently fetch text for pages in batches with a limit
                            const concurrencyLimit = 10; // Adjust based on performance
                            const batchResults = [];
                            for (let i = 0; i < tasksToProcess.length; i += concurrencyLimit) {
                                const batch = tasksToProcess.slice(i, i + concurrencyLimit);
                                const results = await Promise.allSettled(batch.map((pageNumber) => this.getPageText(pageNumber, true)));
                                results.forEach((res, index) => {
                                    if (res.status === "fulfilled" && res.value) {
                                        batchResults.push(res.value);
                                    } else if (res.status === "rejected") {
                                        const failedPageNumber = batch[index]; // Get the page number for the failed task
                                        console.error(\`Failed to fetch text for page \${failedPageNumber}:\`, res.reason);
                                    }
                                });
                            }
    
                            // Combine results and send to React Native
                            const batchMessage = batchResults.join(endText);
                            // console.log(batchMessage)
    
                            // Send the batch message to React Native
                            let _window$ReactNativeWe4;
                            await (_window$ReactNativeWe4 = window.ReactNativeWebView) === null || _window$ReactNativeWe4 === void 0 || _window$ReactNativeWe4.postMessage("vcnact¬:batchMessage=" + \`\${start}_\${end}_\${requester}=vxmt$%!§§batchId\` + batchMessage);
                        } catch (e) {
                            console.log("MPQ01: ", e);
                        }
                    };
    
                    // Add a page to the queue with optional urgency
                    MPF.addPageToQueue = function addPageToQueue(pageNumber, isUrgent = false) {
                        const task = { pageNumber, isUrgent };
                        if (!this.queue){
                            this.queue = []
                        }
                        // // Check if the page is already queued
                        // if (this.queue.some((task) => task.pageNumber === pageNumber)) {
                        //     return;
                        // }
    
                        // If urgent, add to the front of the queue
                        if (isUrgent) {
                            this.queue.unshift(task);
                        } else {
                            this.queue.push(task);
                        }
    
                        // Automatically call processQueue if no batch is in progress
                        if (!this.isProcessing) {
                            this.processQueue();
                        }
                    }
    
                    // Process the queue one page at a time
                    MPF.processQueue = async function processQueue() {
                        // alert("here")
                        if (this.isProcessing) return; // Prevent concurrent processing
    
                        this.isProcessing = true;
                        this.batchSize  = this.batchSize || 1;
    
                        // Process one page at a time
                        while (this.queue.length > 0) {
                            const taskToProcess = this.queue.splice(0, this.batchSize)[0]; // Remove 1 task from the queue
                            await this.getPageText(taskToProcess.pageNumber);
    
                            // Once the current page is done, check if more tasks exist
                            if (this.queue.length > 0) {
                            continue; // Process the next task
                            }
    
                            
                        }
                        // alert("hello")
    
                        this.isProcessing = false; // Mark processing complete
                    }
    
                    MPF.replaceSpanWithInnerHTML = function replaceSpanWithInnerHTML(span) {
                        const innerHTML = span.innerHTML;
                        const textNode = document.createTextNode(innerHTML);
                        // span.parentNode.replaceChild(textNode, span);
                        // return innerHTML;
                        const parent = span.parentNode;
                        parent.replaceChild(textNode, span); // Replace span with the text node
                        // Merge consecutive text nodes in the parent
                        parent.normalize(); 
                    }
    
    
                    MPF.highlightWord = function highlightWord(ssi, sso, esi, eso, pi) {
                        try {
                            // alert("##HERE##")
                            const startSpanIndex=parseInt(ssi),
                            startSpanOffset=parseInt(sso),
                            endSpanIndex=parseInt(esi),
                            endSpanOffset=parseInt(eso),
                            pageIndex=parseInt(pi);
                            let id = 0;
                            let textLayer = document.querySelector(\`[data-page-number='\${pageIndex + 1}']\`).getElementsByClassName("textLayer")[0];
                            // Remove previous highlights
                            document.querySelectorAll(".vcnword").forEach(span => {
                                MPF.replaceSpanWithInnerHTML(span);
                            });
                            if (!textLayer) {
                                return;
                            }
                            // alert(textLayer)
                            
                            
                            let spanArray = textLayer.querySelectorAll("span.vcntext");
                            for (let i = startSpanIndex; i < endSpanIndex + 1; i++) {
                            // let currentSpan = spanArray[i];
    
                            let currentSpan = spanArray[i];
                            // console.log(currentSpan.outerHTML)
                            let range = document.createRange();
    
                            if (i === startSpanIndex && i === endSpanIndex) {
                                // Single span: highlight from startOffset to endOffset
                                range.setStart(currentSpan.firstChild, startSpanOffset);
                                range.setEnd(currentSpan.firstChild, endSpanOffset);
                            } else if (i === startSpanIndex) {
                                // First span: highlight from startOffset to the end
                                range.setStart(currentSpan.firstChild, startSpanOffset);
                                range.setEnd(currentSpan.firstChild, currentSpan.innerHTML.length);
                            } else if (i === endSpanIndex) {
                                // Last span: highlight from the start to endOffset
                                range.setStart(currentSpan.firstChild, 0);
                                range.setEnd(currentSpan.firstChild, endSpanOffset);
                            } else {
                                // Full span: highlight everything
                                range.selectNodeContents(currentSpan);
                            }
    
                            // Wrap the selected text in a span
                            let highlight = document.createElement("span");
                            highlight.className = "vcnword";
                            highlight.id = \`vcnword-\${i}\`;
                            range.surroundContents(highlight);
                        }
                        } catch (_unused2) {
                            console.log(_unused2);
                        }
                    }
                    
                    MPF.highlightSentence = function highlightSentence(rect, hLayer, sentenceId, pageIndex) {
                        try {
                            let span = document.createElement("span");
                            span.style.left = rect.left;
                            span.style.top = rect.top;
                            span.style.width = rect.width;
                            span.style.height = rect.height;
                            span.className = \`vcnsen\${pageIndex}_\${sentenceId} vcnsentence\`;
    
                            if (rect.angle !== 0) {
                            span.style.transform = \`rotate(\${rect.angle}deg)\`;
                            }
                            span.addEventListener("click", function (event) {
                            // Sentence click handler
                            var _window$ReactNativeWe4;
                            (_window$ReactNativeWe4 = window.ReactNativeWebView) === null || _window$ReactNativeWe4 === void 0 || _window$ReactNativeWe4.postMessage("vcnact¬:selectedSentence=" + event.target.classList[0].split("vcnsen")[1]);
                            MPF.selectSentence(event.target.classList[0]);
                            });
                            hLayer.appendChild(span);
                        } catch (_unused3) {
                            ;
                        }
                    }
                    
                    MPF.selectSentence = function selectSentence(className) {
                        let currentSelection = document.querySelectorAll(".vcnselectedsen");
                        currentSelection.forEach(function (span) {
                            return span.classList.remove("vcnselectedsen");
                        });
                        let newSpans = document.querySelectorAll(\`.\${className}\`);
                        newSpans.forEach(function (span) {
                            return span.classList.add("vcnselectedsen");
                        });
                    }
                    
                    MPF.highlightPageSentences = function highlightPageSentences(sentencesRectList, pageIndex) {
                        // let pageIndex = 0;
                        try {
                            const parsedSentencesRectList = JSON.parse(sentencesRectList);
                            const pi = parseInt(pageIndex);
                            // let textLayer = document.querySelector(\`[data-page-number='\${pi + 1}']\`).getElementsByClassName("textLayer")[0];
                            let highlightLayer = document.querySelector(\`[data-page-number='\${pi + 1}']\`).getElementsByClassName("highlightLayer")[0];
                            let count = 0;
                            for (let sentenceRects of parsedSentencesRectList) {
                                for (let rect of sentenceRects) {
                                    MPF.highlightSentence(rect, highlightLayer, count, pageIndex);
                                }
                                count++;
                            }
                        } catch (_unused4) {
                            ;
                        }
                    }
    
                    MPF.toggleTextSelection = function toggleTextSelection(enable){
                        function addStyle() {
                            let style = document.getElementById('text-selection-style');
                            // Create and append the <style> element with an ID
                            if (!style){
                            style = document.createElement('style');
                            style.id = 'text-selection-style';
                            document.head.appendChild(style);
                            }
    
                            // Add a CSS rule
                            const sheet = style.sheet;
                            sheet.insertRule('.vcnsentence { pointer-events: none; }', 0);
                        }
    
                        function removeStyle() {
                            // Select the style element by ID
                            const style = document.getElementById('text-selection-style');
                            if (style) {
                                const sheet = style.sheet;
                                // Remove the rule
                                sheet.deleteRule(0);
                                const sel = window.getSelection ? window.getSelection() : document.selection;
                                if (sel){
                                    sel.empty();
                                }
                            }
                        }
    
                        // Example usage
                        // Later in the code
                        if (enable){
                            addStyle();
                        } else{
                            removeStyle();
                            // console.log("StyleRemoved")
                        }
                    }
                
                    MPF.open({
                        url: '${uri}'
                        // url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
                        // url: 'file:///var/mobile/Containers/Data/Application/0146F468-C199-4EF3-A66E-0B44EA45DF7E/Documents/files/sample(1)(2).pdf'
                        // data: pdfData
                    });
                    var _window$ReactNativeWe5;
                    (_window$ReactNativeWe5 = window.ReactNativeWebView) === null || _window$ReactNativeWe5 === void 0 || _window$ReactNativeWe5.postMessage("vcnact¬:scriptLoaded=");
                    window.animationStarted = true;
                }
            });
        `
}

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
//   window.addContent = function addContent(content){
//     // alert(content);
//     // console.log(content);
//     const container = document.getElementById("container");
//     container.innerHTML += content;
//   }
// `
export const txtViewerScript = `
  window.MPF = {};
  MPF.replaceSpanWithInnerHTML = function replaceSpanWithInnerHTML(span) {
      const innerHTML = span.innerHTML;
      const textNode = document.createTextNode(innerHTML);
      // span.parentNode.replaceChild(textNode, span);
      // return innerHTML;
      const parent = span.parentNode;
      parent.replaceChild(textNode, span); // Replace span with the text node
      // Merge consecutive text nodes in the parent
      parent.normalize(); 
  }


  MPF.highlightWord = function highlightWord(ssi, sso, esi, eso, pi) {
      try {
          // alert("##HERE##")
          const startSpanIndex=parseInt(ssi),
          startSpanOffset=parseInt(sso),
          endSpanIndex=parseInt(esi),
          endSpanOffset=parseInt(eso),
          pageIndex=parseInt(pi);
          let id = 0;
          // Remove previous highlights
          document.querySelectorAll(".vcnword").forEach(span => {
            MPF.replaceSpanWithInnerHTML(span);
          });
          
          
          const currentSpan = document.querySelector(\`span.vcnsen\${pageIndex}_\${startSpanIndex}\`)
          if (!currentSpan){
            return;
          }
          const range = document.createRange();
          range.setStart(currentSpan.firstChild, startSpanOffset);
          range.setEnd(currentSpan.firstChild, endSpanOffset);
          // Of no use currently just, to prevent errors
          let i = 0;
          // Wrap the selected text in a span
          let highlight = document.createElement("span");
          highlight.className = "vcnword";
          highlight.id = \`vcnword-\${i}\`;
          range.surroundContents(highlight);
      } catch (_unused2) {
          console.log(_unused2);
      }
  }

  MPF.handleSentenceClick = function handleSentenceClick(event) {
    // console.log("CLICKED SENTENCE: ", event.target.classList[0].split("vcnsen")[1]);
    // Sentence click handler
    var _window$ReactNativeWe4;
    (_window$ReactNativeWe4 = window.ReactNativeWebView) === null || _window$ReactNativeWe4 === void 0 || _window$ReactNativeWe4.postMessage("vcnact¬:selectedSentence=" + event.target.classList[0].split("vcnsen")[1]);
    MPF.selectSentence(event.target.classList[0]);
  }

  MPF.highlightSentence = function highlightSentence(rect, hLayer, sentenceId, pageIndex) {
      try {
          let span = document.createElement("span");
          span.style.left = rect.left;
          span.style.top = rect.top;
          span.style.width = rect.width;
          span.style.height = rect.height;
          span.className = \`vcnsen\${pageIndex}_\${sentenceId} vcnsentence\`;

          if (rect.angle !== 0) {
          span.style.transform = \`rotate(\${rect.angle}deg)\`;
          }
          span.addEventListener("click", function (event) {
          // Sentence click handler
          var _window$ReactNativeWe4;
          (_window$ReactNativeWe4 = window.ReactNativeWebView) === null || _window$ReactNativeWe4 === void 0 || _window$ReactNativeWe4.postMessage("vcnact¬:selectedSentence=" + event.target.classList[0].split("vcnsen")[1]);
          MPF.selectSentence(event.target.classList[0]);
          });
          hLayer.appendChild(span);
      } catch (_unused3) {
          ;
      }
  }
  
  MPF.selectSentence = function selectSentence(className) {
      let currentSelection = document.querySelectorAll(".vcnselectedsen");
      currentSelection.forEach(function (span) {
          return span.classList.remove("vcnselectedsen");
      });
      // console.log("SELECTING SENTENCE: ", className)
      let newSpans = document.querySelectorAll(\`.\${className}\`);
      newSpans.forEach(function (span) {
          return span.classList.add("vcnselectedsen");
      });
  }
  
  MPF.highlightPageSentences = function highlightPageSentences(sentencesRectList, pageIndex) {
      // let pageIndex = 0;
      try {
          const parsedSentencesRectList = JSON.parse(sentencesRectList);
          const pi = parseInt(pageIndex);
          // let textLayer = document.querySelector(\`[data-page-number='\${pi + 1}']\`).getElementsByClassName("textLayer")[0];
          let highlightLayer = document.querySelector(\`[data-page-number='\${pi + 1}']\`).getElementsByClassName("highlightLayer")[0];
          let count = 0;
          for (let sentenceRects of parsedSentencesRectList) {
              for (let rect of sentenceRects) {
                  MPF.highlightSentence(rect, highlightLayer, count, pageIndex);
              }
              count++;
          }
      } catch (_unused4) {
          ;
      }
  }

  MPF.toggleTextSelection = function toggleTextSelection(enable){
      function addStyle() {
          let style = document.getElementById('text-selection-style');
          // Create and append the <style> element with an ID
          if (!style){
          style = document.createElement('style');
          style.id = 'text-selection-style';
          document.head.appendChild(style);
          }

          // Add a CSS rule
          const sheet = style.sheet;
          sheet.insertRule('.vcnsentence { pointer-events: none; }', 0);
      }

      function removeStyle() {
          // Select the style element by ID
          const style = document.getElementById('text-selection-style');
          if (style) {
              const sheet = style.sheet;
              // Remove the rule
              sheet.deleteRule(0);
              const sel = window.getSelection ? window.getSelection() : document.selection;
              if (sel){
                  sel.empty();
              }
          }
      }

      // Example usage
      // Later in the code
      if (enable){
          addStyle();
      } else{
          removeStyle();
          // console.log("StyleRemoved")
      }
  }
  window.addContent = function addContent(content){
    // alert(content);
    // console.log(content);
    const container = document.getElementById("container");
    container.innerHTML += content;
  }
`