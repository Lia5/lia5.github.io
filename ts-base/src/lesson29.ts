// 1
function wrapInArray<T>(value: T): T[] {
  return [value];
}

const numArr = wrapInArray(42); // Має мати тип number[]
const strArr = wrapInArray("hello"); // Має мати тип string[]

// 2
interface HasLength {
  length: number;
}

function getLength<T extends HasLength>(arg: T): number {
  return arg.length;
}

getLength([1, 2, 3]); // Працює
getLength("TypeScript"); // Працює
// getLength(123); // Помилка компіляції: у number немає length

// 3
function first<T>(coll: Array<T>): T | null {
  return coll[0] ?? null;
}

first([]); // null
first([3, 2]); // 3
first(["code-basics", "hexlet"]); // code-basics

// 4
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = { id: 1, name: "Олена" };
getProperty(user, "name"); // Працює, повертає 'Олена'
// getProperty(user, "age"); // Помилка компіляції: 'age' не існує в user
