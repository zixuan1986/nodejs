const fs = require("fs");

fs.appendFile("./hello.txt", "hello world 1", (err) => {
	if (err) {
		console.log(err);
		return;
	}
	console.log("追加成功");
});

// 同步
fs.appendFileSync("./hello.txt", "\r\nhello world 2");

// 其它写入方法
fs.writeFile("./hello.txt", "hello world 3", { flag: "a" }, (err) => {
	if (err) {
		console.log(err);
		return;
	}
	console.log("追加成功");
});
