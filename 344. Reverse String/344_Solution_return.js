/**
 * @param {character[]} s
 * @return {void} Do not return anything, modify s in-place instead.
 */

var reverseString = function (s) {
  return s.reverse();
};

// 不滿足 Description 中必須 in-place（原地修改）的規則：不能回傳新的字串或陣列。
// 雖然提交通過，但「通過 ≠ 完全正確」。
