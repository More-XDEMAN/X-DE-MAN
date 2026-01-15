<script setup>
import Footer from '../Footer.vue'; 
</script>

<template>
    <div class="Page-Container">
        <div id="more-logo-container">
            <img src="../../assets/Logos/more.png" alt="more.png">
        </div>
        <section id="Section-1">
            <div class="card-container">
                <div class="card">
                    <div class="content">
                        <img src="../../assets/Team/More/Enrico.jpg" alt="Enrico.jpg">
                        <p>Head of Sales and R&D Manager</p>
                        <a href="mailto:enrico.santori@more.mr">enrico.santori@more.mr</a>
                    </div>
                </div>
                <div class="card">
                    <div class="content">
                        <img style="width: 45%;" src="../../assets/Team/More/Bruno.jpg" alt="Bruno.jpg">
                        <p>Technical director and VR specialist</p>
                        <a href="mailto:bruno.arina@more.mr">bruno.arina@more.mr</a>
                    </div>
                </div>

                <div class="card">
                    <div class="content">
                        <img style="width: 45%;" src="../../assets/Team/More/Diego.jpg" alt="Diego.jpg">
                        <p>VR software developer</p>
                        <a style="margin-top: 10%;" href="mailto:diego.zazzeroni@more.mr">diego.zazzeroni@more.mr</a>
                    </div>
                </div>
                <div class="card">
                    <div class="content">
                        <img style="width: 45%;" src="../../assets/Team/More/Marcocip.jpg" alt="Marcocip.jpg">
                        <p>Systems IT engineer</p>
                        <a style="margin-top: 10%;" href="mailto:marco.cipolletti@more.mr">marco.cipolletti@more.mr</a>
                    </div>
                </div>

                <div class="card">
                    <div class="content">
                        <img style="width: 45%;" src="../../assets/Team/More/Massimo.jpg" alt="Massimo.jpg">
                        <p>Senior IT manager</p>
                        <a style="margin-top: 10%;"
                            href="mailto:massimo.mastrilli@more.mr">massimo.mastrilli@more.mr</a>
                    </div>
                </div>
            </div>
            <div id="uniparma-logo-container">
                <img src="../../assets/Logos/uniparma.png" alt="uniparma.png">
            </div>
            <div class="card-container">
                <div class="card">
                    <div class="content">
                        <img src="../../assets/Team/Parma/Claudio.png" alt="Claudio.png">
                        <p>Associate professor in engineering design</p>
                        <a href="mailto:claudio.favi@unipr.it">claudio.favi@unipr.it</a>
                    </div>
                </div>
                <div class="card">
                    <div class="content">
                        <img style="width: 45%;" src="../../assets/Team/Parma/Rachele.png" alt="Rachele.pngpg">
                        <p>PhD candidate in engineering design</p>
                        <a href="mailto:rachele.rizzioli@unipr.it">rachele.rizzioli@unipr.it</a>
                    </div>
                </div>

                <div class="card">
                    <div class="content">
                        <img style="width: 45%;" src="../../assets/Team/Parma/Eleonora.jpg" alt="Eleonora.jpg">
                        <p>Associate professor in sustainable design</p>
                        <a href="mailto:eleonora.fiore@unipr.it">eleonora.fiore@unipr.it</a>
                    </div>
                </div>
            </div>
        </section>
        <Footer></Footer>
    </div>
</template>

<style scoped>
* {
    color: white;
}

#more-logo-container,
#uniparma-logo-container {
    display: flex;
    justify-content: center;
    align-items: center;
}

#uniparma-logo-container img {
    width: 15%;
    margin-top: 2%;
    margin-bottom: 2%;
    filter: drop-shadow(0 0 0.6rem rgb(0, 0, 0));
}

#more-logo-container img {
    width: 20%;
    margin-top: 2%;
    filter: drop-shadow(0 0 0.6rem rgb(0, 0, 0));
}

#Section-1 {
    flex: 1;
    display: flex;
    flex-direction: column;
    margin-top: 2%;
    width: 100vw;
    height: 100vh;
}

#Section-1 h1 {
    font-size: 40pt;
    color: rgb(0, 0, 0);
    font-weight: normal;
    animation: pulse 2s infinite;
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

.card-container {
    display: grid;
    justify-content: center;
    width: 100%;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    margin-top: 2%;
    margin-bottom: 2%;
    gap: 10px;
}

.card {
    background-color: rgba(255, 255, 255, 0.26);
    width: 300px;
    height: 330px;
    margin: auto;
    filter: drop-shadow(0 0 1rem rgb(0, 0, 0));
    border-radius: 10%;
    overflow: hidden;
}

.content {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
}

.content img {
    margin-top: 10%;
    width: 40%;
    height: 65%;
    border-radius: 50%;
    filter: drop-shadow(0 0 0.6rem rgb(0, 0, 0));
}

.content p {
    margin-top: 10%
}

@media only screen and (max-width: 850px) {

    #more-logo-container img,
    #uniparma-logo-container img {
        width: 50%;
    }
}
</style>