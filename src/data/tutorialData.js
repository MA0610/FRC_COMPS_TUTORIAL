export const tutorialData = [
  {
    id: 1,
    title: "Java Basics",
    description: "Learn the fundamentals of Java for programming for FRC",
    lessons: [
      {
        id: 1,
        title: "Variables and Data Types",
        type: "coding",
        content: `Declaring variables in Java requires you to declare the object's data type upon creation. Once created, you can't change the object's data type. 

Within FRC, the data types you will use are the following:

- **int**: Used for whole numbers (e.g., 42, -15, 0)
- **double**: Used for decimal numbers (e.g., 3.14, -2.5, 0.0)
- **boolean**: Used for true/false values (e.g., true, false)
- **String**: Used for text (e.g., "Hello World", "FRC Team")

Key points to remember:
- Always declare the data type first
- Variable names should be descriptive
- Use camelCase for variable names (e.g., motorSpeed, sensorValue)`,
        code: 'int teamNumber = 1234;\ndouble motorSpeed = 0.75;\nboolean isEnabled = true;\nString teamName = "Awesome Robots";',
        solution:
          'int teamNumber = 1234;\ndouble motorSpeed = 0.75;\nboolean isEnabled = true;\nString teamName = "Awesome Robots";',
      },
      {
        id: 2,
        title: "Variable Types Quiz",
        type: "quiz",
        content: "Test your knowledge about Java variable declarations.",
        question:
          "Which data type would you use to store a robot's motor speed as a percentage?",
        options: {
          a: "int",
          b: "boolean",
          c: "double",
          d: "String",
        },
        correctAnswer: "c",
        explanation:
          "A double is used for decimal numbers, which is perfect for representing motor speed as a percentage (like 0.75 for 75%).",
      },
      {
        id: 3,
        title: "Functions and Methods",
        type: "coding",
        content: `Functions (called methods in Java) are reusable blocks of code that perform specific tasks. They help organize your code and avoid repetition.

Key components of a Java method:
- **Access modifier**: public, private, protected
- **Return type**: void, int, double, boolean, etc.
- **Method name**: descriptive name using camelCase
- **Parameters**: inputs to the method (optional)

Benefits of using methods:
- Code reusability
- Better organization
- Easier debugging
- Modular programming`,
        code: "public void moveRobot(double speed) {\n  // Move the robot forward at specified speed\n  leftMotor.set(speed);\n  rightMotor.set(speed);\n}\n\npublic boolean isSensorPressed() {\n  return limitSwitch.get();\n}",
        solution:
          "public void moveRobot(double speed) {\n  // Move the robot forward at specified speed\n  leftMotor.set(speed);\n  rightMotor.set(speed);\n}\n\npublic boolean isSensorPressed() {\n  return limitSwitch.get();\n}",
      },
      {
        id: 4,
        title: "Methods Quiz",
        type: "quiz",
        content: "Test your understanding of Java methods.",
        question:
          "What should be the return type for a method that checks if a robot's arm is in position?",
        options: {
          a: "void",
          b: "boolean",
          c: "int",
          d: "String",
        },
        correctAnswer: "b",
        explanation:
          "A boolean return type is perfect for methods that check conditions, as it can return either true (in position) or false (not in position).",
      },
    ],
  },
  {
    id: 2,
    title: "FRC Setup",
    description: "Setup Your Device and Robot",
    lessons: [
      {
        id: 1,
        title: "Installing the Tools",
        type: "lecture",
        content: "For this tutorial we will be using [Microsoft Visual Studio Code](https://code.visualstudio.com/download). You will also need to install [WPILib](https://docs.wpilib.org/en/stable/docs/zero-to-robot/step-2/wpilib-setup.html) which is the required library to code your robot.",
      },
      {
        id: 2,
        title: "Setting up VSCode",
        type: "lecture",
        content: "",
        
      },
    ],
  },
];
