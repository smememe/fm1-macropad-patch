English | [日本語](README.ja.md)

# FM-1 Macropad Firmware v2.3.0 (unofficial)

<img src="docs/images/display.png" width="320" alt="The FM-1 screen showing the date, the time, a picture of a record and a song title">

Modified firmware that turns the M-VAVE FM-1 into a macro pad for your computer. A total of 55 inputs (14 buttons, 27 keys, and 7 knobs turned either way) send USB-MIDI notes. The screen can show a clock, pictures and more, sent from [Patty](https://github.com/smememe/patty), an app for Mac and Windows by the same author. The MASTER knob adjusts the FM-1 screen or the cheat sheet that Patty shows on your computer.

## Check this before you flash

**Flash only if you can confirm all of the following.**

- The device
	- It is an M-VAVE FM-1
- The firmware
	- The device currently runs the official **V15**, or **v2.1.0 from this repository**
	- **V16 has never been installed on it**

### Firmware version

Start M-UPGRADE and connect the FM-1 over USB. The version now on the device appears under "Current firmware".

![M-UPGRADE showing "Current firmware 015"](docs/images/m-upgrade.jpg)

| Current firmware | Installed firmware          | Can you flash?                                 |
| ---------------- | --------------------------- | ---------------------------------------------- |
| `015`            | Official V15                | Yes (only if V16 has never been installed)     |
| `213`            | v2.1.0 from this repository | Yes (same condition)                           |
| `231`            | v2.3.0 from this repository | Already installed                              |
| `051` / `006`    | v1.1.0 / v2.0.0 from this repository | Flash the official V15 (`FM-1_015.fwsc`) first (same condition) |
| `014` / `009`    | Official V14 / V13          | Flash the official V15 (`FM-1_015.fwsc`) first (same condition) |
| Anything else    | V16, etc. | Do not flash                                   |

If you need to flash V15 first, do it by following the same steps as in "Go back to the official firmware". Once "Current firmware" shows `015`, you can flash this modified firmware.

**This number does not tell you whether V16 was installed in the past.** If you do not know what was on the device before, for example because you bought it used, do not flash it. There is a report that sound no longer played correctly after going back from V16 to V15 ([m-vave/fm1\_open#16][1]).

### Other notes

- This is an unofficial modification and is not affiliated with M-VAVE. Do not contact M-VAVE support about it. Use this repository's Issues instead (replies and fixes are not guaranteed)
- It may void the manufacturer's warranty. Going back to the official firmware does not necessarily restore it
- A failed update can, in the worst case, leave the device unusable. There is no warranty, and the author is not liable for any damage
- **The device no longer makes any sound.** You also can no longer select or edit sounds, or use the sequencer, the arpeggiator and similar functions. The sound works again after you go back to the official V15
- It has not been checked whether sounds and sequences saved on the device are kept. Write down anything you need first
- The settings screen can no longer be opened after flashing. If you want to change settings such as velocity, do it with the official firmware first
- If you are worried, back up everything on the device with [M-Flasher][2]. It is a third-party tool and has not been tried with this modified firmware
- If you give away or sell a modified device, tell the new owner that it is modified

## If you use v1.1.0, v2.0.0 or v2.1.0

- The version number on the device is 51 for v1.1.0, 6 for v2.0.0, 213 for v2.1.0 and 231 for v2.3.0. **231 is the newest** (there was no v2.2.0 release)
- Two things are new since v2.1.0. If you do not need the MASTER knob, you do not have to update
	- With Patty 1.3.0 or later, the MASTER knob adjusts the FM-1 screen or the cheat sheet
	- The device no longer makes any sound
- If you come from v2.0.0, also new: the LEDs can light up, the display can turn off at once, and the octave setting stored on the device no longer shifts the note numbers
- If you come from v1.1.0, the screen can also show pictures and its brightness can be switched
- The note numbers are the same
- Do not use a file you downloaded earlier or made with the patcher. Download v2.3.0
- **From v2.1.0, you can flash it directly, without going back to the official V15. From v1.1.0 or v2.0.0, flash the official V15 first**

## What you need

1. **The modified firmware**: `FM-1-macropad-v2.3.0.fwsc` from "Assets" on the [v2.3.0 release page](https://github.com/smememe/fm1-macropad-patch/releases/tag/v2.3.0). You do not need "Source code"
2. **M-UPGRADE**: from the M-VAVE Downloads page, get only the generic version for your computer (Windows / macOS). **`FM-1.fwsc` on the same page is V16. Do not download it**
3. **The official V15** (for going back): [`FM-1_015.fwsc`][3]
4. A USB cable that supports data transfer

### Check the files (recommended)

Open Terminal (PowerShell on Windows) in the folder with the files, run the command, and compare the result with the values below. **If they differ, do not flash.**

macOS:

	shasum -a 256 FM-1-macropad-v2.3.0.fwsc FM-1_015.fwsc

Windows:

	Get-FileHash FM-1-macropad-v2.3.0.fwsc, FM-1_015.fwsc -Algorithm SHA256

| File                        | SHA-256                                                            |
| --------------------------- | ------------------------------------------------------------------ |
| `FM-1-macropad-v2.3.0.fwsc` | `eae3280d06660079eb29d7c08ee8407a1da2104752d2479dc0bf0002187b1301` |
| `FM-1_015.fwsc`             | `db1642b2b6fa5c2cccb11ffd13878068bb28601678d3644049f99dc40e7edb8a` |

## Flash it

**Before you start:** the device restarts partway through and reconnects as a different USB device. Until it says the upgrade is complete, **do not unplug the cable, turn off the device, close M-UPGRADE or let the computer sleep**. If you use Windows in a virtual machine such as Parallels and are asked where to connect the device, choose Windows and allow the connection.

1. Quit Patty, your DAW and any other app that uses MIDI. **Unplug every USB MIDI device except the FM-1**
	- Other M-VAVE devices can also be offered as the one to flash
	- M-UPGRADE checks the connected MIDI devices one by one, so more devices take more time. On the author's setup, unplugging two other devices cut flashing from 1 min 43 s to 51 s
2. Connect the FM-1 over USB and start M-UPGRADE. Wait until "FM-1" and "Current firmware" appear (this can take about a minute)
3. **Check once more that "Current firmware" is `015` (the official V15) or `213` (v2.1.0 from this repository), and that the device has never run V16. If you cannot confirm both, stop here**
4. Click "Select firmware" and choose `FM-1-macropad-v2.3.0.fwsc`. "FM-1 · Version 231" appears under the file name. **If it shows anything else, do not flash.** This is **the version of the file you chose**, not the version on the device
5. Click "Start upgrade" and wait until "Upgrade complete. Verified FM-1\_231" appears (about 50 seconds on the author's setup). If nothing starts, wait a little and click again. Taking a long time does not by itself mean it failed
6. The device restarts by itself. The screen stays black and all LEDs are off. This is normal

## Check that it works

1. Close M-UPGRADE
2. Open the [input monitor][4] in Chrome or Edge and allow MIDI access if asked. The diagram lights up when you use a button, key or knob (all but the MASTER knob)
3. Close the input monitor and start [Patty](https://github.com/smememe/patty)
4. In Patty, click the screen (DISPLAY設定) in the FM-1 diagram to open 「ディスプレイ設定」 (display settings) and choose what to show. If the picture appears on the FM-1, the screen works
5. Turn the MASTER knob. If MASTER in the diagram in Patty turns the same way, you are done

If inputs arrive but no picture appears, do not flash again. Check the settings in Patty and the USB connection.

## Notes sent

| Input                    | Count | Note (channel 1) |
| ------------------------ | ----- | ---------------- |
| Buttons                  | 14    | 39–52            |
| Keys                     | 27    | 53–79            |
| Knobs, clockwise         | 7     | 87–93            |
| Knobs, counter-clockwise | 7     | 95–101           |

- Buttons and keys send note-on when pressed and note-off when released. Knobs send note-on only
- Note-on velocity follows the device's own setting (1 on the author's device)
- Treat the number of knob steps as approximate. The count can be off when you turn a knob very fast
- The MASTER knob sends no notes. It sends its position as control change 102 (value 0–127)
- For each individual number, see [NOTE\_MAP.md][5]

![Note number layout](docs/layout.svg)

## Screen

With Patty, you can choose one of these to show on the FM-1 screen. Patty's interface is in Japanese only.

- Clock
- Calendar
- A picture of your choice
- The cover art of the song that is playing

You can also show bars at the top and bottom of the screen. A bar can show:

- The name of the app you are using
- The date and time
- The title of the song that is playing

Cover art and song titles work with Spotify and Music on a Mac, and with Spotify on Windows.

The screen brightness can be set to 100, 50 or 25%.

### Notes on the screen

- It works only over USB, not over Bluetooth
- The picture disappears when the device is turned off
- When the screen is set to off in Patty, a black picture is shown at 25% brightness. While the computer sleeps and after Patty quits, the display is turned off and the backlight is lowered to 25%. In both cases the screen is not completely off, so it may glow faintly
	- There is a report that after the backlight was turned off completely, it did not come back on until the device was power-cycled. To be safe, this firmware never turns it off completely
- If Patty quits unexpectedly, the last picture may stay on the screen. Starting Patty again fixes it

## LEDs

With Patty 1.1.0 or later, the LEDs of the 14 buttons and 27 keys can light up. Choose how they light with "LEDライト" (LED lights) in Patty's settings.

| Option | How the LEDs light |
|---|---|
| OFF | They stay off (default) |
| PUSH (gray circle) | Dim, only while pressed |
| PUSH (white circle) | Bright, only while pressed |
| ON | Always dim, and bright where you press |

- They do not light up without Patty
- The harder you press a key, the brighter it lights
- If Patty quits unexpectedly, LEDs may stay on. Starting Patty again fixes it

## MASTER knob

With Patty 1.3.0 or later, turn the MASTER knob to adjust the FM-1 screen (brightness, what it shows, or the bars) or the cheat sheet (size or opacity). Choose one of these in Patty. See the [Patty README](https://github.com/smememe/patty/blob/main/README.en.md#fm-1-master-knob).

- You cannot assign any other action to the MASTER knob
- It no longer works as a volume knob

## Using an app other than Patty

The FM-1 only sends MIDI notes, so you need an app that receives them and turns them into shortcuts. The apps below can run shortcuts, but they cannot show pictures on the FM-1 screen or light its LEDs.

| App | OS | Price | Notes |
|---|---|---|---|
| [Keyboard Maestro](https://www.keyboardmaestro.com/) | macOS | Paid | MIDI note triggers |
| [BetterTouchTool](https://folivora.ai/) | macOS | Paid | MIDI note triggers |
| [MidiKey2Key](https://midikey2key.de/) | Windows | Free (donationware) | Turns MIDI input into keystrokes or launches programs |
| [Bome MIDI Translator Pro](https://www.bome.com/products/miditranslator) | Windows / macOS | Paid (trial available) | Advanced rules, logic and layers |

- See "Notes sent" above and [docs/NOTE_MAP.md](docs/NOTE_MAP.md) for the note numbers.
- The MASTER knob sends no notes, so it does not work with an app that only receives notes.
- Whether a note-on with velocity 1 triggers an action depends on the app. Set triggers to accept any velocity.

## Go back to the official firmware

1. Quit all apps that use MIDI, connect the FM-1 over USB and start M-UPGRADE
2. Click "Select firmware" and choose `FM-1_015.fwsc`. Check that it says "FM-1 · Version 015"
3. Click "Start upgrade" and wait until "Upgrade complete. Verified FM-1\_015" appears. The same precautions as in "Flash it" apply
4. After the restart, check that the official screen appears, that you can select sounds and that the device makes sound

Do not use `FM-1.fwsc` (V16) from the Downloads page.

## Troubleshooting

- **The screen stays dark**: on some devices this may happen when the brightness is lowered or when the computer wakes from sleep. Make sure no update is running, then turn the FM-1 off and on again. If it keeps happening, use 100% as your normal brightness
- **The diagram lights up but a shortcut does not work**: check what is assigned in your app and its velocity conditions
- **Turning the MASTER knob does not change anything**: check that the firmware is v2.3.0 and that Patty is 1.3.0 or later. Nothing changes if MASTER is set to OFF in Patty
- **M-UPGRADE does not find the device**: close all apps that use MIDI, reconnect the cable and restart M-UPGRADE
- **On Windows, the device is connected but does not respond**: close Patty and reconnect the FM-1. If that does not help, restart Windows
- **"A firmware that does not conform to the device was selected" appears**: choose the file again
- **"Unable to upgrade" and "Create MIDI enumerator: -304" appear at the end (macOS)**: the firmware may have been written, with only the final check failing. Do not unplug the device. Wait a little and look at "Current firmware". If it shows the version of the file you chose (`231` or `015`), the update succeeded. This happened once on the author's device
- **The update does not progress**: first, keep the device connected and wait. If M-UPGRADE reports a failure, keep the device connected, restart M-UPGRADE and flash again. The author has not tested how to recover from an interrupted update. If you are not sure what to do, take a picture of what is on the screen and post it in Issues
- **The device does not start or behaves strangely**: if it starts, flash the official V15. If that does not help, try M-Flasher (it may not fix the problem)

## What has and has not been tested

These results are from one FM-1 owned by the author (bought in August 2026). Since around autumn 2026, FM-1 units with different parts have also been on sale. Those have not been tested.

| Item | Status |
| --- | --- |
| [macOS] The MASTER knob, the screen | Tested |
| [macOS] All 55 inputs, the LEDs | Tested |
| [macOS] No sound after flashing, and sound again after going back to the official V15 | Tested |
| [macOS] The screen turns off at once when the computer sleeps | Tested (on a prototype of v2.1.0; this part is the same in v2.3.0) |
| [Windows] All 55 inputs, the screen, the LEDs, the MASTER knob (Windows 11 on ARM in Parallels) | Tested |
| [Windows] Turning off during sleep and waking up | Not tested |
| Starting up after the device is turned off and on again | Not tested on a real device \*1 |
| FM-1 units with different parts, sold since autumn 2026 | Not tested |
| [macOS] M-UPGRADE v3.11.1211: V15 → v2.3.0 and v2.3.0 → V15 | Tested |
| [macOS] M-UPGRADE v3.11.1211: v2.1.0 → v2.3.0 | Tested |
| [macOS] M-UPGRADE v3.11.1211: official V14 → V15 and official V13 → V15 | Tested |
| [Windows] Flashing v2.3.0 with M-UPGRADE | Not tested (with v2.0.0, V15 → v2.0.0 and back was tested on Windows 11 on ARM in Parallels) |
| [Windows] Flashing from an x64 PC | Not tested |
| An FM-1 with V16 | Not supported |

\*1 The power switch on the author's FM-1 can no longer be operated. It seems to have broken when the device was opened to inspect the board. The switch breaks easily, so be careful if you open yours.

## Support

Bug reports are welcome in [Issues](../../issues). This is a personal hobby project, so replies and fixes are not guaranteed.

## For developers

- Every change in v2.3.0 is listed in [docs/PATCHES.md](docs/PATCHES.md). [docs/HOW_IT_WORKS.md](docs/HOW_IT_WORKS.md) explains how it works
- `fm1patch.py` makes v1.1.0 only. It cannot make v2.0.0 or later. See [docs/FLASHING.md](docs/FLASHING.md)
- The landing page (`docs/index.html`) and the input monitor (`docs/monitor.html`) are built from `web/src/`: `python3 web/build_web.py`. The browser patcher is no longer available
- Tests need the official V15: `FM1_FWSC=/path/to/FM-1_015.fwsc python3 tests/test_patch.py` and `node tests/test_web.cjs /path/to/FM-1_015.fwsc`

## Acknowledgements

- [M-VAVE](https://github.com/m-vave/fm1_open): for publishing the FM-1 firmware and development environment. This mod is based on the firmware they released.
- [AL-255/FM-1-RE](https://github.com/AL-255/FM-1-RE): analysis of the firmware structure and the update protocol. This work builds on it.
- [kagaimiq/jl-misctools](https://github.com/kagaimiq/jl-misctools): CRC and cipher routines for JieLi firmware containers (MIT; partly bundled in `jltech/`).

## License

- The firmware provided here is a modified version of `FM-1_015.fwsc`, the V15 recovery image published by M-VAVE, and is distributed under the [Apache License 2.0](LICENSES/Apache-2.0.txt). This repository's MIT License does not apply to the firmware
- For the original source and the list of changes, see `NOTICE.txt` on the release page and [THIRD\_PARTY.md](THIRD_PARTY.md)
- Code written by the author of this repository: [MIT License](LICENSE)
- M-VAVE and FM-1 are trademarks or product names of their respective owners

[1]:	https://github.com/m-vave/fm1_open/issues/16
[2]:	https://github.com/jvitkauskas/m-flasher
[3]:	https://github.com/m-vave/fm1_open/blob/HEAD/sdk/firmware/FM-1_015.fwsc
[4]:	https://smememe.github.io/fm1-macropad-patch/monitor.html
[5]:	docs/NOTE_MAP.md
