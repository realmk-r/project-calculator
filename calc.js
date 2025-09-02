function displayFunction(content){
    result.value += content;
}
//clear calculator screen
function clearcalcscreen(){
    result.value =""
}
function displayresult(){
    result.value=eval(result.value)
}
function removelastdigit(){
    result.value= result.value.slice(0,-1)
}