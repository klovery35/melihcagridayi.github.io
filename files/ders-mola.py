from machine import Pin
from time import sleep_ms, sleep_us

rs = Pin(6, Pin.OUT, value=0)
e = Pin(7, Pin.OUT, value=0)
d = [Pin(i, Pin.OUT, value=0) for i in (8, 9, 10, 11)]

b1 = Pin(0, Pin.IN, Pin.PULL_UP)
b2 = Pin(1, Pin.IN, Pin.PULL_UP)

red = Pin(2, Pin.OUT)
green = Pin(3, Pin.OUT)

def nibble(n):
    for i in range(4):
        d[i].value((n >> i) & 1)
    sleep_us(10)
    e.on()
    sleep_us(10)
    e.off()
    sleep_us(100)

def write(n, mode=0):
    rs.value(mode)
    nibble(n >> 4)
    nibble(n & 15)
    sleep_ms(3)

def line(row, message):
    write(0x80 if row == 0 else 0xC0)
    for c in (message + " " * 16)[:16]:
        write(ord(c), 1)

sleep_ms(200)

for i in range(3):
    nibble(3)
    sleep_ms(10)

nibble(2)

write(0x28)
write(0x08)
write(0x01)
write(0x06)
write(0x0C)

line(0, "Melih, Roda")

def break_mode():
    red.off()
    green.on()
    line(1, "TAKE A BREAK")

def study_mode():
    green.off()
    red.on()
    line(1, "STUDY TIME")

break_mode()
state = 0

while True:
    if b1.value() == 0 and state != 0:
        break_mode()
        state = 0

    elif b1.value() == 1 and b2.value() == 0 and state != 1:
        study_mode()
        state = 1

    sleep_ms(50)