/**
 * @param {character[]} s
 * @return {void} Do not return anything, modify s in-place instead.
 */

var reverseString = function (s) {
  s.reverse();
};

// 滿足 Description 中必須 in-place（原地修改）的規則：不能回傳新的字串或陣列。
// Array.prototype.reverse(); 會直接改變原陣列本身，而不是建立新陣列。
