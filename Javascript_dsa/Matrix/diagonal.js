let mat = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
// console.table(mat);

const printAllElementsInOrder = () => {
    let ans = []
    for (let i = 0; i < mat.length; i++) {
        for (let j = 0; j < mat[0].length; j++) {
            ans.push(mat[i][j]);
        }
    }
    console.log(ans);
}

const printElementsDiagonally = () => {
    let ans = []
    for (let j = 0; j < mat[0].length; j++) {
        let i = 0, m = j;
        while (m > -1) {
            ans.push(mat[i][m])
            i++;
            m--;
        }
    }

    for (let i = 1; i < mat.length; i++) {
        let j = mat[0].length - 1, m = i;
        while (m < mat.length) {
            ans.push(mat[m][j]);
            m++;
            j--
        }
    }
    console.log(ans);
}

// printAllElementsInOrder();
// printElementsDiagonally();

let op = true;
let ans = []

/*The below code does not work*/

// for (let i = 0; i < mat[0].length; i++) {
//     console.log(op)
//     if (!op) {
//         let j = i, m = 0;
//         while (j > -1) {
//             ans.push(mat[m][j])
//             j--; m++;
//         }
//     } else {
//         let m = i, j = 0;
//         while (m > -1) {
//             ans.push(mat[m][j]);
//             m--;
//             j++;
//         }
//     }

//     op = !op
// }

// for (let i = 1; i < mat.length; i++) {
//     if (!op) {
//         let m = i, j = mat[0].length - 1
//         while (m < mat.length) {
//             ans.push(mat[m][j])
//             m++, j--
//         }
//     } else {
//         let m = mat[0].length - 1, j = i
//         while (j < mat[0].length) {
//             ans.push(mat[m][j]);
//             j++, m--;
//         }
//     }
//     op = !op
// }

// console.log(ans);

const arr = [[7], [8, [1, 2, [4, 5]]], [9, 8], 9]

// console.log(typeof arr)

let i = 0;

let res = []

const flattanArray = (arr) => {
    for (let i = 0; i < arr.length; i++) {
        if (typeof arr[i] === 'object') {
            // console.log('called')
            flattanArray(arr[i])
        } else {
            res.push(arr[i])
        }
    }
}
// flattanArray(arr)
// console.log(res);

const obj = {
    name: 'Rohit',
    address: {
        houseNo: 2,
        street: "",
        zipcode: "",
        area: {
            landmark: {
                tower: '',
                sign: [10, 12]
            }
        }
    },
    emails: ['abc', 'def']
}

// console.log(obj["address"]["houseNo"])
// console.log(obj["address.houseNo"])

let flattenJ = {}
const flattenObj = (obj, key = '') => {
    for (let j in obj) {
        let newKey = key ? `${key}.${j}` : j
        if (typeof obj[j] === 'object' && obj[key] !== null) {
            if (Array.isArray(obj[j])) {
                console.log("I am array", obj[j])
                obj[j].forEach((item, index) => { flattenJ[`${newKey}[${index}]`] = item })
            } else {
                flattenObj(obj[j], newKey)
            }
        } else {
            flattenJ[newKey] = obj[j];
        }
    }
}

// flattenObj(obj)
// console.log(flattenJ)

const board =
    [["8", "3", ".", ".", "7", ".", ".", ".", "."]
        , ["6", ".", ".", "1", "9", "5", ".", ".", "."]
        , [".", "9", "8", ".", ".", ".", ".", "6", "."]
        , ["8", ".", ".", ".", "6", ".", ".", ".", "3"]
        , ["4", ".", ".", "8", ".", "3", ".", ".", "1"]
        , ["7", ".", ".", ".", "2", ".", ".", ".", "6"]
        , [".", "6", ".", ".", ".", ".", "2", "8", "."]
        , [".", ".", ".", "4", "1", "9", ".", ".", "5"]
        , [".", ".", ".", ".", "8", ".", ".", "7", "9"]]

// console.table(board)

let diag = []
const getAllDionals = (mat) => {
    for (let i = 0; i < mat.length; i++) {
        for (let j = 0; j < mat[0].length; j++) {
            if (!diag[i + j]) diag[i + j] = []
            diag[i + j].push(mat[i][j])
        }
    }
}

getAllDionals(mat)
console.log(diag)