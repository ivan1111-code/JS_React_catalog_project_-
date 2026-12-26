const { init } = require("./db")
const { router } = require("./routes")

init("file.db")
router()