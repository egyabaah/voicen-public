import React, { useEffect, useState } from "react";
import { SafeAreaView, Text, TouchableOpacity, View } from "react-native";
import getPdfFilesFromFS from "../filesystem/getPdfFilesFromFileSystem";


export default function HomeScreen2(): React.JSX.Element {
    const [result, setResult] = useState<String | null>(null);

    // function getAllFilesFromDirectoryNode(directoryNode: TDirectoryNode) : TFile[]{
    //     let allFiles: TFile[] = [];

    //     // Add files from the current directory
    //     // allFiles.push(...directoryNode.files.map(file => file.name));
    //     allFiles.push(...directoryNode.files);

    //     // Recursively traverse subdirectories and collect files
    //     for (const subdirectory of directoryNode.subdirectories) {
    //         allFiles.push(...getAllFilesFromDirectoryNode(subdirectory));
    //     }

    //     return allFiles;
    // }

    // 
    // async function getDeviceModel(){
    //     try{
    //     let result1 = await RNCustomMediaStore.getDeviceModel();
    //     setResult(result1??null)
    //     let storagePermission = await RNCustomMediaStore.checkAndGrantStoragePermission();
    //     console.log("STORAGE PERMISSION: ", storagePermission)
    //     if (storagePermission){
    //         let a = performance.now();
    //         // let files = await RNCustomMediaStore.getFiles("");
    //         let files = await RNCustomMediaStore.getDirectoryAndFiles(Date.now().toString());
    //         let b = performance.now();
    //         // let gf = await RNCustomMediaStore.getFiles("pdf")
    //         // let storageVersion = await RNCustomMediaStore.getStorageVersion();
    //         // console.log("Storage Version: ", storageVersion)
    //         console.log(`Call to doSomething took ${b - a} milliseconds.`);
    //         let subdir = files.filter(directory=>directory.subdirectories?.filter(subd=>subd.directoryName?.includes("Telegram")))
    //         console.log(files)
    //         if (subdir){
    //             let teldir = subdir[0].subdirectories.filter(subd=>subd.directoryName?.includes("Telegram"))
    //             console.log(teldir[0].subdirectories.filter(sud=>sud.directoryName == "Telegram Documents")[0].files.filter(fil=>fil.mimeType == "application/pdf").length)
    //             // console.log(subdir[0].subdirectories.filter(subd=>subd.directoryName?.includes("Telegram")))
    //         }
    //         // for (let dir in files){
    //         let lfiles : TFile[] = []
    //         files.forEach(dnode=> lfiles.push(...getAllFilesFromDirectoryNode(dnode)))
    //         let lfilesName = lfiles.filter(fild => fild.name.endsWith(".pdf"))
    //         // console.log(lfiles.filter(fild => fild.endsWith(".pdf")).length)
    //         // console.log(lfiles.filter(fild => fild.endsWith(".pdf")))
    //         // }
    //         // console.log(gf)
    //         // console.log(gf.length)
    //         // let nameList = gf.map(filsz => filsz.displayname)
    //         // lfilesName.forEach(file=>{if (!nameList.includes(file.name)) {console.log(file)}})
    //     }
    //     }catch(e){
    //         console.log(e)
    //     }
    // }
    useEffect(()=>{
        getPdfFilesFromFS();
    },[])

    return (
        <SafeAreaView style={{flex: 1, backgroundColor: "white", marginTop: 1}}>
            <View style={{backgroundColor: "red"}}>
                <Text>Hello World.</Text>
            </View>
            <TouchableOpacity style={{width: "100%", height: 70, backgroundColor: "white", marginTop: 10, borderTopWidth: 1, borderBottomWidth: 1, flexDirection: "row"}}>
                <View style={{width: 40, height: 60, marginTop: "auto", marginBottom: "auto", backgroundColor: "red"}}>

                </View>
                <View>
                    <Text style={{color: "black"}}>Lord of the Rings</Text>
                    <Text style={{color: "black"}}>2MB • Continue reading • 10 April {result}</Text>
                </View>
                {/* <View style={{flexDirection: "row", color: "black"}}>
                    <Text style={{color: "black"}}>2MB • Continue reading • 10 April</Text>

                </View> */}
            </TouchableOpacity>
        </SafeAreaView>
    )

}