# Flashing v1.1.0 (older version)

**For v2.0.0, follow the [README](../README.md) ([日本語](../README.ja.md)). This page is only for v1.1.0**, the older version
that leaves the display off. The button names below are those of an older M-UPGRADE. In newer versions they are
"Select firmware" and "Start upgrade".

## Before you flash

- **Only flash a unit that runs the official V15 and has never run V16** (released 2026-10-21). **Do not flash a unit
  that has ever run V16, even if it was put back to V15.** There is a report that V15 no longer played correctly after
  going back from V16 ([m-vave/fm1_open#16](https://github.com/m-vave/fm1_open/issues/16)).
- The current version does not show whether V16 was installed before. If you do not know what the unit has run, for
  example because you bought it used, do not flash.
- This is an unofficial modification. Do not contact M-VAVE support about the patched firmware.
- Flashing modified firmware may void your warranty. Flashing the official firmware back does not
  necessarily restore it.
- Consider making a full backup of the unit first with [M-Flasher](https://github.com/jvitkauskas/m-flasher), a community tool.
  The author has not tried it with this patched firmware.
- Keep the USB cable connected and do not let the computer sleep during the update.
- It has not been checked what happens to patches or sequences saved on the unit. Write down anything
  you need first.
- After patching, the unit's settings screen can no longer be reached. Change settings such as velocity
  with the official firmware before flashing.
- Only M-UPGRADE for macOS and for Windows (Windows 11 on ARM in Parallels) has been tried.
- If you give away or sell a patched unit, tell the new owner it is modified.
- Following the laws of your country or region, and the manufacturer's terms, is your responsibility.

## 1. Get the official firmware

The easiest way is to download the patched `FM-1-macropad.fwsc` from the
[v1.1.0 release](https://github.com/smememe/fm1-macropad-patch/releases/tag/v1.1.0) and skip to step 3.
It is the same file that step 2 produces. To make it yourself instead:

Download [`FM-1_015.fwsc`](https://github.com/m-vave/fm1_open/blob/HEAD/sdk/firmware/FM-1_015.fwsc) (V15) from M-VAVE's GitHub. Keep the file name as it is.
Do not use the `FM-1.fwsc` on the Downloads page of the official website: it is now V16 and will not work.
The patcher accepts only the file with this SHA-256:

```
db1642b2b6fa5c2cccb11ffd13878068bb28601678d3644049f99dc40e7edb8a
```

The patcher refuses any other file, including V16.

## 2. Apply the patch

Either open the [browser patcher](https://smememe.github.io/fm1-macropad-patch/) and choose `FM-1_015.fwsc`,
or run `python3 fm1patch.py FM-1_015.fwsc` (`py` instead of `python3` on Windows).
Both produce `FM-1-macropad.fwsc` with this SHA-256:

```
4192103baeef0b4601a60e0ec55cd517371ec9834ce2e6b2964647e22aa98641
```

## 3. Flash with M-UPGRADE

Use M-UPGRADE, the official updater (the generic version on the M-VAVE Downloads page, Windows or macOS).

1. Unplug every USB MIDI device except the FM-1, start M-UPGRADE and connect the FM-1 over USB. The unit should be
   shown as FM-1. **Do not continue unless it runs V15 and has never run V16.**
2. Click "Select Firmware" and choose `FM-1-macropad.fwsc`. It should show "Firmware version:51" ("Version 051" in newer
   versions). This is the version of the file you chose, not of the unit. If it shows anything else, do not flash.
3. Click "Update Firmware" and wait until it reports completion (about 20–60 seconds).
   During the update the unit restarts in update mode and reconnects as a different USB device, then
   restarts again with the new firmware.

### Windows in a virtual machine (Parallels, etc.)

Because the unit reconnects as a different USB device during the update, the virtual machine software may
ask where to connect it. Choose Windows. If it then asks for permission to connect, allow it.
(Tested with Parallels Desktop and Windows 11 on ARM. No SmartScreen warning appeared for M-UPGRADE.)

## 4. Check

- All LEDs are off and the display shows nothing. The backlight is not changed, so the screen glows faintly.
- The unit still makes sound when you use it. Turn the MASTER knob (volume) down.
- Assign a shortcut to one key in your shortcut app and press the key.
- To see every note, use the [input monitor](https://smememe.github.io/fm1-macropad-patch/monitor.html)
  (Chrome / Edge; the control lights up on the diagram) or a MIDI monitor app (e.g. [MIDI Monitor](https://www.snoize.com/midimonitor/) on macOS,
  [MIDI-OX](http://www.midiox.com/) on Windows) and compare with [NOTE_MAP.md](NOTE_MAP.md).

## 5. Revert

Flash the official V15 ([`FM-1_015.fwsc`](https://github.com/m-vave/fm1_open/blob/HEAD/sdk/firmware/FM-1_015.fwsc)) with M-UPGRADE, the same way as above. This has been tested on macOS.

Do not use `FM-1.fwsc` from the Downloads page to revert: it is V16. Once V16 has been installed, V15 and the
patched firmware may not work correctly again.

## If something goes wrong

- **M-UPGRADE does not find the unit**: reconnect the cable, restart M-UPGRADE, and close any other app
  that may be using the unit's MIDI port.
- **"A firmware that does not conform to the device was selected"**: no file is selected, or it is not an
  FM-1 file. Select `FM-1-macropad.fwsc` again.
- **The update stopped halfway**: keep the cable connected, power-cycle the unit and try flashing again with
  M-UPGRADE. The author has not experienced an interrupted update.
- **The unit misbehaves or does not start**: if it starts, flash the official V15 with M-UPGRADE. This firmware
  is not for units that have ever run V16, but if you already flashed one that was on V16, flash the official V16
  instead. If that does not help, try [M-Flasher](https://github.com/jvitkauskas/m-flasher),
  a community recovery app for Windows, macOS and Linux. It is not made by the author of this patch,
  and recovery is not guaranteed.
