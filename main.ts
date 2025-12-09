input.onButtonPressed(Button.A, function () {
    if (step == 1) {
        step = 2
    } else if (step == 3) {
        step = 4
    } else {
        step = -1
    }
})
input.onButtonPressed(Button.B, function () {
    if (step == 0) {
        step = 1
    } else if (step == 2) {
        step = 3
    } else {
        step = -1
    }
})
let step = 0
basic.showString("pass?")
basic.forever(function () {
    if (step == 4) {
        for (let index = 0; index < 4; index++) {
            basic.showLeds(`
                . . # . .
                # . # . #
                . # # # .
                . # . # .
                # . . # .
                `)
            basic.pause(200)
            basic.showLeds(`
                . . # . .
                # . # . #
                . # # # .
                . # . # .
                . # . . #
                `)
            basic.pause(200)
        }
        pins.servoWritePin(AnalogPin.P0, 90)
        basic.pause(5000)
        pins.servoWritePin(AnalogPin.P0, 0)
        while (pins.digitalReadPin(DigitalPin.P1) == 0) {
            pins.digitalWritePin(DigitalPin.P2, 1)
            basic.pause(500)
            pins.digitalWritePin(DigitalPin.P2, 0)
            basic.pause(500)
        }
        if (pins.digitalReadPin(DigitalPin.P1) == 1) {
            pins.servoWritePin(AnalogPin.P0, 90)
            pins.digitalWritePin(DigitalPin.P2, 1)
            basic.pause(5000)
            pins.digitalWritePin(DigitalPin.P2, 0)
            pins.servoWritePin(AnalogPin.P0, 0)
        }
        step = 0
    } else if (step == -1) {
        music.playTone(262, music.beat(BeatFraction.Quarter))
        basic.showIcon(IconNames.Sad)
        basic.pause(1000)
        basic.clearScreen()
        step = 0
    }
})
