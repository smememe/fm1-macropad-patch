# Third-party notices

## jltech/ — kagaimiq/jl-misctools (MIT License)

`jltech/` contains part of [kagaimiq/jl-misctools](https://github.com/kagaimiq/jl-misctools),
Copyright (c) 2023 Andrey Grigoryev (kagaimiq), under the MIT License. The full license text is in
[jltech/LICENSE](https://github.com/smememe/fm1-macropad-patch/blob/main/jltech/LICENSE).

- `cipher.py` and `__init__.py` are unchanged.
- `crc.py` was rewritten in pure Python so that the `crcmod` package is not needed. It returns the same
  values as the original `crcmod`-based definitions (checked on random inputs and on the full patch build).

The browser patcher (`web/src/fm1patch.js`) contains a JavaScript port of the same CRC and cipher routines.

## AL-255/FM-1-RE (WTFPL)

The analysis of the firmware container and the update protocol in
[AL-255/FM-1-RE](https://github.com/AL-255/FM-1-RE) was the starting point of this work.
No code from that repository is included.

## M-VAVE firmware (Apache License 2.0)

The prebuilt firmware attached to the [Releases](https://github.com/smememe/fm1-macropad-patch/releases) is a modified version of
the FM-1 V15 recovery image `sdk/firmware/FM-1_015.fwsc` that M-VAVE distributes in
[m-vave/fm1_open](https://github.com/m-vave/fm1_open/tree/4c7496daac04a95ff10d1afdcc8f9ead2dbabc41)
under the Apache License, Version 2.0 (see the "Boot/update resources and recovery firmware" section of that
repository's THIRD_PARTY.md). That file is byte-identical to the official `FM-1.fwsc` V15
(SHA-256 `db1642b2b6fa5c2cccb11ffd13878068bb28601678d3644049f99dc40e7edb8a`).

- Original: Copyright (c) 2026 珠海笙科智能科技有限公司 (M-VAVE), and the respective owners of its components.
- Modified by smememe, 2026. The changes in each version are listed below.
- The full text of the Apache License 2.0 is in `LICENSES/Apache-2.0.txt` in the repository and in
  `LICENSE-Apache-2.0.txt` in the release. The firmware and its modifications are distributed under that license,
  not under the MIT License of this repository.
- That repository has no NOTICE file at the commit above. Its THIRD_PARTY.md is included unchanged in the v2.0.0,
  v2.1.0 and v2.3.0 releases as `THIRD_PARTY-M-VAVE.md`. It covers the whole M-VAVE repository, so not every component in it is
  necessarily part of the V15 image.
- The original byte sequences listed in [docs/PATCHES.md](https://github.com/smememe/fm1-macropad-patch/blob/main/docs/PATCHES.md) and in `fm1patch.py` are
  excerpts of the same Apache-2.0 file, used to verify the input before patching.

### v2.3.0 — `FM-1-macropad-v2.3.0.fwsc` (reports `FM-1_231`)

SHA-256 `eae3280d06660079eb29d7c08ee8407a1da2104752d2479dc0bf0002187b1301`

Same-length changes at 27 sites in the app area, 796 bytes in total. Offsets are inside the decrypted `app.bin`.

| Offset | Bytes | Change |
|---|---|---|
| 0x04898 | 4 | Turn the LEDs off before the key scan starts |
| 0x18E42 | 10 | Do not send the stock screens to the display |
| 0x18E4C | 26 | Command 23: turn the display off or on |
| 0x1FFEA | 2 | Return at the start of the sound generator, so the unit makes no sound |
| 0x20FEC | 4 | Do not light the SAVE LED |
| 0x2216C | 282 | Fill the display with black at startup; add commands 22 (draw one image line) and 23 (display brightness, on and off); dispatch commands 24 (LEDs) and 26 (MASTER position) |
| 0x243A4 | 2 | Turn off the stock knob actions |
| 0x243A6 | 4 | Include the buttons in the key numbering |
| 0x243AA | 4 | Send every button to the note handler |
| 0x24430 | 76 | MASTER knob: send its position as control change 102 instead of changing the volume; add command 26 |
| 0x2452C | 4 | Widen the key range accepted by the note handler |
| 0x24556 | 8 | Ignore the stored octave and transposition |
| 0x24574 | 6 | Note-on: keep sounding notes in reserved RAM |
| 0x245A8 | 4 | Do not light an LED on note-on |
| 0x24616 | 14 | Note-off: read from the same reserved RAM |
| 0x246AC | 16 | Build a key event from a knob turn, including its direction |
| 0x246BC | 60 | Add command 24 (LEDs), and the code that turns them off at startup |
| 0x24A88 | 4 | Stop the HOME LED from blinking |
| 0x25BCC | 4 | Call the knob code above |
| 0x25BD0 | 4 | Remove two instructions that are no longer needed |
| 0x28A0A | 6 | Check for commands 22, 23 and 24 before the stock commands |
| 0x55EEC | 4 | Lower the heap ceiling by 256 bytes to reserve RAM |
| 0x83F78 | 6 | Turn the backlight on before flash is written |
| 0x8754E | 88 | Key scan: output the LED columns |
| 0x87620 | 4 | Replace the stock pixel-write command with a no-op |
| 0x886DE | 146 | Rewrite the key scan: read the keys, control the backlight, light the LEDs |
| 0x8878C | 4 | Change the scan period from 10 to 32 frames |

Also changed: the version string at 0x4EA64 (`FM-1_015` to `FM-1_231`), one padding byte in the EQ name
(flash offset 0x9229A, 0xFF to 0xCA), and the checksums.

### v2.1.0 — `FM-1-macropad-v2.1.0.fwsc` (reports `FM-1_213`)

SHA-256 `4ecec199011283bfc0541c32da2a08ef1ba5792f175e65991e8053dfb091a5a4`

Same-length changes at 25 sites in the app area, 718 bytes in total. Offsets are inside the decrypted `app.bin`.

| Offset | Bytes | Change |
|---|---|---|
| 0x04898 | 4 | Turn the LEDs off before the key scan starts |
| 0x18E42 | 10 | Do not send the stock screens to the display |
| 0x18E4C | 26 | Command 23: turn the display off or on |
| 0x20FEC | 4 | Do not light the SAVE LED |
| 0x2216C | 282 | Fill the display with black at startup; add commands 22 (draw one image line) and 23 (display brightness, on and off); dispatch command 24 (LEDs) |
| 0x243A4 | 2 | Turn off the stock knob actions |
| 0x243A6 | 4 | Include the buttons in the key numbering |
| 0x243AA | 4 | Send every button to the note handler |
| 0x2452C | 4 | Widen the key range accepted by the note handler |
| 0x24556 | 8 | Ignore the stored octave and transposition |
| 0x24574 | 6 | Note-on: keep sounding notes in reserved RAM |
| 0x245A8 | 4 | Do not light an LED on note-on |
| 0x24616 | 14 | Note-off: read from the same reserved RAM |
| 0x246AC | 16 | Build a key event from a knob turn, including its direction |
| 0x246BC | 60 | Add command 24 (LEDs), and the code that turns them off at startup |
| 0x24A88 | 4 | Stop the HOME LED from blinking |
| 0x25BCC | 4 | Call the knob code above |
| 0x25BD0 | 4 | Remove two instructions that are no longer needed |
| 0x28A0A | 6 | Check for commands 22, 23 and 24 before the stock commands |
| 0x55EEC | 4 | Lower the heap ceiling by 256 bytes to reserve RAM |
| 0x83F78 | 6 | Turn the backlight on before flash is written |
| 0x8754E | 88 | Key scan: output the LED columns |
| 0x87620 | 4 | Replace the stock pixel-write command with a no-op |
| 0x886DE | 146 | Rewrite the key scan: read the keys, control the backlight, light the LEDs |
| 0x8878C | 4 | Change the scan period from 10 to 32 frames |

Also changed: the version string at 0x4EA64 (`FM-1_015` to `FM-1_213`), one padding byte in the EQ name
(flash offset 0x9229A, 0xFF to 0xCB), and the checksums.

### v2.0.0 — `FM-1-macropad-v2.0.0.fwsc` (reports `FM-1_006`)

SHA-256 `389f989b900bb5f211211bf009e46d696d3441329a0065f1b49bd1dcaa0c8095`

Same-length changes at 20 sites in the app area, 532 bytes in total. Offsets are inside the decrypted `app.bin`.

| Offset | Bytes | Change |
|---|---|---|
| 0x18E42 | 10 | Do not send the stock screens to the display |
| 0x20FEC | 4 | Do not light the SAVE LED |
| 0x2216C | 282 | Fill the display with black at startup; add commands 22 (draw one image line) and 23 (display brightness) |
| 0x243A4 | 2 | Turn off the stock knob actions |
| 0x243A6 | 4 | Include the buttons in the key numbering |
| 0x243AA | 4 | Send every button to the note handler |
| 0x2452C | 4 | Widen the key range accepted by the note handler |
| 0x24574 | 6 | Note-on: keep sounding notes in reserved RAM |
| 0x245A8 | 4 | Do not light an LED on note-on |
| 0x24616 | 14 | Note-off: read from the same reserved RAM |
| 0x246AC | 16 | Build a key event from a knob turn, including its direction |
| 0x24A88 | 4 | Stop the HOME LED from blinking |
| 0x25BCC | 4 | Call the knob code above |
| 0x25BD0 | 4 | Remove two instructions that are no longer needed |
| 0x28A0A | 6 | Check for commands 22 and 23 before the stock commands |
| 0x55EEC | 4 | Lower the heap ceiling by 256 bytes to reserve RAM |
| 0x83F78 | 6 | Turn the backlight on before flash is written |
| 0x87620 | 4 | Replace the stock pixel-write command with a no-op |
| 0x886DE | 146 | Rewrite the key scan: read the keys, control the backlight, leave the LEDs off |
| 0x8878C | 4 | Change the scan period from 10 to 32 frames |

Also changed: the version string at 0x4EA64 (`FM-1_015` to `FM-1_006`), one padding byte in the EQ name
(flash offset 0x9229A, 0xFF to 0xD3), and the checksums.

### v1.1.0 — `FM-1-macropad.fwsc` (reports `FM-1_051`)

SHA-256 `4192103baeef0b4601a60e0ec55cd517371ec9834ce2e6b2964647e22aa98641`

Same-length changes at 16 sites in the app area, 84 bytes in total, plus the version string, one padding byte in the
EQ name, and the checksums. Every change is listed in [docs/PATCHES.md](https://github.com/smememe/fm1-macropad-patch/blob/main/docs/PATCHES.md).

M-VAVE and FM-1 are trademarks or product names of their respective owners. The Apache License does not grant
any trademark rights; the names are used only to identify the compatible hardware.
