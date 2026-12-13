export const getRandomInRange = (min, max) => {
    try {
        return Math.random() * (parseFloat(max) - parseFloat(min)) + parseFloat(min);
    } catch (err) {
        console.log(err, 'getRandomInRange___err')
    }

}

export const getRandomInPrecen = (value, perceArr = [70, 80, 100]) => {
    try {
        let index = (Date.now() & perceArr.length - 1) % perceArr.length;
        let percentage = perceArr[index]
        return parseFloat(value) * parseFloat(percentage) / 100
    } catch (err) {
        console.log(err, 'getRandomInRange___err')
    }
}

export const getRandomIndex = (length) => {
    try {
        let index = (Date.now() & length - 1) % length;
        return index
    } catch (err) {
        console.log(err, 'getRandomInRange___err')
        return 0
    }
}

export const getRandomNumBydate = () => {
    try {
        let date = `${new Date().getUTCFullYear()}${String(new Date().getUTCMonth() + 1).padStart(2, "0")}${String(new Date().getUTCDate()).padStart(2, "0")}${String(new Date().getUTCHours()).padStart(2, "0")}${String(new Date().getMinutes()).padStart(2, "0")}${String(new Date().getSeconds()).padStart(2, "0")}${String(new Date().getMilliseconds()).padStart(2, "0")}`;
        return date
    } catch (err) {
        console.log(err, 'getRandomInRange___err')
        return 0
    }
}