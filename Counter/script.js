let c = 0,ci = 0, cd = 0;
const count = document.getElementById("count");
const incC = document.getElementById("incCount");
const decC = document.getElementById("decCount");
function inc(){
    c++;
    ci = ci>=10? 0:ci+1;
    update();
}
function dec(){
    c = c>0 ? c-1:0;
    cd = cd>=10 ? 0:cd+1;
    update();
}
function update(){
    count.textContent = c;
    incC.textContent = ci;
    decC.textContent = cd;
}