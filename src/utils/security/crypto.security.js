import crypto from 'crypto'
const IV_length=16
const ENCRYPRION_SECRET_KEY=Buffer.from('123456789qwertyuioasdfghjklqwert')
export const encrypt=(text)=>{
    const iv=crypto.randomBytes(IV_length)
        const cipher=crypto.createCipheriv("aes-256-cbc",ENCRYPRION_SECRET_KEY,iv)
        let encryptedData=cipher.update(text,'utf-8','hex')
       encryptedData+=cipher.final('hex')
        return `${iv.toString('hex')}:${encryptedData})}`
    

}
export const decrypt=(encryptedData)=>{
    const [iv,encryptedText]=encryptedData.split(':')
    const binaryLikeIV=Buffer.from(iv,'hex')
    const decipher=crypto.createDecipheriv("aes-256-cbc",ENCRYPRION_SECRET_KEY,binaryLikeIV)
    let decryptedData=decipher.update(encryptedText,'hex','utf-8')
     decryptedData+=decipher.final('utf-8')
     return decryptedData



}