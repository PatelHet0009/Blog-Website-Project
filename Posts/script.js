function submitComment(postNumber) {
    const name = document.getElementById(`name${postNumber}`).value;
    const message = document.getElementById(`message${postNumber}`).value;
    const commentSection = document.getElementById(`commentSection${postNumber}`);

    if (name && message) {
        const comment = document.createElement('div');
        comment.innerHTML = `<strong>${name}:</strong> <p>${message}</p>`;
        commentSection.appendChild(comment);

        // Clear input fields
        document.getElementById(`name${postNumber}`).value = '';
        document.getElementById(`message${postNumber}`).value = '';
    } else {
        alert("Please enter your name and comment.");
    }
}
