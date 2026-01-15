<script setup>
import Footer from '../Footer.vue'; 
</script>

<template>
    <div class="Page-Container">
        <section id="Section-1">
            <div class="card-container">
                <div class="card">
                    <iframe
                        src="https://www.linkedin.com/embed/feed/update/urn:li:share:7316018466690351105?collapsed=1"
                        height="300" width="298.3" scrolling="no"></iframe>
                </div>
                <div class="card">
                    <iframe
                        src="https://www.linkedin.com/embed/feed/update/urn:li:share:7327639186075746306?collapsed=1"
                        height="300" width="298.3" scrolling="no"></iframe>
                </div>
                <div class="card">
                    <div class="content">
                        <h1><br><br>Soon...</h1>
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

#Section-1 {
    flex: 1;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100vw;
    padding: 2rem 0;
}

#Section-1 h1 {
    font-size: 40pt;
    color: rgb(0, 0, 0);
    font-weight: normal;
    animation: pulse 2s infinite;
}

p {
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


.card-container {
    display: grid;
    justify-content: center;
    width: 60%;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    margin-top: 2%;
    margin-bottom: 2%;
    gap: 10px;
}

.card {
    background-color: rgb(255, 255, 255);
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
</style>