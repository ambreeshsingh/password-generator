const inputSlider=document.querySelector("[data-lengthSlider]");
const lengthdisplay=document.querySelector("[data]")
const passworsdislay=document.querySelector("[data-passwordDispaly]");
const copybtn=document.querySelector("[data-copy]");
const copymsg=document.querySelector("[data-copyMessage]");
const uppercasecheck=document.querySelector("#uppercase");
const lowercasecheck=document.querySelector("#lowecase");
const numberscheck=document.querySelector("#numbers");
const symbolscheck=document.querySelector("symbols");
const indicator=document.querySelector("[ data-indicater]");
const generateBtn=document.querySelector(".generateButton");
const allcheckbox=document.querySelector("input[type=checkbox]");
const symbols="!)*)(^&$%@#~`-=+_?/\|;:";


let password="";
let passwordLength=10;
let checkcount=1;
handleslider();

//set password length
function handleslider(){
    inputSlider.value=passwordLength;
    lengthdisplay.innerText=passwordLength;

}
function setindicator(color){
    indicator.style.bacgroundcolor=color;

}
function getRndInteger(min,max){
    return Math.floor(Math.random()*(max-min))+min;

}
function genenrateRandomNumber(){
    return getRndInteger(0,9);
}
function generateLowerCase(){
    return String.fromCharCode(getRndInteger(97,123));
}

function generateUppercaseCase(){
    return String.fromCharCode(getRndInteger(65,91));
}
function generateSymbol(){
    const randNum=getRndInteger(0,symbols.length);
    return symbols.charAt(randNum);
   
}
function calcStrength() {
    let hasUpper = false;
    let hasLower = false;
    let hasNum = false;
    let hasSym = false;

    if (uppercaseCheck.checked) hasUpper = true;
    if (lowercaseCheck.checked) hasLower = true;
    if (numbersCheck.checked) hasNum = true;
    if (symbolsCheck.checked) hasSym = true;

    if (hasUpper && hasLower && (hasNum || hasSym) && passwordLength >= 8) {
        setindicator("#0f0");
    } else if ((hasLower || hasUpper) && (hasNum || hasSym) && passwordLength >= 6) {
        setindicator("#ff0");
    } else {
        setindicator("#f00");
    }
}

async function copyContent(){
    try{
        await navigator.clipboard.writeText(passworsdislay.value);
        copymsg.innerText="copied";
    }
    catch(e){
        copymsg.classList.add("active");
    }
    setTimeout(()=>{
copymsg.classList.remove("active");
    },2000);

}









