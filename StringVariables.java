/**
 * Demonstrates how to declare and work with String variables in Java.
 * Strings in Java are objects of the java.lang.String class.
 *
 * Run this file:
 *   javac StringVariables.java
 *   java StringVariables
 */
public class StringVariables {

    public static void main(String[] args) {

        // ------------------------------------------------------------------
        // 1. Declaring String variables
        // ------------------------------------------------------------------

        // Using a string literal (recommended way)
        String firstName = "Alice";

        // Using the new keyword (creates a new String object on the heap)
        String lastName = new String("Smith");

        // Empty string
        String emptyString = "";

        // Null reference (no object assigned)
        String nullString = null;

        // Concatenating strings to form a full name
        String fullName = firstName + " " + lastName;

        // ------------------------------------------------------------------
        // 2. Printing the values
        // ------------------------------------------------------------------
        System.out.println("First Name: " + firstName);
        System.out.println("Last Name : " + lastName);
        System.out.println("Full Name : " + fullName);
        System.out.println("Empty String: '" + emptyString + "'");
        System.out.println("Null String : " + nullString);

        // ------------------------------------------------------------------
        // 3. Common String operations
        // ------------------------------------------------------------------

        // Length of the string
        int length = fullName.length();
        System.out.println("\nLength of fullName: " + length);

        // Check if string is empty
        boolean isEmpty = emptyString.isEmpty();
        System.out.println("Is emptyString empty? " + isEmpty);

        // Convert to upper and lower case
        String upper = firstName.toUpperCase();
        String lower = lastName.toLowerCase();
        System.out.println("Uppercase firstName: " + upper);
        System.out.println("Lowercase lastName : " + lower);

        // Trim whitespace
        String withSpaces = "   Java   ";
        String trimmed = withSpaces.trim();
        System.out.println("Trimmed: '" + trimmed + "'");

        // Check if two strings are equal (use .equals(), not ==)
        String greeting1 = "Hello";
        String greeting2 = "Hello";
        String greeting3 = "hello";

        System.out.println("\ngreeting1.equals(greeting2): " + greeting1.equals(greeting2)); // true
        System.out.println("greeting1.equals(greeting3): " + greeting1.equals(greeting3)); // false

        // Case-insensitive comparison
        System.out.println("greeting1.equalsIgnoreCase(greeting3): " +
                greeting1.equalsIgnoreCase(greeting3)); // true

        // Check if string starts/ends with a substring
        String sentence = "Java is fun";
        System.out.println("\nStarts with 'Java'? " + sentence.startsWith("Java")); // true
        System.out.println("Ends with 'fun'? " + sentence.endsWith("fun"));         // true

        // Find index of a substring
        int index = sentence.indexOf("is");
        System.out.println("Index of 'is': " + index); // 5

        // Replace characters / substrings
        String replaced = sentence.replace("fun", "awesome");
        System.out.println("Replaced: " + replaced); // Java is awesome

        // Extract a substring (beginIndex inclusive, endIndex exclusive)
        String sub = sentence.substring(0, 4);
        System.out.println("Substring (0,4): " + sub); // Java

        // Split a string into an array
        String csv = "apple,banana,cherry";
        String[] fruits = csv.split(",");
        System.out.print("\nFruits: ");
        for (String fruit : fruits) {
            System.out.print(fruit + " ");
        }
        System.out.println();

        // ------------------------------------------------------------------
        // 4. String immutability note
        // ------------------------------------------------------------------
        // Strings are immutable in Java. Methods like toUpperCase(), trim(),
        // replace(), and substring() return NEW String objects rather than
        // modifying the original.
        String original = "hello";
        String modified = original.toUpperCase();
        System.out.println("\nOriginal : " + original); // hello (unchanged)
        System.out.println("Modified : " + modified);   // HELLO (new object)
    }
}
