const fs = require("fs");

// 异步，即会后面的代码先执行，然后才会返回写入结果
fs.writeFile("./hello.txt", "hello world 1", (err) => {
	if (err) {
		console.log(err);
		return;
	}
	console.log("创建成功");
});

// 同步，会阻塞后面的代码，直到写入完成
fs.writeFileSync("./hello2.txt", "hello world 2");

// 适用于频率较低的场景