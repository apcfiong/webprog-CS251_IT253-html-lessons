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
                    image: "https://static.vecteezy.com/system/resources/thumbnails/034/953/742/small_2x/pixel-art-headphones-on-pink-background-free-vector.jpg"
                },
                {
                    name: "Travelling alone or with friends",
                    image: "https://thumbs.dreamstime.com/b/backpack-school-bag-pixel-art-front-pocket-straps-rendered-chunky-bit-blocks-symbol-education-travel-gear-back-to-471457861.jpg"
                },
                {
                    name: "Being a bigback",
                    image: "https://t4.ftcdn.net/jpg/12/47/06/19/360_F_1247061967_On5HWP5Qgx0chLwZWkvfabsjw5GJYVLz.png"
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