const addad = [40,12,13,44,21,25,30];
function getad(ad){
    return ad%2 ===0;
}
const filtNum = addad.filter(getad);
const findad = addad.find(getad);

//

const color = ["red", "blue", "green", "orange", "brown", "pink", "black"];
function getRang(rang){
    return rang.startsWith("b");
}
const rangha = color.filter(getRang);
const colors = color.find(getRang);

//

const name = ["Amin", "Sahar", "Raha", "Emran"];
function listName(esm){
    return esm.includes("a");
}
const nameList = name.some(listName);

//

const num = [1,2.4,5,23,12,34,21];
function getNum(num1){
    return num1>25;
}
const findindex = num.findIndex(getNum);