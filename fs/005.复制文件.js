const fs = require("fs");

const process = require("process"); // 进程对象

// 方式1 readFile
let data = fs.readFileSync("./hello.txt");
fs.writeFileSync("./hello2.txt", data);

console.log(process.memoryUsage(), "readFile process"); // rss 整个占用内存大小 （单位：字节）

// 方式2 createReadStream
// 占用资源更少
let rs = fs.createReadStream("./hello.txt");
let ws = fs.createWriteStream("./hello3.txt");
// 读一点写一点（可删）
rs.on("data", (chunk) => {
	ws.write(chunk);
});

rs.on("end", () => {
	console.log(process.memoryUsage(), "createReadStream process");
});

// 快速复制，pipe是管道的意思，将读到的内容直接输出到文件中
rs.pipe(ws);
