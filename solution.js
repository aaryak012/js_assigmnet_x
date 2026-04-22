/** 1. Functions **/
function createCounter() {
    let count = 0;
    return function() {
        count++;
        return count;
    };
}

const sumAll = (...args) => {
    return args.reduce((total, num) => total + num, 0);
};

/** 2. Objects & Classes **/
function getTheme(user) {
    // Nested destructuring to extract the theme
    const { settings: { theme } } = user;
    return theme;
}

class Vehicle {
    constructor(make) {
        this.make = make;
    }
    
    start() {
        return "Engine started!";
    }
}

class Car extends Vehicle {
    drive() {
        return "Car is driving!";
    }
}

/** 3. Asynchronous **/
function quickPromise() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Success");
        }, 100);
    });
}

async function fetchData(url) {
    const response = await fetch(url);
    const data = await response.json();
    return data;
}

async function waitAll(p1, p2) {
    // Wait for both promises to resolve and return the array of results
    return await Promise.all([p1, p2]);
}

/** 4. Meta & Proxy **/
function createSecureUser(userObj) {
    return new Proxy(userObj, {
        set(target, property, value) {
            if (property === 'age' && value < 0) {
                throw new Error("Age cannot be negative.");
            }
            target[property] = value;
            return true; // Indicates success
        }
    });
}

function checkKey(obj, key) {
    return Reflect.has(obj, key);
}

/** 5. Typed Arrays & Collections **/
function createFullBuffer() {
    // Create an array for 5 bytes (8-bit unsigned integers)
    const buffer = new Uint8Array(5);
    buffer.fill(255); // Fill all slots with 255
    return buffer;
}

function getMapSize() {
    const map = new Map();
    map.set('id', 101);
    return map.size;
}

/** 6. DOM & Windows **/
function getParentId(el) {
    return el.parentElement.id;
}

function getNextName(el) {
    // Returns the next sibling element in the DOM tree
    return el.nextElementSibling;
}

function getQueryUser(urlStr) {
    const url = new URL(urlStr);
    return url.searchParams.get('user');
}

function saveToLocal(key, obj) {
    // LocalStorage only accepts strings
    localStorage.setItem(key, JSON.stringify(obj));
}

/** 7. Web APIs **/
function isBrowserOnline() {
    return navigator.onLine;
}

async function copyToClipboard(text) {
    return await navigator.clipboard.writeText(text);
}

function legacyGet(url, callback) {
    const xhr = new XMLHttpRequest();
    xhr.open("GET", url);
    xhr.onload = function() {
        if (xhr.status === 200) {
            callback(null, xhr.responseText);
        } else {
            callback(new Error(xhr.statusText));
        }
    };
    xhr.onerror = function() {
        callback(new Error("Network Error"));
    }
    xhr.send();
}

/** 8. JSON, jQuery, Graphics **/
function getSecondFeature(jsonStr) {
    const parsedData = JSON.parse(jsonStr);
    // Return the second item (index 1) in the features array
    return parsedData.config.features[1];
}

function $mock(selector) {
    // A simplified mock of jQuery's DOM selection
    return document.querySelectorAll(selector);
}

function get2DContext(canvasEl) {
    return canvasEl.getContext('2d');
}

function colorCircle(circleEl, color) {
    circleEl.setAttribute('fill', color);
}

/** 9. Reference **/
function preventChanges(obj) {
    // Freezes the object preventing new properties from being added or existing ones modified
    return Object.freeze(obj);
}

function findBob(users) {
    // Returns the index of the first element that satisfies the condition
    return users.findIndex(user => user.name === 'Bob');
}