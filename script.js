// Form submission handling
document.getElementById('waitlistForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();

    // Validate inputs
    if (!name || !email) {
        alert('Please fill in all fields');
        return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address');
        return;
    }

    // Store the waitlist entry
    const entry = {
        name,
        email,
        timestamp: new Date().toISOString()
    };

    try {
        // Send to server (you can later connect this to a backend API)
        await saveWaitlistEntry(entry);

        // Show success modal
        showModal();

        // Clear form
        document.getElementById('waitlistForm').reset();

        // Log entry (for development purposes)
        console.log('Waitlist entry:', entry);
    } catch (error) {
        console.error('Error saving waitlist entry:', error);
        alert('There was an error. Please try again.');
    }
});

function showModal() {
    const modal = document.getElementById('successModal');
    modal.style.display = 'block';
}

function closeModal() {
    const modal = document.getElementById('successModal');
    modal.style.display = 'none';
}

// Close modal when clicking outside of it
window.addEventListener('click', (event) => {
    const modal = document.getElementById('successModal');
    if (event.target === modal) {
        closeModal();
    }
});

// Function to save waitlist entry
// This uses localStorage for now, but can be connected to a backend API
async function saveWaitlistEntry(entry) {
    try {
        // Get existing entries from localStorage
        const existingEntries = JSON.parse(localStorage.getItem('waitlist_entries') || '[]');

        // Check for duplicate email
        const isDuplicate = existingEntries.some(e => e.email === entry.email);
        if (isDuplicate) {
            throw new Error('This email is already on our waitlist!');
        }

        // Add new entry
        existingEntries.push(entry);

        // Save back to localStorage
        localStorage.setItem('waitlist_entries', JSON.stringify(existingEntries));

        // Optional: Send to a backend API
        // Uncomment the lines below and configure your API endpoint
        /*
        const response = await fetch('/api/waitlist', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(entry)
        });

        if (!response.ok) {
            throw new Error('Failed to save entry');
        }
        */

    } catch (error) {
        throw error;
    }
}

// Optional: Function to retrieve all waitlist entries (for admin purposes)
function getWaitlistEntries() {
    return JSON.parse(localStorage.getItem('waitlist_entries') || '[]');
}

// Optional: Function to export waitlist as CSV (open console and call this)
function exportWaitlistAsCSV() {
    const entries = getWaitlistEntries();
    
    let csv = 'Name,Email,Timestamp\n';
    entries.forEach(entry => {
        csv += `"${entry.name}","${entry.email}","${entry.timestamp}"\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `waitlist-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
}

// Log helpful info to console
console.log('%c🎉 Creator Waitlist Platform', 'font-size: 20px; font-weight: bold; color: #6366f1;');
console.log('%cDeveloper Console Commands:', 'font-size: 14px; font-weight: bold; color: #6366f1;');
console.log('getWaitlistEntries() - Get all waitlist entries');
console.log('exportWaitlistAsCSV() - Export waitlist as CSV');
