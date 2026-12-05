// const ul= document.querySelector('ul')
const li= document.createElement('li')

// Adding Elements

ul.append(li)

// Modifying the text

li.innerText = 'X-men';

// Modifying Attributes & Classes

li.classList.add('list-items')

console.log(li.classList.contains('list-items'));

// Traverse the DOM

// Parent Node Traversal

let ul = document.querySelector('ul');

// console.log(ul.parentNode.parentNode);
// console.log(ul.parentElement.parentElement);

const html = document.documentElement;

console.log(html.parentNode);
console.log(html.parentElement); I

// Child Node Traversal

// Sibling Node Traversal