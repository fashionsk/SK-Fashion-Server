// ক্লায়েন্টের src/lib/categories.js এর value গুলোর সাথে মিল রাখতে হবে।
// সাব-ক্যাটাগরি এখানে ফিক্সড নয়। অ্যাডমিন প্রোডাক্ট যোগ করার সময় নিজে লেখেন, খালিও থাকতে পারে।
export const CATEGORY_VALUES = ["Saree", "Lungi", "Three Piece"];

export const isValidCategory = (category) => CATEGORY_VALUES.includes(category);
