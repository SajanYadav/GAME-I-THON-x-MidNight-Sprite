# GAME-I-THON-x-MidNight-Sprite
# ❄️ FROSTBITES — Santa's Snow Run (Christmas Edition)

A festive 2D HTML5 Canvas platformer with a **live Phone-as-Controller (Two Screens)** mode. Play on your laptop/desktop while using your smartphone (or a second browser tab) as a wireless gamepad over local Wi-Fi.

---

## ✨ Features

- **Classic Side-Scrolling Platformer:** Run and jump through *World 01: Snowy Village* with parallax snowy mountains, cottages, falling snow, and particle effects.
- **Phone-as-Controller Mode:** Scan the in-game QR code to turn any smartphone on the same Wi-Fi into a responsive touch gamepad powered by WebSockets (`ws`).
- **Two-Tab Browser Sync:** Also supports instant tab-to-tab linking via the browser `BroadcastChannel` API.
- **Arcade Gameplay:** Collect all **18 golden coins** (+10 pts), grab hidden **Christmas gifts** (+50 pts), and stomp or blast **frosty monsters** (+20 pts) with snowballs before the 90-second timer runs out.
- **Extras:** Fullscreen arcade mode, pause/resume, live coin-collection progress bar, and automatic best-score saving (`localStorage`).

---

## 🎮 Controls

| Action | Keyboard | Phone Controller |
| :--- | :--- | :--- |
| **Move Left / Right** | `←` `→` or `A` `D` | D-Pad (`◀` `▶`) |
| **Jump** | `Space` / `↑` / `W` | `A` (Jump) / `▲` |
| **Snowball Attack** | `X` | `X` (Snowball) |
| **Speed Boost** | `Shift` | `B` (Boost) |
| **Start / Restart** | `Enter` | — |
| **Pause / Resume** | `P` | — |

---

## 🛠️ Tech Stack

- **Frontend:** HTML5 Canvas, CSS3, Vanilla JavaScript (`index.html`, `style.css`, `sajan.js`)
- **Backend / Sync:** Node.js, `ws` (WebSockets), `qrcode` (QR generation), `BroadcastChannel` API

---

## 🚀 How to Run Locally

### Requirements
- **Node.js 18+** and `npm`
- Laptop and phone connected to the **same Wi-Fi network**

### Option 1: macOS / Linux
```bash
chmod +x start-mac-linux.sh
./start-mac-linux.sh
