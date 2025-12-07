function addMovie() {
            alert('Add movie');
            console.log('Add movie button clicked');
            // Get input values
            var title = document.getElementById('title').value;
            var year = document.getElementById('year').value;
            var actors = document.getElementById('actors').value;

            if (title === '' || year === '' || actors === '') {
                alert('Please fill in all fields.');
                return;
            }

            var li = document.createElement('li');
            li.innerHTML = `<input type="checkbox"> ${title}, ${year}, ${actors}`;

            document.getElementById("movieList").appendChild(li);

            document.getElementById('title').value = '';
            document.getElementById('year').value = '';
            document.getElementById('actors').value = '';
        }    

function deleteSelectedMovies() {
    alert('Delete movie');
    console.log('Delete movie button clicked');

    var checkboxes = document.querySelectorAll('ul input[type="checkbox"]');

    checkboxes.forEach(checkbox => {
        if (checkbox.checked) {
            checkbox.parentElement.remove();
        }
    });
}