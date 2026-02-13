// DatingZ JavaScript

// Mock profiles data for Find Partner page
const profiles = [
    { name: 'Alice', age: 25, location: 'New York', interests: 'Music, Travel', img: 'https://via.placeholder.com/100' },
    { name: 'Bob', age: 30, location: 'Los Angeles', interests: 'Sports, Cooking', img: 'https://via.placeholder.com/100' },
    { name: 'Charlie', age: 28, location: 'Chicago', interests: 'Books, Hiking', img: 'https://via.placeholder.com/100' },
    { name: 'Diana', age: 26, location: 'New York', interests: 'Art, Movies', img: 'https://via.placeholder.com/100' }
];

function displayProfiles(profs) {
    const container = document.getElementById('profiles');
    if (!container) return; // Not on the find partner page
    container.innerHTML = '';
    profs.forEach(profile => {
        const div = document.createElement('div');
        div.className = 'profile';
        div.innerHTML = `
            <img src="${profile.img}" alt="${profile.name}">
            <h3>${profile.name}</h3>
            <p>Age: ${profile.age}</p>
            <p>Location: ${profile.location}</p>
            <p>Interests: ${profile.interests}</p>
            <div class="action-row">
                <button class="btn btn-msg" onclick="alert('Message ${profile.name}')">Message</button>
                <button class="btn btn-like" onclick="likeProfile('${profile.name}')">❤️ Like</button>
            </div>
        `;
        container.appendChild(div);
    });
}

function filterProfiles() {
    const ageMin = parseInt(document.getElementById('ageMin').value) || 0;
    const ageMax = parseInt(document.getElementById('ageMax').value) || 100;
    const location = document.getElementById('location').value.toLowerCase();
    const filtered = profiles.filter(p => 
        p.age >= ageMin && p.age <= ageMax && 
        (location === '' || p.location.toLowerCase().includes(location))
    );
    displayProfiles(filtered);
}

// Initialize profiles if on find partner page
if (document.getElementById('profiles')) {
    displayProfiles(profiles);
}

// Profile form submission
if (document.getElementById('profileForm')) {
    document.getElementById('profileForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const age = document.getElementById('age').value;
        const location = document.getElementById('location').value;
        const interests = document.getElementById('interests').value;
        const gender = document.getElementById('gender').value;
        
        const newProfile = {
            name: name,
            age: parseInt(age),
            location: location,
            interests: interests,
            img: 'https://via.placeholder.com/100',
            gender: gender
        };
        
        profiles.push(newProfile);
        alert('Profile created successfully!');
        // Optionally redirect to find partner page
        // window.location.href = 'findpartner.html';
    });
}

// Contact form submission
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        contactForm.reset();
    });
}

// Subscription plan selection
function selectPlan(plan) {
    alert(`You selected the ${plan} plan! (This would redirect to payment in a real app)`);
}