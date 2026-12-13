import crypto from "crypto";

// generate a 6 character long unique short code

const generateCode = () => {
   const mainString = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
   let shortCode = ""
   for (let i = 0; i < 6; i++) {
     shortCode += mainString.charAt(Math.floor(Math.random() * mainString.length));
   }
   return shortCode;
}
export default generateCode;