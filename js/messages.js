/*
========================================
EDIT EVERYTHING HERE LATER
========================================

You only need to modify:

1. title
2. artist
3. cover
4. audio
5. message

Everything else can stay untouched.
*/

const flowerData = {

    spiderLily: {

        id: "spiderLily",

        flowerName: "Spider Lily",

        title: "Ocean Eyes",

        artist: "Billie Eilish",

        cover: "assets/covers/cover.png",

        audio: "assets/music/song.mp3",

        message: ` I told you before—
        my favorite moment of the day isnt just a moment anymore. 
        Its the way everything slows down when you appear in it.

        You dont just enter my thoughts; 
        you pull me under them, quietly, like gravity disguised as tenderness. 
        And every time I look at you, I forget where the surface is.

        Your eyes dont just hold light—they pull it in. 
        Your smile doesnt just warm me—it disarms me, 
        like something too soft to defend against but too powerful to escape.

        I keep thinking Im standing on steady ground when Im with you, 
        but it always turns out the same—Im sinking again, not in fear, 
        but in something deeper… something calm, endless, and beautifully overwhelming.

        And if love has a depth, 
        then Ive already gone too far to turn back.
        `
    }

};

/*
========================================
TRACKING
========================================
*/

const openedFlowers = {

    spiderLily: false
};

/*
========================================
HELPERS
========================================
*/

function markFlowerOpened(flowerId) {

    if (openedFlowers.hasOwnProperty(flowerId)) {

        openedFlowers[flowerId] = true;
    }
}

function allFlowersOpened() {

    return Object.values(openedFlowers)
        .every(value => value === true);
}