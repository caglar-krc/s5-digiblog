import { menuElemanlari } from "./../../resources.js";


function MenuBuilder(items) {

  const menu = document.createElement('div')
  menu.classList.add('menu')


  const ul = document.createElement('ul')


  items.forEach((item) => {
    const li = document.createElement('li')
    li.textContent = item
    ul.appendChild(li)
  });

  menu.appendChild(ul)
  return menu

}

const button = document.querySelector('.menu-button')
button.addEventListener('click', () => {
  const menu = document.querySelector('.menu')
  menu.classList.toggle('isOpen')
})


const header = document.querySelector('.header')
const newItem = MenuBuilder(menuElemanlari)
header.appendChild(newItem)
