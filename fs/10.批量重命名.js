const fs = require("fs");

const files = fs.readdirSync("./");
files.forEach((file) => {
	// 先把文件名拆分
	const str = file.split(".");
	let [num, name, type] = str;

	// 判断是否需要修改
	if (Number(num) < 10 && Number(num) >= 0) {
		num = "0" + num;
	}
    // 字符串的查找替换
	// if (num.length >= 2 && num.startsWith("00")) {
	// 	num = num.slice(2);
	// }

	// 重新拼接
	const newName = [num, name, type].join(".");
	if (type === "js") {
		// fs.rename(file, newName, (err) => {
		// 	if (err) {
		// 		console.log(err, "重命名失败");
		// 		return;
		// 	}
		// 	console.log("重命名成功");
		// });
        // 或者直接这样写
        fs.renameSync(file, newName);
	}
});
