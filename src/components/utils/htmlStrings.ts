export const txtViewerHtml = `
    <html>
        <head>
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <style>
                body { 
                  font-family: Arial, 
                  sans-serif; 
                  line-height: 1.6; 
                  /* padding: 0px 0px 160px; */
                  padding: 0px 0px 50px; 
                  background-color: #f2f2ef; 
                  margin: 0
                }
                /* Apply to the parent container or the <span> elements */
                .container {
                    width: 100%;
                    height: 100vh;
                    overflow: auto;
                    position: absolute
                }
                .container>div {
                  display: block;
                }

                .vcnsentence1 {
                    display: inline;
                    
                    hyphens: auto;
                    white-space: normal;
                    overflow-wrap: normal; /* Breaks long, unbroken words */
                    word-wrap: break-word; /* Legacy support */
                    word-break: normal;
                    overflow-x: hidden;
                }
                .vcnsentence {
                  display: inline;
                  white-space: pre-wrap !important;      /* CSS3 */
                  white-space: -moz-pre-wrap !important; /* Firefox */
                  white-space: -pre-wrap !important;     /* Opera <7 */
                  white-space: -o-pre-wrap !important;   /* Opera 7 */
                  word-break: break-word;
                  
                }
                .vcnword{ 
                  /* background-color: #212529; */
                  background-color: #2d75b9;
                  /* background-color: #245F96; */
                } 
                .disabled{pointer-events: auto;}
                .vcnselectedsen{border-radius: 0;background-color: #d5e6f5;   border-radius: 2px}
                .page {
                  /* min-height: calc(100vh - 120px); */
                  min-height: calc(100vh - 10px);
                  background-color: white;
                  padding-left: 8px;
                  padding-right: 8px;
                }

            </style>
        </head>
        <body><div id="container"></div></body>
    </html>
    `