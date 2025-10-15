const itemForm = document.getElementById('item-form');
const itemInput = document.getElementById('item-input');
const itemList = document.getElementById('item-list');
const clearBtn = document.getElementById('clear');
const items = itemList.querySelectorAll('li');
const itemsFilter = document.getElementById('filter');
const formBtn = itemForm.querySelector('button');
let isEditMode = false;

function displayItems() {
    const itemFromStorage = getItemFromStorage();
    itemFromStorage.forEach(item => addItemToDom(item));
    checkUI();
}


function onAddItemSubmit(e) {
    e.preventDefault();

    newItem = itemInput.value;
    //validate input
    if (newItem == '') {
        alert('Please add an item');
        return;
    }
    //check for edit mode
    if (isEditMode) {
        const itemToEdit = itemList.querySelector('.edit-mode');

        removeItemFromStorage(itemToEdit.textContent);
        itemToEdit.classList.remove('edit-mode');
        itemToEdit.remove();
        isEditMode = false;
    } else {
        if (checkIfItemExists(newItem)) {
            alert('That item already exist');
            return;
        }
    }

    //create and add item to dom
    addItemToDom(newItem);
    //add item to storage
    addItemToStorage(newItem);


    checkUI();
    itemInput.value = '';
}


function addItemToStorage(item) {
    let itemFromStorage = getItemFromStorage();

    //add item to array
    itemFromStorage.push(item);

    //convert to JSON string and set local storage
    localStorage.setItem('items', JSON.stringify(itemFromStorage));
 }



function addItemToDom(item) {

    const li = document.createElement('li');
    li.appendChild(document.createTextNode(item));

    const button = createButton("remove-item btn-link text-red");
    li.appendChild(button);
    const icon = createIcon('fa-solid fa-xmark');
    button.appendChild(icon);
    itemList.appendChild(li);

}



function getItemFromStorage() {
    let itemFromStorage;

    if (localStorage.getItem('items') == null) {
        itemFromStorage = [];
    } else {
        itemFromStorage = JSON.parse(localStorage.getItem('items')); //string to object
    }


    return itemFromStorage;


}



function createButton(classes) {
    const button = document.createElement('button');
    button.className = classes;
    return button;
}

function createIcon(classes) {
    const icon = document.createElement('i')
    icon.className = classes;
    return icon;
}

function onClickItem(e) {
    // console.log(e.target.parentElement.parentElement);
    if (e.target.parentElement.classList.contains('remove-item')) {

        removeItem(e.target.parentElement.parentElement);
    } else if (e.target.tagName === 'LI') {
        console.log(e.target.tagName)
        setItemToEdit(e.target);
        console.log(1);10
    }
}

function setItemToEdit(item) {
    isEditMode = true;
    // item.style.color = '#ccc';

    itemList.querySelectorAll('li')
        .forEach(i => i.classList.remove('edit-mode'));
    item.classList.add('edit-mode');
    formBtn.innerHTML = '<i class="fa-solid fa-pen"></i>Update Item'
    formBtn.style.backgroundColor = '#228B22';
    itemInput.value = item.textContent;


}

function removeItem(item) {
    // if (e.target.parentElement.classList.contains('remove-item')) {
        // e.target.parentElement.parentElement.remove();
    // }
    removeItemFromStorage(item.textContent);

    item.remove();
        checkUI();
}

function removeItemFromStorage(item) {
    let itemFromStorage = getItemFromStorage();
    itemFromStorage = itemFromStorage.filter( i => i != item);

    //reset storage
    localStorage.setItem('items', JSON.stringify(itemFromStorage));

}



function clearItems() {
    // itemList.innerHTML = '';
    while (itemList.firstChild) {
        // removeItemFromStorage(itemList.firstChild.textContent);
        itemList.removeChild(itemList.firstChild);

    }
    localStorage.removeItem('items');
    checkUI();
}

function checkUI() {
    itemInput.value = '';
    const items = itemList.querySelectorAll('li');

    if (items.length === 0) {
        clearBtn.style.display = 'none';
        itemsFilter.style.display = 'none';
    } else {
        clearBtn.style.display = 'block';
        itemsFilter.style.display = 'block';
    }
    formBtn.innerHTML = '<i class="fa-solid fa-plus"></i> Add Item';
    formBtn.style.backgroundColor = '#333'


}

function filterItem(e) {

    const filter = e.target.value;
    const lists = document.querySelectorAll('li');
    lists.forEach((item) => {
        // itemText = item.innerText;
        itemText = item.firstChild.textContent.toLocaleLowerCase();
        // console.log(itemText.indexOf(filter))
        if (!itemText.includes(filter.toLowerCase())) {
            item.style.display = 'none';
        } else {
            item.style.display = 'flex';
        }
    })
}

function checkIfItemExists(item) {
    const itemFromStorage = getItemFromStorage();
    if (itemFromStorage.includes(item)) {
        return true;
    } else {
        return false;
    }
}

//init app
function init() {
    //Event listener
    // itemForm.addEventListener('submit', OnAddItemSubmit);
    itemForm.addEventListener('submit', onAddItemSubmit);
    itemList.addEventListener('click', onClickItem);
    clearBtn.addEventListener('click', clearItems);
    itemsFilter.addEventListener('input', filterItem);
    document.addEventListener('DOMContentLoaded', displayItems)
    checkUI();

}


console.log('ok');
init();