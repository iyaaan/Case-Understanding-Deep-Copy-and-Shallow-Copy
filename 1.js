const bayu = JSON.parse(JSON.stringify(putri));
bayu.name = "Bayu";
bayu.address.primary = "Aceh";

console.log(putri.name);                // "Putri"
console.log(putri.address.primary);     // "Bandung"  <-- unchanged
console.log(bayu.name);                 // "Bayu"
console.log(bayu.address.primary);      // "Aceh"
