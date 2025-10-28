import fs from 'fs'

fs.readFile('./train.csv', 'utf8', (err, data) => {
    if (err) {
        console.error(err)
    } else {
        const arr = data.split('\n');
        arr.shift()


        let totalFare = 0
        let totalPassengers = 0

        let fareByClass = {
            1: {total: 0, count: 0},
            2: {total: 0, count: 0},
            3: {total: 0, count: 0}
        }

        let survived = 0
        let notSurvived = 0

        let stats = {
            men: {survived: 0, notSurvived: 0},
            women: {survived: 0, notSurvived: 0},
            children: {survived: 0, notSurvived: 0}
        }
        for (let i = 0; i < arr.length; i++) {
            const cells = arr[i].match(/(".*?"|[^",]+)(?=\s*,|\s*$)/g);
            if (!cells) continue;
            const survivedStatus = +cells[1];
            const ticketClass = +cells[2];
            const sex = cells[5];
            const age = parseFloat(cells[6]);
            const fare = parseFloat(cells[9]);

            if (!isNaN(fare)) {
                totalFare += fare;
                totalPassengers++;
                if (fareByClass[ticketClass]) {
                    fareByClass[ticketClass].total += fare;
                    fareByClass[ticketClass].count++;
                }
            }
            if (survived === 1) {
                survived++
            } else {
                notSurvived++
            }
            const ages = age < 18 ? 'children' : sex === 'male' ? 'men' : 'women';
            if (stats[ages]) {
                if (survived === 1) {
                    stats[ages].survived++;
                } else {
                    stats[ages].notSurvived++;
                }
            }

            console.log(`Total fare: ${totalFare}`);
            console.log(`Total passengers: ${totalPassengers}`);
            console.log(`Average by class:`)
            console.log(`1 class: ${(fareByClass[1].total / fareByClass[1].count).toFixed(2)}`);
            console.log(`2 class: ${(fareByClass[2].total / fareByClass[2].count).toFixed(2)}`);
            console.log(`3 class: ${(fareByClass[3].total / fareByClass[3].count).toFixed(2)}`);

            console.log(`Survived: ${survived}`);
            console.log(` Not: ${notSurvived}`);

            console.log(`men:`, stats.men);
            console.log(`women:`, stats.women);
            console.log(`children:`, stats.children)

        }
    }
})