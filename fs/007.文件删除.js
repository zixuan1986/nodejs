const fs = require("fs");

// unlink unlinkSync
fs.unlink("./hello.txt", (err) => {
	if (err) {
		console.log(err, "删除失败");
		return;
	}
	console.log("删除成功");
});

// rm rmSync
fs.rm("./hello2.txt", (err) => {
	if (err) {
		console.log(err, "删除失败");
		return;
	}
	console.log("删除成功");
});
