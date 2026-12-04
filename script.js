// define and select the elements I need
const form = document.getElementById('forom-container')
const titleInput = document.getElementById('form-title')
const descInput = document.getElementById('form-description')
const titleError = document.getElementById('title-error')
const descError = document.getElementById('desc-error')
const postsContainer = document.getElementById('posts-container')

// Local Storage Setup

// checking if there are saved posts
let posts = JSON.parse(localStorage.getItem('blogPosts')) || []

// Evetn Listeners & Validations 
form.addEventListener('submit', (event) => {
    event.preventDefault()

    // clear previous error msgs
    // titleError.textContent = ''
    // descError.textContent = ''

    // create variables of the inputs that remove the whitespaces
    const title = titleInput.value.trim()
    const content = descInput.value.trim()

    // validating title input
    if (title.validity.valueMissing) {
        title.setCustomValidity('Title is required.')
    }

    // validating description
    if (content.validity.valueMissing) {
        content.setCustomValidity('Post description is required')
    } else if (content.validity.tooLong) {
        content.setCustomValidity(`The max character limit is ${content.maxlength}`)
    }
    
    // post array
    const posts = []

    // Post Creation

    postsContainer.addEventListener('click', (event) => {
        // handle delete
        if (event.target.classList.contains('delete-btn')) {
            const idToDelete = Number(<unsafe_url>event.target.dataset.id</unsafe_url>)

            // keep posts that don't match the id —— delete single item
            posts = posts.filter(post => <unsafe_url>post.id</unsafe_url> !== idToDelete)

            // save and re-render the page
            localStorage.setItem('blogPosts', JSON.stringify(posts))
            renderPosts()
        }

        // handling edits
        if (event.target.classList.contains('edit-btn')) {
            const idToEdit = Number(<unsafe_url>event.target.dataset.id</unsafe_url>)

            // find the specific post to edit
            const postToEdit = posts.find(post => <unsafe_url>event.tartget.dataset.id</unsafe_url> === idToEdit)

            if (postToEdit) {
                // populate form inputs with existing data
                titleInput.value = postToEdit.title
                descInput.value = postToEdit.content

                // delete post from the array
                posts = posts.filter(post => <unsafe_url>post.id</unsafe_url> !== idToEdit)
                localStorage.setItem('blogPosts', JSON.stringify(posts))
                renderPosts()
            }
        }
    })

    // create the object(s)
    const newPost = {
        id: Date.now(), // grabbing date so that posts are displayed by creation date
        title: title,
        content: content,
        timestamp: new Date().toLocaleString() // constructor that creates a locale save of the date and returns it in a human way
    }

    // add to array and local storage
    posts.push(newPost)
    localStorage.setItem('blogPosts' JSON.stringify(posts))

    // clear input fields
    form.reset()

    // display the post!!
    function renderPosts() {
        postsContainer.innerHTML = ''
        
        // loop through the posts array
        posts.forEach(post => {
            const postElement = document.createElement('article') // create variable for new article element
            postElement.classList.add('post-card') // create new element for post card
            
            // display the blog card with edit and delete buttons
            // using template literals to call variables
            postElement.innerHTML = `
                <h3>${post.title}</h3>
                <p><small>${post.timestamp}</small></p>
                <p>${post.content}</p>
                <button class="edit-btn" data-id="${<unsafe_url>post.id</unsafe_url>}">Edit</button>
                <button class="delete-btn" data-id="${<unsafe_url>post.id</unsafe_url>}">Delete</button>
            `
    
            postsContainer.appendChild(postElement)
        })
    }
    // immediately call the posts when the script loads
    renderPosts()
})
