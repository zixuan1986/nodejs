const fs = require("fs");
// stat  statSync

fs.stat("./hello.txt", (err, stats) => {
	if (err) {
		console.log(err, "查看失败");
		return;
	}
	console.log(stats);
	// size 文件大小
	// atime 最近访问时间
	// mtime 最近修改时间
	// ctime 最近状态改变时间
	// birthtime 创建时间
	console.log(stats.isFile(), "是否是文件");
	console.log(stats.isDirectory(), "是否是文件夹");
});

// 相对路径
// 文件执行的路径是当前文件所在的目录，即在a运行的话是a所在的目录创建，在b运行的话是b所在的目录创建
// __dirname 所在文件的所在目录的绝对路径
console.log(__dirname);
// __filename 当前文件的绝对路径
console.log(__filename);

fs.writeFile(__dirname + "/hello.txt", "hello world", (err) => {
	if (err) {
		console.log(err, "写入失败");
		return;
	}
	console.log("写入成功");
});
