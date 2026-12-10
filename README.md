# UVM Women's Ice Hockey Club Website

## Project Description
A three-page website for the UVM Women's Ice Hockey Club. It has a home page with information about the club, a roster page, and an interest form for people who want to join or learn more.

**Live site:** [paste your GitHub Pages link here]

## Team Members and Roles
- [Samantha Kimball: designed and built the whole site (HTML, CSS, and JavaScript)

## Features
- Three linked pages with a navigation bar on every page
- Roster page that builds player cards from an array of objects and filters them by position with a dropdown
- Interest form with JavaScript validation and clear feedback messages
- Form responses saved in localStorage as JSON and displayed on the page
- Responsive green-and-gold design that adapts to small screens

## How Course Concepts Are Demonstrated
- **HTML:** semantic elements (`header`, `nav`, `main`, `section`, `footer`) and a form with inputs, a dropdown, and a textarea
- **CSS:** one external stylesheet, Flexbox for the nav bar and roster cards, and a media query that stacks the nav on small screens
- **JavaScript:** functions, arrays, objects, loops, and conditionals
- **Events and DOM:** event listeners for the dropdown change and the form submit, and DOM manipulation to create player cards and list form responses
- **Form validation:** `preventDefault()` plus checks for a missing name, invalid email, and missing experience level, with feedback shown to the user
- **Data handling:** player data stored as objects, and form responses saved and loaded with `JSON.stringify`, `JSON.parse`, and localStorage