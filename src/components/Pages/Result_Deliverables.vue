<script setup>
import Footer from '../Footer.vue'; 
</script>

<template>
    <div class="Page-Container">
        <section id="Section-1">
            <h1>Result&Deliverables</h1>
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
</style>