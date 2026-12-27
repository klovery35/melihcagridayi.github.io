from machine import ADC, Pin
from time import sleep_ms, sleep_us, ticks_ms, ticks_diff

sensor = ADC(Pin(26))

rs = Pin(2, Pin.OUT, value=0)
en = Pin(3, Pin.OUT, value=0)
data_pins = [Pin(n, Pin.OUT, value=0) for n in (4, 5, 6, 7)]

red = Pin(8, Pin.OUT, value=1)
green = Pin(9, Pin.OUT, value=1)
blue = Pin(10, Pin.OUT, value=1)

buzzer = Pin(11, Pin.OUT, value=0)

CAL_FILE = "toprak_kalibrasyon.txt"

RECALIBRATE = False


def lcd_nibble(value):
    for bit, pin in enumerate(data_pins):
        pin.value((value >> bit) & 1)
    sleep_us(2)
    en.on()
    sleep_us(2)
    en.off()
    sleep_us(60)


def lcd_byte(value, is_data=False):
    rs.value(1 if is_data else 0)
    lcd_nibble(value >> 4)
    lcd_nibble(value & 15)


def lcd_init():
    sleep_ms(50)
    for delay in (5, 1, 1):
        lcd_nibble(3)
        sleep_ms(delay)
    lcd_nibble(2)
    lcd_byte(0x28) 
    lcd_byte(0x08) 
    lcd_byte(0x01) 
    sleep_ms(3)
    lcd_byte(0x06)  
    lcd_byte(0x0C)  


def lcd_line(row, text):
    lcd_byte(0x80 if row == 0 else 0xC0)
    for char in (text + " " * 16)[:16]:
        lcd_byte(ord(char), True)


def read_soil():
    total = 0
    for _ in range(16):
        total += sensor.read_u16()
        sleep_ms(5)
    return total // 16


def calibration():
    if not RECALIBRATE:
        try:
            with open(CAL_FILE) as file:
                dry, wet = map(int, file.read().strip().split(","))
            if 0 <= dry <= 65535 and 0 <= wet <= 65535 and dry != wet:
                return dry, wet
        except (OSError, ValueError):
            pass

    while True:
        lcd_line(0, "Kalibrasyon")
        lcd_line(1, "Kuru toprak")
        input("Probu KURU topraga batir. Hazir olunca Enter: ")
        dry = read_soil()
        print("Kuru deger:", dry)

        lcd_line(1, "Islak toprak")
        input("Probu ISLAK topraga batir. Hazir olunca Enter: ")
        wet = read_soil()
        print("Islak deger:", wet)

        if dry != wet:
            with open(CAL_FILE, "w") as file:
                file.write("{},{}".format(dry, wet))
            return dry, wet

        print("Iki okuma ayni. Prob ve AO baglantisini kontrol edip tekrarla.")






def run():
    lcd_init()
    dry, wet = calibration()
    print("Kalibrasyon | Kuru:", dry, "| Islak:", wet)

    last_beep = None
    while True:
        raw = read_soil()
        percent = round(100 * (raw - dry) / (wet - dry))
        percent = max(0, min(100, percent))

        if percent < 30:
            status = "KURU"
        elif percent < 75:
            status = "NEMLI"
        else:
            status = "COK ISLAK"

        red.value(0 if status == "KURU" else 1)
        green.value(0 if status == "NEMLI" else 1)
        blue.value(0 if status == "COK ISLAK" else 1)

        lcd_line(0, "Toprak nemi: %{}".format(percent))
        lcd_line(1, "Durum: " + status)
        print("Ham:", raw, "| Nem: %{}".format(percent), "|", status)

        if status == "KURU":
            now = ticks_ms()
            if last_beep is None or ticks_diff(now, last_beep) >= 2000:
                buzzer.on()
                sleep_ms(150)
                buzzer.off()
                last_beep = now
        else:
            last_beep = None

        sleep_ms(250)


try:
    run()
finally:
    buzzer.off()
    red.on()
    green.on()
    blue.on()