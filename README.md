# FitTrack - AI-Powered Workout Tracker

FitTrack is a modern, responsive web application designed to help you log, track, and optimize your workout routines. It leverages AI to provide personalized coaching and insights based on your performance data.

## Table of Contents

- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running the Application](#running-the-application)
- [Testing](#testing)
  - [Philosophy](#philosophy)
  - [Frameworks and Libraries](#frameworks-and-libraries)
  - [Running Tests](#running-tests)
- [Code Architecture](#code-architecture)
  - [System Overview](#system-overview)
  - [Key Directories](#key-directories)
  - [Design Patterns and Decisions](#design-patterns-and-decisions)

## Getting Started

Follow these instructions to get a local copy of the project up and running on your machine for development and testing purposes.

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- [npm](https://www.npmjs.com/) (usually comes with Node.js)

### Installation

1.  **Clone the repository** (or download the source code).
2.  **Navigate to the project directory** in your terminal:
    ```bash
    cd path/to/your/project
    ```
3.  **Install the dependencies**:
    ```bash
    npm install
    ```

### Running the Application

To start the development server, run the following command:

```bash
npm run dev
```

The application will be available at [http://localhost:9002](http://localhost:9002).

## Testing

This project uses a modern testing stack to ensure code quality and application stability. We focus on testing user-facing behavior to ensure that the app works as expected from a user's perspective.

### Philosophy

The testing philosophy is centered around the idea that tests should resemble how users interact with the software. This approach leads to more resilient tests that don't break with minor code refactors, ensuring they provide long-term value.

### Frameworks and Libraries

-   **[Vitest](https://vitest.dev/)**: A blazing-fast test runner that is compatible with Vite and offers a Jest-like API, making it easy to write and run tests.
-   **[React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)**: A library that provides utilities to test React components in a way that encourages good testing practices. It allows us to query and interact with components as a user would.
-   **[JSDOM](https://github.com/jsdom/jsdom)**: A pure-JavaScript implementation of many web standards, which allows us to run tests in a simulated browser environment within Node.js.

### Running Tests

To run the entire test suite, use the following command:

```bash
npm test
```

## Code Architecture

The application is built using a modern, component-based architecture designed for scalability, maintainability, and performance.

### System Overview

-   **Framework**: [Next.js 15](https://nextjs.org/) (using the App Router) provides the foundation, handling routing, server-side rendering (SSR), and client-side navigation.
-   **Language**: [TypeScript](https://www.typescriptlang.org/) is used for static typing to improve code quality and developer experience.
-   **UI Components**: The UI is built with [React](https://react.dev/), using reusable components.
    -   **[ShadCN UI](https://ui.shadcn.com/)**: A collection of beautifully designed, accessible, and customizable components that form the building blocks of our UI.
    -   **[Tailwind CSS](https://tailwindcss.com/)**: A utility-first CSS framework for rapid and consistent styling.
-   **AI Integration**: [Genkit](https://firebase.google.com/docs/genkit) is used to integrate generative AI features, such as the AI Workout Coach.
-   **Data Persistence**: For this prototype, `localStorage` is used to persist user data (like workout logs) on the client-side. In a full-scale application, this would be replaced with a proper database.

### Key Directories

-   `src/app/`: This is the core of the Next.js application, containing all pages and layouts. Each route has its own folder (e.g., `src/app/routines/page.tsx`).
-   `src/components/`:
    -   `ui/`: Contains the base UI components provided by ShadCN.
    -   `layout/`: Contains higher-level layout components, such as the main `AppLayout` and `SidebarNav`.
    -   Other reusable components are placed directly in this folder.
-   `src/lib/`: A folder for shared utilities, type definitions, and mock data.
    -   `data.ts`: Contains the initial mock data for exercises, routines, and workout logs.
    -   `types.ts`: Defines the core TypeScript types used throughout the application.
    -   `utils.ts`: General utility functions.
-   `src/ai/`: Contains all code related to the Genkit AI integration.
    -   `flows/`: Defines the specific AI-powered workflows, like generating workout suggestions.
-   `src/hooks/`: Custom React hooks, such as `use-toast.ts`.

### Design Patterns and Decisions

-   **Component-Based Architecture**: The UI is broken down into small, reusable components. This promotes separation of concerns and makes the codebase easier to manage and scale. For example, the `Card` component is used across multiple pages to maintain a consistent look and feel.

-   **Client-Side Data Management**: The application utilizes React hooks (`useState`, `useEffect`) and `localStorage` to manage state on the client. For instance, the dashboard (`src/app/page.tsx`) fetches logged workouts from `localStorage` to display the "Recent Activity" section. While simple, this pattern is effective for prototyping without a backend.

-   **Separation of Concerns**:
    -   **UI vs. Logic**: Components are primarily responsible for rendering UI, while business logic (like AI interactions or data manipulation) is abstracted into separate files (e.g., `src/ai/flows/` or `src/lib/data.ts`).
    -   **Styling**: Styling is managed via Tailwind CSS and kept separate from component logic, making it easy to update the visual design without touching the component's functionality.

-   **Modular Forms**: The application uses `react-hook-form` and `zod` to create robust and maintainable forms. Schemas (`zod`) define the shape and validation rules for the data, and `react-hook-form` manages the form state and submission process. This is clearly demonstrated in `src/app/routines/create-routine-form.tsx`.
