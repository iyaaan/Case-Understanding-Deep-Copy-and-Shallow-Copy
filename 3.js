const bayu = Object.assign({}, putri, { address: { ...putri.address } });
bayu.name = "Bayu";
bayu.address.primary = "Aceh";

console.log(putri.address.primary); // "Bandung"
