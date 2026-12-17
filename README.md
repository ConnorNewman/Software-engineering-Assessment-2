You Shall Not Pass - password manager app

How to run:
1. In VS Code open this folder then open a terminal
2. Type npm install
3. Type npm run dist
4. It will create a folder named release. Either run You Shall Not Pass Setup 0.1.0.exe or the executable from win-unpacked folder.
5. The setup will create a temporary installation which will disappear after the app is closed.

What it does:
- Login page 
- After login you see a list of passwords
- You can search, add, edit and delete passwords
- Passwords are hidden until you click Show
- You can copy a password
- Settings page
- Changes only stay until you refresh the page

Notes:
The original application was a React web app. To meet the requirements of a desktop application (and to make it easy to distribute as a single .exe), Electron was added. 
Electron allows a web application (HTML, CSS, JavaScript) to run as a native desktop program with its own window, menu, and installer, without needing a browser.
