FROSTBITES — PHONE AS CONTROLLER
================================

WHAT YOU GET
- Laptop/desktop: the Christmas platform game.
- Phone: wireless touch controller (D-pad + jump + attack + boost).
- QR code shown inside the game opens the controller page on your phone.
- Fullscreen button (top-right) expands the laptop game.

REQUIREMENTS
- Node.js 18 or newer and npm installed on the laptop.
- Laptop and phone connected to the SAME Wi-Fi network.
- Keep the laptop server terminal running while playing.

START ON WINDOWS
1. Extract the ZIP.
2. Double-click start.bat (or open this folder in VS Code and run: npm install, then npm start).
3. The game opens at http://localhost:3000. If it does not, open that address yourself.
4. Allow Node.js through the computer firewall on PRIVATE networks if Windows asks.
5. Scan the QR code shown in the game with your phone camera.
6. On the phone, tap/hold the controls. The status should say CONNECTED.
7. On the laptop, click the fullscreen icon (⛶), then START GAME.

START ON macOS / LINUX
1. Open Terminal in this extracted folder.
2. Run: chmod +x start-mac-linux.sh
3. Run: ./start-mac-linux.sh
4. Open http://localhost:3000 on the laptop.
5. Scan the QR code with the phone.

MANUAL PHONE CONNECTION
If QR does not work, read the Phone controller URL printed in the terminal, e.g.
http://192.168.1.5:3000/?mode=controller
Type that exact URL in the phone browser.

TROUBLESHOOTING
- Both devices must be on the same Wi-Fi (not mobile data / guest Wi-Fi).
- Do not use VS Code Live Server for this version; use npm start / start.bat.
- If the phone cannot connect, allow Node.js through the laptop firewall and check that Wi-Fi client isolation is disabled on the router.
- Keep the terminal window open. Closing it stops the connection.
- This local setup is intended for devices on your own trusted home/classroom network. It is not an internet-accessible controller server.
