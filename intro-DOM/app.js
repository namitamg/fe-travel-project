function calculateBMI() {
    let weight = document.getElementById('weight');
    let height = document.getElementById('height');
    let bmiWeight = ((weight.value/height.value)/height.value).toFixed(2);
    let bmiResult = document.getElementById('result');
    bmiResult.innerText = bmiWeight;

}