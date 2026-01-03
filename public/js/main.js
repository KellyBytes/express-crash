const output = document.getElementById('output');
const button = document.getElementById('get-posts-btn');
const form = document.getElementById('add-post-form');

// Get and show posts
async function showPosts() {
  try {
    const res = await fetch('http://localhost:7878/api/posts');

    if (!res.ok) {
      throw new Error('Failed to fetch posts');
    }

    const posts = await res.json();

    output.innerHTML = '';

    posts.forEach((post) => {
      const postEl = document.createElement('div');
      postEl.textContent = post.title;
      output.appendChild(postEl);
    });
  } catch (err) {
    console.log('Error fetching posts: ', err.message);
  }
}

// Submit new post
async function addPost(e) {
  e.preventDefault();
  const formData = new FormData(this);
  const title = formData.get('title');

  try {
    const res = await fetch('http://localhost:7878/api/posts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ title }),
    });

    if (!res.ok) {
      throw new Error('Failed to add post');
    }

    const newPost = await res.json();

    const postEl = document.createElement('div');
    postEl.textContent = newPost.title;
    output.appendChild(postEl);
    showPosts();
  } catch (err) {
    console.log('Error adding post: ', err.message);
  }
}

// Event listener
button.addEventListener('click', showPosts);
form.addEventListener('submit', addPost);
