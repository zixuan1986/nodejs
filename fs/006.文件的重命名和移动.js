const fs = require("fs");

// rename renameSync
// 改名
fs.rename("./hello.txt", "./hello1.txt", (err) => {
	if (err) {
		console.log(err, "重命名失败");
		return;
	}
	console.log("重命名成功");
});

// 移动 实际上为 剪切
fs.rename("./hello.txt", "../hello2.txt", (err) => {
	if (err) {
		console.log(err, "移动失败");
		return;
	}
	console.log("移动成功");
});
