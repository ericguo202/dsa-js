function areThereDuplicates(...args) {
  const s = new Set(args);
  return s.size !== args.length;
}

console.log(areThereDuplicates("a", "b", "c", "a"));
console.log(areThereDuplicates("a", "b", "c", 1));
