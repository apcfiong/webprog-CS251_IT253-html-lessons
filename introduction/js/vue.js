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
                    image: "https://static.vecteezy.com/system/resources/previews/077/767/885/non_2x/wooden-art-palette-with-colorful-paint-spots-pixel-art-icon-png.png"
                },
                {
                    name: "Streaming music and shows",
                    image: "https://static.vecteezy.com/system/resources/thumbnails/034/953/742/small_2x/pixel-art-headphones-on-pink-background-free-vector.jpg"
                },
                {
                    name: "Travelling alone or with friends",
                    image: "https://thumbs.dreamstime.com/b/backpack-school-bag-pixel-art-front-pocket-straps-rendered-chunky-bit-blocks-symbol-education-travel-gear-back-to-471457861.jpg"
                },
                {
                    name: "Being a bigback",
                    image: "https://static.vecteezy.com/system/resources/previews/069/167/601/non_2x/delicious-pixelated-burger-creation-a-retro-gaming-inspired-culinary-design-on-isolated-png.png"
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