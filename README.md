# Angular E-commerce

A simple e-commerce application built with Angular.

## Technologies Used

- **Angular:** A platform for building mobile and desktop web applications.
- **Tailwind CSS:** A utility-first CSS framework for rapid UI development.
- **RxJS:** A library for reactive programming using Observables, to make it easier to compose asynchronous or callback-based code.
- **Lucide Angular:** A library for simply beautiful and consistent icons.
- **FakeStoreAPI:** A free online REST API that you can use whenever you need Pseudo-real data for your e-commerce or shopping website without running any server-side code.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The app will automatically reload if you change any of the source files.

## Building

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Project Structure

The project structure is as follows:

```
.
├── src
│   ├── app
│   │   ├── components
│   │   │   ├── button
│   │   │   ├── header
│   │   │   └── primary-button
│   │   ├── models
│   │   │   └── products.model.ts
│   │   ├── pages
│   │   │   ├── cart
│   │   │   └── products-list
│   │   └── services
│   │       └── cart.ts
│   ├── assets
│   ├── environments
│   ├── main.ts
│   ├── styles.css
│   └── index.html
├── .gitignore
├── angular.json
├── package.json
└── README.md
```
