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
let id
let color1 = hexToRgb('#1e293b')
let color2 = hexToRgb('#334155')

const changeGradient = function () {
    const newColor1 = hexToRgb(randomColor())
    const newColor2 = hexToRgb(randomColor())
    const startTime = performance.now()
    const animate = function (currentTime) {

        const progress = Math.min((currentTime - startTime) / 1000, 1)

        const currentColor1 = interpolate(color1, newColor1, progress)
        const currentColor2 = interpolate(color2, newColor2, progress)

        document.body.style.background =
            `linear-gradient(135deg, ${rgbToString(currentColor1)}, ${rgbToString(currentColor2)})`

        if (progress < 1) {
            requestAnimationFrame(animate)
        } else {
            color1 = newColor1
            color2 = newColor2
        }
    }

    requestAnimationFrame(animate)
}

const bgchange = function () {

    if (!id) {
        changeGradient()
        id = setInterval(changeGradient, 1000)
    }
}

const nobgchange = function () {

    clearInterval(id)
    id = null
}

document.querySelector('#start').addEventListener('click', bgchange)
document.querySelector('#stop').addEventListener('click', nobgchange)