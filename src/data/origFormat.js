export const tutorialData = [
  {
    id: 1,
    title: "JavaScript Basics",
    description: "Learn the fundamentals of JavaScript programming",
    lessons: [
      {
        id: 1,
        title: "Variables and Data Types",
        type: "coding", // coding or quiz
        content: "In JavaScript, you can declare variables using let, const, or var. Each has different scoping rules and behaviors.",
        code: "let name = 'John';\nconst age = 25;\nconsole.log(name, age);",
        solution: "let name = 'John';\nconst age = 25;\nconsole.log(name, age);"
      },
      {
        id: 2,
        title: "Variable Types Quiz",
        type: "quiz",
        content: "Test your knowledge about JavaScript variable declarations.",
        question: "Which keyword should you use to declare a variable that won't be reassigned?",
        options: {
          a: "var",
          b: "let", 
          c: "const",
          d: "final"
        },
        correctAnswer: "c",
        explanation: "The 'const' keyword is used to declare constants - variables that cannot be reassigned after their initial declaration."
      },
      {
        id: 3,
        title: "Functions",
        type: "coding",
        content: "Functions are reusable blocks of code that perform specific tasks. They help organize your code and avoid repetition.",
        code: "function greet(name) {\n  return `Hello, ${name}!`;\n}\n\nconsole.log(greet('World'));",
        solution: "function greet(name) {\n  return `Hello, ${name}!`;\n}\n\nconsole.log(greet('World'));"
      },
      {
        id: 4,
        title: "Functions Quiz",
        type: "quiz",
        content: "Test your understanding of JavaScript functions.",
        question: "What will the following code output?\n\nfunction add(a, b) {\n  return a + b;\n}\nconsole.log(add(2, 3));",
        options: {
          a: "5",
          b: "23",
          c: "undefined",
          d: "Error"
        },
        correctAnswer: "a",
        explanation: "The function add(2, 3) will return 2 + 3 = 5, which is then logged to the console."
      }
    ]
  },
  {
    id: 2,
    title: "React Fundamentals",
    description: "Build your first React components and understand the basics",
    lessons: [
      {
        id: 1,
        title: "Creating Components",
        type: "coding",
        content: "Components are the building blocks of React applications. They let you split the UI into independent, reusable pieces.",
        code: "function Welcome() {\n  return <h1>Hello, React!</h1>;\n}",
        solution: "function Welcome() {\n  return <h1>Hello, React!</h1>;\n}"
      },
      {
        id: 2,
        title: "React Components Quiz",
        type: "quiz",
        content: "Test your knowledge about React components.",
        question: "What is the correct way to define a functional component in React?",
        options: {
          a: "const MyComponent = () => { return <div>Hello</div>; }",
          b: "function MyComponent() { return <div>Hello</div>; }",
          c: "Both A and B are correct",
          d: "class MyComponent extends Component { render() { return <div>Hello</div>; } }"
        },
        correctAnswer: "c",
        explanation: "Both arrow functions and regular function declarations are valid ways to create functional components in React."
      },
      {
        id: 3,
        title: "Props and State Quiz",
        type: "quiz",
        content: "Understanding the difference between props and state is crucial in React.",
        question: "What is the main difference between props and state in React?",
        options: {
          a: "Props are mutable, state is immutable",
          b: "Props are passed from parent components, state is managed within the component",
          c: "Props are for styling, state is for data",
          d: "There is no difference"
        },
        correctAnswer: "b",
        explanation: "Props are passed down from parent components and are read-only, while state is managed within a component and can be updated."
      }
    ]
  },
  {
    id: 3,
    title: "CSS Styling",
    description: "Master CSS for beautiful web designs",
    lessons: [
      {
        id: 1,
        title: "Flexbox Layout",
        type: "coding",
        content: "Flexbox is a powerful layout method that helps you arrange items in a flexible way.",
        code: ".container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}",
        solution: ".container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}"
      },
      {
        id: 2,
        title: "Flexbox Quiz",
        type: "quiz",
        content: "Test your understanding of CSS Flexbox properties.",
        question: "Which CSS property is used to make an element a flex container?",
        options: {
          a: "flex: 1",
          b: "display: flex",
          c: "flex-direction: row",
          d: "justify-content: center"
        },
        correctAnswer: "b",
        explanation: "The 'display: flex' property makes an element a flex container, enabling flexbox layout for its children."
      },
      {
        id: 3,
        title: "CSS Grid Quiz",
        type: "quiz",
        content: "CSS Grid is another powerful layout system for creating complex layouts.",
        question: "What is the main advantage of CSS Grid over Flexbox?",
        options: {
          a: "Grid is faster than Flexbox",
          b: "Grid works in two dimensions (rows and columns), Flexbox works in one dimension",
          c: "Grid has better browser support",
          d: "Grid is easier to learn"
        },
        correctAnswer: "b",
        explanation: "CSS Grid is designed for two-dimensional layouts (both rows and columns), while Flexbox is primarily for one-dimensional layouts."
      }
    ]
  }
];