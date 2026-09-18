const randomColor = function () {
    const hex = '0123456789ABCDEF'
    let color = '#'
    for (let i = 0; i < 6; i++) {
        color += hex[Math.floor(Math.random() * 16)]
    }
    return color
}
let id
const bgchange = function () {
    function start() {
        document.body.style.backgroundColor = randomColor()
    }
    if (!id) {
        id = setInterval(start, 1000)
    }
}
const nobgchange = function () {
    clearInterval(id)
    id = null
}
document.querySelector('#start').addEventListener('click', bgchange)
document.querySelector('#stop').addEventListener('click', nobgchange)