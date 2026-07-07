// fs: file system
// import the file syste
const fs = require('fs');

// reading the contents from a file
// fs.readFile('data.txt', 'utf-8' ,(err, data) => {
//     if (err) {
//         console.log('Error reading the file.', err);
//         return;
//     }

//     console.log(data);
// });

// // writing data to the file
// fs.writeFile("data.txt", "hello developer!", (err) => {
//     if (err) {
//         console.log('Error writing data to the file.', err);
//         return;
//     }

//     // if there are no errors
//     // print a success message stating that the data has been written
//     console.log(`Data written to the file.`);
// });

// // appending data to the file
// fs.appendFile("data.txt", "\n\thello developer!", (err) => {
//     if (err) {
//         console.log('Error writing data to the file.', err);
//         return;
//     }

//     // if there are no errors
//     // print a success message stating that the data has been written
//     console.log(`Data written to the file.`);
// });

// to delete a file
fs.unlink("data.txt", (err) => {
    if (err) {
        console.log(`Error in deleting the file`, err);
        return;
    }

    // if there is no error
    console.log('The file deleted successfully!');
});