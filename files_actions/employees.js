import fs from 'node:fs';
import {differenceInYears} from "date-fns";


// Total salary
// Total employees
// Average salary
// Average age
fs.readFile('./employees.csv', 'utf-8', (err, data) => {
    if (err) {
        console.log(err);
    } else {
        const arr = data.split('\n');
        arr.shift();
        let salary = 0;
        let age = 0;
        for (let i = 0; i < arr.length; i++) {
            const cells = arr[i].split(',');
            salary += +cells[2];
            age += differenceInYears(new Date(), new Date(cells[3]));
        }
        console.log(`Total salary: ${salary}`);
        console.log(`Total employees: ${arr.length}`);
        console.log(`Average salary: ${salary / arr.length}`);
        console.log(`Average age: ${age / arr.length}`);
    }
})
