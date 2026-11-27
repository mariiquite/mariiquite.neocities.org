 document.addEventListener("DOMContentLoaded", function() {
    importCards();
 });

 cards = [
    {
        title: "bracelet lore",
        description: "bracelet image, each bead is clickable and leads to lore",
        status: "idea"
    },
    {
        title: "playlists",
        description: "finally putting all my favorite playlists in one spot!",
        status: "in progress"
    },
    {
        title: "site kanban board",
        description: "this page!",
        status: "complete"
    },
    {
        title: "handwriting font",
        description: "the font on my site is my own handwriting!",
        status: "complete"
    },
    {
        title: "music player",
        description: "My main pages have a music player! go find the jams!",
        status: "complete"
    },
    {
        title: "git",
        description: "storing my site files in git so I can see history and suchhhh",
        status: "complete"
    },
    {
        title: "11ty",
        description: "finally figured out a solid way to keep the layout the same for my file folder pages :))",
        status: "complete"
    },
    {
        title: "shrine: wolves",
        description: "",
        status: "in progress"
    },
    {
        title: "shrine: therianthropy",
        description: "",
        status: "in progress"
    },
    {
        title: "shrine: sonas/ocs",
        description: "",
        status: "ideas"
    },
    {
        title: "neko",
        description: "little guy in the corner :3 he can follow u around my site :))",
        status: "complete"
    },
    {
        title: "shrine: anthocyanins",
        description: "",
        status: "idea"
    },
    {
        title: "themes",
        description: "seasonal themes with light and dark mode!",
        status: "complete"
    },
    {
        title: "works: fiber arts",
        description: "I want to add a collection of my fiber art work!",
        status: "idea"
    },
    {
        title: "gallery: update",
        description: "I just need to add more pictures to this and maybe sort it",
        status: "idea"
    },
    {
        title: "favorites: udpate",
        description: "I want to update and add more lists!",
        status: "idea"
    },
    {
        title: "shrine: nature",
        description: "",
        status: "idea"
    },
    {
        title: "shrine: music",
        description: "",
        status: "idea"
    },
    {
        title: "right bar",
        description: "inspiration, , friends, and webrings!",
        status: "complete"
    },
    {
        title: "left bar",
        description: "profile picture, music player, and site button!",
        status: "complete"
    },
    {
        title: "external links",
        description: "to my music, writing, other contact info, etc",
        status: "in progress"
    },
    {
        title: "bear blog",
        description: "not sure what I want this to be quite yet...",
        status: "in progress"
    },
    {
        title: "widgets",
        description: "not sure what, but I want to see about adding widgets to my site :3",
        status: "idea"
    },
    {
        title: "favroites map",
        description: "i want a cuter name for it lol but a collection of my favorite places!! in the world!!!",
        status: "idea"
    },
    {
        title: "accessibility",
        description: "My site should be accessible eventually! Important",
        status: "idea"
    },
    {
        title: "change log",
        description: "just a list of updates, more concise than this page",
        status: "in progress"
    },
    {
        title: "site button",
        description: "so my site can be accessible from the great beyond!",
        status: "complete"
    },
    {
        title: "file tabs",
        description: "wanted my site navs to be like flipping through a file cabinet...",
        status: "complete"
    },
    {
        title: "hit counter",
        description: "so I can see when u take a peek >w<",
        status: "complete"
    },
    {
        title: "catbox folders",
        description: "I want to see about organizing my catbox files... new to catbox lol",
        status: "idea"
    },
    {
        title: "newsletters",
        description: "I want to turn them into a blog situation!",
        status: "in progress"
    },
    {
        title: "credits",
        description: "list of people and resrources who have made this site possible!",
        status: "in progress"
    },
    {
        title: "last.fm",
        description: "I would love a widget that shows u what I've been listening to or something...",
        status: "idea"
    },
    {
        title: "paint.js",
        description: "I wanna give you a place to doodle!!",
        status: "idea"
    },
    {
        title: "comment section",
        description: "I'm not sure if I want this but I'm thinking about it... may replace guestbook ... :(?",
        status: "idea"
    },
    {
        title: "git pt 2",
        description: "I can now completely update my site from my repo! I don't have to manually upload files to neociteis mwahaha thank u petrapixels <3",
        status: "complete"
    },
    {
        title: "fabric themes",
        description: "still keeping the seasonal themes, but now based on textiles! they are pictures of my pants lol. one of many ways to give my site more texture...",
        status: "in progress"
    },
    {
        title: "point + click 'what's in my bag'!",
        description: "I really want to have more interactive immersive pages!",
        status: "idea"
    },
    {
        title: "point + click life list!",
        description: "I really want to have more interactive immersive pages!",
        status: "idea"
    },
    {
        title: "favorite places",
        description: "a map of my favorite places!",
        status: "idea"
    }
 ];

 function importCards(){
    cards.forEach((card) => {
        if (card.status == "idea"){
            document.getElementById("todo").insertAdjacentHTML("beforeend", buildCard(card));
        } else if (card.status == "in progress"){
            document.getElementById("inprogress").insertAdjacentHTML("beforeend", buildCard(card));
        } else if (card.status == "complete"){
            document.getElementById("complete").insertAdjacentHTML("beforeend", buildCard(card));
        } else {
            console.log("card status invalid");
        }
    });
}

 function buildCard(card){
    html = `
        <div class="kanban-card">
            <h4 style="text-decoration:underline;">${card.title}</h4>
            <p>${card.description}</p>
        </div>
    `;
    return html;
 };