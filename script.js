const randomColor = function () {

    const hex = '0123456789ABCDEF'

    let color = '#'

    for (let i = 0; i < 6; i++) {
        color += hex[Math.floor(Math.random() * 16)]
    }

    return color
}


const hexToRgb = function (hex) {

    return {
        r: parseInt(hex.slice(1, 3), 16),
        g: parseInt(hex.slice(3, 5), 16),
        b: parseInt(hex.slice(5, 7), 16)
    }

}


const rgbToString = function (rgb) {

    return `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`

}


const interpolate = function (start, end, progress) {

    return {
        r: Math.round(start.r + (end.r - start.r) * progress),
        g: Math.round(start.g + (end.g - start.g) * progress),
        b: Math.round(start.b + (end.b - start.b) * progress)
    }

}


let mode = 'gradient'

let intervalId = null
let animationId = null

let color1 = hexToRgb('#1e293b')
let color2 = hexToRgb('#334155')


const animateColor = function () {

    const newColor1 = hexToRgb(randomColor())
    const newColor2 = hexToRgb(randomColor())

    if (mode === 'solid') {

        cancelAnimationFrame(animationId)

        document.body.style.background =
            rgbToString(newColor1)

        color1 = newColor1
        color2 = newColor2

        return
    }

    const startColor1 = color1
    const startColor2 = color2

    const startTime = performance.now()

    const animate = function (currentTime) {

        const progress =
            Math.min((currentTime - startTime) / 1000, 1)

        const currentColor1 =
            interpolate(startColor1, newColor1, progress)

        const currentColor2 =
            interpolate(startColor2, newColor2, progress)

        document.body.style.background =
            `linear-gradient(
                135deg,
                ${rgbToString(currentColor1)},
                ${rgbToString(currentColor2)}
            )`

        if (progress < 1) {

            animationId = requestAnimationFrame(animate)

        } else {

            color1 = newColor1
            color2 = newColor2

        }
    }

    animationId = requestAnimationFrame(animate)
}


const startColorChange = function () {

    if (!intervalId) {

        animateColor()

        intervalId = setInterval(() => {
            animateColor()
        }, 1000)

    }

}


const stopColorChange = function () {

    clearInterval(intervalId)
    intervalId = null

    cancelAnimationFrame(animationId)

}


document.querySelector('#start')
    .addEventListener('click', startColorChange)


document.querySelector('#stop')
    .addEventListener('click', stopColorChange)


document.querySelector('#gradient')
    .addEventListener('click', function () {

        mode = 'gradient'

        document.querySelector('#gradient')
            .classList.add('active')

        document.querySelector('#solid')
            .classList.remove('active')

        if (intervalId) {
            animateColor()
        }

    })


document.querySelector('#solid')
    .addEventListener('click', function () {

        mode = 'solid'

        document.querySelector('#solid')
            .classList.add('active')

        document.querySelector('#gradient')
            .classList.remove('active')

        if (intervalId) {
            animateColor()
        }

    })