import {bootstrap} from "./src/bootstrap.js"
import {encrypt,decrypt} from "./src/utils/security/crypto.security.js"

let x=encrypt("ethar")
// let y=decrypt(x)
console.log(x)
bootstrap();