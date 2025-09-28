// Wait for the entire page to load before running the script
document.addEventListener('DOMContentLoaded', () => {

    // Get all the necessary elements from the page
    const modal = document.getElementById('artifactModal');
    const modalTitle = document.getElementById('modal-title');
    const modalDate = document.getElementById('modal-date');
    const modalMedium = document.getElementById('modal-medium');
    const modalLocation = document.getElementById('modal-location');
    const modalDetails = document.getElementById('modal-details');
    const modalImage = document.getElementById('modal-image'); // Get the new image element
    const closeButton = document.querySelector('.close-button');

    // Find all elements with the class 'artifact'
    const artifacts = document.querySelectorAll('.artifact');

    // Add a click event listener to each artifact
    artifacts.forEach(artifact => {
        artifact.addEventListener('click', () => {
            // Retrieve data from the data-* attributes of the clicked artifact
            const title = artifact.getAttribute('data-title');
            const date = artifact.getAttribute('data-date');
            const medium = artifact.getAttribute('data-medium');
            const location = artifact.getAttribute('data-location');
            const details = artifact.getAttribute('data-details');
            const imageUrl = artifact.getAttribute('data-image-url'); // Get the image URL

            // Populate the modal with the retrieved data
            modalTitle.textContent = title;
            modalDate.textContent = date;
            modalMedium.textContent = medium;
            modalLocation.textContent = location;
            modalDetails.textContent = details;

            // Set the image source and alt text
            if (imageUrl) {
                modalImage.src = imageUrl;
                modalImage.alt = title; // Use the title as alt text for accessibility
                modalImage.style.display = 'block'; // Ensure image is visible
            } else {
                modalImage.src = ''; // Clear src if no image
                modalImage.alt = '';
                modalImage.style.display = 'none'; // Hide if no image
            }


            // Show the modal
            modal.style.display = 'block';
        });
    });

    // Function to close the modal
    const closeModal = () => {
        modal.style.display = 'none';
    };

    // Close the modal when the close button is clicked
    closeButton.addEventListener('click', closeModal);

    // Close the modal if the user clicks anywhere on the dark background
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });

    // Close the modal if the user presses the 'Escape' key
    window.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeModal();
        }
    });

});