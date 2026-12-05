# Day 09 – API and HTTP

## Topic 01: What is an API?

**API** stands for Application Programming Interface.

An API allows two software applications to communicate and exchange data with each other.

### Real-Life Example

A waiter takes a customer's order to the kitchen and brings the food back. An API works similarly by carrying requests and responses between applications.

### Web Development Example

A weather application uses an API to request weather information from a server.

### Important Terms

- **Client:** The application that sends a request.
- **Server:** The system that processes the request and sends data.
- **API:** The communication medium between the client and server.
- **Request:** A message sent to ask for data.
- **Response:** The data or result returned by the server.

## Topic 02: Client, Server, Request and Response

### Client

A client is an application that sends requests to a server.

Examples: Web browser, mobile application.

### Server

A server receives requests, processes them and sends responses.

### Request

A request is a message sent by a client to ask for data or a service.

### Response

A response is the result or data sent back by the server.

### Communication Flow

1. Client sends a request.
2. Server receives the request.
3. Server processes the request.
4. Server sends a response.
5. Client displays the received data.

## Topic 03: JSON

JSON stands for JavaScript Object Notation.

JSON is a lightweight data format used to store
and exchange data between applications.

### Example

{
"name": "Tahira",
"age": 18,
"isStudent": true
}

### Important Rules

- JSON keys must use double quotes.
- String values use double quotes.
- Numbers and Boolean values do not need quotes.
- Properties are separated by commas.
- JSON supports objects and arrays.

## Topic 04: JSON.stringify() and JSON.parse()

### JSON.stringify()

Converts a JavaScript object into a JSON string.

### JSON.parse()

Converts a JSON string into a JavaScript object.

### Remember

- stringify(): Object → String
- parse(): String → Object

## Topic 05: HTTP and HTTPS

### HTTP

HTTP stands for Hypertext Transfer Protocol.

It defines rules for communication and data transfer
between a client and a server.

### HTTPS

HTTPS stands for Hypertext Transfer Protocol Secure.

It is the secure version of HTTP and uses encryption
to protect data during communication.

### Difference

- HTTP does not encrypt the communication.
- HTTPS encrypts the communication.
- HTTPS provides better security.

## Topic 06: HTTP Methods

HTTP Methods define the action a client wants
to perform on a server resource.

### Important HTTP Methods

- GET: Retrieves data from a server.
- POST: Creates new data on a server.
- PUT: Replaces or completely updates existing data.
- PATCH: Updates a specific part of existing data.
- DELETE: Removes data from a server.
