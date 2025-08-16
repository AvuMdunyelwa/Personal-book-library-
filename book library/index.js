// DOM elements
const heroAddBookBtn = document.querySelector('#open-modal');
const menuAddBooksBtn = document.querySelector('#nav-add-btn');
const closeModal = document.querySelector('#close-modal');
const addBookmodal = document.querySelector('#modal');
const editBookmodal = document.querySelector('#modal-2');
const closeEditBtn = document.querySelector('#close-edit')
const heroSection = document.querySelector('#hero-section');
const addBookDetailsBtn = document.querySelector('#add-details');
const libraryContainer = document.querySelector('#library');
const form = document.querySelector('form');
const editBtn = document.querySelector('#edit-btn');
const bookCont = document.querySelector('.books');

// inputs
let bookName = document.querySelector('#name-of-book');
let authorName = document.querySelector('#name-of-author');
let yearReleased = document.querySelector('#year-of-release');
let numPages = document.querySelector('#number-of-pages');
let ratings = document.querySelector('#ratings');
let imageView = document.querySelector('#image-preview');
let imageAdd = document.querySelector('#image-input');

// variables
let bookObj = {
    name:'',
    author: '',
    year: '',
    pages: '',
    rating: '',
    cover: '',
};
let selectedImage;
let booksArray = [];
let isEdited = false; // navigation edit button
let isEditBookClicked = false; // book edit button



// event listeners
heroAddBookBtn.addEventListener('click', () => {
    addBookmodal.show();
});

menuAddBooksBtn.addEventListener('click', () => {
    addBookmodal.show();
});

closeModal.addEventListener('click', () => {
    addBookmodal.close();
    clearForm();
});

addBookDetailsBtn.addEventListener('click', (e) => {
    let isFormValid = true;
    let inputs = document.querySelectorAll('input');

    inputs.forEach((input) => {
        if(input.value === '') {
            isFormValid = false;
        }
    });

    if(!isEditBookClicked) {
        console.log(isEditBookClicked)
        if(!isFormValid) {
            e.preventDefault();
            alert('Please fill in the missing details');
            
        }else {
            isFormValid = true;
            addBookmodal.close();
            heroSection.style.display = 'none'; 
            console.log(assignValueToObj(bookObj));
            storeBookDetailsArry(assignValueToObj(bookObj));
            libraryContainer.style.display = 'grid';
            addBookDetails();
        }
        
    }else{
        console.log(isEditBookClicked);
        updatBookDet();
        console.log(assignValueToObj(bookObj));
        addBookmodal.close();
        clearForm();
        isEditBookClicked = false;
    }



    
});


imageAdd.addEventListener('change', bookCover);

//adding the book cover
function bookCover(e) {
    selectedImage = e.target.files[0];
    imageView.src = URL.createObjectURL(selectedImage);
};

// assigning input values form to object
function assignValueToObj(obj) {

        obj.name = bookName.value;
        obj.author = authorName.value;
        obj.year = yearReleased.value;
        obj.pages = numPages.value;
        obj.rating = ratings.value;
        obj.cover = imageView;
        
        
        return {...obj}
};


// adding books 
function addBookDetails() {

    //creating DOM element 
    let books = document.createElement('div');
    books.classList.add('books');
        
    let bookInfo = document.createElement('div');
    bookInfo.classList.add('bookInfo');
        
    // grandchild Dom elements
     let name = document.createElement('h1');
     name.classList.add('bookTitle');
     let author = document.createElement('h3');
     author.classList.add('author');
     let year = document.createElement('p');
     year.classList.add('year');
     let pages = document.createElement('p');
     pages.classList.add('pages');

    // assignig values to created Dom elements
    name.innerHTML = bookName.value;
    author.innerHTML = authorName.value;
    year.innerHTML = yearReleased.value;
    pages.innerHTML = numPages.value + ' ' + 'Pages';

    bookInfo.append(name, author, year, pages, ratingStr());

    books.append(editBooksIcon(), editMenuList(), viewBookCover(), bookInfo);
    console.log(name);
    
    let bookContainer = document.querySelector('#book-collection');
    bookContainer.appendChild(books);

    clearForm();
};

