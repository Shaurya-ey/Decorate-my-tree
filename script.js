const firebaseConfig = {
    apiKey: "AIzaSyCMmacqcGS1phuhAmZIENOJFl9Oy0R5KCQ",
    authDomain: "xmas-tree-c4c91.firebaseapp.com",
    databaseURL: "https://xmas-tree-c4c91-default-rtdb.firebaseio.com",
    projectId: "xmas-tree-c4c91",
    appId: "1:223652379465:web:053a1cffba595a6740f898"
};

firebase.initializeApp(firebaseConfig);
const notebook = firebase.database().ref("gifts");

const tree = document.getElementById("tree");
const count = document.getElementById("count");
const hint = document.getElementById("hint");
const hangButton = document.getElementById("hangButton");
const cancelButton = document.getElementById("cancelButton");

const writeBox = document.getElementById("writeBox");
const form = document.getElementById("form");
const nameInput = document.getElementById("nameInput");
const messageInput  = document.getElementById("messageInput");
const formCancel = document.getElementById("formCancel");

const readBox = document.getElementById("readBox");
const readGift = document.getElementById("readGift");
const readMessage = document.getElementById("readMessage");
const readName = document.getElementById("readName");
const closeButton = document.getElementById("closeButton");

const pad = document.getElementById("pad")
const pen = pad.getContext("2d");
const clearButton = document.getElementById("clearPad");
const readDrawing = document.getElementById("readDrawing");

let isDrawing = false;

pad.addEventListener("pointerdown", function(event){
    isDrawing = true;
    pen.beginPath();
    pen.moveTo(event.offsetX, event.offsetY);
});

pad.addEventListener("pointermove", function(event){
    if(isDrawing == true){
        pen.lineTo(event.offsetX, event.offsetY);
        pen.stroke();
    }
});

window.addEventListener("pointerup", function(){
    isDrawing = false;
});
function clearDrawing(){
    pen.clearRect(0, 0, 240, 240);
}

clearButton.addEventListener("click", clearDrawing);

let tapX = 0;
let tapY = 0;
let giftCount = 0;
let placing = false;

function showGift(gift){
    const image = document.createElement("img");
    image.src = "images/" + gift.picture;
    image.className = "gift";
    image.style.left = gift.x + "%";
    image.style.top = gift.y + "%";

    image.addEventListener("click", function(){
        readGift.src = "images/" + gift.picture;
        readMessage.textContent = gift.message;
        readName.textContent = "from " + gift.name;
        if(gift.drawing){
            readDrawing.src = gift.drawing;
            readDrawing.hidden = false;
        }else{
            readDrawing.hidden = true;
        }
        readBox.showModal();
    });

    tree.appendChild(image);

    giftCount = giftCount + 1;
    count.textContent = "gifts: " + giftCount;
}

notebook.on("child_added", function (snapshot){
    showGift(snapshot.val());
});

hangButton.addEventListener("click", function(){
    placing = true;
    tree.classList.add("placing");
    hint.hidden = false;
    hangButton.hidden = true;
    cancelButton.hidden = false;
});

function stopPlacing(){
    placing = false;
    tree.classList.remove("placing");
    hint.hidden = true;
    hangButton.hidden = false;
    cancelButton.hidden = true;
}

cancelButton.addEventListener("click", stopPlacing);

tree.addEventListener("click", function(event){
    if (!placing) return;

    const box = tree.getBoundingClientRect();
    tapX = Math.round((event.clientX-box.left)/box.width*100);
    tapY = Math.round((event.clientY-box.top)/box.height*100);

    stopPlacing();
    writeBox.showModal();

});
form.addEventListener("submit", function (event) {
    event.preventDefault();
    const picture = form.querySelector("input[name='gift']:checked").value;
 
    notebook.push({
        name: nameInput.value.trim(),
        message: messageInput.value.trim(),
        drawing: pad.toDataURL(),
        picture: picture,
        x: tapX,
        y: tapY
    });
 
    messageInput.value = "";
    clearDrawing();
    writeBox.close();
});
 
 
formCancel.addEventListener("click", function () {
    writeBox.close();
});
 
closeButton.addEventListener("click", function () {
    readBox.close();
});