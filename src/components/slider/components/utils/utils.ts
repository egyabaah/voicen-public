// A more efficient conversion using linear interpolation
export function formatSliderTranslateValue(value: number, minValue: number, maxValue: number, sliderLength: number, decimalPlaces: number = 0, step: number = 1) : number {
    'worklet';
    // Scale the slider value directly to the desired range

    let result: number;
    if (value < minValue){
        result = ((minValue*1.0)/maxValue) * sliderLength;
    } else if (value >= sliderLength){
        result = sliderLength;
    } else if (step == 1){
        result = Math.round(value)
    } else {
        result = parseFloat((Math.round(value / step) * step).toFixed(2));
    }

    return result;
}
export function convertSliderValueToValue(value: number, minValue: number, maxValue: number, sliderLength: number, step: number = 1) : number {
    'worklet';
    // Scale the slider value directly to the desired range
    let result = (value / sliderLength) * maxValue;
    if (step == 1){
        result = Math.round(result)
    } else {
        result = parseFloat(result.toFixed(2));
    }

    // if (step != 1){

    return result;
}

export function stepSliderTranslateValue(value: number, step: number = 1) : number {
    'worklet';
    return Math.round(value / step) * step;
}