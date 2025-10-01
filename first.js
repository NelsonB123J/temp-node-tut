// console.log(__dirname);
// console.log(__filename);

// setInterval(()=> console.log(__dirname), 1000)

// const os = require('os')
// console.log(os.userInfo());
// console.log(os.uptime());
// console.log(os.totalmem());
// console.log(os.freemem());
// console.log(os.homedir());
// console.log(os.type());
// console.log(os.version());
// console.log(os.platform());
// console.log(os.release());

const path = require('path')
// console.log(path.basename(__filename))

// console.log(path.resolve(__dirname, 'modules', 'exe.js'))
file_path = path.resolve(__dirname, 'modules', 'exe.js')

const readWrite = require('fs')
// console.log(readWrite.readFileSync(file_path, 'utf8'))
file_info = readWrite.readFileSync(file_path, 'utf8')

// readWrite.writeFileSync('new.js', file_info, {flag: 'a'});

// readWrite.readFile(file_path,'utf8',(err,data) => {
//     if (err) {
//         console.log(err)
//         return
//     }
//     console.log(data)
// })
readWrite.writeFile('new.js',file_info,{flag: 'a'}, (err, data) => {
    if (err) {
        console.log(err)
        return
    }
    console.log(data);
    
})