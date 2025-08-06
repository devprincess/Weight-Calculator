const getPound = document.getElementById("input-lb");
const getKilogram = document.getElementById("input-kg");

function poundToKg(){
    // console.log("hello");
    const poundValue = getPound.value;
    console.log(poundValue);
    const convertPound = Number(poundValue);
    if(isNaN(convertPound)){
        alert('This is not a Number')
    }else{
        const convertedKg = convertPound * 0.453592;
        getKilogram.value = convertedKg;
    }
}

function KilogramToPound(){
    // console.log('ho')
    const kilogramValue = getKilogram.value;
    console.log(kilogramValue);
    const convertKilogram = Number(kilogramValue);
    if(isNaN(convertKilogram)){
        alert('This is not a Number')
    }else{
        const convertlb = convertKilogram * 2.20462;
        getPound.value = convertlb;
    }
}