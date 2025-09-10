// 创建 mkdir mkdirSync
// 读取 readdir readdirSync
// 删除 rmdir rmdirSync

const fs = require("fs");
// 创建文件夹
fs.mkdir("./test", (err) => {
	if (err) {
		console.log(err, "创建失败");
		return;
	}
	console.log("创建文件夹");
});

// 递归创建文件夹 创建a，a下面创建b，b下面创建c
fs.mkdir("./test-a/test-b/test-c", { recursive: true }, (err) => {
	if (err) {
		console.log(err, "创建失败");
		return;
	}
	console.log("递归创建文件夹");
});

// 读取文件夹
fs.readdir("./", (err, files) => {
	if (err) {
		console.log(err, "读取失败");
		return;
	}
	console.log(files);
});

// 删除文件夹
fs.rmdir("./test", { recursive: true }, (err) => {
	if (err) {
		console.log(err, "删除失败");
		return;
	}
	console.log("删除文件夹");
});

// 递归删除文件夹 ，实际上是删除目标文件夹所有的文件含子文件夹
// recursive: true 以后可能会弃用
fs.rmdir("./test-a", { recursive: true }, (err) => {
	if (err) {
		console.log(err, "删除失败");
		return;
	}
	console.log("删除目标文件夹下所有文件");
});

// 建议使用
fs.rm("./test-a", { recursive: true }, (err) => {
	if (err) {
		console.log(err, "删除失败");
		return;
	}
	console.log("删除目标文件夹下所有文件");
});
