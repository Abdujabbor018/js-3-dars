let birinchison = Number(prompt ("Birinchi son kiriting"))
let ikkinchison = Number(prompt ("Ikkinchi son kiriting"))

let text = confirm(`Agar 'OK' knopkasini siz kiritgan sonlar bir biriga qo'shiladi
Agar 'OTMENA' knopkasini bossangiz siz kiritgan raqamlar bir biridan ayriladi`) 
if (text == true){
alert(`${birinchison} + ${ikkinchison} = ${birinchison+ikkinchison}`)
}
else if (text == false){
alert(`${birinchison} - ${ikkinchison} = ${birinchison-ikkinchison}`)
}


