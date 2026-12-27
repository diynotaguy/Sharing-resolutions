const tree = document.querySelector(".tree");


function tree_shape(layers) {
    const width = tree.offsetWidth
    const height = tree.offsetHeight
    const layer_height = height/layers;
    const layer_offset = width/(layers-1);
    const leaf_overhang = 10

    let path1 = "polygon(0% 100%, ";
    let path2 = ""

    for (let index = 0; index < layers - 1; index++) {
        path1 += 10 + layer_offset*i + "% " + 100 - (i * layer_height) + "%, ";
        path2 += 10 +  layer_offset*(length - 1 - i) + "% " + 100 - ((length - 1 - i) * layer_height) + "%, ";
    }
    path1 += 10 + layer_offset*layers + "% " + 100 - (layers * layer_height) + "% , ";
    path1 += 10 +  layer_offset*layers + "% " + 100 - (layers * layer_height) + "%, ";
    path1 += path2 + ")";

    tree.computedStyleMap.clipPath = path1;
}