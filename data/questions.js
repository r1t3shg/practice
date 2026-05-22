// 100 beginner-level Kotlin multiple-choice questions
// Topics (in order of difficulty):
//   Basics (1-15), Data Types (16-30), Operators (31-40),
//   Strings (41-50), Control Flow (51-65), Functions (66-78),
//   Null Safety (79-88), Collections (89-100)

export const questions = [
  // ---------- Basics (1-15) ----------
  {
    id: 1,
    topic: "Basics",
    question: "Which keyword declares a read-only (immutable) variable in Kotlin?",
    options: ["var", "val", "let", "const"],
    correctIndex: 1,
    explanation: "`val` declares a read-only variable that cannot be reassigned after initialization."
  },
  {
    id: 2,
    topic: "Basics",
    question: "Which keyword declares a mutable variable in Kotlin?",
    options: ["val", "var", "mut", "let"],
    correctIndex: 1,
    explanation: "`var` declares a mutable variable whose value can be reassigned."
  },
  {
    id: 3,
    topic: "Basics",
    question: "What is the correct way to declare an integer variable named age with value 25?",
    options: [
      "int age = 25",
      "val age: Int = 25",
      "age: Int = 25",
      "let age = 25"
    ],
    correctIndex: 1,
    explanation: "Kotlin variables are declared with `val` or `var`, optionally followed by a type annotation."
  },
  {
    id: 4,
    topic: "Basics",
    question: "Which symbol starts a single-line comment in Kotlin?",
    options: ["#", "//", "--", "/*"],
    correctIndex: 1,
    explanation: "Single-line comments in Kotlin start with `//`, just like in Java or C."
  },
  {
    id: 5,
    topic: "Basics",
    question: "What is the entry point of a Kotlin program?",
    options: ["start()", "begin()", "main()", "run()"],
    correctIndex: 2,
    explanation: "Every Kotlin program starts running from the `main()` function."
  },
  {
    id: 6,
    topic: "Basics",
    question: "Which function prints text followed by a new line?",
    options: ["print()", "println()", "echo()", "write()"],
    correctIndex: 1,
    explanation: "`println()` prints its argument and then moves to a new line."
  },
  {
    id: 7,
    topic: "Basics",
    question: "What is the difference between print() and println()?",
    options: [
      "They are identical",
      "println() adds a newline at the end, print() does not",
      "print() adds a newline, println() does not",
      "println() prints to the error stream"
    ],
    correctIndex: 1,
    explanation: "`println()` adds a newline after the output; `print()` does not."
  },
  {
    id: 8,
    topic: "Basics",
    question: "Are semicolons required at the end of statements in Kotlin?",
    options: ["Yes, always", "No, they are optional", "Only inside functions", "Only at top level"],
    correctIndex: 1,
    explanation: "Semicolons are optional in Kotlin; most code is written without them."
  },
  {
    id: 9,
    topic: "Basics",
    question: "What happens if you try to reassign a `val` variable?",
    options: [
      "It works fine",
      "Compile-time error",
      "Runtime error",
      "The value silently changes"
    ],
    correctIndex: 1,
    explanation: "`val` is read-only — reassigning it produces a compile-time error."
  },
  {
    id: 10,
    topic: "Basics",
    question: "Which is a valid Kotlin variable declaration?",
    options: [
      'var name = "Anna"',
      'variable name = "Anna"',
      'string name = "Anna"',
      'name := "Anna"'
    ],
    correctIndex: 0,
    explanation: '`var name = "Anna"` declares a mutable variable; the type `String` is inferred.'
  },
  {
    id: 11,
    topic: "Basics",
    question: "What is type inference?",
    options: [
      "Manually setting the type",
      "The compiler figures out the type from the assigned value",
      "Converting one type to another",
      "Using a generic type"
    ],
    correctIndex: 1,
    explanation: "Type inference lets the Kotlin compiler determine a variable's type from its initial value."
  },
  {
    id: 12,
    topic: "Basics",
    question: "What is the file extension for a Kotlin source file?",
    options: [".kot", ".kt", ".kn", ".kotl"],
    correctIndex: 1,
    explanation: "Kotlin source files use the `.kt` extension."
  },
  {
    id: 13,
    topic: "Basics",
    question: "Which delimiters denote a multi-line comment in Kotlin?",
    options: ["// ... //", "<!-- ... -->", "/* ... */", "## ... ##"],
    correctIndex: 2,
    explanation: "Multi-line comments are wrapped in `/* ... */`."
  },
  {
    id: 14,
    topic: "Basics",
    question: 'What does this code print?  `println("Hello")`',
    options: ["Hello", '"Hello"', "println(Hello)", "Nothing"],
    correctIndex: 0,
    explanation: '`println("Hello")` prints the text `Hello` followed by a newline.'
  },
  {
    id: 15,
    topic: "Basics",
    question: "Which is a valid signature for the main function?",
    options: [
      "fun main(args: Array<String>)",
      "void main()",
      "function main()",
      "def main():"
    ],
    correctIndex: 0,
    explanation: "Both `fun main()` and `fun main(args: Array<String>)` are valid main function signatures."
  },

  // ---------- Data Types (16-30) ----------
  {
    id: 16,
    topic: "Data Types",
    question: "Which type represents a 32-bit signed integer in Kotlin?",
    options: ["Long", "Int", "Short", "Byte"],
    correctIndex: 1,
    explanation: "`Int` is a 32-bit signed integer in Kotlin."
  },
  {
    id: 17,
    topic: "Data Types",
    question: "Which suffix declares a Long literal?",
    options: ["l", "L", "lng", "Lo"],
    correctIndex: 1,
    explanation: "An uppercase `L` marks a Long literal, e.g. `123L`."
  },
  {
    id: 18,
    topic: "Data Types",
    question: "Which type has higher precision: Float or Double?",
    options: ["Float", "Double", "They are equal", "It depends"],
    correctIndex: 1,
    explanation: "`Double` is 64 bits while `Float` is 32 bits, so `Double` is more precise."
  },
  {
    id: 19,
    topic: "Data Types",
    question: "Which suffix marks a Float literal?",
    options: ["F or f", "D", "FL", "fl"],
    correctIndex: 0,
    explanation: "Float literals end with `F` or `f`, e.g. `3.14f`."
  },
  {
    id: 20,
    topic: "Data Types",
    question: "What are the two possible values of a Boolean?",
    options: ["0 and 1", "true and false", "yes and no", "on and off"],
    correctIndex: 1,
    explanation: "A Boolean is either `true` or `false`."
  },
  {
    id: 21,
    topic: "Data Types",
    question: "Which characters wrap a Char literal?",
    options: ['Double quotes "..."', "Single quotes '...'", "Backticks `...`", "Angle brackets <...>"],
    correctIndex: 1,
    explanation: "A `Char` is written with single quotes, e.g. `'A'`."
  },
  {
    id: 22,
    topic: "Data Types",
    question: "Which characters wrap a String literal?",
    options: ["Single quotes '...'", 'Double quotes "..."', "Backticks `...`", "Slashes /.../"],
    correctIndex: 1,
    explanation: 'Strings use double quotes, e.g. `"Hello"`.'
  },
  {
    id: 23,
    topic: "Data Types",
    question: "What type is inferred for `val x = 10`?",
    options: ["Long", "Int", "Double", "String"],
    correctIndex: 1,
    explanation: "Integer literals without a suffix default to `Int`."
  },
  {
    id: 24,
    topic: "Data Types",
    question: "Which function converts a String to an Int?",
    options: [".toInt()", ".asInt()", ".intValue()", ".parse()"],
    correctIndex: 0,
    explanation: '`"42".toInt()` converts the string "42" to the Int 42.'
  },
  {
    id: 25,
    topic: "Data Types",
    question: "Which function converts a number to a String?",
    options: [".asString()", ".toString()", ".stringify()", ".toStr()"],
    correctIndex: 1,
    explanation: "Calling `.toString()` on any value returns its String representation."
  },
  {
    id: 26,
    topic: "Data Types",
    question: "How do you convert an Int to a Double in Kotlin?",
    options: [
      "Implicitly — no conversion needed",
      ".toDouble()",
      "(Double) x",
      "Double(x)"
    ],
    correctIndex: 1,
    explanation: "Kotlin requires explicit conversion: `intValue.toDouble()`."
  },
  {
    id: 27,
    topic: "Data Types",
    question: "What type is inferred for `val pi = 3.14`?",
    options: ["Float", "Double", "Int", "BigDecimal"],
    correctIndex: 1,
    explanation: "Decimal literals default to `Double` in Kotlin."
  },
  {
    id: 28,
    topic: "Data Types",
    question: "How do you get the integer Unicode code of a Char?",
    options: [".code", ".toAscii()", ".intValue()", ".ord()"],
    correctIndex: 0,
    explanation: "`'A'.code` returns the Char's integer Unicode code."
  },
  {
    id: 29,
    topic: "Data Types",
    question: 'What happens if you call `"abc".toInt()`?',
    options: [
      "Returns 0",
      "Returns null",
      "Throws a NumberFormatException",
      "Returns -1"
    ],
    correctIndex: 2,
    explanation: "`toInt()` throws `NumberFormatException` for invalid input. Use `toIntOrNull()` to get null instead."
  },
  {
    id: 30,
    topic: "Data Types",
    question: "Which is the correct syntax to explicitly type a variable?",
    options: [
      "val x = Int 5",
      "val x: Int = 5",
      "val Int x = 5",
      "val x :: Int = 5"
    ],
    correctIndex: 1,
    explanation: "Type annotation comes after the name: `val x: Int = 5`."
  },

  // ---------- Operators (31-40) ----------
  {
    id: 31,
    topic: "Operators",
    question: "What is the result of `7 + 3`?",
    options: ["10", "73", "4", "21"],
    correctIndex: 0,
    explanation: "The `+` operator adds two numbers; 7 + 3 = 10."
  },
  {
    id: 32,
    topic: "Operators",
    question: "What does the `%` operator return?",
    options: ["Percentage", "Quotient", "Remainder", "Power"],
    correctIndex: 2,
    explanation: "`%` is the modulo operator — it returns the remainder of integer division."
  },
  {
    id: 33,
    topic: "Operators",
    question: "Which operator checks equality of two values in Kotlin?",
    options: ["=", "==", "===", "equals"],
    correctIndex: 1,
    explanation: "`==` checks structural equality. `===` checks referential equality."
  },
  {
    id: 34,
    topic: "Operators",
    question: "What does `!=` mean?",
    options: ["Equals", "Not equal", "Less than", "Negation"],
    correctIndex: 1,
    explanation: "`!=` is the not-equal operator."
  },
  {
    id: 35,
    topic: "Operators",
    question: "Which operator is logical AND?",
    options: ["&", "&&", "and", "AND"],
    correctIndex: 1,
    explanation: "`&&` is short-circuit logical AND."
  },
  {
    id: 36,
    topic: "Operators",
    question: "Which operator is logical OR?",
    options: ["|", "||", "or", "OR"],
    correctIndex: 1,
    explanation: "`||` is short-circuit logical OR."
  },
  {
    id: 37,
    topic: "Operators",
    question: "What does `!true` evaluate to?",
    options: ["true", "false", "null", "Error"],
    correctIndex: 1,
    explanation: "`!` is logical NOT — it flips `true` into `false`."
  },
  {
    id: 38,
    topic: "Operators",
    question: "What is `x += 3` shorthand for?",
    options: ["x = x + 3", "x = 3", "x == 3", "x = x * 3"],
    correctIndex: 0,
    explanation: "`x += 3` is shorthand for `x = x + 3`."
  },
  {
    id: 39,
    topic: "Operators",
    question: "What does `1..5` represent?",
    options: [
      "A list [1, 5]",
      "The numbers 1 through 5, inclusive",
      "A division",
      "An error"
    ],
    correctIndex: 1,
    explanation: "`..` creates an inclusive range. `1..5` includes 1, 2, 3, 4, 5."
  },
  {
    id: 40,
    topic: "Operators",
    question: "How do you check if a number `n` is in the range 1 to 10?",
    options: [
      "n in 1..10",
      "n between 1 and 10",
      "1 < n < 10",
      "n.range(1, 10)"
    ],
    correctIndex: 0,
    explanation: "The `in` operator checks range membership: `n in 1..10`."
  },

  // ---------- Strings (41-50) ----------
  {
    id: 41,
    topic: "Strings",
    question: "How do you insert a variable `name` into a string?",
    options: [
      '"Hello name"',
      '"Hello $name"',
      '"Hello %name%"',
      '"Hello " + $name'
    ],
    correctIndex: 1,
    explanation: 'Use `$variable` inside a string template: `"Hello $name"`.'
  },
  {
    id: 42,
    topic: "Strings",
    question: "How do you embed an expression in a string template?",
    options: ["${expression}", "$(expression)", "$<expression>", "{{expression}}"],
    correctIndex: 0,
    explanation: 'Wrap expressions with `${ ... }`, e.g. `"Sum: ${a + b}"`.'
  },
  {
    id: 43,
    topic: "Strings",
    question: "Which operator concatenates two strings?",
    options: ["&", "+", ".", ","],
    correctIndex: 1,
    explanation: 'Use `+` to concatenate strings: `"Hi " + name`.'
  },
  {
    id: 44,
    topic: "Strings",
    question: "How do you get the length of a string `s`?",
    options: ["s.size", "s.length", "s.length()", "len(s)"],
    correctIndex: 1,
    explanation: "Strings expose a `length` property — use `s.length` (no parentheses)."
  },
  {
    id: 45,
    topic: "Strings",
    question: 'What does `"hello".uppercase()` return?',
    options: ['"hello"', '"HELLO"', '"Hello"', "Error"],
    correctIndex: 1,
    explanation: "`uppercase()` returns a new string with all characters in upper case."
  },
  {
    id: 46,
    topic: "Strings",
    question: 'What does `"WORLD".lowercase()` return?',
    options: ['"WORLD"', '"world"', '"World"', "null"],
    correctIndex: 1,
    explanation: "`lowercase()` returns a new string with all characters in lower case."
  },
  {
    id: 47,
    topic: "Strings",
    question: 'What does `"Kotlin".substring(0, 3)` return?',
    options: ['"Kot"', '"Kotl"', '"otl"', '"Kotlin"'],
    correctIndex: 0,
    explanation: "`substring(0, 3)` returns characters at indices 0, 1, 2 — that's `Kot`."
  },
  {
    id: 48,
    topic: "Strings",
    question: "How do you write a raw multi-line string in Kotlin?",
    options: [
      'Triple double quotes """..."""',
      "Single quotes '...'",
      "Backticks `...`",
      "<<EOF ... EOF"
    ],
    correctIndex: 0,
    explanation: "Raw strings use triple double quotes and preserve characters and line breaks as-is."
  },
  {
    id: 49,
    topic: "Strings",
    question: "Which operator compares two strings for equal content?",
    options: ["===", "==", ".equalTo()", ".same()"],
    correctIndex: 1,
    explanation: "`==` compares structural equality (content) of strings in Kotlin."
  },
  {
    id: 50,
    topic: "Strings",
    question: "How do you get the first character of string `s`?",
    options: ["s.first() or s[0]", "s.head", "s.char(0)", "s.get0()"],
    correctIndex: 0,
    explanation: "Strings support indexing: `s[0]` returns the first character; `s.first()` also works."
  },

  // ---------- Control Flow (51-65) ----------
  {
    id: 51,
    topic: "Control Flow",
    question: "What is the correct syntax for an if/else in Kotlin?",
    options: [
      "if (x > 0) { ... } else { ... }",
      "if x > 0 then ... else ...",
      "if [x > 0]: ... else: ...",
      "if x > 0 { ... } else { ... }"
    ],
    correctIndex: 0,
    explanation: "Kotlin's if/else uses parentheses around the condition and braces for the body."
  },
  {
    id: 52,
    topic: "Control Flow",
    question: "Can `if` be used as an expression that returns a value?",
    options: ["Yes", "No", "Only inside functions", "Only with else"],
    correctIndex: 0,
    explanation: "In Kotlin, `if` is an expression: `val max = if (a > b) a else b`."
  },
  {
    id: 53,
    topic: "Control Flow",
    question: "Which keyword replaces `switch` in Kotlin?",
    options: ["switch", "case", "when", "match"],
    correctIndex: 2,
    explanation: "Kotlin uses `when` instead of `switch`; it is more powerful and flexible."
  },
  {
    id: 54,
    topic: "Control Flow",
    question: "How do you match multiple values in one `when` branch?",
    options: [
      "Separate them with commas: `1, 2, 3 -> ...`",
      "Use OR: `1 || 2 || 3 -> ...`",
      "Use a list: `[1, 2, 3] -> ...`",
      "You cannot"
    ],
    correctIndex: 0,
    explanation: "Comma-separate the values in a `when` branch: `1, 2, 3 -> ...`."
  },
  {
    id: 55,
    topic: "Control Flow",
    question: "Can `when` be used as an expression?",
    options: [
      "Yes",
      "No",
      "Only with an `else` branch when its value is used",
      "Only with strings"
    ],
    correctIndex: 0,
    explanation: "`when` is an expression; it needs `else` (or exhaustive branches) when its value is used."
  },
  {
    id: 56,
    topic: "Control Flow",
    question: "How do you iterate from 1 to 5 inclusive in a for loop?",
    options: [
      "for i in 1 to 5",
      "for (i in 1..5)",
      "for (i = 1; i <= 5; i++)",
      "foreach i in 1..5"
    ],
    correctIndex: 1,
    explanation: "Kotlin's for loop iterates over a range: `for (i in 1..5) { ... }`."
  },
  {
    id: 57,
    topic: "Control Flow",
    question: "How do you iterate over a list `items`?",
    options: [
      "for (item in items)",
      "for each item in items",
      "items.each { it -> ... }",
      "for (i = 0; i < items.size; i++)"
    ],
    correctIndex: 0,
    explanation: "Use `for (item in items)` to iterate over any collection."
  },
  {
    id: 58,
    topic: "Control Flow",
    question: "What is the correct syntax of a while loop?",
    options: [
      "while x < 10 { ... }",
      "while (x < 10) { ... }",
      "while [x < 10] do ...",
      "loop while x < 10:"
    ],
    correctIndex: 1,
    explanation: "While loops require parentheses around the condition: `while (condition) { ... }`."
  },
  {
    id: 59,
    topic: "Control Flow",
    question: "What is the difference between `while` and `do-while`?",
    options: [
      "No difference",
      "`do-while` always runs its body at least once",
      "`while` runs forever",
      "`do-while` is deprecated"
    ],
    correctIndex: 1,
    explanation: "`do-while` checks the condition after the body runs, so the body always executes at least once."
  },
  {
    id: 60,
    topic: "Control Flow",
    question: "What does `break` do inside a loop?",
    options: [
      "Pauses the loop",
      "Exits the loop immediately",
      "Skips the current iteration",
      "Restarts the loop"
    ],
    correctIndex: 1,
    explanation: "`break` exits the enclosing loop immediately."
  },
  {
    id: 61,
    topic: "Control Flow",
    question: "What does `continue` do inside a loop?",
    options: [
      "Exits the loop",
      "Skips the rest of the current iteration and moves on",
      "Pauses the loop",
      "Restarts the program"
    ],
    correctIndex: 1,
    explanation: "`continue` skips the rest of the current iteration and goes to the next one."
  },
  {
    id: 62,
    topic: "Control Flow",
    question: "How do you iterate from 10 down to 1?",
    options: [
      "for (i in 10..1)",
      "for (i in 10 downTo 1)",
      "for (i in 1..10 reverse)",
      "for (i = 10; i >= 1; i--)"
    ],
    correctIndex: 1,
    explanation: "Use `downTo`: `for (i in 10 downTo 1) { ... }`."
  },
  {
    id: 63,
    topic: "Control Flow",
    question: "How do you iterate from 1 to 10 in steps of 2?",
    options: [
      "for (i in 1..10 step 2)",
      "for (i in 1..10:2)",
      "for (i = 1; i <= 10; i += 2)",
      "for (i in 1..10).step(2)"
    ],
    correctIndex: 0,
    explanation: "Use the `step` keyword: `for (i in 1..10 step 2)`."
  },
  {
    id: 64,
    topic: "Control Flow",
    question: "What does the `else` branch do in a `when` expression?",
    options: [
      "Runs first",
      "Runs if no other branch matches",
      "Runs always",
      "Causes an error"
    ],
    correctIndex: 1,
    explanation: "`else` is the default branch — it runs when no other branch matches."
  },
  {
    id: 65,
    topic: "Control Flow",
    question:
      'What does this print? `val n = 4; if (n % 2 == 0) println("even") else println("odd")`',
    options: ["even", "odd", "Nothing", "Error"],
    correctIndex: 0,
    explanation: "4 is divisible by 2, so the condition is true and `even` is printed."
  },

  // ---------- Functions (66-78) ----------
  {
    id: 66,
    topic: "Functions",
    question: "Which keyword declares a function in Kotlin?",
    options: ["function", "def", "fun", "func"],
    correctIndex: 2,
    explanation: "Functions are declared with the `fun` keyword."
  },
  {
    id: 67,
    topic: "Functions",
    question: "How do you declare a function with one Int parameter named `n`?",
    options: [
      "fun greet(Int n)",
      "fun greet(n: Int)",
      "fun greet(n as Int)",
      "fun greet n: Int"
    ],
    correctIndex: 1,
    explanation: "Parameter type follows the name with a colon: `fun greet(n: Int)`."
  },
  {
    id: 68,
    topic: "Functions",
    question: "How do you declare a function that returns an Int?",
    options: [
      "fun add(a: Int, b: Int): Int { return a + b }",
      "fun add(a: Int, b: Int) Int { return a + b }",
      "Int fun add(a: Int, b: Int) { return a + b }",
      "fun Int add(a: Int, b: Int) { return a + b }"
    ],
    correctIndex: 0,
    explanation: "The return type comes after the parameter list, separated by a colon."
  },
  {
    id: 69,
    topic: "Functions",
    question: "What does a function return if no return type is specified?",
    options: ["null", "Void", "Unit", "Any"],
    correctIndex: 2,
    explanation: "Functions without an explicit return type return `Unit` (similar to `void`)."
  },
  {
    id: 70,
    topic: "Functions",
    question: "What is the single-expression form of `fun square(x: Int): Int { return x * x }`?",
    options: [
      "fun square(x: Int) = x * x",
      "fun square(x: Int) { x * x }",
      "fun square(x: Int) -> x * x",
      "fun square(x: Int) => x * x"
    ],
    correctIndex: 0,
    explanation: "Single-expression functions use `=` instead of a body block, e.g. `fun square(x: Int) = x * x`."
  },
  {
    id: 71,
    topic: "Functions",
    question: "How do you give a function parameter a default value?",
    options: [
      'fun greet(name: String default "Friend")',
      'fun greet(name: String = "Friend")',
      'fun greet(name: String? = "Friend")',
      'fun greet(name: String: "Friend")'
    ],
    correctIndex: 1,
    explanation: 'Default values use `=` in the parameter list: `fun greet(name: String = "Friend")`.'
  },
  {
    id: 72,
    topic: "Functions",
    question: "What is a named argument?",
    options: [
      "A function with a name",
      "Passing an argument by the parameter's name at the call site",
      "A parameter that has a default name",
      "A reserved keyword"
    ],
    correctIndex: 1,
    explanation: 'Named arguments let you specify the parameter name at the call site, e.g. `greet(name = "Anna")`.'
  },
  {
    id: 73,
    topic: "Functions",
    question: "Which Kotlin type is equivalent to Java's `void`?",
    options: ["Null", "Nothing", "Unit", "Empty"],
    correctIndex: 2,
    explanation: "`Unit` represents a function that returns no meaningful value — similar to `void`."
  },
  {
    id: 74,
    topic: "Functions",
    question: 'How do you call `fun greet(name: String)` with the argument "Anna"?',
    options: ['greet("Anna")', 'greet["Anna"]', 'greet -> "Anna"', 'call greet "Anna"'],
    correctIndex: 0,
    explanation: 'Call functions with parentheses around the arguments: `greet("Anna")`.'
  },
  {
    id: 75,
    topic: "Functions",
    question: "Which signature correctly accepts two Int parameters?",
    options: [
      "fun add(a, b: Int)",
      "fun add(a: Int, b: Int)",
      "fun add(a: Int b: Int)",
      "fun add[a: Int, b: Int]"
    ],
    correctIndex: 1,
    explanation: "Parameters are comma-separated, each declared with `name: Type`."
  },
  {
    id: 76,
    topic: "Functions",
    question: "What return type does the compiler infer for `fun double(x: Int) = x * 2`?",
    options: ["Unit", "Int", "Double", "String"],
    correctIndex: 1,
    explanation: "`x * 2` is `Int * Int`, so the inferred return type is `Int`."
  },
  {
    id: 77,
    topic: "Functions",
    question: "Is `return` required at the end of a Unit-returning function?",
    options: [
      "Yes, always",
      "No, it is optional",
      "Only if there are parameters",
      "Only inside loops"
    ],
    correctIndex: 1,
    explanation: "A `Unit` function does not need an explicit `return` statement."
  },
  {
    id: 78,
    topic: "Functions",
    question: "Which call uses named arguments?",
    options: [
      'greet("Anna", 25)',
      'greet(name = "Anna", age = 25)',
      'greet[name: "Anna"]',
      'greet:name("Anna")'
    ],
    correctIndex: 1,
    explanation: "Named arguments use `paramName = value` syntax at the call site."
  },

  // ---------- Null Safety (79-88) ----------
  {
    id: 79,
    topic: "Null Safety",
    question: "How do you declare a nullable String variable in Kotlin?",
    options: [
      "val name: String = null",
      "val name: String? = null",
      "val name: ?String = null",
      "val name: Nullable<String> = null"
    ],
    correctIndex: 1,
    explanation: "Add `?` after the type to make it nullable: `val name: String? = null`."
  },
  {
    id: 80,
    topic: "Null Safety",
    question: "What happens if you try to assign null to a non-nullable variable?",
    options: [
      "It is allowed",
      "Compile-time error",
      "Runtime error",
      "It is silently converted to an empty value"
    ],
    correctIndex: 1,
    explanation: "Kotlin's type system prevents assigning null to a non-nullable type at compile time."
  },
  {
    id: 81,
    topic: "Null Safety",
    question: "What does the safe call operator `?.` do?",
    options: [
      "Throws an exception if the receiver is null",
      "Calls the method only if the receiver is non-null, otherwise returns null",
      "Forces the value to be non-null",
      "Skips the next statement"
    ],
    correctIndex: 1,
    explanation: "`a?.b` returns `a.b` if `a` is non-null; otherwise it returns `null`."
  },
  {
    id: 82,
    topic: "Null Safety",
    question: "What does the Elvis operator `?:` do?",
    options: [
      "Compares two values",
      "Returns a default value if the left side is null",
      "Throws an exception on null",
      "Is a string operator"
    ],
    correctIndex: 1,
    explanation: "`a ?: b` returns `a` if it's non-null, otherwise it returns `b`."
  },
  {
    id: 83,
    topic: "Null Safety",
    question: "What does the `!!` operator do?",
    options: [
      "Negates twice",
      "Asserts non-null; throws NullPointerException if null",
      "Always returns null",
      "Marks a variable as final"
    ],
    correctIndex: 1,
    explanation: "`!!` asserts the value is non-null. If it is null at runtime, a `NullPointerException` is thrown."
  },
  {
    id: 84,
    topic: "Null Safety",
    question: "What does `name?.let { println(it) }` do?",
    options: [
      "Always prints name",
      "Prints name only if it is non-null",
      "Throws if name is null",
      "Returns the length of name"
    ],
    correctIndex: 1,
    explanation: "`?.let { ... }` runs the block only when the value is non-null; `it` refers to the value."
  },
  {
    id: 85,
    topic: "Null Safety",
    question: "Given `val s: String? = null`, what does `s?.length` evaluate to?",
    options: ["0", "null", "Throws NullPointerException", "An empty string"],
    correctIndex: 1,
    explanation: "Safe call on a null receiver evaluates to `null` without throwing."
  },
  {
    id: 86,
    topic: "Null Safety",
    question: "What does `val len = s?.length ?: 0` do (where `s: String?`)?",
    options: [
      "Sets len to s.length, or 0 if s is null",
      "Throws if s is null",
      "Always sets len to 0",
      "Always sets len to s.length"
    ],
    correctIndex: 0,
    explanation: "Safe call combined with Elvis: if `s` is null, `len` is 0; otherwise `len` is `s.length`."
  },
  {
    id: 87,
    topic: "Null Safety",
    question: "If `name: String?` is null, what does `name!!.length` do?",
    options: ["Returns 0", "Returns null", "Throws NullPointerException", "Returns -1"],
    correctIndex: 2,
    explanation: "`!!` throws `NullPointerException` when the value is actually null."
  },
  {
    id: 88,
    topic: "Null Safety",
    question: "Which is the safest way to compute the length of a nullable String?",
    options: ["s!!.length", "s.length", "s?.length ?: 0", "length(s)"],
    correctIndex: 2,
    explanation: "Combining safe call (`?.`) with Elvis (`?:`) handles null gracefully with a default."
  },

  // ---------- Collections (89-100) ----------
  {
    id: 89,
    topic: "Collections",
    question: "Which creates an immutable (read-only) list of integers?",
    options: [
      "mutableListOf(1, 2, 3)",
      "listOf(1, 2, 3)",
      "arrayOf(1, 2, 3)",
      "List(1, 2, 3)"
    ],
    correctIndex: 1,
    explanation: "`listOf(...)` creates a read-only list. Use `mutableListOf(...)` for a modifiable one."
  },
  {
    id: 90,
    topic: "Collections",
    question: "Which creates a list you can add to and remove from?",
    options: ["listOf(...)", "mutableListOf(...)", "setOf(...)", "immutableListOf(...)"],
    correctIndex: 1,
    explanation: "`mutableListOf(...)` creates a mutable list that supports `add`, `remove`, etc."
  },
  {
    id: 91,
    topic: "Collections",
    question: "How do you create a read-only map of String to Int?",
    options: [
      'mapOf("a" to 1, "b" to 2)',
      'mapOf("a": 1, "b": 2)',
      "mapOf({a: 1, b: 2})",
      'Map("a" -> 1)'
    ],
    correctIndex: 0,
    explanation: 'Use `mapOf("key" to value, ...)`. The `to` infix function creates a Pair.'
  },
  {
    id: 92,
    topic: "Collections",
    question: "Which creates a set of unique values?",
    options: ["listOf(...)", "setOf(...)", "mapOf(...)", "uniqueOf(...)"],
    correctIndex: 1,
    explanation: "`setOf(...)` creates a read-only set that contains only unique elements."
  },
  {
    id: 93,
    topic: "Collections",
    question: "How do you get the number of elements in a list `xs`?",
    options: ["xs.length", "xs.size", "xs.count", "len(xs)"],
    correctIndex: 1,
    explanation: "Collections expose a `size` property: `xs.size`."
  },
  {
    id: 94,
    topic: "Collections",
    question: "Which method adds an element to a `mutableListOf`?",
    options: [".add(x)", ".push(x)", ".insert(x)", ".append(x)"],
    correctIndex: 0,
    explanation: "Use `.add(x)` to append an element to a mutable list."
  },
  {
    id: 95,
    topic: "Collections",
    question: "How do you access the first element of a list `xs`?",
    options: ["xs(0)", "xs[0]", "xs[0] or xs.first()", "xs.get[0]"],
    correctIndex: 2,
    explanation: "Both `xs[0]` and `xs.first()` return the first element."
  },
  {
    id: 96,
    topic: "Collections",
    question: "What does `list.forEach { println(it) }` do?",
    options: [
      "Prints just the list as a whole",
      "Prints each element on its own line",
      "Returns a new list",
      "Throws an error"
    ],
    correctIndex: 1,
    explanation: "`forEach` runs the lambda for each element; `it` refers to the current element."
  },
  {
    id: 97,
    topic: "Collections",
    question: "What does `listOf(1, 2, 3, 4).filter { it > 2 }` return?",
    options: ["[1, 2]", "[3, 4]", "[1, 2, 3, 4]", "[2, 3]"],
    correctIndex: 1,
    explanation: "`filter` keeps only elements where the lambda returns true — here, elements greater than 2."
  },
  {
    id: 98,
    topic: "Collections",
    question: "What does `listOf(1, 2, 3).map { it * 2 }` return?",
    options: ["[1, 2, 3]", "[2, 4, 6]", "[1, 4, 9]", "[3, 6, 9]"],
    correctIndex: 1,
    explanation: "`map` transforms each element with the lambda — each value is multiplied by 2."
  },
  {
    id: 99,
    topic: "Collections",
    question: 'How do you get the value for key "a" from a map `m`?',
    options: ['m["a"] or m.get("a")', "m::a", "m->a", 'm.value("a")'],
    correctIndex: 0,
    explanation: 'Both `m["a"]` and `m.get("a")` retrieve the value associated with the key.'
  },
  {
    id: 100,
    topic: "Collections",
    question: "What is true about a Set?",
    options: [
      "It preserves a strict sorted order",
      "It allows duplicates",
      "It contains only unique elements",
      "It is always indexed numerically"
    ],
    correctIndex: 2,
    explanation: "A `Set` contains unique elements — duplicate values are not stored."
  }
];

// Convenience: list of all topics in the order they appear, for the breakdown view.
export const TOPICS = [
  "Basics",
  "Data Types",
  "Operators",
  "Strings",
  "Control Flow",
  "Functions",
  "Null Safety",
  "Collections"
];
