import Aes from 'react-native-aes-crypto';
import { generateKey } from './keyGenerator';
import { Platform } from 'react-native';
import { PDF_HTML } from "../../pdf/viewer/pdf_source/pdf/html/viewer";
import { btoa } from 'react-native-quick-base64';
import { isIos } from '../../pdf/viewer/pdf_source/pdf/js/v';


const encryptData = async (text: string, key: string, customIV?: string) => {
            return Aes.randomKey(16).then(async(iv) => {
                iv = customIV ? customIV : iv;
                return Aes.encrypt(text, key, iv, 'aes-256-cbc').then(async (cipher) => ({
                    cipher,
                    iv,
                }))
            })
        }
export async function encryptHtml() {

    
    // const isIOS = Platform.OS === 'ios';
    const key = await generateKey('jOANE,Zjae983#*A$QP(@QHJEWAKQ@€KEN73NZHJKE921HG*(&%|"sdkla€', 'AJU€I{}"./!#ZNJO', 5000, 256, 'sha256');
    const {cipher, iv} = await encryptData(PDF_HTML, key, isIos ? "d85f3a62c197b4e8a25c0d9f78e4b3c1" : "f3a27c9b4d85e1f6c9b58e23ad7c01b2");
    const offset = 628;
    const array = Array.from(key + iv, s => s.codePointAt(0)! + offset);
    console.log(key.length)

    //IV = 32, Key = 64

    let finalArray = array.toString() + "," + offset;
    let b64 = btoa(finalArray)
    console.log(cipher)
    console.log("ENCRYPTED_KEY: ", b64);
    

}