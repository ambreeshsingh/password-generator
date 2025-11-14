const inputSlider=document.querySelector("[data-lengthSlider]");
const lengthdisplay=document.querySelector("[data-length]")
const passwordDisplay=document.querySelector("[data-passwordDisplay]");
const copybtn=document.querySelector("[data-copy]");
const copymsg=document.querySelector("[data-copyMessage]");
const uppercasecheck=document.querySelector("#uppercase");
const lowercasecheck=document.querySelector("#lowercase");
const numberscheck=document.querySelector("#numbers");
const symbolscheck=document.querySelector("#symbols");
const indicator = document.querySelector("[data-indicator]");
const generateBtn=document.querySelector(".generateButton");
const allcheckbox=document.querySelectorAll("input[type=checkbox]");
const symbols='~`!@#$%^&*()_-+={[}]|:;"<,>.?/';

//starting ma password kya hai
//starting ma password length 10 man rha hu
//starting ma uppercase checkboc ko tick krkr de rha hai
//strting ma indicator gre


let password="";
let passwordLength=10;
let checkcount=0;
//set strength cicle ro  gray

handleslider();

//set password length
function handleslider(){
    inputSlider.value=passwordLength;
    lengthdisplay.innerText=passwordLength;

}
function setindicator(color){
    indicator.style.backgroundColor = color;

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

    if (uppercasecheck.checked) hasUpper = true;
    if (lowercasecheck.checked) hasLower = true;
    if (numberscheck.checked) hasNum = true;
    if (symbolscheck.checked) hasSym = true;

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
        await navigator.clipboard.writeText(passwordDisplay.value);
        copymsg.innerText="copied";
    }
    catch(e){
        copymsg.innerText="failed";
        
    }
    copymsg.classList.add("active");
    setTimeout(()=>{
copymsg.classList.remove("active");
    },2000);

 }

 function handleCheckBoxChange(){
    checkcount=0;
    allcheckbox.forEach((checkbox)=>{
        if(checkbox.checked){
            checkcount++;
        }
    });
    //special condition
 if(passwordLength<checkcount){
    passwordLength=checkcount;
    handleslider();//ui

 }

 }
 


 allcheckbox.forEach((checkbox)=>{
    checkbox.addEventListener('change',handleCheckBoxChange);
    

 })


 inputSlider.addEventListener('input',(e)=>{
    passwordLength=e.target.value;
    handleslider();//ui ke andar ka chnge
 })

 copybtn.addEventListener('click',()=>{
    if(passwordDisplay.value){//nonempty hai to or if passworrdl>0then do
copyContent();
    }
 })

 generateBtn.addEventListener('click',()=>{

    //lets start the journey to find new password

    //remove old password

    password="";

    //lets put the stuff mntioned by checkboxes

    // if(uppercasecheck.checked){
    //     password+=generateUppercaseCase();

    // }
    // if(lowercasecheck.checked){
    //     password+=generateLowerCase();
    // }
    // if(symbolscheck.checked){
    //     password+=generateSymbol();
    // }
    // if(numberscheck.checked){
    //     password+=genenrateRandomNumber();
    // }
    

    let funcarr=[];
    if(uppercasecheck.checked)
        funcarr.push(generateUppercaseCase);

    if(lowercasecheck.checked)
        funcarr.push(generateLowerCase)

    if(symbolscheck.checked)
        funcarr.push(generateSymbol);

    if(numberscheck.checked){
        funcarr.push(genenrateRandomNumber);
    }
    
    //compulsary addition

    for(let i=0;i<funcarr.length;i++){
        password+=funcarr[i]();
    }

    //remaining addition

  for(let i=0;i<passwordLength-funcarr.length;i++){
    let randIndex=getRndInteger(0,funcarr.length);
    password+=funcarr[randIndex]();
  }
  //raemaing addition done

//   password=shufflePassword(Array.from(password));
//   //show in ui
  passwordDisplay.value=password;//ye
  calcStrength();





 });











