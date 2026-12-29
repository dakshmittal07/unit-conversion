function convertLength(value, from, to) {
    // Convert everything to meters first
    const toMeters = {
        meter: 1,
        kilometer: 1000,
        centimeter: 0.01,
        millimeter: 0.001
    };

    const valueInMeters = value * toMeters[from];
    return valueInMeters / toMeters[to];
}

function convertWeight(value, from, to) {
    // Convert everything to grams first
    const toGrams = {
        kilogram: 1000,
        gram: 1,
        milligram: 0.001,
        pound: 453.59237,
        ounce: 28.349523125
    };

    const valueInGrams = value * toGrams[from];
    return valueInGrams / toGrams[to];
}

function convertTemperature(value, from, to) {
    if (from === to) return value;

    // Convert input to Celsius first
    let celsius;
    if (from === 'celsius') {
        celsius = value;
    } else if (from === 'fahrenheit') {
        celsius = (value - 32) * (5 / 9);
    } else if (from === 'kelvin') {
        celsius = value - 273.15;
    }

    // Convert from Celsius to the target unit
    if (to === 'celsius') {
        return celsius;
    } else if (to === 'fahrenheit') {
        return (celsius * 9 / 5) + 32;
    } else if (to === 'kelvin') {
        return celsius + 273.15;
    }
}

module.exports = {
    convertLength,
    convertWeight,
    convertTemperature
};