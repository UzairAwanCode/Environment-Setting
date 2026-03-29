# To install we write two commands.

npm init
npm install electron --save-dev

# To start app we write this in pkg.json

"start": "electron ."

# To open dev tool we write this command in createWindow function

win.webContents.openDevTools()

# Electron Js Process

in main.js we write electron code and in Render Process we write html,js,css code
main process run in background and we only see render process

# Browser window property

it's the window which opens when we write npm start
. frame: this is the top part of window where we see close,minimize opts(frame:false)
. backgroundColor: we can change the bg color of the window(backgroundColor:"#000")
. alwaysOnTop: All the other windows will open behind ower file(alwaysOnTop:true)
. title: we can set the title which shows on top(title: "Awesome app")
. resizeable: if we set this false the window size will we fixed we will only minimize(resizeable: false)

we write all the above properties in this new BrowserWindow function

# Auto reload main process

install nodemon(npm i nodemon)
add a new script in scripts block in pkg.json("watch": "nodemon --exec npx electron .")we can write anything instead if watch.
"scripts": {
"start": "npx electron .",
"watch": "nodemon --exec npx electron ."
},

yaah sirf tb hi reload ho ga jb main.js mh changing ho gi
agar wsy reload krna hy to ctrl+r use krna hy

# Important App life cycle event

'ready':
'before-quit':
'will-quit':
"browser-window-focus":
"browser-window-blur":

# Frame less App

In window we get some by default like we see options on top of the screen etc. to customize these we use diff commands

1. in const win = new BrowserWindow we write: frame: false
2. now to drag this we write in body tag: user-select: none; -webkit-app-region: drag
3. and to customize drage we write the property within that tag:-webkit-app-region: no-drag

# Window State

# Web content

# Global Shortcut

# Dialog Box

# Tray

# Menu and menuItem: see first

# Webframe

# Context Menu
