// Add any client-side interactive logic here
document.addEventListener('DOMContentLoaded', () => {
    // Auto-hide alerts after 5 seconds
    const alerts = document.querySelectorAll('.alert');
    alerts.forEach(alert => {
        setTimeout(() => {
            alert.style.opacity = '0';
            setTimeout(() => {
                alert.style.display = 'none';
            }, 300);
        }, 5000);
    });

    // File upload text update
    const fileInput = document.getElementById('productImage');
    if (fileInput) {
        fileInput.addEventListener('change', function(e) {
            const fileName = e.target.files[0] ? e.target.files[0].name : '';
            const textElement = document.querySelector('.upload-text');
            if (fileName && textElement) {
                textElement.innerHTML = `Selected: <span style="color: var(--primary);">${fileName}</span>`;
            } else if (textElement) {
                textElement.innerHTML = 'Drag & Drop or <span class="upload-link">Browse</span>';
            }
        });
    }
});

function togglePassword(inputId, iconElement) {
    const input = document.getElementById(inputId);
    if (input.type === "password") {
        input.type = "text";
        iconElement.innerText = "🙈"; // Hide icon
    } else {
        input.type = "password";
        iconElement.innerText = "👁️"; // Show icon
    }
}
