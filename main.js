const { app, BrowserWindow } = require('electron')

let win;
function createWindow() {
    win = new BrowserWindow({
        width: 800,
        height: 600,
        backgroundColor: "#000",
        // frame: false,
        webPreferences: {
            nodeIntegration: true
        },
    })
    win.loadFile("index.html")
    // win.webContents.openDevTools()
}

// app.on('before-quit', (e) => {
//     console.warn("call before quit app");
//     e.preventDefault();
// })

app.on('will-quit', (e) => {
    console.warn("Call will quit app");
    e.preventDefault()
})

app.on("browser-window-focus", () => {
    console.warn("You are on app");
})

app.on("browser-window-blur", () => {
    console.warn("you are unfocus app");
})

app.on('ready', () => {
    createWindow();
    console.warn(app.isReady());
})
