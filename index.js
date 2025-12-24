let n = 99;
while (n > 0) {
    console.log(
        `${n} bottles of beer on the wall, ${n} bottles of beer.\nTake one down and pass it around, ${--n === 0 ? 'no more' : n} bottles of beer on the wall.\n`
    );
}
console.log(`No more bottles of beer on the wall, no more bottles of beer.\nGo to the store and buy some more, 99 bottles of beer on the wall.\n`)