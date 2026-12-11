const app = Vue.createApp({

    data() {
        return {
            hobbies: [
                {
                    name: "Gaming",
                    image: "https://static.vecteezy.com/system/resources/thumbnails/086/983/718/small/pixel-art-game-controller-isolated-on-white-background-free-vector.jpg"
                },
                {
                    name: "Art & Design",
                    image: "https://static.vecteezy.com/system/resources/previews/009/877/662/non_2x/pixel-art-paint-palette-and-brush-icon-for-8bit-game-on-white-background-vector.jpg"
                },
                {
                    name: "Streaming music and shows",
                    image: "https://static.vecteezy.com/system/resources/thumbnails/012/132/384/small/pixel-art-headphone-earphone-red-headset-icon-for-8bit-game-on-white-background-vector.jpg"
                },
                {
                    name: "Travelling alone or w/ friends",
                    image: "https://thumbs.dreamstime.com/b/backpack-school-bag-pixel-art-front-pocket-straps-rendered-chunky-bit-blocks-symbol-education-travel-gear-back-to-471457861.jpg"
                },
                {
                    name: "Being a bigback :P",
                    image: "https://static.vecteezy.com/system/resources/previews/067/601/025/non_2x/pixel-art-hamburger-emoji-illustration-isolated-on-white-background-vector.jpg"
                },
                {
                    name: "UI/UX",
                    image: "https://img.magnific.com/premium-vector/windows-ui-frame-pixel-art_1032646-1140.jpg"
                }
            ]
        }
    }

});

app.mount("#hobbies-app");