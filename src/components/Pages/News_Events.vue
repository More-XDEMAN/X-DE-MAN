<script setup>
import Footer from '../Footer.vue'; 
</script>

<template>
    <div class="Page-Container">
        <section id="Section-1">
            <div class="card-container">
                <div class="card">
                    <iframe
                        src="https://www.linkedin.com/embed/feed/update/urn:li:activity:7420439284052131840?collapsed=1"
                        height="300" width="298.3" scrolling="no"></iframe>
                </div>
                <div class="card">
                    <iframe
                        src="https://www.linkedin.com/embed/feed/update/urn:li:activity:7420821163926433792?collapsed=1"
                        height="300" width="298.3" scrolling="no"></iframe>
                </div>
                <div class="card">
                    <iframe
                        src="https://www.linkedin.com/embed/feed/update/urn:li:activity:7421465267920359424?collapsed=1"
                        height="300" width="298.3" scrolling="no"></iframe>
                </div>
                <div class="card">
                    <iframe
                        src="https://www.linkedin.com/embed/feed/update/urn:li:activity:7421529066836529152?collapsed=1"
                        height="300" width="298.3" scrolling="no"></iframe>
                </div>
                <div class="card">
                    <iframe
                        src="https://www.linkedin.com/embed/feed/update/urn:li:activity:7422911503932063745?collapsed=1"
                        height="300" width="298.3" scrolling="no">
                    </iframe>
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
    gap: 20px;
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