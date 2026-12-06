# Spell Buddy

An accessible GTK3 spelling helper for people who find spelling hard. Works on Xfce, GNOME, MATE and other GTK desktops (X11 or Wayland), and with the **Orca** screen reader.

- **Fixes mistakes as you type.** When you finish a word, a confident fix is made and spoken ("Fixed recieve to receive, r, e, c, e, i, v, e"). Control+Z undoes it.
- **Flags words it is unsure about**: F7 lists suggestions, F8 jumps to the next one.
- **Teaches spelling.** Words you get wrong go to *My Words*. The *Practise* tab says a word, you type it, and it tells you exactly which letter was wrong. Three right answers in a row means you have learned the word.
- **Accessible**: speech through Speech Dispatcher or eSpeak NG, a screen-reader mode that avoids talking over Orca, a shortcut for every control, large text and high contrast.

## Run
```sh
./spell-buddy                 # uses nix-shell automatically on NixOS
python3 spell_buddy.py --self-test
```
On Debian/Ubuntu: `sudo apt install python3-gi gir1.2-gtk-3.0 python3-enchant hunspell-en-us speech-dispatcher`.
Copy `spell-buddy.desktop` to `~/.local/share/applications/` to add it to your menu.

Press **F1** in the app for all the keys.

## License

This project is licensed under the GNU Affero General Public License v3.0 (AGPL-3.0). See the LICENSE file.

## Voices

The desktop app can speak with any English voice in Speech Dispatcher (such as OpenEVV and RHVoice) or
with classic eSpeak. Choose one in the "Voice for all my apps" list. Your choice works in all the apps.

## Android

The Android app is in `mobile/`. Build it with `cd mobile/android && nix-shell sdk.nix --run ./build.sh`.
Keep `mobile/android/release.keystore` and its password file safe. They are not in git, and updates must be signed with the same key.
