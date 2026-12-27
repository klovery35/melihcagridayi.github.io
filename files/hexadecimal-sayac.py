from machine import Pin
from time import sleep_ms, ticks_ms, ticks_diff

left = [Pin(i, Pin.OUT, value=1) for i in range(7)]

right = [Pin(i, Pin.OUT, value=1) for i in range(7, 14)]

up = Pin(14, Pin.IN, Pin.PULL_UP)
down = Pin(15, Pin.IN, Pin.PULL_UP)

digits = [
    (0,0,0,0,0,0,1), # 0
    (1,0,0,1,1,1,1), # 1
    (0,0,1,0,0,1,0), # 2
    (0,0,0,0,1,1,0), # 3
    (1,0,0,1,1,0,0), # 4
    (0,1,0,0,1,0,0), # 5
    (0,1,0,0,0,0,0), # 6
    (0,0,0,1,1,1,1), # 7
    (0,0,0,0,0,0,0), # 8
    (0,0,0,0,1,0,0), # 9
    (0,0,0,1,0,0,0), # A
    (1,1,0,0,0,0,0), # b
    (0,1,1,0,0,0,1), # C
    (1,0,0,0,0,1,0), # d
    (0,1,1,0,0,0,0), # E
    (0,1,1,1,0,0,0)  # F
]

counter = 0

def show_number(number):
    high = number // 16
    low = number % 16

    for i in range(7):
        left[i].value(digits[high][i])
        right[i].value(digits[low][i])

buttons = [up, down]
previous = [1, 1]
stable = [1, 1]
last_change = [ticks_ms(), ticks_ms()]

DEBOUNCE = 30

show_number(counter)

while True:
    for i in range(2):
        current = buttons[i].value()
        now = ticks_ms()

        if current != previous[i]:
            previous[i] = current
            last_change[i] = now

        if ticks_diff(now, last_change[i]) >= DEBOUNCE:
            if current != stable[i]:
                stable[i] = current

                if current == 0:

                    if i == 0 and counter < 31:
                        counter += 1

                    elif i == 1 and counter > 0:
                        counter -= 1

                    show_number(counter)
                    print("{:02X}".format(counter))

    sleep_ms(5)