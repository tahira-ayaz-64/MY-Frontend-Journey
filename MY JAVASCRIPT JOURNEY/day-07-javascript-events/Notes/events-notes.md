# JavaScript Events

## 1. Introduction to Events

JavaScript Events are actions or occurrences that happen in the browser.

When a user interacts with a webpage, an event occurs.

### Examples:

- Clicking a button
- Typing on the keyboard
- Moving the mouse
- Submitting a form
- Changing an input value

### Why do we use Events?

Events make websites interactive and responsive to user actions.

### Real-Life Example

When a student clicks the "Add Task" button, JavaScript detects the click event and can add a new task.

### Important Point

DOM helps us select and manipulate HTML elements, while Events help us respond to user actions.

## 2. addEventListener()

The `addEventListener()` method is used to attach an event handler to an HTML element.

It allows JavaScript to listen for specific user actions and execute a function when that event occurs.

### Syntax

```javascript
element.addEventListener("event", function);
```

### Example

```javascript
button.addEventListener("click", function () {
  console.log("Button Clicked!");
});
```

### Explanation

- `button`: The selected HTML element.
- `"click"`: The event we want to detect.
- `function()`: The code that executes when the button is clicked.

### Common Events

- click
- dblclick
- mouseover
- mouseout
- keydown
- keyup
- input
- change
- submit

## 3. Click Events

Click events are triggered when a user clicks an HTML element.

### A. Click Event

The `click` event occurs when a user clicks an element once.

```javascript
button.addEventListener("click", function () {
  console.log("Button clicked!");
});
```

### B. Double Click Event

The `dblclick` event occurs when a user double-clicks an element.

```javascript
button.addEventListener("dblclick", function () {
  console.log("Button double clicked!");
});
```

### Difference

- `click`: Detects a single click.
- `dblclick`: Detects a double click.

## 4. Mouse Events

Mouse events occur when a user interacts with webpage elements using a mouse.

### Common Mouse Events

1. `mouseover`: Occurs when the mouse pointer enters an element.
2. `mouseout`: Occurs when the mouse pointer leaves an element.
3. `mousedown`: Occurs when a mouse button is pressed.
4. `mouseup`: Occurs when a mouse button is released.
5. `mousemove`: Occurs when the mouse pointer moves over an element.

### Example

```javascript
box.addEventListener("mouseover", function () {
  console.log("Mouse entered the box!");
});
```

### Real-Life Uses

- Changing button colors on hover.
- Showing information when the mouse enters an element.
- Detecting mouse movement.

## 5. Keyboard Events

Keyboard events occur when a user interacts with a webpage using the keyboard.

### Common Keyboard Events

1. `keydown`: Occurs when a keyboard key is pressed.
2. `keyup`: Occurs when a keyboard key is released.

### Example

```javascript
document.addEventListener("keydown", function () {
  console.log("Key Pressed!");
});
```

### Difference

- `keydown`: Detects when a key is pressed.
- `keyup`: Detects when a key is released.

### Real-Life Uses

- Detecting Enter key presses.
- Keyboard shortcuts.
- Handling user keyboard input.

### Input Events

The input event occurs whenever the value of an input field changes.

### Change Events

The change event occurs when the value of an input element is changed and committed.

### Submit Event

The submit event occurs when a user submits an HTML form.

### Event Object

The Event Object contains information about an event that occurs on an HTML element.
