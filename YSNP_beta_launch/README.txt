You Shall Not Pass - simple password manager prototype

How to run the web version:
1. Open terminal in this folder
2. Type npm install
3. Type npm run dev
4. Open the link it shows

How to run as desktop app (Electron):
1. npm install
2. npm run electron-dev   (for testing with live reload)
   or
   npm run dist          (to build the .exe)

What it does:
- Login page with wizard picture
- After login you see a list of passwords
- You can search, add, edit and delete passwords
- Passwords are hidden until you click Show
- You can copy a password
- There is a settings page
- On mobile the menu is a button that opens a side menu
- Changes only stay until you refresh the page

Notes:
This is a prototype. There is no real security yet.
The three example passwords use user@ as the username.

Electron was added so the app can be packaged as a standalone .exe.
