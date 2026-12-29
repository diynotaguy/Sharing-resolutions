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
    console.log(path);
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

    console.log(content);
    leaves.innerHTML = content;
}

tree_shape(4);
draw_leaves();