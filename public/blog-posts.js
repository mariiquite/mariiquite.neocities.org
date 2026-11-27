document.addEventListener("DOMContentLoaded", function() {
    fillPlaylist();
    fillImages();
});

//load lunar images
function fillImages() {
    for (img in photodump){
     //   console.log(img.title)
        html = `
            <div class="photo">
                <img src = "${img.path}" alt = "image">
                <h4> ${img.title} </h4>
                <h6> ${img.caption} </h6>
            </div>
        `;
        document.getElementById("moon-pics").insertAdjacentHTML("afterend", html);
    }
}

//load playlist imagesaddEventListener(document.Load)
//consider making this a separate js for post load script call
function fillPlaylist() {
    for (song in playlist){
        console.log(song.title)
        html = `
            <div class="song">
                <img>
                <h4> ${song.title} </h4>
                <h6> ${song.artist} </h6>
            </div>
        `;
        document.getElementById("blog-songs").insertAdjacentHTML("afterend", html);
    }
}