function editMenuList() {
    let editMenu = document.createElement('div');
    editMenu.classList.add('edit-menu');

    let editCont = document.createElement('div');
    editCont.classList.add('edit-container');

    let closeIcon = document.createElement('img');
    closeIcon.classList.add('close-edit');
    closeIcon.src = './items/xmark (1).svg';

    // adding event listener to close menu
    closeIcon.addEventListener('click', () => {
        editMenu.style.display = 'none';
    });
    

    let delBookTitle = document.createElement('h2');
    delBookTitle.classList.add('book-title');
    delBookTitle.innerHTML = bookObj.name;
    

    editCont.append(closeIcon, delBookTitle, deleteBks(), editButn());

    editMenu.appendChild(editCont);

    return editMenu
}

function editButn(bookElement, bookData) {
    let editBtn = document.createElement('button');
    editBtn.classList.add('editBtn');
    editBtn.innerHTML = 'edit';

   editBtn.addEventListener('click', () => {
    console.log('edit book');
   })

    return editBtn
}

function editBooksIcon() {

    let editIcon = document.createElement('img');
    editIcon.classList.add('editIcon');
    editIcon.src = './items/minus-circle-solid.svg';

    
    editIcon.addEventListener('click', (e) => {
        const book = e.target.closest('.books')
        let editMenu = book.querySelector('.edit-menu');
        editMenu.style.display = 'block';
    })

    return editIcon
}

editBtn.addEventListener('click', () => {

    let books = document.querySelectorAll('.books');

    if(!isEdited) {
        isEdited = true;
        
        // changing the button text
        editBtn.innerHTML = 'Close';
        books.forEach(book => {
            let editIcon = book.querySelector('.editIcon');
            editIcon.style.display = 'flex';
        })
    }else {
        isEdited = false;
        console.log(isEdited);
        console.log('not editing');
        books.forEach(book => {
            let editIcon = book.querySelector('.editIcon');
            editIcon.style.display = 'none';

        });
        editBtn.innerHTML = 'Edit';

    }

    
});

// delete feature

function deleteBks() {
  let delBtn = document.createElement('button');
  delBtn.classList.add('delBtn');
  delBtn.innerHTML = 'delete';

  // 👇 Delete the book on click
  delBtn.addEventListener('click', (e) => {
    const book = e.target.closest('.books');
    if (book) {
      book.remove();
      console.log('Book deleted:', book);

      // update counter
      booksArray.pop(); // or filter based on title if needed
      document.querySelector('.total-of-books').innerText = booksArray.length + ' book/s';
    }
  });

  return delBtn;
}



// edit feature

function updatBookDet() {
  let books = document.querySelectorAll('.books');

  books.forEach((book)=> {
    book.querySelector('.bookTitle').innerHTML = bookName.value;
    book.querySelector('.author').innerHTML = authorName.value;
    book.querySelector('.year').innerHTML = yearReleased.value;
    book.querySelector('.pages').innerHTML = numPages.value + ' Pages';
    book.querySelector('.starContainer').innerHTML = bookObj.rating;
    book.querySelector('.bookCover').src = URL.createObjectURL(selectedImage);
  });
}


function editBookDet() {
    modal.show();
    bookName.value = bookObj.name;
    authorName.value = bookObj.author;
    yearReleased.value = bookObj.year;
    numPages.value = bookObj.pages;
    ratings.value = bookObj.rating;
    imageAdd = selectedImage;
    imageView.src = URL.createObjectURL(selectedImage)
    
}

// storing the book detail object to array
function storeBookDetailsArry(objDetails) {
    let booksAddedNum = document.querySelector('.total-of-books');

    booksArray.push(objDetails);
    booksAddedNum.innerHTML = booksArray.length + ' ' + 'book/s';
    console.log(booksArray.length)
}

// rating stars 
function ratingStr() {
    let rateStr = document.createElement('div');
    rateStr.classList.add('starContainer');

    if(bookObj.rating > 5) {
        modal.show()
        alert('Rate out of 5');
    }else {

        for(let s = 0; s < Number(bookObj.rating); s++) {
            let imgStr = document.createElement('img')
            imgStr.src = './items/star-solid.svg';
            rateStr.appendChild(imgStr);
        };
    }


    return rateStr;
};

// assigning & diplay the added book cover to the book details
function viewBookCover() {

    // creating a book cover container
    let bookFrontCover = document.createElement('img');
    bookFrontCover.classList.add('bookCover');

    // adding source to retrive the book cover image
    bookFrontCover.src = URL.createObjectURL(selectedImage);

    return bookFrontCover
};

// clearing the form

function clearForm() {
    let inputs = document.querySelectorAll('input');

    inputs.forEach((input) => {
        input.value = '';
    });

    let imagePreviewContainer = document.querySelector('#image-preview');
    imagePreviewContainer.src = '';

};
