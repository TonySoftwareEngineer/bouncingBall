const ballElement = document.getElementById('ball')
const ballWidth = parseFloat(getComputedStyle(ballElement).width)
const startElement = document.getElementById('start')
const stopElement = document.getElementById('stop')
const frameElement = document.getElementById('frame')

startElement.addEventListener('click', startBall)
stopElement.addEventListener('click', stopBall)

let movement = 7
let ballMoving = false
let animateBallId = null

function startBall() {

    if (!ballMoving) {
        ballMoving=true
        startElement.setAttribute('disabled', true)
        stopElement.removeAttribute('disabled')
        animateBallId=requestAnimationFrame(animateBall)
    }
}   


function stopBall() {

    ballMoving = false
    cancelAnimationFrame(animateBallId)
    startElement.removeAttribute('disabled')
    stopElement.setAttribute('disabled', true)
}

function animateBall() {
    if (!ballMoving) return

    let xPos = parseFloat(getComputedStyle(ballElement).left)
    const frameWidth = frameElement.clientWidth

    if (xPos+ballWidth >= frameWidth) {
        xPos = frameWidth-ballWidth
        movement = -movement
    }

    if (xPos <= 0) {
        xPos = 0
        movement = -movement
    }

    ballElement.style.left=xPos+movement+'px'
    animateBallId=requestAnimationFrame(animateBall)
}

   
    

    