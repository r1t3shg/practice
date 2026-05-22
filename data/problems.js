// 20 Kotlin coding problems with hidden test cases.
// Difficulty mix tuned for a learner who already nailed the basics (90/100 on MCQ):
// mostly Medium with a solid set of Hard problems.

// Reusable Kotlin helpers appended after the user's code, before the test driver.
// (No Kotlin string-template ${} syntax here, to avoid JS template-literal escape pain.)
export const TEST_HELPERS = `
fun <T> check(name: String, actual: T, expected: T): Boolean {
    val ok = actual == expected
    if (ok) {
        println("PASS  " + name)
    } else {
        println("FAIL  " + name + "  ->  got " + actual + ", expected " + expected)
    }
    return ok
}
fun summary(results: List<Boolean>) {
    val passed = results.count { it }
    val total = results.size
    println("")
    println("================================")
    println(passed.toString() + " / " + total.toString() + " tests passed")
    if (passed == total) println("All tests passed!")
    println("================================")
}
`.trim();

export const problems = [
  {
    id: 1,
    title: "FizzBuzz",
    difficulty: "Medium",
    topic: "Control Flow",
    description:
      "Given an integer `n`, return a list of strings for the numbers 1..n where:\n" +
      "- Multiples of 3 become \"Fizz\"\n" +
      "- Multiples of 5 become \"Buzz\"\n" +
      "- Multiples of both 3 and 5 become \"FizzBuzz\"\n" +
      "- Other numbers become their decimal string (e.g. 4 → \"4\")",
    examples: [
      { call: "fizzBuzz(5)", returns: '["1", "2", "Fizz", "4", "Buzz"]' },
      { call: "fizzBuzz(15).last()", returns: '"FizzBuzz"' },
    ],
    starterCode:
`fun fizzBuzz(n: Int): List<String> {
    // your code here
    return emptyList()
}`,
    testCode:
`    val results = mutableListOf<Boolean>()
    results.add(check("fizzBuzz(5)", fizzBuzz(5), listOf("1","2","Fizz","4","Buzz")))
    results.add(check("fizzBuzz(1)", fizzBuzz(1), listOf("1")))
    results.add(check("fizzBuzz(15) size", fizzBuzz(15).size, 15))
    results.add(check("fizzBuzz(15) last 3", fizzBuzz(15).takeLast(3), listOf("13","14","FizzBuzz")))
    results.add(check("fizzBuzz(30) #15", fizzBuzz(30)[14], "FizzBuzz"))
    summary(results)`,
  },

  {
    id: 2,
    title: "Reverse a String",
    difficulty: "Medium",
    topic: "Strings",
    description:
      "Return the reverse of the given string. Try to write it yourself with a loop — don't use the built-in `.reversed()`.",
    examples: [
      { call: 'reverse("hello")', returns: '"olleh"' },
      { call: 'reverse("Kotlin")', returns: '"niltoK"' },
    ],
    starterCode:
`fun reverse(s: String): String {
    // your code here
    return ""
}`,
    testCode:
`    val results = mutableListOf<Boolean>()
    results.add(check("reverse(\\"hello\\")", reverse("hello"), "olleh"))
    results.add(check("reverse(\\"Kotlin\\")", reverse("Kotlin"), "niltoK"))
    results.add(check("reverse(\\"\\")", reverse(""), ""))
    results.add(check("reverse(\\"a\\")", reverse("a"), "a"))
    results.add(check("reverse(\\"ab\\")", reverse("ab"), "ba"))
    summary(results)`,
  },

  {
    id: 3,
    title: "Palindrome Check",
    difficulty: "Medium",
    topic: "Strings",
    description:
      "Return `true` if `s` is a palindrome, ignoring case and any non-letter/digit characters; otherwise `false`. An empty string is considered a palindrome.",
    examples: [
      { call: 'isPalindrome("racecar")', returns: "true" },
      { call: 'isPalindrome("A man a plan a canal Panama")', returns: "true" },
      { call: 'isPalindrome("hello")', returns: "false" },
    ],
    starterCode:
`fun isPalindrome(s: String): Boolean {
    // your code here
    return false
}`,
    testCode:
`    val results = mutableListOf<Boolean>()
    results.add(check("racecar", isPalindrome("racecar"), true))
    results.add(check("hello", isPalindrome("hello"), false))
    results.add(check("A man a plan a canal Panama", isPalindrome("A man a plan a canal Panama"), true))
    results.add(check("empty", isPalindrome(""), true))
    results.add(check("single", isPalindrome("z"), true))
    results.add(check("12321", isPalindrome("12321"), true))
    results.add(check("No lemon, no melon", isPalindrome("No lemon, no melon"), true))
    summary(results)`,
  },

  {
    id: 4,
    title: "Count Vowels",
    difficulty: "Medium",
    topic: "Strings",
    description:
      "Count the number of vowels (`a, e, i, o, u`) in `s`, case-insensitive.",
    examples: [
      { call: 'countVowels("hello")', returns: "2" },
      { call: 'countVowels("AEIOU")', returns: "5" },
    ],
    starterCode:
`fun countVowels(s: String): Int {
    // your code here
    return 0
}`,
    testCode:
`    val results = mutableListOf<Boolean>()
    results.add(check("hello", countVowels("hello"), 2))
    results.add(check("AEIOU", countVowels("AEIOU"), 5))
    results.add(check("xyz", countVowels("xyz"), 0))
    results.add(check("empty", countVowels(""), 0))
    results.add(check("Programming", countVowels("Programming"), 3))
    summary(results)`,
  },

  {
    id: 5,
    title: "Sum of Digits",
    difficulty: "Medium",
    topic: "Loops",
    description:
      "Given a non-negative integer `n`, return the sum of its decimal digits.",
    examples: [
      { call: "sumOfDigits(123)", returns: "6" },
      { call: "sumOfDigits(9999)", returns: "36" },
    ],
    starterCode:
`fun sumOfDigits(n: Int): Int {
    // your code here
    return 0
}`,
    testCode:
`    val results = mutableListOf<Boolean>()
    results.add(check("0", sumOfDigits(0), 0))
    results.add(check("5", sumOfDigits(5), 5))
    results.add(check("123", sumOfDigits(123), 6))
    results.add(check("9999", sumOfDigits(9999), 36))
    results.add(check("1000000", sumOfDigits(1000000), 1))
    summary(results)`,
  },

  {
    id: 6,
    title: "Fibonacci",
    difficulty: "Medium",
    topic: "Loops",
    description:
      "Return the n-th Fibonacci number where fib(0) = 0, fib(1) = 1, and fib(n) = fib(n-1) + fib(n-2). For n up to 60, the answer fits in a `Long`.",
    examples: [
      { call: "fib(0)", returns: "0" },
      { call: "fib(10)", returns: "55" },
    ],
    starterCode:
`fun fib(n: Int): Long {
    // your code here
    return 0L
}`,
    testCode:
`    val results = mutableListOf<Boolean>()
    results.add(check("fib(0)", fib(0), 0L))
    results.add(check("fib(1)", fib(1), 1L))
    results.add(check("fib(2)", fib(2), 1L))
    results.add(check("fib(10)", fib(10), 55L))
    results.add(check("fib(30)", fib(30), 832040L))
    results.add(check("fib(50)", fib(50), 12586269025L))
    summary(results)`,
  },

  {
    id: 7,
    title: "Greatest Common Divisor",
    difficulty: "Medium",
    topic: "Loops",
    description:
      "Return the greatest common divisor (GCD) of two positive integers `a` and `b`. Try Euclid's algorithm: while b != 0, replace (a, b) with (b, a % b).",
    examples: [
      { call: "gcd(12, 8)", returns: "4" },
      { call: "gcd(7, 5)", returns: "1" },
    ],
    starterCode:
`fun gcd(a: Int, b: Int): Int {
    // your code here
    return 1
}`,
    testCode:
`    val results = mutableListOf<Boolean>()
    results.add(check("gcd(12, 8)", gcd(12, 8), 4))
    results.add(check("gcd(7, 5)", gcd(7, 5), 1))
    results.add(check("gcd(100, 75)", gcd(100, 75), 25))
    results.add(check("gcd(17, 17)", gcd(17, 17), 17))
    results.add(check("gcd(81, 27)", gcd(81, 27), 27))
    summary(results)`,
  },

  {
    id: 8,
    title: "Is Prime",
    difficulty: "Medium",
    topic: "Loops",
    description:
      "Return `true` if `n` is a prime number (greater than 1 and divisible only by 1 and itself), otherwise `false`.",
    examples: [
      { call: "isPrime(7)", returns: "true" },
      { call: "isPrime(1)", returns: "false" },
    ],
    starterCode:
`fun isPrime(n: Int): Boolean {
    // your code here
    return false
}`,
    testCode:
`    val results = mutableListOf<Boolean>()
    results.add(check("0", isPrime(0), false))
    results.add(check("1", isPrime(1), false))
    results.add(check("2", isPrime(2), true))
    results.add(check("3", isPrime(3), true))
    results.add(check("4", isPrime(4), false))
    results.add(check("17", isPrime(17), true))
    results.add(check("25", isPrime(25), false))
    results.add(check("97", isPrime(97), true))
    results.add(check("100", isPrime(100), false))
    summary(results)`,
  },

  {
    id: 9,
    title: "Find Maximum in a List",
    difficulty: "Medium",
    topic: "Collections",
    description:
      "Return the largest integer in a non-empty list `xs`. Don't just use `xs.max()` — write the loop yourself.",
    examples: [
      { call: "findMax(listOf(1, 3, 2))", returns: "3" },
      { call: "findMax(listOf(-5, -3, -7))", returns: "-3" },
    ],
    starterCode:
`fun findMax(xs: List<Int>): Int {
    // your code here
    return 0
}`,
    testCode:
`    val results = mutableListOf<Boolean>()
    results.add(check("[1,3,2]", findMax(listOf(1, 3, 2)), 3))
    results.add(check("[-5,-3,-7]", findMax(listOf(-5, -3, -7)), -3))
    results.add(check("single", findMax(listOf(42)), 42))
    results.add(check("all equal", findMax(listOf(7, 7, 7)), 7))
    results.add(check("ascending", findMax(listOf(1, 2, 3, 4, 5)), 5))
    summary(results)`,
  },

  {
    id: 10,
    title: "Unique Elements (Preserve Order)",
    difficulty: "Medium-Hard",
    topic: "Collections",
    description:
      "Return a new list containing the elements of `xs` with duplicates removed, preserving the order of first occurrence.",
    examples: [
      { call: "unique(listOf(1, 2, 1, 3, 2))", returns: "[1, 2, 3]" },
      { call: "unique(listOf(5, 5, 5))", returns: "[5]" },
    ],
    starterCode:
`fun unique(xs: List<Int>): List<Int> {
    // your code here
    return emptyList()
}`,
    testCode:
`    val results = mutableListOf<Boolean>()
    results.add(check("[1,2,1,3,2]", unique(listOf(1, 2, 1, 3, 2)), listOf(1, 2, 3)))
    results.add(check("[5,5,5]", unique(listOf(5, 5, 5)), listOf(5)))
    results.add(check("empty", unique(emptyList()), emptyList<Int>()))
    results.add(check("already unique", unique(listOf(1, 2, 3)), listOf(1, 2, 3)))
    results.add(check("reverse with dupes", unique(listOf(3, 1, 2, 3, 1)), listOf(3, 1, 2)))
    summary(results)`,
  },

  {
    id: 11,
    title: "Anagram Check",
    difficulty: "Medium-Hard",
    topic: "Strings",
    description:
      "Return `true` if strings `a` and `b` are anagrams of each other (same letters, same counts). Ignore case and spaces. Two empty strings count as anagrams.",
    examples: [
      { call: 'isAnagram("listen", "silent")', returns: "true" },
      { call: 'isAnagram("Dormitory", "dirty room")', returns: "true" },
      { call: 'isAnagram("hello", "world")', returns: "false" },
    ],
    starterCode:
`fun isAnagram(a: String, b: String): Boolean {
    // your code here
    return false
}`,
    testCode:
`    val results = mutableListOf<Boolean>()
    results.add(check("listen/silent", isAnagram("listen", "silent"), true))
    results.add(check("Dormitory/dirty room", isAnagram("Dormitory", "dirty room"), true))
    results.add(check("hello/world", isAnagram("hello", "world"), false))
    results.add(check("empty", isAnagram("", ""), true))
    results.add(check("a/b", isAnagram("a", "b"), false))
    results.add(check("aabb/abab", isAnagram("aabb", "abab"), true))
    results.add(check("different lengths", isAnagram("abc", "abcd"), false))
    summary(results)`,
  },

  {
    id: 12,
    title: "Word Frequency",
    difficulty: "Medium-Hard",
    topic: "Collections",
    description:
      "Given a string `s`, return a `Map<String, Int>` from each lowercase word to its number of occurrences. Words are separated by any whitespace. An empty/blank string returns an empty map.",
    examples: [
      { call: 'wordFrequency("a b a")', returns: '{"a"=2, "b"=1}' },
      { call: 'wordFrequency("Hello hello WORLD")', returns: '{"hello"=2, "world"=1}' },
    ],
    starterCode:
`fun wordFrequency(s: String): Map<String, Int> {
    // your code here
    return emptyMap()
}`,
    testCode:
`    val results = mutableListOf<Boolean>()
    results.add(check("a b a", wordFrequency("a b a"), mapOf("a" to 2, "b" to 1)))
    results.add(check("Hello hello WORLD", wordFrequency("Hello hello WORLD"), mapOf("hello" to 2, "world" to 1)))
    results.add(check("empty", wordFrequency(""), emptyMap<String, Int>()))
    results.add(check("one two three", wordFrequency("one two three"), mapOf("one" to 1, "two" to 1, "three" to 1)))
    results.add(check("multi spaces", wordFrequency("hi   hi"), mapOf("hi" to 2)))
    summary(results)`,
  },

  {
    id: 13,
    title: "Most Common Word",
    difficulty: "Hard",
    topic: "Collections",
    description:
      "Return the most frequent word in `s` (case-insensitive). Words are separated by whitespace. If multiple words tie, return any of them. For an empty/blank string, return an empty string.",
    examples: [
      { call: 'mostCommonWord("the cat sat on the mat the")', returns: '"the"' },
      { call: 'mostCommonWord("solo")', returns: '"solo"' },
    ],
    starterCode:
`fun mostCommonWord(s: String): String {
    // your code here
    return ""
}`,
    testCode:
`    val results = mutableListOf<Boolean>()
    results.add(check("the cat...", mostCommonWord("the cat sat on the mat the"), "the"))
    results.add(check("solo", mostCommonWord("solo"), "solo"))
    results.add(check("empty", mostCommonWord(""), ""))
    results.add(check("blank", mostCommonWord("   "), ""))
    results.add(check("case insensitive", mostCommonWord("Hi hi HI bye"), "hi"))
    summary(results)`,
  },

  {
    id: 14,
    title: "Two Sum",
    difficulty: "Hard",
    topic: "Collections",
    description:
      "Given a list `xs` of integers and a target sum, return the indices `[i, j]` (with i < j) of the two numbers in `xs` that add up to `target`. Assume exactly one valid pair exists.",
    examples: [
      { call: "twoSum(listOf(2, 7, 11, 15), 9)", returns: "[0, 1]" },
      { call: "twoSum(listOf(3, 2, 4), 6)", returns: "[1, 2]" },
    ],
    starterCode:
`fun twoSum(xs: List<Int>, target: Int): List<Int> {
    // your code here
    return emptyList()
}`,
    testCode:
`    val results = mutableListOf<Boolean>()
    results.add(check("[2,7,11,15], 9", twoSum(listOf(2, 7, 11, 15), 9), listOf(0, 1)))
    results.add(check("[3,2,4], 6", twoSum(listOf(3, 2, 4), 6), listOf(1, 2)))
    results.add(check("[3,3], 6", twoSum(listOf(3, 3), 6), listOf(0, 1)))
    results.add(check("with negatives", twoSum(listOf(-3, 4, 3, 90), 0), listOf(0, 2)))
    summary(results)`,
  },

  {
    id: 15,
    title: "Group Words by Length",
    difficulty: "Medium-Hard",
    topic: "Collections",
    description:
      "Given a list of words, return a `Map<Int, List<String>>` mapping each length to the words of that length, preserving original order.",
    examples: [
      {
        call: 'groupByLength(listOf("a", "bb", "cc", "ddd"))',
        returns: '{1=["a"], 2=["bb", "cc"], 3=["ddd"]}',
      },
    ],
    starterCode:
`fun groupByLength(words: List<String>): Map<Int, List<String>> {
    // your code here
    return emptyMap()
}`,
    testCode:
`    val results = mutableListOf<Boolean>()
    results.add(check("a,bb,cc,ddd", groupByLength(listOf("a","bb","cc","ddd")), mapOf(1 to listOf("a"), 2 to listOf("bb","cc"), 3 to listOf("ddd"))))
    results.add(check("empty", groupByLength(emptyList()), emptyMap<Int, List<String>>()))
    results.add(check("hi", groupByLength(listOf("hi")), mapOf(2 to listOf("hi"))))
    results.add(check("mixed", groupByLength(listOf("if","or","and","but","then")), mapOf(2 to listOf("if","or"), 3 to listOf("and","but"), 4 to listOf("then"))))
    summary(results)`,
  },

  {
    id: 16,
    title: "Caesar Cipher",
    difficulty: "Hard",
    topic: "Strings",
    description:
      "Shift every letter in `s` forward in the alphabet by `k` positions. Preserve letter case; leave non-letters unchanged. `k` can be 0 or larger than 26 — handle wrap-around with modulo.",
    examples: [
      { call: 'caesar("abc", 1)', returns: '"bcd"' },
      { call: 'caesar("xyz", 3)', returns: '"abc"' },
      { call: 'caesar("Hello, World!", 13)', returns: '"Uryyb, Jbeyq!"' },
    ],
    starterCode:
`fun caesar(s: String, k: Int): String {
    // your code here
    return ""
}`,
    testCode:
`    val results = mutableListOf<Boolean>()
    results.add(check("abc, 1", caesar("abc", 1), "bcd"))
    results.add(check("xyz, 3", caesar("xyz", 3), "abc"))
    results.add(check("Hello, World!, 13", caesar("Hello, World!", 13), "Uryyb, Jbeyq!"))
    results.add(check("empty", caesar("", 5), ""))
    results.add(check("k=0", caesar("Kotlin", 0), "Kotlin"))
    results.add(check("k=26", caesar("Kotlin", 26), "Kotlin"))
    results.add(check("k=27", caesar("abc", 27), "bcd"))
    summary(results)`,
  },

  {
    id: 17,
    title: "Run-Length Encoding",
    difficulty: "Hard",
    topic: "Strings",
    description:
      "Compress a string by replacing each run of identical consecutive characters with the character followed by the run length. For example, \"aaabb\" becomes \"a3b2\". Even single characters get a count of 1.",
    examples: [
      { call: 'encode("aaabb")', returns: '"a3b2"' },
      { call: 'encode("abc")', returns: '"a1b1c1"' },
    ],
    starterCode:
`fun encode(s: String): String {
    // your code here
    return ""
}`,
    testCode:
`    val results = mutableListOf<Boolean>()
    results.add(check("aaabb", encode("aaabb"), "a3b2"))
    results.add(check("abc", encode("abc"), "a1b1c1"))
    results.add(check("empty", encode(""), ""))
    results.add(check("aaaa", encode("aaaa"), "a4"))
    results.add(check("aabbcc", encode("aabbcc"), "a2b2c2"))
    results.add(check("aabba", encode("aabba"), "a2b2a1"))
    summary(results)`,
  },

  {
    id: 18,
    title: "Balanced Brackets",
    difficulty: "Hard",
    topic: "Strings",
    description:
      "Return `true` if every opening bracket in `s` has a matching closing bracket of the same kind and they are nested correctly. Brackets to check: `()`, `[]`, `{}`. Other characters can appear and should be ignored. An empty string is balanced.",
    examples: [
      { call: 'isBalanced("([{}])")', returns: "true" },
      { call: 'isBalanced("(]")', returns: "false" },
    ],
    starterCode:
`fun isBalanced(s: String): Boolean {
    // your code here
    return false
}`,
    testCode:
`    val results = mutableListOf<Boolean>()
    results.add(check("()", isBalanced("()"), true))
    results.add(check("([{}])", isBalanced("([{}])"), true))
    results.add(check("(]", isBalanced("(]"), false))
    results.add(check("(()", isBalanced("(()"), false))
    results.add(check("empty", isBalanced(""), true))
    results.add(check("nested mixed", isBalanced("({[]})"), true))
    results.add(check("with text", isBalanced("if (x) { y[0] }"), true))
    results.add(check("wrong order", isBalanced("([)]"), false))
    summary(results)`,
  },

  {
    id: 19,
    title: "Roman to Integer",
    difficulty: "Hard",
    topic: "Strings",
    description:
      "Convert a valid Roman numeral string to its integer value.\n" +
      "Symbols: I=1, V=5, X=10, L=50, C=100, D=500, M=1000.\n" +
      "When a smaller value precedes a larger one, subtract it (e.g. IV = 4, IX = 9, XL = 40).",
    examples: [
      { call: 'romanToInt("III")', returns: "3" },
      { call: 'romanToInt("LVIII")', returns: "58" },
      { call: 'romanToInt("MCMXCIV")', returns: "1994" },
    ],
    starterCode:
`fun romanToInt(s: String): Int {
    // your code here
    return 0
}`,
    testCode:
`    val results = mutableListOf<Boolean>()
    results.add(check("III", romanToInt("III"), 3))
    results.add(check("IV", romanToInt("IV"), 4))
    results.add(check("IX", romanToInt("IX"), 9))
    results.add(check("LVIII", romanToInt("LVIII"), 58))
    results.add(check("MCMXCIV", romanToInt("MCMXCIV"), 1994))
    results.add(check("XL", romanToInt("XL"), 40))
    results.add(check("MMXXVI", romanToInt("MMXXVI"), 2026))
    summary(results)`,
  },

  {
    id: 20,
    title: "First Non-Repeating Character",
    difficulty: "Medium-Hard",
    topic: "Strings",
    description:
      "Return the first character in `s` that appears exactly once. If no such character exists (or `s` is empty), return `null`.",
    examples: [
      { call: 'firstUnique("leetcode")', returns: "'l'" },
      { call: 'firstUnique("loveleetcode")', returns: "'v'" },
      { call: 'firstUnique("aabb")', returns: "null" },
    ],
    starterCode:
`fun firstUnique(s: String): Char? {
    // your code here
    return null
}`,
    testCode:
`    val results = mutableListOf<Boolean>()
    results.add(check("leetcode", firstUnique("leetcode"), 'l' as Char?))
    results.add(check("loveleetcode", firstUnique("loveleetcode"), 'v' as Char?))
    results.add(check("aabb", firstUnique("aabb"), null as Char?))
    results.add(check("empty", firstUnique(""), null as Char?))
    results.add(check("single", firstUnique("z"), 'z' as Char?))
    results.add(check("swiss", firstUnique("swiss"), 'w' as Char?))
    summary(results)`,
  },
];

// Topic list for the breakdown / filter views.
export const TOPICS = [
  "Control Flow",
  "Strings",
  "Loops",
  "Collections",
];
