/**
 * @param {string} s
 * @param {string} t
 * @return {character}
 */
var findTheDifference = function(s, t) {
    for(let c of t) {
        if(s.includes(c)) s = s.replace(c, '');
        else return c;
    }
};