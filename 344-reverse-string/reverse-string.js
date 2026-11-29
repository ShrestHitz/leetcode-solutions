/**
 * @param {character[]} s
 * @return {void} Do not return anything, modify s in-place instead.
 */
var reverseString = function(s) {
    let len = s.length;
    let halflen = Math.floor(len / 2)
    /*half loop*/
    for(let i=0; i < halflen; i++){
        /*swapping s[i], s[len-1-i]*/ 
        let temp = s[i];
        s[i] = s[len-1-i];
        s[len-1-i] = temp;
    }
};