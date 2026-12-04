# Shared Components

## Overview

This document provides an overview of the reusable components identified and implemented in the Taskly application.

The components listed below were identified by reviewing the application's screens and analyzing repeated UI elements, patterns, and functionality that can be shared across different pages.
---

## Project Folder Structure

## Project Structure

The project is organized using a feature-based structure with Atomic Design to keep the code organized and make components easier to maintain and reuse

```text
src/
├── app/
│   ├── login/
│   ├── sign-up/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── assets/
│   ├── done.svg
│   ├── Icon.svg
│   ├── requir.svg
│
├── components/
│   ├── shared/
│   └── ui/
│       ├── atoms/
│       │   ├── Button.tsx
│       │   └── Input.tsx
│       └── molecules/
│
├── features/
│   ├── auth/
│   │   ├── molecules/
│   │   ├── organisms/
│   │   ├── templates/
│   │   └── types/
│   │
│   ├── dashboard/
│   ├── epics/
│   ├── members/
│   ├── projects/
│   └── tasks/
│
├── hooks/
├── lib/
├── types/
└── utils/
```

### Folder Description

- **app:** Contains application routes, layouts, and global styles
- **assets:** Contains SVG icons and design-related images
- **components/ui:** Contains reusable UI components shared across the application
- **features:** Contains components and files related to each application feature
- **hooks:** Contains custom React hooks
- **lib:** Contains libraries and their configurations
- **types:** Contains shared TypeScript declarations and types
- **utils:** Contains reusable helper functions

Each feature follows Atomic Design where needed:

- **Molecules:** Small components built from simpler UI elements
- **Organisms:** Larger components made up of smaller components
- **Templates:** Components that define the page layout and structure

### Feature-Based Structure

- Each feature has its own folder inside the `features` directory
- Each feature contains all the components and files related to it
- Example: `auth`, `dashboard`, `members`, `projects`, and `tasks`
- All components related to a specific feature are kept together

### Atomic Design Structure

Each feature is organized into smaller folders based on the role and complexity of its components:

1. **Atoms:** Basic building blocks that cannot be broken down further, such as buttons and inputs
2. **Molecules:** Groups of atoms working together as a single component, such as a form field containing a label and an input
3. **Organisms:** Larger components composed of atoms and molecules, such as login forms or navigation bars
4. **Templates:** Define the overall layout and arrangement of components on a page, providing a structure for the page content

## Shared Components

| #   | Component    | Description                              | Used In                       | Screenshot                                          |
| --- | ------------ | ---------------------------------------- | ----------------------------- | --------------------------------------------------- |
| 1   | Input        | Reusable text input field                | Login, Resgister, Add Project | [Login-Form](/src/docs/Main Form Container.png)     |
| 2   | Button       | Reusable Button for user actions         | All Authenticated pages       | [Screenshot](...)                                   |
| 3   | Sidebare     | Main Application Navigation              | Multiple Pages                | [Home-Page](/src/docs/Aside - SideNavBar Shell.png) |
| 4   | Project card | Displays individual project information  | Projects page                 | [Project-Epics](/src/docs/Epic%20Card%202.png)      |
| 5   | Search input | used to search in multiple pages         | Projects page,Tasks board     | [Screenshot](...)                                   |
| 6   | User Avatar  | A circular user displaying assigned user | Header,Tasks board            | [Screenshot](/src//docs/Background+Shadow.png)      |     |
