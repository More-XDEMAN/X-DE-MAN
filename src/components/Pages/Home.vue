<script setup>
import Footer from '../Footer.vue';
import Supporter from '../Supporter.vue';
</script>

<template>
    <div class="Page-Container">
        <section id="Section-1">
            <div class="row justify-content-center">
                <div class="col-xl-4 text-center">
                    <h1>Homepage</h1>
                    <p>X-DE-MAN exploits extended reality (XR) to revolutionize training and operations in the
                        de-manufacturing of consumer electronics.



                        Workers train in virtual environments combining immersive learning with real-time support to
                        boost operator resilience, efficiency, and safety.



                        A dedicated Beacon App enables QR code scanning for live, step-by-step disassembly guidance —
                        bridging training and real-world operations.



                        Through innovation, sustainability, and human-centered design, X-DE-MAN drives the transition
                        toward responsible production. </p>
                </div>
                <div class="col-xl-4 text-center">
                    <img id="Solution" src="/src/assets/Showcase/challenge.png" alt="challenge.png">
                </div>
            </div>
        </section>
        <Supporter></Supporter>
        <Footer></Footer>
    </div>
</template>

<style scoped>
* {
    color: white;
}

#Solution {
    width: 70vh;
    height: 45vh;
    filter: drop-shadow(0 0 0.6rem rgb(0, 0, 0));
}

#Section-1 {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100vw;
    padding: 2rem 0;
}

#Section-1 h1 {
    font-size: 40pt;
    color: rgb(0, 193, 218);
    font-weight: normal;
    animation: pulse 2s infinite;
}

p {
    margin-left: 5%;
    margin-right: 5%;
    color: white;
}

@keyframes pulse {
    0% {
        transform: scale(1);
    }

    50% {
        transform: scale(1.1);
    }

    100% {
        transform: scale(1);
    }
}

@media only screen and (max-width: 700px) {

    p {
        font-size: 12pt;
    }

    #Solution {
        width: 40vh;
        height: 25vh;
    }
}


@media only screen and (max-height: 680px) {
    p {
        font-size: 10pt;
    }
}
</style>