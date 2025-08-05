const posts = [
  {
    title: "Exploring React 18",
    image: "https://up.yimg.com/ib/th/id/OIP.F8HSKd-nboZt6CmNQIGdUgHaEW?pid=Api&rs=1&c=1&qlt=95&w=203&h=119",
    description: "Learn about the new features in React 18.",
    date: "2025-07-01",
    category: "Tech"
  },
  {
    title: "Trip to Bali",
    image: "https://up.yimg.com/ib/th/id/OIP.bdfVgBqm83pFTjqNao3q_wHaFS?pid=Api&rs=1&c=1&qlt=95&w=174&h=124",
    description: "My experience exploring the beaches of Bali.",
    date: "2025-06-20",
    category: "Travel"
  },
  {
    title: "Top 5 Pasta Recipes",
    image: "https://up.yimg.com/ib/th/id/OIP.MiAGrYafshORM2n_HLu4swHaHa?pid=Api&rs=1&c=1&qlt=95&w=111&h=111",
    description: "Easy and delicious pasta recipes to try at home.",
    date: "2025-06-10",
    category: "Food"
  },
  {
    title: "JavaScript Tips & Tricks",
    image: "https://up.yimg.com/ib/th/id/OIP.DEt_TbohHcb6KhpldP6vMwHaEK?pid=Api&rs=1&c=1&qlt=95&w=189&h=106",
    description: "Useful tips for writing clean JavaScript.",
    date: "2025-07-10",
    category: "Tech"
  }
];

const postsContainer = document.getElementById("postsContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

function displayPosts(filteredPosts) {
  postsContainer.innerHTML = "";
  filteredPosts.forEach(post => {
    const card = document.createElement("div");
    card.className = "post-card";
    card.innerHTML = `
      <img src="${post.image}" alt="${post.title}" />
      <div class="post-card-content">
        <h2>${post.title}</h2>
        <p class="date">${post.date}</p>
        <p>${post.description}</p>
      </div>
    `;
    postsContainer.appendChild(card);
  });
}

function filterPosts() {
  const searchValue = searchInput.value.toLowerCase();
  const selectedCategory = categoryFilter.value;

  const filtered = posts.filter(post => {
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchValue);
    return matchesCategory && matchesSearch;
  });

  displayPosts(filtered);
}

// Initial load
displayPosts(posts);

// Event listeners
searchInput.addEventListener("input", filterPosts);
categoryFilter.addEventListener("change", filterPosts);