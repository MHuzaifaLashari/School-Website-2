/**
 * String Variables Demo - JavaScript
 * Demonstrates declaring and manipulating String variables in the browser.
 */

document.addEventListener("DOMContentLoaded", () => {
    const nameInput = document.getElementById("nameInput");
    const declareBtn = document.getElementById("declareBtn");
    const resultsSection = document.getElementById("results");

    // Output elements
    const valFirstName = document.getElementById("valFirstName");
    const valLastName = document.getElementById("valLastName");
    const valFullName = document.getElementById("valFullName");
    const valLength = document.getElementById("valLength");
    const valUpper = document.getElementById("valUpper");
    const valLower = document.getElementById("valLower");
    const valTrimmed = document.getElementById("valTrimmed");
    const valContains = document.getElementById("valContains");
    const valSubstring = document.getElementById("valSubstring");
    const valReplaced = document.getElementById("valReplaced");
    const valSplit = document.getElementById("valSplit");

    declareBtn.addEventListener("click", () => {
        // ------------------------------------------------------------------
        // 1. Declaring String variables
        // ------------------------------------------------------------------
        const firstName = nameInput.value.trim() || "Alice"; // string literal
        const lastName = "Smith";                           // string literal
        const emptyString = "";                             // empty string
        const nullString = null;                            // null reference

        // Concatenation (template literal equivalent of Java's +)
        const fullName = firstName + " " + lastName;

        // ------------------------------------------------------------------
        // 2. Display values
        // ------------------------------------------------------------------
        valFirstName.textContent = `"${firstName}"`;
        valLastName.textContent = `"${lastName}"`;
        valFullName.textContent = `"${fullName}"`;
        valLength.textContent = fullName.length;
        valUpper.textContent = `"${firstName.toUpperCase()}"`;
        valLower.textContent = `"${lastName.toLowerCase()}"`;

        // Trim example
        const withSpaces = "   JavaScript   ";
        valTrimmed.textContent = `"${withSpaces.trim()}"`; // "JavaScript"

        // Includes example
        const sentence = "JavaScript is fun";
        valContains.textContent = sentence.includes("JavaScript"); // true

        // Substring example
        valSubstring.textContent = `"${sentence.substring(0, 10)}"`; // "JavaScript"

        // Replace example
        valReplaced.textContent = `"${sentence.replace("fun", "awesome")}"`; // "JavaScript is awesome"

        // Split example
        const csv = "apple,banana,cherry";
        const fruits = csv.split(",");
        valSplit.textContent = `[${fruits.map(f => `"${f}"`).join(", ")}]`;

        // Show results section with animation
        resultsSection.style.display = "block";
        resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
    });
});
