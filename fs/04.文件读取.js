const fs = require("fs");

// readFile 读取文件
// readFileSync 同步读取文件
// createReadStream 流式读取文件

// 异步读取
fs.readFile("./hello.txt", (err, data) => {
	if (err) {
		console.log(err, "读取失败");
		return;
	}
	console.log(data.toString(), "readFile");
});

// 同步读取

const data = fs.readFileSync("./hello.txt");
console.log(data.toString(), "readFileSync");

// 以上为整个文件一起读取，下面是流式读取
// 流式读取是将文件分成N块，一块一块的读取
const rs = fs.createReadStream("./hello.txt");
// 绑定data事件
// chunk每读取到一部分就会触发一次
// 每次读取的大小是64k 即 65536字节
rs.on("data", (chunk) => {
	console.log(chunk.toString(), "createReadStream");
});

// 可选事件，文件读取完成后会触发一次
rs.on("end", () => {
	console.log("读取完成");
});
