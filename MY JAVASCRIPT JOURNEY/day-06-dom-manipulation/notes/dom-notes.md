# Day 06 — DOM Manipulation

## 1. Introduction to DOM

**DOM** stands for Document Object Model.

The DOM is a programming interface that represents an HTML document as a tree of objects.

JavaScript uses the DOM to access and manipulate HTML elements.

### Why do we use DOM?

With DOM, JavaScript can:

- Select HTML elements.
- Change HTML content.
- Modify CSS styles.
- Create new HTML elements.
- Remove existing HTML elements.
- Make websites interactive.

### Relationship between HTML, CSS and JavaScript

- HTML: Provides structure.
- CSS: Provides styling and design.
- JavaScript: Adds functionality and interactivity.

### Important Point

The browser creates the DOM when it loads an HTML document. JavaScript can then interact with this DOM structure.

## 2. Selecting HTML Elements

JavaScript provides different methods to select HTML elements.

### getElementById()

Selects an HTML element using its unique ID.

```javascript
let heading = document.getElementById("main-heading");
```

### getElementsByClassName()

Selects all elements having the specified class name.

```javascript
let students = document.getElementsByClassName("student");
```

Returns an HTMLCollection.

### getElementsByTagName()

Selects all elements having the specified HTML tag name.

```javascript
let paragraphs = document.getElementsByTagName("p");
```

### querySelector()

Selects the first element matching a CSS selector.

```javascript
let heading = document.querySelector("#heading");
```

### querySelectorAll()

Selects all elements matching a CSS selector.

```javascript
let students = document.querySelectorAll(".student");
```

Returns a NodeList.

## 3. Changing HTML Content

### textContent

Gets or changes the text content of an element.

```javascript
heading.textContent = "Welcome to JavaScript!";
```

### innerText

Gets or changes the visible text of an element.

```javascript
heading.innerText = "Learning DOM!";
```

### innerHTML

Gets or changes the HTML content inside an element.

```javascript
heading.innerHTML = "<b>Welcome!</b>";
```

**Difference:**

- textContent: Reads or changes text, including hidden text.
- innerText: Works with visible text.
- innerHTML: Reads or changes HTML markup.

## 4. Changing CSS with JavaScript

The `style` property allows JavaScript to change inline CSS styles.

```javascript
heading.style.color = "blue";
heading.style.backgroundColor = "yellow";
heading.style.fontSize = "40px";
heading.style.padding = "20px";
```

**Important:** CSS properties with hyphens use camelCase in JavaScript.

Example: `background-color` becomes `backgroundColor`.

## 5. Creating HTML Elements

JavaScript allows us to create new HTML elements dynamically using the `document.createElement()` method.

### createElement()

Creates a new HTML element.

```javascript
let newParagraph = document.createElement("p");

newParagraph.textContent = "I am learning DOM Manipulation!";
```

**Important:** Creating an element does not automatically add it to the webpage. We must insert it into an existing parent element.

## 6. Adding Elements to DOM

JavaScript provides different methods to add new elements inside an existing HTML element.

### appendChild()

Adds a single node at the end of the parent element.

```javascript
let container = document.getElementById("container");

let paragraph = document.createElement("p");
paragraph.textContent = "Hello JavaScript!";

container.appendChild(paragraph);
```

### append()

Adds elements or text at the end of a parent element.

```javascript
let paragraph = document.createElement("p");

paragraph.textContent = "Learning DOM!";

container.append(paragraph);
```

### prepend()

Adds elements or text at the beginning of a parent element.

```javascript
let heading = document.createElement("h2");

heading.textContent = "Welcome!";

container.prepend(heading);
```

**Difference:**

- `appendChild()` adds a node at the end.
- `append()` adds nodes or text at the end.
- `prepend()` adds nodes or text at the beginning.

## 7. Removing HTML Elements

JavaScript allows us to remove existing HTML elements from the DOM.

### remove()

Removes an element directly.

```javascript
let paragraph = document.getElementById("remove-me");

paragraph.remove();
```

### removeChild()

Removes a child element from its parent element.

```javascript
let parent = document.getElementById("container");

let child = document.getElementById("child");

parent.removeChild(child);
```

**Difference:**

- `remove()` removes an element directly.
- `removeChild()` removes a specific child through its parent.

## 8. DOM Traversing

