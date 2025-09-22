# Rendering Arrays from State

This React project demonstrates how to render components dynamically by using arrays stored in state. It focuses on best practices in component composition, data mapping, and passing props between components.

## Description

In this application, we have a list of learners, each with a name, bio, and a set of scores. The app uses the `useState` hook to store the learners' data and renders the content through reusable React components:

- `<App>`: The main component that holds the learners in state.
- `<Learner>`: A component that displays an individual learner's name, bio, and a list of scores.
- `<Score>`: A component that displays a single score's date and value.

Each learner and their scores are rendered dynamically by mapping over arrays.

## Technologies Used

- React (via Create React App or CodeSandbox)
- JavaScript (ES6+)
- JSX
- Basic CSS for styling

## Getting Started

To run this project locally:

1. **Clone the repository** (or download the ZIP):
   ```bash
   git clone https://github.com/your-username/rendering-arrays-from-state.git

