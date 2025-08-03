// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function () {

    // Get form element
    const form = document.querySelector('form');

    // Handle form submission
    form.addEventListener('submit', function (e) {
        e.preventDefault();

        // Get form data
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);

        // Simple validation
        if (!data['stasiun-asal'] || !data['stasiun-tujuan']) {
            alert('Mohon pilih stasiun asal dan tujuan!');
            return;
        }

        if (!data['tanggal-berangkat']) {
            alert('Mohon pilih tanggal berangkat!');
            return;
        }

        // Show search results (mock)
        showSearchResults(data);
    });

    // Set minimum date to today for date inputs
    const today = new Date().toISOString().split('T')[0];
    const departureDate = document.querySelector('input[name="tanggal-berangkat"]');
    const returnDate = document.querySelector('input[name="tanggal-pulang"]');

    departureDate.setAttribute('min', today);
    returnDate.setAttribute('min', today);

    // Update return date minimum when departure date changes
    departureDate.addEventListener('change', function () {
        returnDate.setAttribute('min', this.value);
        if (returnDate.value && returnDate.value < this.value) {
            returnDate.value = '';
        }
    });

    // Prevent selecting same station for origin and destination
    const stasiunAsal = document.querySelector('select[name="stasiun-asal"]');
    const stasiunTujuan = document.querySelector('select[name="stasiun-tujuan"]');

    stasiunAsal.addEventListener('change', function () {
        if (this.value === stasiunTujuan.value) {
            alert('Stasiun asal dan tujuan tidak boleh sama!');
            stasiunTujuan.value = '';
        }
    });

    stasiunTujuan.addEventListener('change', function () {
        if (this.value === stasiunAsal.value) {
            alert('Stasiun asal dan tujuan tidak boleh sama!');
            this.value = '';
        }
    });
});

// Function to show search results
function showSearchResults(data) {
    const message = `
Mencari tiket kereta...

Detail Pencarian:
- Dari: ${data['stasiun-asal'] || 'Jakarta'}
- Ke: ${data['stasiun-tujuan'] || 'Bandung'}
- Tanggal Berangkat: ${data['tanggal-berangkat']}
- Tanggal Pulang: ${data['tanggal-pulang'] || 'Tidak ada'}
- Kelas: ${data.kelas || 'ekonomi'}

Silakan tunggu...
    `;

    alert(message);

    // You can replace this with actual API call or redirect to results page
    // Example: window.location.href = 'results.html?' + new URLSearchParams(data);
}

// Add loading animation to search button
function addLoadingState() {
    const button = document.querySelector('.search-button');
    const originalText = button.textContent;

    button.textContent = 'MENCARI...';
    button.disabled = true;

    setTimeout(() => {
        button.textContent = originalText;
        button.disabled = false;
    }, 2000);
}