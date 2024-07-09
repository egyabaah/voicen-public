import RNAdvancedFileAccess from "RTNAdvancedFileAccess/js";

export default async function getPdfFilesFromFS() {
    try {
        console.log(RNAdvancedFileAccess)
        let result1 = await RNAdvancedFileAccess.getDeviceModel();
        console.log(result1)
        //   setResult(result1??null)
        let storagePermission = await RNAdvancedFileAccess.checkAndGrantStoragePermission();
        console.log("STORAGE PERMISSION: ", storagePermission)
        if (storagePermission) {
            let a = performance.now();

            let files1 = await RNAdvancedFileAccess.getFiles("pdf");
            let c = performance.now();
            console.log("DAte: ", Date.now().toString())
            let files = await RNAdvancedFileAccess.getDirectoryAndFiles(Date.now().toString());
            let b = performance.now();
            console.log("BFS LEN: ", files.length)
            // let gf = await RNAdvancedFileAccess.getFiles("")
            // // let storageVersion = await RNAdvancedFileAccess.getStorageVersion();
            // // console.log("Storage Version: ", storageVersion)
            // // console.log(`Call to doSomething took ${b - a} milliseconds.`);
            // // let subdir = files.filter(directory=>directory.subdirectories?.filter(subd=>subd.directoryName?.includes("Telegram")))
            // // console.log(files)
            // // let pdfFromFiles = files.filter(file=>file.mimeType=="application/pdf")

            // let pdfFromFiles = files.filter(file=>file.mimeType.includes("image"))
            // let pdfNames = pdfFromFiles.map(file => file.name)
            // // let pdfFromGf = gf.filter(file=>file.displayname.includes("pdf"))

            // let pdfFromGf = gf.filter(file=>file.mimetype.includes("image"))
            // // console.log(files.filter(file=>file.mimeType=="application/pdf").length)
            // // console.log(gf.filter(file=>file.displayname.includes("pdf")).length)
            // console.log(pdfNames.length)
            // // for (file of pdfFromGf){
            // //     if(!pdfNames.includes(file.displayname)){
            // //         console.log(file)
            // //     }
            // // }
            // let count = 0
            // for (file of pdfFromGf){
            //     if(pdfNames.includes(file.displayname)){
            //         console.log(file)
            //         count++
            //     }
            // }
            // console.log("COUNT=", count)
            // // for (file of pdfFromGf){
            // //     if(file.uri.includes("webp")){
            // //         console.log(file)
            // //     }
            // // }
            // console.log(pdfFromGf.length)
            // console.log(pdfNames.length)
            // console.log(gf)
            // console.log(gf.length)
            console.log(`Call to doSomething took ${b - a} milliseconds.`);
            console.log(`Call to doSomething took ${c - a} milliseconds.`);

            // if (subdir){
            //     let teldir = subdir[0].subdirectories.filter(subd=>subd.directoryName?.includes("Telegram"))
            //     console.log(teldir[0].subdirectories.filter(sud=>sud.directoryName == "Telegram Documents")[0].files.filter(fil=>fil.mimeType == "application/pdf").length)
            //     // console.log(subdir[0].subdirectories.filter(subd=>subd.directoryName?.includes("Telegram")))
            // }
            // for (let dir in files){
            // let lfiles : TFile[] = []
            // files.forEach(dnode=> lfiles.push(...getAllFilesFromDirectoryNode(dnode)))
            // let lfilesName = lfiles.filter(fild => fild.name.endsWith(".pdf"))
            // console.log(lfiles.filter(fild => fild.endsWith(".pdf")).length)
            // console.log(lfiles.filter(fild => fild.endsWith(".pdf")))
            // }
            // console.log(gf)
            // console.log(gf.length)
            // let nameList = gf.map(filsz => filsz.displayname)
            // lfilesName.forEach(file=>{if (!nameList.includes(file.name)) {console.log(file)}})
        }
    } catch (e) {
        console.log(e)
    }

}