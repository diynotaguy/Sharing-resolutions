const tree = document.querySelector(".tree");
const leaves = document.querySelector("#leaves");

function tree_shape(layers) {
    const width = tree.offsetWidth
    const height = tree.offsetHeight
    const layer_height = 100/layers;
    const layer_offset = 50/layers * 1.5;
    const leaf_overhang = 10

    let path_values = {
        x: [],
        y: []
    }

    let prev_x = 0;
    for (let i = 1; i < layers; i++) {
        // inner_x = layer_offset*i;
        inner_x = prev_x + layer_offset;
        y = 100 - (i * layer_height);
        
        path_values.x.push(inner_x);
        path_values.y.push(y);

        path_values.x.push(inner_x - layer_offset/2);
        path_values.y.push(y);

        prev_x = inner_x - layer_offset/2
    }

    let path = "polygon(0% 100%, ";
    let mirrored = ""
    for (let i = 0; i < path_values.x.length; i++) {
        path += path_values.x[i] + "% " + path_values.y[i] + "%, ";
        mirrored += (100 - path_values.x[path_values.x.length - i - 1]) + "% " + (100 - path_values.y[i]) + "%, ";
    }

    path += "50% 0%, " + mirrored + "100% 100%)";
    tree.style.clipPath = path;
}

function draw_leaves() {
    width = tree.offsetWidth;
    height = tree.offsetHeight;
    const font_size = 40;
    const stroke_width = 5;
    const slash_num = Math.ceil((width/(font_size/4))/2)

    let content = ""
    for (let index = 0; index < slash_num; index++) {content += "/";}
    content += "|";
    for (let index = 0; index < slash_num; index++) {content += "\\";}
    content += "<br>";

    for (let index = 0; index < Math.ceil(height/font_size); index++) {
        content += content;
    }

    leaves.innerHTML = content;
}

tree_shape(4);
draw_leaves();

// -----------------------------------------------------------------------------------------------
//                                       FUNCTIONAL STUFF
// -----------------------------------------------------------------------------------------------
const firebaseConfig = {
  apiKey: "AIzaSyBvJ4r7NJDKpc7f03HZ4ZYpkodwbSDlqYY",
  authDomain: "tree-49f01.firebaseapp.com",
  databaseURL: "https://tree-49f01-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "tree-49f01",
  storageBucket: "tree-49f01.firebasestorage.app",
  messagingSenderId: "289379889788",
  appId: "1:289379889788:web:2f4239c6c30367190b0ff9"
}; 

firebase.initializeApp(firebaseConfig);
const notebook = firebase.database().ref("gifts");

const count = document.getElementById("count");
// const hint = document.getElementById("hint");
// const hangButton = document.getElementById("hangButton");
// const cancelButton = document.getElementById("cancelButton");
 
const writeBox = document.getElementById("writeBox");
const form = document.getElementById("form");
const nameInput = document.getElementById("nameInput");
const messageInput = document.getElementById("messageInput");
const formCancel = document.getElementById("formCancel");
 
const readBox = document.getElementById("readBox");
const readGift = document.getElementById("readGift");
const readMessage = document.getElementById("readMessage");
const readName = document.getElementById("readName");
const closeButton = document.getElementById("closeButton");

const baubles = document.querySelectorAll(".bauble");
const bb_colours = ["#ffc0cb", "#3ed3c7", "#c85bd2", "#d25b5d", "#92ef20", "#ead919", "#fc971a", "#259a6b", "#dd15ef", "#c85bd2"]

// let tapX = 0;
// let tapY = 0;
let giftCount = 0;
let removed = [];
let current_bb = 0;

function draw_bauble(data) {
    console.log(data);
    console.log("giftCount: " + giftCount)
    const bb = document.createElement("button");
    bb.className = "bauble";

    console.log("data bg colour: " + (baubles[data.num]).style.backgroundColor)
    // bb.style.backgroundColor = (baubles[data.num]).style.backgroundColor;
    bb.style.backgroundColor = bb_colours[data.num];
    bb.style.top = "48.25vh";
    bb.style.left = data.left;
 
    bb.addEventListener("click", function () {
        // readGift.src = bb.picture;
        readMessage.textContent = data.message;
        readName.textContent = "from " + data.name;
        readBox.showModal();

        closeButton.addEventListener("click", readBox.close())
    });

    document.querySelector("body").appendChild(bb);
 
    giftCount += 1;
    if (giftCount === 1) {
        count.textContent = giftCount + " resolution";
    }
    else if (giftCount == baubles.length) {
        count.textContent = giftCount + "/" + baubles.length + " resolutions!! :D";
    }
    else {
        count.textContent = giftCount + " resolutions";
    }
}


notebook.on("child_added", function (snapshot) {
    draw_bauble(snapshot.val());
    });


for (let i = 0; i < baubles.length; i ++) {
    baubles[i].addEventListener("click", function () {
        // removing = true;
        if (!removed.includes(i)) {
            current_bb = i;
            // tree.classList.add("removing");
            baubles[i].hidden = true;
            cancelButton.hidden = false;
            writeBox.showModal();
        }
    });
}
 
formCancel.addEventListener("click", function () {
    // removing = false;
    // tree.classList.remove("removing");
    baubles[current_bb].hidden = false;
    cancelButton.hidden = true;
    writeBox.close();
})

form.addEventListener("submit", function (event) {
    event.preventDefault();

    let left_value = "";
    const perc_gap = ((window.innerWidth - tree.offsetWidth)/10)/window.innerWidth * 100
    if (giftCount % 2 === 0) {
        left_value = "calc(" + Math.round(perc_gap * (giftCount/2 + 1)) + "% - 1.75vh)";
    }
    else {
        left_value = "calc(" + (100 - Math.round(perc_gap * ((giftCount + 1)/2))) + "% - 1.75vh)";
    }
    console.log(100 - Math.round(perc_gap * ((giftCount + 1)/2)))
 
    notebook.push({
        name: nameInput.value.trim(),
        message: messageInput.value.trim(),
        num: current_bb,
        left: left_value,
    });
 
    messageInput.value = "";
    writeBox.close();
});