const tree = document.querySelector(".tree");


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

}

tree_shape(4);