export const isValidStep = (value, base) => {
    const factor = Math.round(value / base);
    console.log(Math.abs(value - (factor * base)), "isMultipleOf")
    return Math.abs(value - (factor * base)) < 1e-10;
}