DOM Traversing means moving between related HTML elements, such as parents, children, and siblings.

### parentElement

Selects the parent element.

```javascript
let child = document.querySelector(".parent p");

console.log(child.parentElement);
```

### children

Returns all child elements of a parent.

```javascript
let parent = document.querySelector(".parent");

console.log(parent.children);
```

### firstElementChild

Selects the first child element.

```javascript
console.log(parent.firstElementChild);
```

### lastElementChild

Selects the last child element.

```javascript
console.log(parent.lastElementChild);
```

### nextElementSibling

Selects the next sibling element.

```javascript
let html = document.getElementById("html");

console.log(html.nextElementSibling);
```

### previousElementSibling

Selects the previous sibling element.

```javascript
let javascript = document.getElementById("javascript");

console.log(javascript.previousElementSibling);
```

**Important:** These properties work with HTML elements and ignore whitespace text nodes between elements.

## 9. Working with HTML Attributes

HTML attributes provide additional information about HTML elements.

JavaScript provides methods to read, change, check, and remove attributes.

### getAttribute()

Gets the value of an HTML attribute.

```javascript
let link = document.querySelector("a");

console.log(link.getAttribute("href"));
```

### setAttribute()

Adds a new attribute or changes an existing attribute value.

```javascript
link.setAttribute("href", "https://github.com");
```

### removeAttribute()

Removes an attribute from an HTML element.

```javascript
link.removeAttribute("target");
```

### hasAttribute()

Checks whether an element has a specific attribute.

```javascript
console.log(link.hasAttribute("href"));
```

**Example HTML:**

```html
<a href="https://google.com" target="_blank"> Visit Google </a>
```

## 10. Working with CSS Classes — classList

JavaScript provides the `classList` property to add, remove, toggle, and check CSS classes of an HTML element.

### classList.add()

Adds a CSS class to an element.

```javascript
element.classList.add("active");
```

### classList.remove()

Removes a CSS class from an element.

```javascript
element.classList.remove("active");
```

### classList.toggle()

Adds a class if it does not exist, or removes it if it already exists.

```javascript
element.classList.toggle("active");
```

### classList.contains()

Checks whether an element contains a specific class.

Returns `true` or `false`.

```javascript
console.log(element.classList.contains("active"));
```

**Example HTML:**

```html
<p id="message" class="text">Learning JavaScript DOM</p>
```

**Example CSS:**

```css
.active {
  color: green;
  font-weight: bold;
}
```

**Example JavaScript:**

```javascript
let message = document.getElementById("message");

message.classList.add("active");
```

## 11. DOM Manipulation Summary

DOM Manipulation allows JavaScript to interact with HTML elements dynamically.

| Method / Property    | Purpose                            |
| -------------------- | ---------------------------------- |
| getElementById()     | Selects an element by ID           |
| querySelector()      | Selects the first matching element |
| querySelectorAll()   | Selects all matching elements      |
| textContent          | Gets or changes text               |
| innerText            | Gets or changes visible text       |
| innerHTML            | Gets or changes HTML content       |
| style                | Changes inline CSS styles          |
| createElement()      | Creates a new element              |
| appendChild()        | Adds a child element               |
| append()             | Adds content at the end            |
| prepend()            | Adds content at the beginning      |
| remove()             | Removes an element                 |
| removeChild()        | Removes a child element            |
| parentElement        | Selects the parent                 |
| children             | Selects child elements             |
| getAttribute()       | Gets an attribute value            |
| setAttribute()       | Sets an attribute value            |
| removeAttribute()    | Removes an attribute               |
| hasAttribute()       | Checks an attribute                |
| classList.add()      | Adds a CSS class                   |
| classList.remove()   | Removes a CSS class                |
| classList.toggle()   | Toggles a CSS class                |
| classList.contains() | Checks a CSS class                 |

## 12. DOM Mini Project

After completing all DOM concepts, we will build a Student Task Manager project.

**Project Features:**

- Add new tasks dynamically.
- Display tasks on the webpage.
- Delete existing tasks.
- Mark tasks as completed.
- Change CSS classes dynamically.
- Use DOM methods and properties.

## Conclusion

The Document Object Model (DOM) is an important part of JavaScript because it allows developers to interact with HTML documents dynamically.

By learning DOM manipulation, we can create interactive and dynamic web pages without manually changing HTML every time.
