const fs = require('fs');
// 创建写入对象
const ws = fs.createWriteStream('./hello.txt');

ws.write('hello world 1\r\n');
ws.write('hello world 2\r\n');
ws.write('hello world 3\r\n');

// 关闭通道\r\n
ws.close();  // 文件执行完毕会自动关闭，所以可以不写，但是写了保险一些


// 适合大文件写入或频繁写入的场景