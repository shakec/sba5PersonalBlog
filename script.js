// define and select the elements I need
const form = document.getElementById('form-container')
const titleInput = document.getElementById('form-title')
const descInput = document.getElementById('form-description')
const titleError = document.getElementById('title-error')
const descError = document.getElementById('desc-error')
const postsContainer = document.getElementById('posts-container')

// Local Storage Setup

// checking if there are saved posts within the array
let posts = JSON.parse(localStorage.getItem('blogPosts')) || []

// display the posts (global scope)!!
function renderPosts() {
    postsContainer.innerHTML = ''
    
    // loop through the posts array
    posts.forEach(post => {
        const postElement = document.createElement('article') // create variable for new article element
        postElement.className = 'card w-50 p-4 gap-2 mt-3'

        postElement.classList.add('post-card') // create new element for post card
        
        // display the blog card with edit and delete buttons
        // using template literals to call variables
        postElement.innerHTML = `
            <h3>${post.title}</h3>
            <p><small>${post.timestamp}</small></p>
            <p>${post.content}</p>
            <button class="edit-btn btn btn-primary" data-id="${post.id}">Edit</button>
            <button class="delete-btn btn btn-secondary" data-id="${post.id}">Delete</button>
        `

        postsContainer.appendChild(postElement)
    })
}

// immediately call the posts when the script loads
renderPosts()

// Event Listeners & Validations 
form.addEventListener('submit', (event) => {
    event.preventDefault()

    // clear previous error msgs
    titleError.textContent = ''
    descError.textContent = ''

    // create variables of the inputs that remove the whitespaces
    const title = titleInput.value.trim()
    const content = descInput.value.trim()

    let isValid = true

    // validating title input
    if (!title) {
        titleError.textContent = 'Title is required.'
        titleError.className = 'text-danger'
        isValid = false
    }
    
    // validating description
    if (!content) {
        descError.textContent = 'Post description is required.'
        descError.className = 'text-danger'
        isValid = false
    } 
    
    if (!isValid) return

    // create the object(s)
    const newPost = {
        id: Date.now(), // grabbing date so that posts are displayed by creation date
        title: title,
        content: content,
        timestamp: new Date().toLocaleString() // constructor that creates a locale save of the date and returns it in a human way
    }

    // add to (global) array and local storage
    posts.push(newPost)
    localStorage.setItem('blogPosts', JSON.stringify(posts))

    // clear input fields
    form.reset()

    // re-render
    renderPosts()

})

// Post Creation —— event listener for edit & delete (global scope)
    postsContainer.addEventListener('click', (event) => {
        // handle delete
        if (event.target.classList.contains('delete-btn')) {
            const idToDelete = Number(event.target.dataset.id)

            // keep posts that don't match the id —— delete single item
            posts = posts.filter(post => post.id !== idToDelete)

            // save and re-render the page
            localStorage.setItem('blogPosts', JSON.stringify(posts))
            renderPosts()
        }

        // handling edits
        if (event.target.classList.contains('edit-btn')) {
            const idToEdit = Number(event.target.dataset.id)

            // find the specific post to edit
            const postToEdit = posts.find(post => post.id === idToEdit)

            if (postToEdit) {
                // populate form inputs with existing data
                titleInput.value = postToEdit.title
                descInput.value = postToEdit.content

                // delete post from the array
                posts = posts.filter(post => post.id !== idToEdit)
                localStorage.setItem('blogPosts', JSON.stringify(posts))
                renderPosts()
            }
        }
    })
