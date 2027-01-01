# How it works

A short summary of the analysis behind the patch. The firmware container and the update protocol were
first worked out in [AL-255/FM-1-RE](https://github.com/AL-255/FM-1-RE); this project builds on that work
and ports the macropad changes to the official V15 firmware.

The sections below describe v1.1.0. Later versions handle keys, buttons and the seven knobs the same way; what differs is
in "What v2.0.0 changes", "What v2.1.0 changes" and "What v2.3.0 changes" at the end.

## The firmware file

The FM-1 uses a JieLi SoC. `FM-1.fwsc` is a JieLi firmware container:

- The first 20 slots of 0x30 bytes hold the container header (0x2F bytes each) plus one marker byte per
  slot derived from the version string.
- The flash image (0x93000 bytes) starts at offset 0x414. From 0x4000 on, it is encrypted with JieLi's
  SFC cipher in 32-byte blocks (chip key 0x980F).
- Inside the decrypted image, the application `app.bin` starts at 0x4120. It is followed by the
  configuration area, which includes the EQ data.
- Integrity is a chain of CRC16 values (polynomial 0x1021, initial value 0): app.bin, the app area header,
  EQ, cfg, and finally the container header. The patcher recomputes all of them.

The patcher decrypts the image, checks and rewrites the bytes listed in [PATCHES.md](PATCHES.md), recomputes
the CRCs and encrypts it again. Rebuilding with no changes gives back the official file byte for byte.

## Version string

The device answers the updater's identify request with its version string and a checksum. In this firmware
the checksum is a precomputed constant, not calculated from the string. If the string is changed so that its
byte sum differs, the reported checksum no longer matches and the updater fails. The patched version
`FM-1_051` keeps the digit sum of the stock `FM-1_015`.

## Keys and buttons

Every input produces a key event with a key_id. The stock firmware sends key_id 14–40 (the 27 keys) to the
note handler and 0–13 (OCT−, OCT+ and the 12 buttons) to the UI handler. Patches A–C send every key_id to the
note handler and widen its range check, so a button sends note `39 + key_id`.

The note handler remembers sounding notes in an array sized for 27 keys. Rather than overflow it, patch F
lowers the heap ceiling by 256 bytes and patches D/E move the array into that freed RAM.

## Knobs

The seven encoders produce "class 7" events that drive the UI. Patch J sends that class to the dispatcher's
exit, so the knobs no longer change anything on the unit. The class-7 handler code that becomes unused is
overwritten with a 16-byte function (BLOB) that turns an encoder step into a key event whose key_id encodes
both the knob and the direction. Patches G2/H2 call it from the encoder reader. The result is note 87–93 for
clockwise and 95–101 for counter-clockwise steps.

## LEDs

In V15 the LEDs of the buttons and keys are multiplexed by the IRQ 37 interrupt handler, which runs from RAM.
It scans 11 rows; for each row it outputs the "lit" bits from a RAM buffer on 4 column lines, and in 2 frames
out of 10 it ORs in a second "dim" buffer, which gives the faint 20 % glow of idle buttons.

In testing, changing what the LED functions write to the buffers could not turn every LED off (some stayed lit
or dim). Patches P1/P2 change the interrupt itself so that the column value is always 0. Key scanning uses
other pins and happens before this point, so input is not affected.

## Display

Patch N replaces the "display on" command in the display initialisation with "display off". The panel shows
nothing, but the backlight is not changed, so the screen still glows faintly.

## What v2.0.0 changes

- **Display**: the stock screens are no longer drawn. At startup the display is filled with black. Two commands were
  added to the device's MIDI SysEx commands: 22 draws one line of an image, and 23 sets the brightness.
  Patty sends pictures with them over USB.
- **Backlight**: the key scan interrupt was rewritten to read the keys and also switch the backlight, so the brightness
  can be set to 100, 50 or 25%. The backlight is never turned off completely, and it is switched on before flash is written.
- **LEDs**: the rewritten interrupt keeps every LED off, so the v1.1.0 patches P1 and P2 are not needed.
- **Version string**: `FM-1_006` has the same digit sum as `FM-1_015`.

## What v2.1.0 changes

- **LEDs**: command 24 sets each of the 14 buttons and 27 keys to off, dim or bright. The key scan interrupt outputs the
  LED columns from that state. All LEDs are off at startup, and the firmware never lights one by itself.
- **Display off**: command 23 can also turn the display off with the backlight at 25%. Patty uses this when the computer
  sleeps and when it quits. The backlight is still never turned off completely.
- **Octave**: the octave and transposition stored on the device are ignored, so the note numbers are always the same.
- **Version string**: `FM-1_213` has the same digit sum as `FM-1_015`.

## What v2.3.0 changes

- **MASTER knob**: the handler for this knob no longer changes the volume. When the position changes, it sends the position
  as control change 102 (value 0–127, channel 1). Patty uses it to adjust the FM-1 screen
  or the cheat sheet.
- **Asking for the position**: command 26 makes the firmware send the current position once. Patty asks when the device is
  connected, because the position is not always sent at startup.
- **Sound**: the sound generator returns at once, so the unit makes no sound. Without this, the volume could no longer be
  turned down with MASTER.
- **Version string**: `FM-1_231` has the same digit sum as `FM-1_015`.
