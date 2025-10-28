import fs from 'node:fs';


// fs.stat('./package.json', (err, stats) => {
//     if (err) {
//         console.log(err);
//     } else {
//         console.log(stats);
//     }
// });


// fs.writeFile('./test.txt', 'Aloha!', (err) => {
//     if (err) {
//         console.log(err);
//     } else {
//         console.log('File created successfully');
//     }
// });


// fs.appendFile('./test.txt', '\nHello Java61!', (err) => {
//     if (err) {
//         console.log(err);
//     } else {
//         console.log('File updated successfully');
//     }
// });


fs.readFile('./test.txt', 'utf-8', (err, data) => {
    if (err) {
        console.log(err);
    } else {
        console.log(data);
    }
})
