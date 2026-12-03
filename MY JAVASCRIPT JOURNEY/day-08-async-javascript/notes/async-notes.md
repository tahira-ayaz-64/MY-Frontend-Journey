# Day 08 – Async JavaScript

## 1. Asynchronous JavaScript

Asynchronous JavaScript allows certain operations to run without blocking the execution of other code.

### Synchronous JavaScript

Synchronous JavaScript executes code one line at a time, in sequence.

### Asynchronous JavaScript

Asynchronous JavaScript allows certain operations to complete later while other code continues executing.

### Examples

- Delaying a message.
- Updating a timer.
- Receiving data from a server.

### Important Difference

- Synchronous: Code executes in sequence.
- Asynchronous: Certain operations can complete later without blocking other code.

## 2. setTimeout()

The `setTimeout()` method executes a function once after a specified time delay.

### Syntax

```javascript
setTimeout(function, delay);
```

### Example

```javascript
setTimeout(function () {
  console.log("Welcome Student!");
}, 3000);
```

### Important Points

- `setTimeout()` executes a function only once.
- Delay is measured in milliseconds.
- 1000 milliseconds = 1 second.
- It is an asynchronous timer method.

## 3. Function Reference and Callback Function

### Function Reference

A function reference means passing a function by its name without calling it.

Example:

```javascript
function showMessage() {
  console.log("Hello Student!");
}

setTimeout(showMessage, 3000);
```

### Callback Function

A callback function is a function passed as an argument to another function.

### Important Difference

- `showMessage` = Function Reference
- `showMessage()` = Function Call
- `showMessage` passed to `setTimeout()` = Callback
